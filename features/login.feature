
Feature: Autenticación de usuarios

  Scenario: Inicio de sesión exitoso
    Given que estoy en la página de inicio de sesión
    When ingreso el usuario "standard_user"
    And ingreso la contraseña "secret_sauce"
    And presiono el botón de iniciar sesión
    Then debo acceder al catálogo de productos

  Scenario: Inicio de sesión con contraseña incorrecta
    Given que estoy en la página de inicio de sesión
    When ingreso el usuario "standard_user"
    And ingreso la contraseña "incorrecta"
    And presiono el botón de iniciar sesión
    Then debo visualizar un mensaje de error
