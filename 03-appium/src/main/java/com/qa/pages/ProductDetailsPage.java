package com.qa.pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;

public class ProductDetailsPage extends BasePage {
    private final By addToCart = id("Add To Cart button");
    private final By cart = id("cart badge");

    public ProductDetailsPage(AndroidDriver driver) {
        super(driver);
    }

    public CartPage addToCartAndOpenCart() {
        tap(addToCart);
        tap(cart);
        return new CartPage(driver);
    }
}
