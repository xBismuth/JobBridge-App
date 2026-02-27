package com.jobbridge.modules

import android.content.Context
import android.location.LocationManager
import android.os.Build
import com.facebook.react.bridge.*
import java.util.*

/**
 * JobBridge Native Module
 * 
 * This Kotlin module provides Android-specific functionality to the React Native app.
 * Place this file in: android/app/src/main/java/com/jobbridge/modules/JobBridgeModule.kt
 */
class JobBridgeModule(reactContext: ReactApplicationContext) : 
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "JobBridgeModule"
    }

    /**
     * Get device information
     * Usage in JS: await JobBridgeModule.getDeviceInfo()
     */
    @ReactMethod
    fun getDeviceInfo(promise: Promise) {
        try {
            val deviceInfo = Arguments.createMap().apply {
                putString("model", Build.MODEL)
                putString("manufacturer", Build.MANUFACTURER)
                putString("androidVersion", Build.VERSION.RELEASE)
                putInt("sdkVersion", Build.VERSION.SDK_INT)
                putString("deviceId", Build.ID)
            }
            promise.resolve(deviceInfo)
        } catch (e: Exception) {
            promise.reject("DEVICE_INFO_ERROR", "Failed to get device info", e)
        }
    }

    /**
     * Check if location services are enabled
     * Useful for showing nearby jobs
     * Usage in JS: const enabled = await JobBridgeModule.isLocationEnabled()
     */
    @ReactMethod
    fun isLocationEnabled(promise: Promise) {
        try {
            val locationManager = reactApplicationContext
                .getSystemService(Context.LOCATION_SERVICE) as LocationManager
            
            val isGpsEnabled = locationManager.isProviderEnabled(LocationManager.GPS_PROVIDER)
            val isNetworkEnabled = locationManager.isProviderEnabled(LocationManager.NETWORK_PROVIDER)
            
            val result = Arguments.createMap().apply {
                putBoolean("enabled", isGpsEnabled || isNetworkEnabled)
                putBoolean("gps", isGpsEnabled)
                putBoolean("network", isNetworkEnabled)
            }
            
            promise.resolve(result)
        } catch (e: Exception) {
            promise.reject("LOCATION_ERROR", "Failed to check location status", e)
        }
    }

    /**
     * Get system language for localization
     * Usage in JS: const lang = await JobBridgeModule.getSystemLanguage()
     */
    @ReactMethod
    fun getSystemLanguage(promise: Promise) {
        try {
            val language = Locale.getDefault().language
            val country = Locale.getDefault().country
            
            val result = Arguments.createMap().apply {
                putString("language", language)
                putString("country", country)
                putString("full", "$language-$country")
            }
            
            promise.resolve(result)
        } catch (e: Exception) {
            promise.reject("LANGUAGE_ERROR", "Failed to get system language", e)
        }
    }

    /**
     * Show a native Android toast message
     * Usage in JS: JobBridgeModule.showToast("Application submitted!")
     */
    @ReactMethod
    fun showToast(message: String, duration: String = "short") {
        val toastDuration = if (duration == "long") {
            android.widget.Toast.LENGTH_LONG
        } else {
            android.widget.Toast.LENGTH_SHORT
        }

        currentActivity?.runOnUiThread {
            android.widget.Toast.makeText(
                reactApplicationContext,
                message,
                toastDuration
            ).show()
        }
    }

    /**
     * Vibrate the device (requires VIBRATE permission in AndroidManifest.xml)
     * Usage in JS: JobBridgeModule.vibrate(200)
     */
    @ReactMethod
    fun vibrate(duration: Int = 100) {
        try {
            val vibrator = reactApplicationContext
                .getSystemService(Context.VIBRATOR_SERVICE) as android.os.Vibrator
            
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                vibrator.vibrate(
                    android.os.VibrationEffect.createOneShot(
                        duration.toLong(),
                        android.os.VibrationEffect.DEFAULT_AMPLITUDE
                    )
                )
            } else {
                @Suppress("DEPRECATION")
                vibrator.vibrate(duration.toLong())
            }
        } catch (e: Exception) {
            // Vibration failed - not critical, just log
            android.util.Log.e("JobBridgeModule", "Vibration failed", e)
        }
    }

    /**
     * Get app version information
     * Usage in JS: const version = await JobBridgeModule.getAppVersion()
     */
    @ReactMethod
    fun getAppVersion(promise: Promise) {
        try {
            val packageInfo = reactApplicationContext.packageManager
                .getPackageInfo(reactApplicationContext.packageName, 0)
            
            val versionInfo = Arguments.createMap().apply {
                putString("versionName", packageInfo.versionName)
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    putString("versionCode", packageInfo.longVersionCode.toString())
                } else {
                    @Suppress("DEPRECATION")
                    putInt("versionCode", packageInfo.versionCode)
                }
            }
            
            promise.resolve(versionInfo)
        } catch (e: Exception) {
            promise.reject("VERSION_ERROR", "Failed to get app version", e)
        }
    }

    /**
     * Check network connectivity
     * Usage in JS: const connected = await JobBridgeModule.isNetworkAvailable()
     */
    @ReactMethod
    fun isNetworkAvailable(promise: Promise) {
        try {
            val connectivityManager = reactApplicationContext
                .getSystemService(Context.CONNECTIVITY_SERVICE) as android.net.ConnectivityManager
            
            val isConnected = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                val network = connectivityManager.activeNetwork
                val capabilities = connectivityManager.getNetworkCapabilities(network)
                capabilities != null && (
                    capabilities.hasTransport(android.net.NetworkCapabilities.TRANSPORT_WIFI) ||
                    capabilities.hasTransport(android.net.NetworkCapabilities.TRANSPORT_CELLULAR) ||
                    capabilities.hasTransport(android.net.NetworkCapabilities.TRANSPORT_ETHERNET)
                )
            } else {
                @Suppress("DEPRECATION")
                connectivityManager.activeNetworkInfo?.isConnected == true
            }
            
            promise.resolve(isConnected)
        } catch (e: Exception) {
            promise.reject("NETWORK_ERROR", "Failed to check network status", e)
        }
    }
}

/**
 * Package class to register the native module
 * Place this in: android/app/src/main/java/com/jobbridge/modules/JobBridgePackage.kt
 */
class JobBridgePackage : ReactPackage {
    override fun createNativeModules(
        reactContext: ReactApplicationContext
    ): List<NativeModule> {
        return listOf(JobBridgeModule(reactContext))
    }

    override fun createViewManagers(
        reactContext: ReactApplicationContext
    ): List<ViewManager<*, *>> {
        return emptyList()
    }
}

/**
 * USAGE IN JAVASCRIPT (App.js):
 * 
 * import { NativeModules, Platform } from 'react-native';
 * 
 * const { JobBridgeModule } = NativeModules;
 * 
 * // Example usage:
 * 
 * // Show toast notification when application is submitted
 * if (Platform.OS === 'android') {
 *   JobBridgeModule.showToast('Application submitted successfully!', 'short');
 *   JobBridgeModule.vibrate(200);
 * }
 * 
 * // Check device info for analytics
 * const deviceInfo = await JobBridgeModule.getDeviceInfo();
 * console.log('Device:', deviceInfo.model, deviceInfo.manufacturer);
 * 
 * // Check if location is enabled for "nearby jobs" feature
 * const locationStatus = await JobBridgeModule.isLocationEnabled();
 * if (!locationStatus.enabled) {
 *   Alert.alert('Enable Location', 'Turn on location to see nearby jobs');
 * }
 * 
 * // Check network before making API calls
 * const isConnected = await JobBridgeModule.isNetworkAvailable();
 * if (!isConnected) {
 *   Alert.alert('No Internet', 'Please check your connection');
 * }
 */
