# Documento de Especificación de Requerimientos de Software (ERS)
**Asignatura:** Desarrollo Fullstack II (DSY1104)  
**Institución:** Duoc UC  
**Proyecto:** Distribuidora de Gas El Volcán (Chillán)  
**Versión:** 2.0 (Evaluación Final Transversal)  

---

## 1. Propósito y Alcance del Sistema
El sistema web **Gas El Volcán** tiene como propósito digitalizar la comercialización, gestión de inventario y despacho a domicilio de cilindros de Gas Licuado de Petróleo (GLP) y accesorios en la ciudad de Chillán, Región de Ñuble.

El alcance abarca desde la navegación pública del catálogo de productos y la simulación de pago electrónico (Banco Estado / BE Pass), hasta la administración interna de pedidos, control de stock en tiempo real y gestión de usuarios mediante una arquitectura de **3 microservicios Spring Boot** con bases de datos **MySQL** independientes y un frontend **React 19 + Vite**.

---

## 2. Actores y Roles del Sistema
1. **Cliente (`ROLE_CLIENTE`):** Usuario residencial o comercial que explora el catálogo, arma su carrito de compras, realiza pedidos con pago simulado Banco Estado o efectivo y consulta el estado de sus despachos.
2. **Operadora (`ROLE_OPERADORA`):** Personal de central telefónica/web encargado de recibir pedidos, asignar repartidores y actualizar estados (`EN_CAMINO`, `ENTREGADO`).
3. **Repartidor (`ROLE_REPARTIDOR`):** Chofer en ruta que visualiza sus entregas asignadas y confirma la entrega en domicilio, gatillando el descuento automático de stock.
4. **Administrador (`ROLE_ADMIN`):** Superusuario con control total sobre el catálogo de productos (CRUD completo con imágenes), gestión de usuarios y roles, y eliminación física de registros.

---

## 3. Requerimientos Funcionales (RF)

| Código | Nombre | Descripción | Prioridad |
| :--- | :--- | :--- | :--- |
| **RF-01** | Catálogo Público de Productos | El sistema debe mostrar los cilindros activos (5kg, 11kg, 15kg, 45kg) y accesorios con precio en CLP, descripción, imagen y stock disponible. | Alta |
| **RF-02** | Registro y Autenticación Segura | Los usuarios deben poder registrarse y autenticarse mediante correo/username y contraseña cifrada con BCrypt, recibiendo un token JWT. | Alta |
| **RF-03** | Carrito de Compras y Checkout | El cliente autenticado debe poder agregar productos al carrito, indicar su dirección y sector en Chillán, y confirmar su orden de compra. | Alta |
| **RF-04** | Pasarela de Pago Banco Estado | El cliente debe poder seleccionar pago vía Banco Estado, ingresando RUT, clave de 4 dígitos y desafío BE Pass de 6 dígitos, registrando `pagoRegistrado = true`. | Alta |
| **RF-05** | Trazabilidad de Pedidos | El cliente debe poder consultar sus pedidos realizados y visualizar su estado en tiempo real (`PENDIENTE`, `EN_CAMINO`, `ENTREGADO`, `CANCELADO`). | Alta |
| **RF-06** | Panel de Gestión Logística | La Operadora y el Admin deben poder listar todos los pedidos, editar datos de entrega, asignar repartidor y cambiar estados. | Alta |
| **RF-07** | Descuento Automático de Stock | Al marcar un pedido como `ENTREGADO`, el microservicio de pedidos debe invocar al microservicio de productos para descontar las unidades vendidas. | Alta |
| **RF-08** | CRUD de Productos y Usuarios | El Administrador debe poder crear, editar completamente y eliminar productos y usuarios mediante modales interactivos sin recargar la página. | Media |

---

## 4. Requerimientos No Funcionales (RNF)

| Código | Categoría | Descripción |
| :--- | :--- | :--- |
| **RNF-01** | Seguridad | Autenticación stateless mediante **JWT (HMAC-SHA256)** y contraseñas almacenadas con **BCrypt**. Control de acceso por roles (RBAC) en backend y frontend. |
| **RNF-02** | Arquitectura | Desacoplamiento en 3 microservicios REST independientes (`8081`, `8082`, `8083`) bajo patrón *Database-per-Service* en MySQL 8. |
| **RNF-03** | Usabilidad y Responsividad | Interfaz adaptable a dispositivos móviles y escritorio mediante **Bootstrap 5** y diseño HTML5 semántico. |
| **RNF-04** | Documentación API | Exposición automática de endpoints REST mediante **OpenAPI 3 / Swagger UI** en cada microservicio. |
| **RNF-05** | Calidad y Testing | Cobertura de pruebas unitarias automatizadas en el frontend utilizando **Jasmine y Karma**. |
| **RNF-06** | Disponibilidad | Despliegue en producción sobre instancia **AWS EC2 (Ubuntu 24.04)** con proxy inverso **Nginx** en el puerto 80. |
