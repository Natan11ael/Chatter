@echo off

:: Web : In Development ...

:: Acess the apps directory.
cd apps

:: Check for Rust and Cargo installation
cargo check --lib
cargo check --bin Chattr

:: Build and run the Android and/or Windows app
cargo apk build --lib --release --target aarch64-linux-android

:: Install and run the Android app using ADB
echo Installing app Android...
adb uninstall com.kattec.chattr
adb install -r target\release\apk\chattr.apk

:: Run the Windows app
echo Running app Windows...
cargo run --bin Chattr --release