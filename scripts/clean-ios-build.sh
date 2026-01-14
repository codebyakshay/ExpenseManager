#!/bin/bash
set -e

echo "🚀 Starting Deep Clean for iOS..."

# 0. Kill Xcode to prevent state corruption
echo "🛑 Killing Xcode..."
killall Xcode || true
if command -v watchman &> /dev/null; then
  echo "🧹 Clearing Watchman watches..."
  watchman watch-del-all || true
else
  echo "⚠️ Watchman not found, skipping."
fi

# 2. Clear Metro Cache
echo "🧹 Clearing Metro temporary cache..."
rm -rf $TMPDIR/metro-* 2>/dev/null || true
rm -rf $TMPDIR/haste-map-* 2>/dev/null || true

# 3. Clean JavaScript Dependencies
echo "🗑️ Removing node_modules..."
rm -rf node_modules
echo "📦 Reinstalling dependencies (using yarn)..."
yarn install

# 4. Clean iOS Build Artifacts
echo "🍎 Cleaning iOS artifacts..."
cd ios
rm -rf Pods
rm -rf Podfile.lock
rm -rf build
# Clean DerivedData relative to project if it exists, otherwise warn user
rm -rf DerivedData
echo "🗑️ Removing global DerivedData for ExpenseManager..."
rm -rf ~/Library/Developer/Xcode/DerivedData/ExpenseManager-*

rm -rf ExpenseManager.xcworkspace/xcuserdata
rm -rf ExpenseManager.xcodeproj/project.xcworkspace/xcuserdata

echo "📦 Installing Pods..."
# Use bundle exec if available, otherwise plain pod
if [ -f "Gemfile" ]; then
  bundle install
  bundle exec pod install
else
  pod install --repo-update
fi

cd ..

echo "✅ Cleanup finished!"
echo "👉 Now run: npx react-native start --reset-cache"
echo "👉 Then rebuild your app in Xcode or run: yarn ios"
