# Section 3: Appium

**You need:** Java 11+, Maven, Appium 2, a running Android emulator, and `ANDROID_HOME` set to your Android SDK.

One-time setup, from this folder:

```bash
npm install -g appium@2
appium driver install uiautomator2@4
mkdir -p app
curl -L -o app/MyDemoApp.apk https://github.com/saucelabs/my-demo-app-rn/releases/download/v1.3.0/Android-MyDemoAppRN.1.3.0.build-244.apk
```

Start the emulator, then run `appium` in one terminal and the tests in another:

```bash
mvn test
```

- The brief gives the login as `bod@example.com`, but the app rejects it. The login screen lists
  `bob@example.com`, so the tests use that.
- Page classes are in `src/main/java/com/qa/pages`, tests in `src/test/java/com/qa/tests`,
  and test data in `src/test/resources/config.properties`.
- All locators are accessibility ids, except the error text, which is found by class name inside its container.
