# El Paraiso Frio - Proyecto Heladeria Artesanal

## Descripcion del Proyecto

El Paraiso Frio es una aplicacion web desarrollada para la gestion y venta de helados artesanales. El sistema cuenta con dos tipos de usuarios: administradores y clientes, cada uno con funcionalidades especificas. La interfaz ha sido desarrollada utilizando Material UI para ofrecer una experiencia de usuario moderna y responsiva.

## Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/      # Componentes reutilizables
│   │   ├── AdminPanel.jsx
│   │   ├── AppBar.jsx
│   │   ├── ClientPanel.jsx
│   │   ├── Footer.jsx
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   └── OptimizedImage.jsx
│   ├── context/         # Contextos de estado global
│   │   ├── AuthContext.jsx
│   │   └── IceCreamContext.jsx
│   ├── pages/           # Paginas del sitio
│   │   ├── Home.jsx
│   │   ├── Nosotros.jsx
│   │   └── Sabores.jsx
│   ├── App.jsx          # Configuracion de rutas principal
│   └── main.jsx         # Punto de entrada
├── public/              # Archivos estaticos e imagenes
├── index.html
└── package.json
```

## Tecnologias Utilizadas

- **React 18** - Biblioteca principal de interfaz de usuario
- **React Router** - Gestion de navegacion y rutas
- **Material UI** - Componentes de interfaz y estilos
- **Vite** - Herramienta de compilacion y desarrollo
- **Neon PostgreSQL** - Base de datos en la nube (credenciales configuradas de forma segura en variables de entorno)

## Funcionalidades del Sistema

### Usuarios y Acceso

- Dos roles de acceso: **Administrador** y **Cliente**
- Inicio de sesion con validacion de credenciales
- Formulario de registro de nuevos usuarios
- Cierre de sesion
- Rutas protegidas: solo se puede acceder al panel correspondiente tras iniciar sesion

### Panel de Administracion

- Agregar nuevos sabores de helado con nombre, precio y cantidad disponible
- Visualizar el inventario completo de productos
- Ver el precio formateado y las existencias de cada producto

### Panel de Cliente

- Visualizar el catalogo de helados disponibles
- Seleccionar cantidad de productos a comprar
- Agregar productos al pedido
- Eliminar elementos del pedido
- Calcular el total de la compra automaticamente
- Mostrar mensaje cuando no hay productos disponibles ni pedidos realizados

### Paginas Publicas

- **Inicio / Landing** - Presentacion del negocio
- **Sabores** - Catalogo de productos disponibles
- **Sobre Nosotros** - Historia y mision del negocio

## Datos de Prueba

### Administrador

- **Correo:** `admin@elparaisofrio.com`
- **Contrasena:** `admin123`
- **Acceso:** Gestion de inventario y productos

### Cliente

- **Correo:** `cliente@elparaisofrio.com`
- **Contrasena:** `cliente123`
- **Acceso:** Realizar pedidos y ver catalogo

## Notas del Proyecto

- Las credenciales de acceso a la base de datos estan configuradas mediante variables de entorno y no se comparten en el repositorio por seguridad.
- El sistema de registro actualmente muestra un mensaje de confirmacion. La integracion con la base de datos se implementara en proximas actualizaciones.
- Las rutas protegidas redirigen automaticamente a la pagina de inicio si no se ha iniciado sesion o si se intenta acceder a una pagina de un rol diferente.
- El proyecto ha sido desplegado en Vercel para su visualizacion en linea.



### Compromiso del Estudiante

Reconozco que este proyecto fue entregado fuera del plazo establecido y que durante su desarrollo se presentaron errores que pude resolver con dedicacion y apoyo. Comprendo la importancia de cumplir con los tiempos y con los estandares de calidad establecidos. Estoy comprometido a mejorar mis procesos de organizacion y gestion del tiempo, y estoy dispuesto a realizar las correcciones o mejoras que sean necesarias segun las indicaciones del instructor para garantizar los aprendizajes y cumplir con los objetivos de formacion.
