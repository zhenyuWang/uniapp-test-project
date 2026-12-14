module.exports = {
    "is-custom-runtime": false,
    "UNI_TEST_CUSTOM_ENV": {
		"UNI_APP_X_DOM2": "true"
        // "UNI_APP_X_VAPOR_RENDER_TARGET": "bytecode",
        // "UNI_AUTOMATOR_OUTPUT_RUNTIME_LOGS": "true",
        // "UNI_BUNDLE_ID": "io.dcloud.hellouniappx",
        // "UNI_CERTIFICATE_PROFILE_FILE_PATH": "/Users/wangzhenyu/work/ios打包配置文件/uniappx/HelloUniAppX_Development.mobileprovision",
        // "UNI_PRIVATE_KEY_CERTIFICATE_FILE_PATH": "/Users/wangzhenyu/work/ios打包配置文件/uniappx/UniAppX_Development.p12",
        // "UNI_PRIVATE_KEY_PRIVATE_KEY_CERTIFICATE_PASSWORD": "123456"
    },
    "compile": true,
    "h5": {
        "options": {
            "headless": false,
			// "defaultViewport": {
			//   "width": 900,
			//   "height": 700,
			// },
        },
        "executablePath": ""
    },
    "mp-weixin": {
        "port": 9420,
        "account": "",
        "args": "",
        "cwd": "",
        "launch": true,
        "teardown": "disconnect",
        "remote": false,
        "executablePath": ""
    },
    "app-plus": {
        "android": {
            "id": "",
            "executablePath": ""
        },
        "version": "",
        "ios": {
            "id": "",
            "executablePath": ""
        },
        "uni-app-x": {
            "version": "/Applications/HBuilderX-Dev.app/Contents/HBuilderX/plugins/uniappx-vapor-launcher/base/version.txt",
            "harmony": {
                "id": "FMR0224122000546",
                "executablePath": "/Applications/DevEco-Studio.app"
            },
            "ios": {
                "id": "59344167-7A50-4235-9AED-BF35DB827461",
                "executablePath": "/Applications/HBuilderX-Dev.app/Contents/HBuilderX/plugins/launcher-x-vapor-ios-simulator/base/Pandora_simulator.app"
            },
            "android": {
                "id": "emulator-5554",
                "executablePath": "/Applications/HBuilderX-Dev.app/Contents/HBuilderX/plugins/uniappx-vapor-launcher/base/android_base.apk"
            }
        }
    }
}