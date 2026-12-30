package com.qa.tests;

import com.qa.pages.PaymentPage;
import com.qa.pages.ProductsPage;
import com.qa.pages.ShippingPage;
import org.testng.Assert;
import org.testng.annotations.Test;

public class CheckoutTest extends BaseTest {

    @Test
    public void emptyCardDetailsAreBlocked() {
        new ProductsPage(driver).openFirstProduct()
                .addToCartAndOpenCart()
                .checkoutAsGuest()
                .login(config("valid.username"), config("valid.password"));
        PaymentPage paymentPage = new ShippingPage(driver).submit(
                config("shipping.name"), config("shipping.address"), config("shipping.city"),
                config("shipping.zip"), config("shipping.country"));

        paymentPage.submit();

        Assert.assertEquals(paymentPage.getCardNumberError(), config("error.card"),
                "An empty card number should show a validation message");
        Assert.assertEquals(paymentPage.getExpiryError(), config("error.expiry"),
                "An empty expiry date should show a validation message");
        Assert.assertEquals(paymentPage.getSecurityCodeError(), config("error.security"),
                "An empty security code should show a validation message");
        Assert.assertTrue(paymentPage.isOpen(), "The app should stay on the payment screen");
    }
}
