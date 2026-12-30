package com.qa.pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;

public class ShippingPage extends BasePage {
    private final By fullName = id("Full Name* input field");
    private final By address = id("Address Line 1* input field");
    private final By city = id("City* input field");
    private final By zip = id("Zip Code* input field");
    private final By country = id("Country* input field");
    private final By toPayment = id("To Payment button");

    public ShippingPage(AndroidDriver driver) {
        super(driver);
    }

    public PaymentPage submit(String name, String street, String town, String zipCode, String land) {
        type(fullName, name);
        type(address, street);
        type(city, town);
        type(zip, zipCode);
        type(country, land);
        tap(toPayment);
        return new PaymentPage(driver);
    }
}
