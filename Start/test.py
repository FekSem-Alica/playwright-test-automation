# Z knižnice selenium si "importujeme" (načítame) nástroj webdriver
from selenium import webdriver
# Importujeme aj knižnicu time, aby sme mohli na chvíľu pozastaviť beh programu
from selenium.webdriver.common.by import By
import time

print(">>> Hľadáme prvky <<<")
driver = webdriver.Chrome()
driver.get("https://www.google.com")
time.sleep(5)


try:
    # 1. Nájdeme vyhľadávacie pole podľa jeho atribútu 'name'
    search_box = driver.find_element(By.ID, "input")
    print("ÚSPECH: Vyhľadávacie pole nájdené!")


    search_button = driver.find_element(By.ID, "icon")
    print("ÚSPECH: Ikona 'Hľadať' nájdené!")
except Exception as e:
    print(f"CHYBA: Nepodarilo sa nájsť niektorý z prvkov. Chyba: {e}")
