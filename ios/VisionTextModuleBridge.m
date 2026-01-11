//
//  VisionTextModuleBridge.m
//  ExpenseManager
//
//  Created by Razer Ak on 10/01/26.
//

#import <Foundation/Foundation.h>

#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(VisionTextModule, NSObject)

RCT_EXTERN_METHOD(
  recognizeText:(NSString *)imagePath
  callback:(RCTResponseSenderBlock)callback
)

@end

