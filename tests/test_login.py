import os
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

def run_login_test():
    test_email = os.getenv("VETCARE_TEST_EMAIL")
    test_password = os.getenv("VETCARE_TEST_PASSWORD")
    if not test_email or not test_password:
        raise RuntimeError(
            "Define VETCARE_TEST_EMAIL y VETCARE_TEST_PASSWORD para ejecutar esta prueba."
        )

    print("=========================================")
    print("Iniciando prueba automatizada de Login...")
    print("=========================================")

    # Asegúrate de tener instalado el webdriver de Chrome o Edge
    # Puedes instalarlo con: pip install selenium webdriver-manager
    driver = webdriver.Chrome()

    try:
        # Navegar a la página de login (Asegúrate de que React esté corriendo en el puerto 5173)
        driver.get("http://localhost:5173/login")
        driver.maximize_window()
        time.sleep(2) # Espera visual

        # Localizar los elementos del formulario
        email_input = driver.find_element(By.CSS_SELECTOR, "input[type='email']")
        password_input = driver.find_element(By.CSS_SELECTOR, "input[type='password']")
        submit_button = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")

        print("1. Llenando correo electrónico...")
        email_input.send_keys(test_email)

        print("2. Llenando contraseña...")
        password_input.send_keys(test_password)

        print("3. Haciendo clic en Iniciar Sesión...")
        submit_button.click()

        # Esperar a que la URL cambie al dashboard (hasta 5 segundos)
        WebDriverWait(driver, 5).until(
            EC.url_contains("/dashboard")
        )

        print("\n✅ PRUEBA EXITOSA: Redirección al Dashboard completada.")

    except Exception as e:
        print(f"\n❌ ERROR EN LA PRUEBA: {e}")
        print("Asegúrate de que el backend y frontend estén corriendo, y que las credenciales sean válidas.")
    finally:
        print("\nCerrando el navegador en 3 segundos...")
        time.sleep(3)
        driver.quit()

if __name__ == "__main__":
    run_login_test()
