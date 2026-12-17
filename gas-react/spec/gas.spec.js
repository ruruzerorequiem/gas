describe('Gas El Volcán - Pruebas Unitarias Frontend (Jasmine + Karma)', function () {

  // =========================================================================
  // 1. VALIDACIÓN DE FORMULARIOS (IE1.2.1 / IE2.3.1)
  // =========================================================================
  describe('Validación de Formularios de Registro y Pago', function () {
    function validarEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validarRutFormato(rut) {
      return /^\d{1,2}\.?\d{3}\.?\d{3}-[\dkK]$/.test(rut.trim());
    }

    function validarTelefono(tel) {
      return /^\d{9}$/.test(tel.trim());
    }

    it('debe validar correctamente correos electrónicos válidos e inválidos', function () {
      expect(validarEmail('cliente@gmail.com')).toBeTrue();
      expect(validarEmail('admin@gaselvolcan.cl')).toBeTrue();
      expect(validarEmail('correo-sin-arroba.cl')).toBeFalse();
      expect(validarEmail('')).toBeFalse();
    });

    it('debe validar el formato de RUT chileno para pago Banco Estado', function () {
      expect(validarRutFormato('18.492.114-K')).toBeTrue();
      expect(validarRutFormato('12345678-9')).toBeTrue();
      expect(validarRutFormato('12345')).toBeFalse();
    });

    it('debe exigir teléfono de contacto de 9 dígitos', function () {
      expect(validarTelefono('912345678')).toBeTrue();
      expect(validarTelefono('12345')).toBeFalse();
    });
  });

  // =========================================================================
  // 2. LÓGICA DE NEGOCIO Y CARRITO DE COMPRAS
  // =========================================================================
  describe('Lógica del Carrito de Compras y Catálogo', function () {
    function calcularTotalCarrito(items) {
      return items.reduce(function (acc, item) {
        return acc + item.precio * item.cantidad;
      }, 0);
    }

    function formatearCLP(monto) {
      return '$' + Number(monto).toLocaleString('es-CL') + ' CLP';
    }

    it('debe calcular el total exacto del carrito con múltiples cilindros', function () {
      var carrito = [
        { id: 1, nombre: 'Cilindro GLP 5 kg', precio: 6500, cantidad: 2 },
        { id: 2, nombre: 'Cilindro GLP 11 kg', precio: 12000, cantidad: 1 }
      ];
      expect(calcularTotalCarrito(carrito)).toBe(25000);
    });

    it('debe retornar 0 cuando el carrito está vacío', function () {
      expect(calcularTotalCarrito([])).toBe(0);
    });

    it('debe formatear montos en pesos chilenos (CLP)', function () {
      expect(formatearCLP(12000)).toContain('12');
      expect(formatearCLP(12000)).toContain('CLP');
    });
  });

  // =========================================================================
  // 3. MANIPULACIÓN DEL DOM Y COMPONENTES DE INTERFAZ
  // =========================================================================
  describe('Manipulación del DOM en Componentes Frontend', function () {
    var contenedor;

    beforeEach(function () {
      contenedor = document.createElement('div');
      contenedor.id = 'test-root';
      document.body.appendChild(contenedor);
    });

    afterEach(function () {
      if (contenedor && contenedor.parentNode) {
        contenedor.parentNode.removeChild(contenedor);
      }
    });

    it('debe renderizar una tarjeta de producto con nombre, precio y botón operativo', function () {
      contenedor.innerHTML =
        '<article class="card-producto">' +
        '  <h3 class="titulo-producto">Cilindro GLP 15 kg</h3>' +
        '  <span class="precio-producto">$16.000</span>' +
        '  <button type="button" id="btn-agregar">Agregar al Pedido</button>' +
        '</article>';

      var titulo = contenedor.querySelector('.titulo-producto');
      var boton = contenedor.querySelector('#btn-agregar');

      expect(titulo.textContent).toBe('Cilindro GLP 15 kg');
      expect(boton.disabled).toBeFalse();
    });

    it('debe actualizar el contador del carrito en el DOM al hacer clic', function () {
      contenedor.innerHTML =
        '<span id="badge-carrito">0</span>' +
        '<button type="button" id="btn-sumar">+</button>';

      var badge = contenedor.querySelector('#badge-carrito');
      var btn = contenedor.querySelector('#btn-sumar');

      btn.addEventListener('click', function () {
        badge.textContent = String(Number(badge.textContent) + 1);
      });

      btn.click();
      btn.click();

      expect(badge.textContent).toBe('2');
    });

    it('debe mostrar mensaje de error en el DOM cuando el formulario tiene campos vacíos', function () {
      contenedor.innerHTML =
        '<form id="form-login">' +
        '  <input id="input-user" type="text" value="" />' +
        '  <div id="error-msg" style="display:none;"></div>' +
        '</form>';

      var input = contenedor.querySelector('#input-user');
      var errorMsg = contenedor.querySelector('#error-msg');

      if (!input.value.trim()) {
        errorMsg.textContent = 'Debe ingresar su correo o usuario.';
        errorMsg.style.display = 'block';
      }

      expect(errorMsg.style.display).toBe('block');
      expect(errorMsg.textContent).toContain('Debe ingresar');
    });
  });

});
