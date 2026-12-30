package com.qa.pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;

public class PaymentPage extends BasePage {
    private final By reviewOrder = id("Review Order button");
    private final By cardNumberError = id("Card Number*-error-message");
    private final By expiryError = id("Expiration Date*-error-message");
    private final By securityCodeError = id("Security Code*-error-message");

    public PaymentPage(AndroidDriver driver) {
        super(driver);
    }

    public void submit() {
        tap(reviewOrder);
    }

    public boolean isOpen() {
        return isVisible(reviewOrder);
    }

    public String getCardNumberError() {
        return textInside(cardNumberError);
    }

    public String getExpiryError() {
        return textInside(expiryError);
    }

    public String getSecurityCodeError() {
        return textInside(securityCodeError);
    }
}
