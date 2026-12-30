package com.qa.pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;

public class ProductsPage extends BasePage {
    private final By screen = id("products screen");
    private final By product = id("store item");

    public ProductsPage(AndroidDriver driver) {
        super(driver);
    }

    public boolean isOpen() {
        return isVisible(screen);
    }

    public ProductDetailsPage openFirstProduct() {
        tap(product); // several products share this id, so this taps the first one
        return new ProductDetailsPage(driver);
    }
}
