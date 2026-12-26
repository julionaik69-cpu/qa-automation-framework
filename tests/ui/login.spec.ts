
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Pruebas de autenticación', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('TC-001 - Login exitoso', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('TC-002 - Contraseña incorrecta', async () => {
    await loginPage.login('standard_user', 'incorrecta');

    await expect(loginPage.errorMessage)
      .toContainText('Username and password do not match');
  });

  test('TC-003 - Usuario vacío', async () => {
    await loginPage.login('', 'secret_sauce');

    await expect(loginPage.errorMessage)
      .toContainText('Username is required');
  });

  test('TC-004 - Contraseña vacía', async () => {
    await loginPage.login('standard_user', '');

    await expect(loginPage.errorMessage)
      .toContainText('Password is required');
  });

  test('TC-005 - Usuario bloqueado', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(loginPage.errorMessage)
      .toContainText('locked out');
  });
});
