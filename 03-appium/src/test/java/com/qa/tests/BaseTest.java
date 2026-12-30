package com.qa.tests;

import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.options.UiAutomator2Options;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;

import java.io.IOException;
import java.io.InputStream;
import java.net.URI;
import java.nio.file.Path;
import java.time.Duration;
import java.util.Properties;

public abstract class BaseTest {
    private static final Properties CONFIG = loadConfig();
    protected AndroidDriver driver;

    /** A new session for every test. Appium clears the app's data, so each test starts logged out. */
    @BeforeMethod
    public void setUp() throws Exception {
        UiAutomator2Options options = new UiAutomator2Options()
                .setApp(Path.of(config("app.path")).toAbsolutePath().toString())
                .setAppWaitActivity("*")
                .setAdbExecTimeout(Duration.ofSeconds(90))
                // Wait at most 0.5s for animations to stop before each action (the default is 10s)
                .amend("appium:settings[waitForIdleTimeout]", 500);
        driver = new AndroidDriver(URI.create(config("appium.url")).toURL(), options);
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }

    protected static String config(String key) {
        return CONFIG.getProperty(key);
    }

    private static Properties loadConfig() {
        try (InputStream in = BaseTest.class.getResourceAsStream("/config.properties")) {
            Properties properties = new Properties();
            properties.load(in);
            return properties;
        } catch (IOException e) {
            throw new IllegalStateException("Could not read config.properties", e);
        }
    }
}
