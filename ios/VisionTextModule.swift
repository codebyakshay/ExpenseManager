//
//  VisionTextModule.swift
//  ExpenseManager
//
//  Created by Razer Ak on 10/01/26.
//

import Foundation
import UIKit
import Vision
import CoreImage

@objc(VisionTextModule)
class VisionTextModule: NSObject {

    @objc func recognizeText(
        _ imagePath: String,
        callback: @escaping RCTResponseSenderBlock
    ) {
        // 1. Clean path
        let cleanPath = imagePath.replacingOccurrences(of: "file://", with: "")
        let imageURL = URL(fileURLWithPath: cleanPath)

        // 2. Load image
        guard let imageData = try? Data(contentsOf: imageURL),
              let uiImage = UIImage(data: imageData) else {
            callback([["error": "Failed to load image"]])
            return
        }
      
        func saveTempImage(_ image: UIImage) -> String? {
            guard let data = image.jpegData(compressionQuality: 0.9) else {
                return nil
            }

            let tempDir = NSTemporaryDirectory()
            let fileName = "ocr_processed_\(UUID().uuidString).jpg"
            let filePath = (tempDir as NSString).appendingPathComponent(fileName)

            do {
                try data.write(to: URL(fileURLWithPath: filePath))
                return "file://\(filePath)"
            } catch {
                return nil
            }
          }
        
        func preprocessReceiptImage(_ image: UIImage) -> UIImage? {
            guard let ciImage = CIImage(image: image) else { return nil }
            let context = CIContext(options: nil)

            // Convert to grayscale
            guard let grayFilter = CIFilter(name: "CIColorControls") else { return nil }
            grayFilter.setValue(ciImage, forKey: kCIInputImageKey)
            grayFilter.setValue(0.0, forKey: kCIInputSaturationKey)
            grayFilter.setValue(2, forKey: kCIInputContrastKey) // slightly increase contrast
            guard let grayOutput = grayFilter.outputImage else { return nil }

            // Sharpen luminance
            guard let sharpenFilter = CIFilter(name: "CISharpenLuminance") else { return nil }
            sharpenFilter.setValue(grayOutput, forKey: kCIInputImageKey)
            sharpenFilter.setValue(0.7, forKey: kCIInputSharpnessKey) // moderate sharpening
            guard let sharpenedOutput = sharpenFilter.outputImage else { return nil }

            // Render to CGImage
            guard let cgImage = context.createCGImage(sharpenedOutput, from: sharpenedOutput.extent) else { return nil }

            return UIImage(cgImage: cgImage, scale: image.scale, orientation: image.imageOrientation)
        }

        guard let processedUIImage = preprocessReceiptImage(uiImage),
              let cgImage = processedUIImage.cgImage else {
            callback([["error": "Failed to preprocess image"]])
            return
        }
      
        let processedImageUri = saveTempImage(processedUIImage)

        // ────────────────────────────────────────────────
        //           Most important improvements
        // ────────────────────────────────────────────────

        let request = VNRecognizeTextRequest { request, error in
            if let error = error {
                callback([["error": error.localizedDescription]])
                return
            }
          
            guard let observations = request.results as? [VNRecognizedTextObservation] else {
                callback([[]]) // empty but valid
                return
            }

            // Helper: better rounding + more precision for grouping later
            func roundTo(_ value: CGFloat, places: Int = 5) -> CGFloat {
                let factor = pow(10.0, CGFloat(places))
                return (value * factor).rounded() / factor
            }

            let results: [[String: Any]] = observations.compactMap { obs in
                // Take top 2 candidates → helps a lot with receipts!
                let candidates = obs.topCandidates(2)
                guard let best = candidates.first else { return nil }

                // Very useful heuristic for receipts: prefer longer/more confident text
                let selectedText = candidates.count >= 2 && candidates[1].confidence > 0.85
                    ? (candidates[1].string.count > best.string.count ? candidates[1].string : best.string)
                    : best.string

                let box = obs.boundingBox

                return [
                    "text": selectedText.trimmingCharacters(in: .whitespacesAndNewlines),
                    "confidence": NSNumber(value: best.confidence), // ← very useful for RN filtering!
                    "box": [
                        "x": roundTo(box.origin.x),
                        "y": roundTo(box.origin.y),
                        "width": roundTo(box.size.width),
                        "height": roundTo(box.size.height)
                    ]
                ]
            }

            // ────────────────────────────────────────────────
            //   APPLE'S NSDATADETECTOR API FOR DATE EXTRACTION
            // ────────────────────────────────────────────────
            let fullText = results.compactMap { $0["text"] as? String }.joined(separator: "\n")
            var detectedDates: [String] = []
            var detectedTimes: [String] = []
            
            // 1. Detect Dates
            if let detector = try? NSDataDetector(types: NSTextCheckingResult.CheckingType.date.rawValue) {
                let matches = detector.matches(in: fullText, options: [], range: NSRange(location: 0, length: fullText.utf16.count))
                let formatter = ISO8601DateFormatter()
                
                for match in matches {
                    if match.resultType == .date, let date = match.date {
                        detectedDates.append(formatter.string(from: date))
                    }
                }
            }
            
            // 2. Detect Times (Regex is highly reliable for raw receipts)
            let timePattern = "\\b(0?[0-9]|1[0-9]|2[0-3]):([0-5][0-9])(?:\\s*(?i)(am|pm|a|p))?\\b"
            if let timeRegex = try? NSRegularExpression(pattern: timePattern, options: .caseInsensitive) {
                let nsText = fullText as NSString
                let timeMatches = timeRegex.matches(in: fullText, options: [], range: NSRange(location: 0, length: nsText.length))
                
                for tMatch in timeMatches {
                    let hourStr = nsText.substring(with: tMatch.range(at: 1))
                    let minStr = nsText.substring(with: tMatch.range(at: 2))
                    
                    var ampm = ""
                    if tMatch.range(at: 3).location != NSNotFound {
                        ampm = nsText.substring(with: tMatch.range(at: 3)).uppercased()
                        if ampm == "A" { ampm = "AM" }
                        if ampm == "P" { ampm = "PM" }
                    }
                    
                    if let hr = Int(hourStr) {
                        var finalHr = hr
                        var finalAmPm = ampm
                        
                        // Parse 24hr or infer AM/PM
                        if ampm.isEmpty {
                            if hr >= 12 {
                                finalAmPm = "PM"
                                if hr > 12 { finalHr = hr - 12 }
                            } else {
                                finalAmPm = "AM"
                                if hr == 0 { finalHr = 12 }
                            }
                        } else {
                            if hr == 0 { finalHr = 12 }
                            if hr > 12 { finalHr = hr - 12 }
                        }
                        
                        let formattedTime = String(format: "%02d:%@ %@", finalHr, minStr, finalAmPm)
                        detectedTimes.append(formattedTime)
                    }
                }
            }

            DispatchQueue.main.async {
              var payload: [String: Any] = [
                  "ocrResults": results,
                  "detectedDates": detectedDates,
                  "detectedTimes": detectedTimes // ← Sends 12-hour formatted times back!
              ]

              if let uri = processedImageUri {
                  payload["processedImageUri"] = uri
              } else {
                  payload["processedImageUri"] = NSNull()
              }

              callback([payload])
            }
        }

        // ────────────────────────────────────────────────
        //         The most impactful settings (2025–2026)
        // ────────────────────────────────────────────────

        // Most recommended combination for receipts right now:
        request.recognitionLevel = .accurate          // ← usually best quality
        request.usesLanguageCorrection = true
        if #available(iOS 16.0, *) {
            request.revision = VNRecognizeTextRequestRevision3
        }

        // Very important for receipts — helps merge broken words
        request.recognitionLanguages = ["en-US", "en-IN"] // English + Indian English variant

        // 3. Handler + execution
        let handler = VNImageRequestHandler(
            cgImage: cgImage,
            orientation: CGImagePropertyOrientation(processedUIImage.imageOrientation),
            options: [:]
        )

        DispatchQueue.global(qos: .userInitiated).async {
            do {
                try handler.perform([request])
            } catch {
                DispatchQueue.main.async {
                    callback([["error": error.localizedDescription]])
                }
            }
        }
    }

    @objc static func requiresMainQueueSetup() -> Bool {
        return false
    }
}

extension CGImagePropertyOrientation {
    init(_ uiOrientation: UIImage.Orientation) {
        switch uiOrientation {
        case .up: self = .up
        case .down: self = .down
        case .left: self = .left
        case .right: self = .right
        case .upMirrored: self = .upMirrored
        case .downMirrored: self = .downMirrored
        case .leftMirrored: self = .leftMirrored
        case .rightMirrored: self = .rightMirrored
        @unknown default:
            self = .up
        }
    }
}
