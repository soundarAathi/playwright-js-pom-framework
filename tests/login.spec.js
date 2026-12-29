const { test, expect } = require('../fixtures/test-fixtures');
const { credentials } = require('../utils/test-data');

test.describe('Login scenarios @smoke', () => {
  test.beforeEach(async ({ loginPage }) => loginPage.open());
  test('should login with valid credentials', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(credentials.valid.username, credentials.valid.password);
    await expect(inventoryPage.page).toHaveURL(/inventory\.html$/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });
  test('should show an error for invalid credentials', async ({ loginPage }) => {
    await loginPage.login(credentials.invalid.username, credentials.invalid.password);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });
  test('should show an error for a locked-out user', async ({ loginPage }) => {
    await loginPage.login(credentials.lockedOut.username, credentials.lockedOut.password);
    await expect(loginPage.errorMessage).toContainText('locked out');
  });
  test('should require a username', async ({ loginPage }) => {
    await loginPage.login('', credentials.valid.password);
    await expect(loginPage.errorMessage).toContainText('Username is required');
  });
});
