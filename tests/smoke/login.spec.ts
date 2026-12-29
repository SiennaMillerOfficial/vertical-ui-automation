import { test, expect } from '../../fixtures/testFixtures';

const users = require('../../test-data/users.json');

test.describe('Login Smoke Tests', () => {

  test('Verify user can login successfully', async ({
    loginPage,
    dashboardPage
  }) => {

    await loginPage.navigateToLoginPage();

    await loginPage.verifyLoginPageLoaded();

    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );

    await dashboardPage.verifySuccessfulLogin();

    await dashboardPage.verifyCurrentUrl();
  });

  test('Verify login fails with an invalid username', async ({
    loginPage
  }) => {

    await loginPage.navigateToLoginPage();

    await loginPage.login(
      users.invalidUser.username,
      users.invalidUser.password
    );

    await loginPage.verifyErrorMessage('Your username is invalid!');
  });

  test('Verify login fails with a wrong password', async ({
    loginPage
  }) => {

    await loginPage.navigateToLoginPage();

    await loginPage.login(
      users.wrongPasswordUser.username,
      users.wrongPasswordUser.password
    );

    await loginPage.verifyErrorMessage('Your password is invalid!');
  });

});