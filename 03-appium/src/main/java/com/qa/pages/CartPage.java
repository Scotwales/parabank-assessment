package com.qa.pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;

public class CartPage extends BasePage {
    private final By checkout = id("Proceed To Checkout button");

    public CartPage(AndroidDriver driver) {
        super(driver);
    }

    /** The app asks a logged-out user to log in first. */
    public LoginPage checkoutAsGuest() {
        tap(checkout);
        return new LoginPage(driver);
    }
}
