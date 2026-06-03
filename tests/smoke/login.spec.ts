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

});