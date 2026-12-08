from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time
import random

def run_register_test():
    print("===========================================")
    print("Iniciando prueba automatizada de Registro...")
    print("===========================================")

    driver = webdriver.Chrome()

    try:
        driver.get("http://localhost:5173/register")
        driver.maximize_window()
        time.sleep(2) # Espera visual

        # Generar correo aleatorio para evitar conflictos de usuario ya existente
        random_num = random.randint(1000, 9999)
        test_email = f"testuser{random_num}@example.com"

        print("1. Llenando campos del formulario de registro...")
        driver.find_element(By.NAME, "nombres").send_keys("Usuario")
        driver.find_element(By.NAME, "apellidos").send_keys("De Prueba")
        driver.find_element(By.NAME, "correo").send_keys(test_email)
        driver.find_element(By.NAME, "telefono").send_keys("5551234567")
        driver.find_element(By.NAME, "codigoPostal").send_keys("12345")
        driver.find_element(By.NAME, "direccion").send_keys("Calle Automatización 123")

        # Contraseña con los requisitos del sistema
        driver.find_element(By.NAME, "contrasena").send_keys("Password123!")
        driver.find_element(By.NAME, "confirmarContrasena").send_keys("Password123!")

        print("2. Enviando formulario...")
        submit_button = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
        submit_button.click()

        # Esperar la alerta de registro exitoso
        WebDriverWait(driver, 5).until(EC.alert_is_present())
        alert = driver.switch_to.alert

        print(f"3. Alerta detectada: '{alert.text}'")
        alert.accept()

        print(f"\n✅ PRUEBA EXITOSA: Registro de {test_email} completado.")

    except Exception as e:
        print(f"\n❌ ERROR EN LA PRUEBA: {e}")
    finally:
        print("\nCerrando el navegador en 3 segundos...")
        time.sleep(3)
        driver.quit()

if __name__ == "__main__":
    run_register_test()
