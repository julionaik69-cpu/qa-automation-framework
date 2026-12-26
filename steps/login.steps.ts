
import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const { Given, When, Then } = createBdd();

Given('que estoy en la página de inicio de sesión', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
});

When('ingreso el usuario {string}', async ({ page }, username: string) => {
  const loginPage = new LoginPage(page);
  await loginPage.usernameInput.fill(username);
});

When('ingreso la contraseña {string}', async ({ page }, password: string) => {
  const loginPage = new LoginPage(page);
  await loginPage.passwordInput.fill(password);
});

When('presiono el botón de iniciar sesión', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.loginButton.click();
});

Then('debo acceder al catálogo de productos', async ({ page }) => {
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.getByText('Products')).toBeVisible();
});

Then('debo visualizar un mensaje de error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.errorMessage).toBeVisible();
});
