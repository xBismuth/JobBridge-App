# JobBridge Mobile App - Setup Guide

## 📱 React Native Mobile App (JavaScript + Kotlin)

This is a complete mobile application for JobBridge built with React Native (JavaScript) that can run on Android and iOS devices. The app includes native Kotlin support for Android-specific features.

---

## 🚀 Quick Start (Recommended)

### Option 1: Using Expo (Easiest - No Android Studio Required)

1. **Install Node.js**
   - Download from: https://nodejs.org/
   - Choose LTS version (Long Term Support)

2. **Open VS Code Terminal** (Ctrl + ` or View → Terminal)

3. **Install Expo CLI globally:**
   ```bash
   npm install -g expo-cli
   ```

4. **Install dependencies:**
   ```bash
   npm install
   ```

5. **The App.js file is already created in the project root**

6. **Install Expo Go app on your phone:**
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent
   - iOS: https://apps.apple.com/app/expo-go/id982107779

7. **Run the app:**
   ```bash
   npm start
   ```

8. **Open on your phone:**
   - Scan the QR code that appears in terminal with your phone camera (iOS) or Expo Go app (Android)
   - The app will load on your device!

---

## 🔧 Option 2: Full React Native Setup (with Android Studio)

### Prerequisites

1. **Install Node.js** (v18 or later)
   - Download: https://nodejs.org/

2. **Install Java Development Kit (JDK 17)**
   - Download: https://www.oracle.com/java/technologies/downloads/#java17

3. **Install Android Studio**
   - Download: https://developer.android.com/studio
   - During installation, ensure these are checked:
     - Android SDK
     - Android SDK Platform
     - Android Virtual Device (AVD)

### Setting Up Android Studio

1. **Open Android Studio**
2. **Click "More Actions" → "SDK Manager"**
3. **In SDK Platforms tab, install:**
   - Android 13.0 (Tiramisu) - API Level 33
   - Check "Show Package Details"
   - Select:
     - Android SDK Platform 33
     - Intel x86 Atom_64 System Image (or Google APIs Intel x86 Atom System Image)

4. **In SDK Tools tab, install:**
   - Android SDK Build-Tools
   - Android Emulator
   - Android SDK Platform-Tools
   - Intel x86 Emulator Accelerator (HAXM installer)

5. **Set Environment Variables:**

**Windows:**
```
ANDROID_HOME = C:\Users\YOUR_USERNAME\AppData\Local\Android\Sdk
Path += %ANDROID_HOME%\platform-tools
Path += %ANDROID_HOME%\emulator
Path += %ANDROID_HOME%\tools
Path += %ANDROID_HOME%\tools\bin
```

**Mac/Linux:**
Add to `~/.bash_profile` or `~/.zshrc`:
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Create React Native Project

1. **Open VS Code Terminal**

2. **Install React Native CLI:**
   ```bash
   npm install -g react-native-cli
   ```

3. **If you need a new React Native project (not Expo):**
   ```bash
   npx react-native@latest init JobBridge
   cd JobBridge
   ```

4. **Install dependencies:**
   ```bash
   npm install react-native-vector-icons
   ```

5. **Configure vector icons for Android:**

   Edit `android/app/build.gradle`, add at the end:
   ```gradle
   apply from: "../../node_modules/react-native-vector-icons/fonts.gradle"
   ```

6. **Replace App.js:**
   - Delete the default `App.js` or `App.tsx`
   - Copy the `App.js` code from this project into the project root

### Run the App

**On Android Emulator:**

1. **Create Android Virtual Device (AVD):**
   - Open Android Studio
   - Tools → Device Manager
   - Create Device → Choose Pixel 5
   - Select System Image (API 33)
   - Finish

2. **Start the emulator from VS Code Terminal:**
   ```bash
   emulator -avd YOUR_AVD_NAME
   ```

3. **Run the app:**
   ```bash
   npm run android
   ```

**On Physical Android Device:**

1. **Enable Developer Options:**
   - Settings → About Phone → Tap "Build Number" 7 times
   - Settings → Developer Options → Enable "USB Debugging"

2. **Connect via USB and run:**
   ```bash
   npm run android
   ```

---

## 📁 Project Structure

```
JobBridge/
├── App.js                 # Main application file (JavaScript)
├── package.json           # Dependencies
├── android/               # Android native code (Kotlin/Java)
│   ├── app/
│   │   └── src/
│   │       └── main/
│   │           └── java/  # Kotlin files here
│   └── build.gradle
└── ios/                   # iOS native code (Swift/Objective-C)
```

---

## 🔨 Adding Kotlin Native Modules (Advanced)

### To add Android-specific features with Kotlin:

1. **Create a Kotlin module in:**
   `android/app/src/main/java/com/jobbridge/modules/`

2. **Example: JobBridgeModule.kt**
   
   See the file: `android/app/src/main/java/com/jobbridge/modules/JobBridgeModule.kt`

3. **Register the module in:**
   `android/app/src/main/java/com/jobbridge/modules/JobBridgePackage.kt`

4. **Add to MainApplication:**
   ```kotlin
   import com.jobbridge.modules.JobBridgePackage

   override fun getPackages(): List<ReactPackage> {
       return PackageList(this).packages.apply {
           add(JobBridgePackage())
       }
   }
   ```

5. **Use in JavaScript:**
   ```javascript
   import { NativeModules, Platform } from 'react-native';
   
   const { JobBridgeModule } = NativeModules;
   
   // Example usage:
   if (Platform.OS === 'android') {
     JobBridgeModule.showToast('Application submitted successfully!', 'short');
     JobBridgeModule.vibrate(200);
   }
   
   // Check device info for analytics
   const deviceInfo = await JobBridgeModule.getDeviceInfo();
   console.log('Device:', deviceInfo.model, deviceInfo.manufacturer);
   
   // Check if location is enabled for "nearby jobs" feature
   const locationStatus = await JobBridgeModule.isLocationEnabled();
   if (!locationStatus.enabled) {
     Alert.alert('Enable Location', 'Turn on location to see nearby jobs');
   }
   
   // Check network before making API calls
   const isConnected = await JobBridgeModule.isNetworkAvailable();
   if (!isConnected) {
     Alert.alert('No Internet', 'Please check your connection');
   }
   ```

---

## 🐛 Troubleshooting

### Common Issues:

1. **"command not found: adb"**
   - Make sure Android SDK is in your PATH
   - Restart VS Code/Terminal after setting environment variables

2. **"SDK location not found"**
   - Create `android/local.properties` file:
     ```
     sdk.dir = C:\\Users\\YOUR_USERNAME\\AppData\\Local\\Android\\Sdk
     ```

3. **Metro bundler issues:**
   ```bash
   npm start -- --reset-cache
   ```

4. **Build errors:**
   ```bash
   cd android
   ./gradlew clean
   cd ..
   npm run android
   ```

5. **Vector icons not showing:**
   ```bash
   npx react-native link react-native-vector-icons
   npm run android
   ```

---

## 📱 App Features

### Implemented Screens:
1. **Splash Screen** - App introduction
2. **Welcome Screen** - User type selection (Job Seeker/Recruiter)
3. **Login Screen** - Authentication
4. **Job Seeker Home** - Browse jobs with search and filters
5. **Job Details** - Full job information
6. **Quick Apply** - Streamlined application process
7. **Success Screen** - Application confirmation
8. **Messages** - Chat with recruiters
9. **Recruiter Home** - Dashboard with statistics
10. **Post Job** - Create job listings

### Key Technologies:
- **React Native** - Cross-platform mobile framework (JavaScript)
- **React Native Vector Icons** - Icon library
- **Native Modules** - Kotlin integration for Android features
- **Expo** (optional) - Simplified development workflow

---

## 🎨 Customization

### Change Colors:
In `App.js`, modify the `styles` object:
```javascript
// Primary color (currently blue)
backgroundColor: '#0ea5e9'  // Change to your color

// Accent colors
color: '#10b981'  // Success green
color: '#ef4444'  // Error red
```

### Add New Screens:
1. Create a new function component
2. Add navigation in `renderScreen()` function
3. Update `currentScreen` state with `setCurrentScreen('your-screen')`

---

## 📚 Resources

- React Native Docs: https://reactnative.dev/docs/getting-started
- Expo Docs: https://docs.expo.dev/
- React Native Vector Icons: https://github.com/oblador/react-native-vector-icons
- Kotlin for Android: https://kotlinlang.org/docs/android-overview.html

---

## 💡 VS Code Extensions (Recommended)

1. **ES7+ React/Redux/React-Native snippets** - Code snippets
2. **React Native Tools** - Debugging and IntelliSense
3. **Prettier** - Code formatting
4. **ESLint** - Code linting
5. **Kotlin** - Kotlin language support

---

## 🚢 Building for Production

### Android APK:
```bash
cd android
./gradlew assembleRelease
```
APK will be at: `android/app/build/outputs/apk/release/app-release.apk`

### Android AAB (for Play Store):
```bash
cd android
./gradlew bundleRelease
```

---

## 📞 Support

For issues or questions:
- Check the troubleshooting section above
- React Native Community: https://reactnative.dev/community/overview
- Stack Overflow: Tag with `react-native`

---

**Built with ❤️ for JobBridge - Connecting opportunities to job seekers**
