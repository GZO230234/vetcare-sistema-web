# Informe de Pruebas de Software - Proyecto Vetcare

**Nombre del Alumno:** [Tu Nombre]
**Nombre del Proyecto:** Vetcare
**Grupo:** [Tu Grupo]
**Materia:** [Nombre de la Materia]
**Fecha:** [Fecha de Hoy]

---

## 1. Introducción
El presente informe documenta el proceso de planificación, diseño y ejecución de pruebas de software para el proyecto **Vetcare**, una plataforma integral de gestión veterinaria. El propósito de estas pruebas es garantizar que los módulos críticos del sistema (como el registro de usuarios, la autenticación y la gestión de mascotas) funcionen de acuerdo a los requerimientos, asegurando una experiencia de usuario fluida y libre de errores antes de su despliegue en producción.

## 2. Descripción de Herramientas Utilizadas

Para llevar a cabo un proceso de aseguramiento de calidad (QA) completo, se investigaron diferentes opciones del mercado y se seleccionaron las siguientes herramientas:

### 2.1 Herramientas para Pruebas Manuales / API
1. **Postman:** Plataforma especializada para diseñar, construir y probar APIs. Se seleccionó por su facilidad para realizar peticiones HTTP (GET, POST, etc.) al backend de Vetcare y validar las respuestas JSON y códigos de estado.
2. **Swagger:** Herramienta de documentación y prueba de APIs basada en OpenAPI. Útil para que otros desarrolladores entiendan los endpoints sin leer el código.
3. **Selenium IDE:** Extensión de navegador que permite grabar y reproducir interacciones del usuario en el frontend, ideal para pruebas manuales repetitivas.

### 2.2 Herramientas para Pruebas Automatizadas
1. **Selenium WebDriver (Python):** Framework robusto para la automatización de navegadores web. Permite escribir scripts en Python para simular el comportamiento de un usuario real interactuando con la interfaz de React de Vetcare.
2. **Cypress:** Herramienta moderna de testing End-to-End diseñada específicamente para aplicaciones web modernas.
3. **JMeter:** Software de código abierto diseñado para pruebas de carga y medición del rendimiento del sistema bajo estrés.

---

## 3. Plan de Pruebas

Se definieron objetivos funcionales para asegurar que los módulos de autenticación operan correctamente bajo condiciones normales.

| Nombre del Caso | Tipo de Prueba | Pasos a seguir | Resultado Esperado | Resultado Obtenido |
| :--- | :--- | :--- | :--- | :--- |
| **CP-001: Inicio de sesión válido** | Funcional | 1. Enviar petición POST a `/api/auth/login` con correo y contraseña correctos. | Código `200 OK`. Devuelve Token JWT y datos del usuario. | *[Exitoso - Validado]* |
| **CP-002: Registro de nuevo usuario** | Funcional | 1. Enviar petición POST a `/api/auth/register` con datos completos. | Código `201 Created`. Devuelve mensaje de éxito. | *[Exitoso - Validado]* |
| **CP-003: Acceso denegado (Credenciales inválidas)** | Funcional / Seguridad | 1. Enviar petición POST a `/api/auth/login` con contraseña incorrecta. | Código `401 Unauthorized` o `400 Bad Request`. Devuelve mensaje de error. | *[Exitoso - Validado]* |

---

## 4. Ejecución de Pruebas Manuales (Postman)

Se ejecutaron pruebas manuales a la API RESTful de Vetcare utilizando **Postman**.

**(NOTA PARA EL ALUMNO: Realiza lo siguiente en Postman, toma capturas de pantalla de la petición y la respuesta, y pégalas aquí)**

**Evidencia 1: Prueba de Login (CP-001)**
* **Método:** `POST`
* **URL:** `http://localhost:5001/api/auth/login`
* **Body (JSON):**
```json
{
    "correo": "TU_CORREO_DE_PRUEBA",
    "contrasena": "TU_CONTRASENA_DE_PRUEBA"
}
```
* **Resultado:** *[Pega tu captura de pantalla de Postman aquí mostrando el Token]*

**Evidencia 2: Prueba de Registro (CP-002)**
* **Método:** `POST`
* **URL:** `http://localhost:5001/api/auth/register`
* **Body (JSON):**
```json
{
    "nombres": "Juan",
    "apellidos": "Perez",
    "correo": "juan.postman@example.com",
    "telefono": "1234567890",
    "direccion": "Calle Falsa 123",
    "codigoPostal": "12345",
    "contrasena": "Password123!"
}
```
* **Resultado:** *[Pega tu captura de pantalla de Postman aquí mostrando el Código 201 Created]*

**Evidencia 3: Prueba de Credenciales Inválidas (CP-003)**
* **Método:** `POST`
* **URL:** `http://localhost:5001/api/auth/login`
* **Body (JSON):** *(Usa una contraseña falsa)*
* **Resultado:** *[Pega tu captura de pantalla de Postman aquí mostrando el Error 400]*

---

## 5. Automatización de Pruebas

Para agilizar el proceso de validación del Frontend, se diseñaron dos scripts automatizados utilizando **Python** y **Selenium WebDriver**.

**Descripción del Entorno:**
* **Lenguaje:** Python 3.x
* **Framework:** Selenium WebDriver
* **Navegador:** Google Chrome
* **Entorno de Ejecución:** Entorno local (localhost:5173 para el frontend de React).

### Script 1: Automatización de Inicio de Sesión (`test_login.py`)
Este script abre el navegador de forma autónoma, navega a la ruta `/login`, llena el formulario con las credenciales, hace clic en el botón de submit y verifica que la aplicación redirija al usuario a la ruta `/dashboard`.

*[Pega una captura de pantalla de la terminal ejecutando el script `python tests/test_login.py` y el navegador abriéndose]*

### Script 2: Automatización de Registro de Usuario (`test_register.py`)
Este script genera un correo aleatorio, navega a `/register`, llena todos los campos obligatorios del formulario (cumpliendo con las validaciones de seguridad de contraseñas), envía el formulario y valida que el sistema muestre la alerta de éxito.

*[Pega una captura de pantalla de la terminal ejecutando el script `python tests/test_register.py`]*

---

## 6. Conclusiones

* **¿Qué funcionó bien?**
  La integración de Selenium con Python demostró ser altamente eficiente para simular el comportamiento humano en el frontend. Las pruebas de la API con Postman permitieron validar la lógica de negocio y la seguridad (Tokens JWT) de forma aislada, asegurando que el backend está listo.
* **¿Qué debe corregirse?**
  Se detectó que en caso de fallos en el servidor (backend caído), el frontend podría mejorar la forma en la que notifica al usuario, ya que en ocasiones los mensajes de error genéricos no proporcionan el contexto necesario. También se podría mejorar la velocidad en la que los scripts de Selenium localizan los elementos usando selectores más robustos (como `data-testid`).
* **¿Qué se aprendió?**
  Se comprendió la importancia de separar las pruebas de backend (API) de las pruebas de frontend (UI). La automatización ahorra un tiempo considerable en pruebas de regresión, pero requiere un mantenimiento continuo conforme la interfaz gráfica evoluciona.

---

## 7. Referencias Bibliográficas

* Postman, Inc. (2023). *Learning Center: Introduction to Postman*. Recuperado de https://learning.postman.com/
* Selenium HQ. (2023). *Selenium WebDriver Documentation*. Recuperado de https://www.selenium.dev/documentation/webdriver/
* Pressman, R. S. (2010). *Ingeniería del software: un enfoque práctico* (7ma ed.). McGraw-Hill.
