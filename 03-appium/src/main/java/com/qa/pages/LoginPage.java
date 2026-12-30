package com.qa.pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;

public class LoginPage extends BasePage {
    private final By username = id("Username input field");
    private final By password = id("Password input field");
    private final By loginButton = id("Login button");
    private final By error = id("generic-error-message");

    public LoginPage(AndroidDriver driver) {
        super(driver);
    }

    public void login(String user, String pass) {
        type(username, user);
        type(password, pass);
        tap(loginButton);
    }

    public String getError() {
        return textInside(error);
    }
}
