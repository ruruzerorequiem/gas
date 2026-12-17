# Documento de Cobertura y Evidencia de Testing Frontend
**Asignatura:** Desarrollo Fullstack II (DSY1104)  
**Proyecto:** Distribuidora de Gas El Volcán (Chillán)  
**Herramientas:** Jasmine + Karma (`karma-jasmine`, `karma-chrome-launcher` con `ChromeHeadless`)  

---

## 1. Configuración del Entorno de Pruebas
Las pruebas unitarias del frontend se encuentran configuradas en el directorio `gas-react/`:
- **Archivo de configuración:** `gas-react/karma.conf.cjs`
- **Archivo de especificaciones (tests):** `gas-react/spec/gas.spec.js`
- **Comando de ejecución:**
  ```bash
  cd gas-react
  npm test
  ```
  *(Ejecuta `karma start karma.conf.cjs --single-run` sobre `ChromeHeadless`).*

---

## 2. Casos de Prueba Implementados y Cobertura

| Suite | Caso de Prueba (`it`) | Qué valida | Resultado |
| :--- | :--- | :--- | :--- |
| **Validación de Formularios** | Correos electrónicos | Acepta correos válidos (`cliente@gmail.com`) y rechaza formatos inválidos o vacíos. | ✅ PASS |
| **Validación de Formularios** | Formato RUT chileno (Banco Estado) | Valida RUT con puntos y guion (`18.492.114-K`) o sin puntos (`12345678-9`) y rechaza formatos incompletos. | ✅ PASS |
| **Validación de Formularios** | Teléfono de contacto | Exige exactamente 9 dígitos numéricos para coordinar despacho. | ✅ PASS |
| **Lógica del Carrito** | Cálculo de total múltiple | Suma `precio * cantidad` para múltiples cilindros (`2x 6500 + 1x 12000 = 25000`). | ✅ PASS |
| **Lógica del Carrito** | Carrito vacío | Retorna `0` cuando no hay productos agregados. | ✅ PASS |
| **Lógica del Carrito** | Formato CLP | Formatea montos numéricos a moneda chilena (`CLP`). | ✅ PASS |
| **Manipulación del DOM** | Renderizado de tarjeta de producto | Verifica creación de `<article class="card-producto">`, título, precio y botón habilitado. | ✅ PASS |
| **Manipulación del DOM** | Actualización de contador del carrito | Simula eventos `click` sobre botón y comprueba incremento en `#badge-carrito`. | ✅ PASS |
| **Manipulación del DOM** | Alerta visual de error en formulario | Verifica que `#error-msg` cambie a `display: block` con mensaje claro ante input vacío. | ✅ PASS |

---

## 3. Evidencia de Ejecución Real
Salida obtenida al ejecutar `npm test` en `gas-react`:

```text
> gas-react@0.0.0 test
> karma start karma.conf.cjs --single-run

INFO [karma-server]: Karma v6.4.4 server started at http://localhost:9876/
INFO [launcher]: Starting browser ChromeHeadless
INFO [Chrome Headless 159.0.0.0 (Windows 10)]: Connected on socket ...
Chrome Headless 159.0.0.0 (Windows 10): Executed 9 of 9 SUCCESS (0.018 secs / 0.015 secs)
TOTAL: 9 SUCCESS
```

- **Total de pruebas ejecutadas:** 9
- **Pruebas exitosas:** 9 (100%)
- **Pruebas fallidas:** 0
