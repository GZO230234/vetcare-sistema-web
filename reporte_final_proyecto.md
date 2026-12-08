# Reporte Final de Desarrollo de Software: Proyecto Vetcare

**Nombre del Alumno:** [Tu Nombre]
**Materia:** [Nombre de la materia]
**Fecha:** [Fecha actual]

---

## 1. Introducción
El presente reporte detalla el ciclo de vida completo del desarrollo del proyecto **Vetcare**, una plataforma web integral orientada a la gestión y administración de clínicas veterinarias. A continuación, se describen las actividades realizadas en cada etapa del ciclo de vida del software, los retos técnicos encontrados, las soluciones implementadas y las lecciones aprendidas.

---

## 2. Etapas del Proceso de Desarrollo

### 2.1 Fase de Análisis y Diseño
Durante esta etapa inicial, se definieron los requerimientos funcionales y no funcionales del sistema. Se estableció que Vetcare necesitaría:
- Un sistema de roles (Cliente, Empleado, Administrador).
- Un módulo de registro y autenticación seguro.
- Gestión de mascotas (límite de 5 por cliente) y expedientes médicos.
- Un sistema de citas integrado con una pasarela de pagos.

**Actividades realizadas:**
- Diseño de la base de datos relacional y creación de los esquemas en PostgreSQL.
- Diseño de la arquitectura **Cliente-Servidor**.
- Selección del stack tecnológico: React.js (Frontend), Node.js y Express (Backend), PostgreSQL (Base de Datos).
- Implementación del patrón de diseño **MVC** (separando rutas, controladores y base de datos en el backend).

### 2.2 Fase de Desarrollo (Codificación)
Se aplicó la metodología ágil **Scrum**, dividiendo el trabajo en Sprints.
- **Backend:** Se construyó una API RESTful. Se integró `bcrypt` para el encriptamiento de contraseñas y `jsonwebtoken` (JWT) para la protección de rutas. Se implementó el envío de correos automatizados usando `Nodemailer`.
- **Frontend:** Se desarrolló una Single Page Application (SPA) con React y Vite. Se crearon componentes modulares para el Dashboard, la vista de Mascotas y el agendamiento de citas.
- Se utilizaron principios de codificación segura, aislando todas las credenciales mediante variables de entorno (`.env`).
- Integración de APIs de terceros, específicamente la **API de PayPal** para el flujo de pago de las consultas.

### 2.3 Fase de Pruebas (QA)
Las pruebas fueron fundamentales para asegurar la estabilidad del sistema.
- **Pruebas de API:** Se utilizó **Postman** para enviar peticiones HTTP y validar que el servidor respondiera correctamente bajo escenarios de éxito y escenarios de error (por ejemplo, credenciales inválidas).
- **Automatización de Interfaz (UI):** Se desarrollaron scripts en **Python** utilizando **Selenium WebDriver** para automatizar el llenado de formularios de registro y login en el navegador, reduciendo el tiempo de pruebas de regresión.

### 2.4 Fase de Liberación y Despliegue (Release)
El control de versiones se llevó a cabo mediante **GitHub** utilizando el flujo de trabajo **Git Flow** (creación de ramas para nuevas características o *features* y resolución de conflictos antes de unirlas a `main`).
El despliegue de la aplicación se planificó para entornos en la nube:
- **Backend:** Desplegado en un servicio de hosting en la nube (como Render), configurando las variables de entorno de producción.
- **Frontend:** Alojado en plataformas como Vercel, conectándose directamente a la URL de la API en producción.
- Se utilizaron herramientas de integración continua nativas de las plataformas en la nube, las cuales detectan automáticamente los *commits* en la rama principal y ejecutan el *build* y despliegue del software.

---

## 3. Problemas Encontrados y Soluciones

Durante el desarrollo de Vetcare se presentaron diversos desafíos técnicos:

1. **Problema con las restricciones de la Base de Datos al actualizar estados:**
   - *Situación:* Al intentar actualizar el estado de una cita o de un pago mediante PayPal, la base de datos rechazaba la operación por restricciones de los tipos `ENUM` creados en PostgreSQL.
   - *Solución:* Se identificó el problema mediante logs del backend, se ejecutaron scripts (`ALTER TYPE`) para actualizar las definiciones de los `ENUM` directamente en la base de datos y se ajustó la lógica del controlador para enviar los valores exactos esperados.

2. **Pérdida de reactividad en los componentes de React:**
   - *Situación:* Al agregar una nueva mascota o registrar un usuario, la interfaz (Frontend) no reflejaba los cambios inmediatamente hasta que se recargaba la página.
   - *Solución:* Se corrigió el manejo del estado local en React, asegurando que después de recibir un código `201 Created` desde la API, el nuevo objeto se añadiera al arreglo del estado (`setMascotas(prev => [...prev, nuevaMascota])`).

3. **Choque de puertos y ejecución de scripts:**
   - *Situación:* Durante las pruebas locales, la terminal a veces arrojaba errores de variables de entorno o parecía bloquearse (como el puerto 5000 ocupado por Docker u otros procesos).
   - *Solución:* Se aprendió a depurar procesos de Node.js, identificar puertos ocupados y reconfigurar el puerto de la aplicación mediante el archivo `.env` (cambiando al puerto 5001) para restaurar la operatividad.

---

## 4. Lecciones Aprendidas y Sugerencias Futuras

**Lecciones Aprendidas:**
- **Importancia de desacoplar servicios:** Separar el Frontend del Backend demostró ser sumamente ventajoso. Permitió realizar pruebas independientes con Postman antes de tener la interfaz visual terminada.
- **Seguridad desde el diseño:** La implementación de JWT y variables de entorno demostró que la seguridad no es un paso final, sino un requisito desde las primeras líneas de código.
- **Automatización del QA:** Las pruebas manuales son propensas a errores humanos; el haber implementado Selenium para simular interacciones de usuarios redujo la incertidumbre al hacer cambios en el código.

**Sugerencias para futuras versiones:**
1. **Migración a TypeScript:** Para reducir errores de tipo en tiempo de ejecución tanto en el frontend como en el backend.
2. **Implementación de WebSockets:** Agregar notificaciones en tiempo real con `Socket.io` para que el personal de la clínica reciba alertas inmediatas cuando un cliente agenda una cita o realiza un pago por PayPal.
3. **Mayor cobertura de pruebas unitarias:** Implementar herramientas como Jest o Mocha para validar funciones y cálculos específicos a nivel de código interno, complementando las pruebas End-to-End existentes.
