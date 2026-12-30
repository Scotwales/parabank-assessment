package com.qa.pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;

public class MenuPage extends BasePage {
    private final By menuButton = id("open menu");
    private final By loginItem = id("menu item log in");

    public MenuPage(AndroidDriver driver) {
        super(driver);
    }

    public LoginPage goToLogin() {
        tap(menuButton);
        tap(loginItem);
        return new LoginPage(driver);
    }
}
