package com.qa.tests;

import com.qa.pages.LoginPage;
import com.qa.pages.MenuPage;
import com.qa.pages.ProductsPage;
import org.testng.Assert;
import org.testng.annotations.Test;

public class LoginTest extends BaseTest {

    @Test
    public void validLoginSucceeds() {
        new MenuPage(driver).goToLogin().login(config("valid.username"), config("valid.password"));
        Assert.assertTrue(new ProductsPage(driver).isOpen(),
                "The products screen should open after a valid login");
    }

    @Test
    public void wrongPasswordShowsError() {
        LoginPage loginPage = new MenuPage(driver).goToLogin();
        loginPage.login(config("valid.username"), config("wrong.password"));
        Assert.assertEquals(loginPage.getError(), config("error.login"),
                "A wrong password should show the login error");
    }
}
