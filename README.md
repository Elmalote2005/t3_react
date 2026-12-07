# 🧊 El Paraíso Frío — Helados Artesanales

> 
> **Proyecto Aplicación Web | ADSO**
> Medellín, Colombia

---

## 📋 Descripción del Proyecto

**El Paraíso Frío** es una aplicación web desarrollada para representar y gestionar un emprendimiento de helados artesanales elaborados con ingredientes locales y recetas familiares. La plataforma ha sido construida íntegramente utilizando **Material UI** como sistema de diseño principal, garantizando una interfaz moderna, coherente y completamente responsiva.

El proyecto permite a los visitantes conocer la propuesta de valor del negocio, explorar el catálogo de productos disponibles y acceder a funcionalidades diferenciadas mediante un sistema de autenticación con roles. Está conectado a una base de datos relacional alojada en la nube y desplegado de forma accesible en línea.

---

## 📁 Estructura y Organización

El código fuente se organiza de manera modular para facilitar su mantenimiento y escalabilidad:

- **`src/components/`** — Elementos de interfaz reutilizables en toda la aplicación: barra de navegación, pie de página, página de inicio, formulario de inicio de sesión y paneles de usuario.
- **`src/pages/`** — Páginas principales del sitio: presentación institucional, catálogo de sabores y sección sobre nosotros.
- **`src/context/`** — Gestión del estado global de la aplicación: control de sesiones de usuario y administración de productos y pedidos.
- **`public/`** — Recursos estáticos como imágenes optimizadas en formato WebP, accesibles directamente desde la raíz del sitio.

---

## 🧱 Tecnologías y Diseño

Tabla

| Componente | Descripción |
| --- | --- |
| **React 18** | Estructura base de la interfaz de usuario |
| **Material UI** | Sistema de diseño completo: componentes, estilos, tipografía y paleta de colores implementados exclusivamente desde esta librería |
| **React Router** | Navegación y enrutamiento entre páginas sin recargar la aplicación |
| **Vite** | Entorno de desarrollo y optimización del proyecto para producción |
| **PostgreSQL (Neon)** | Almacenamiento persistente de información |
| **Vercel** | Plataforma de publicación y alojamiento del sitio web |

---

## ✨ Funcionalidades del Sistema

- **Página de Inicio:** Presentación del negocio, productos destacados, razones para elegirnos e información de ubicación y horarios.
- **Catálogo de Sabores:** Visualización completa de la oferta de productos con nombre, descripción y precio. Diseño en cuadrícula que se adapta a cualquier tamaño de pantalla.
- **Sección Sobre Nosotros:** Historia, misión y valores del emprendimiento.
- **Sistema de Autenticación:** Validación de credenciales con verificación de formato de correo electrónico, longitud mínima de contraseña y selección de rol. Mensajes claros ante errores de ingreso.
- **Acceso por Roles:** Los usuarios se dirigen automáticamente al panel correspondiente según su perfil: administración o atención al cliente.
- **Interfaz Unificada:** Todo el diseño visual, botones, tarjetas, formularios y tipografía siguen los estándares de Material UI, garantizando una experiencia uniforme y profesional.
- **Optimización de Recursos:** Imágenes en formato WebP con carga diferida para mejorar la velocidad de navegación.

---

## 📌 Funcionamiento General

La aplicación se ejecuta en el navegador y se comunica con la base de datos para reflejar información actualizada. Al acceder, el usuario encuentra primero la página de presentación. Desde el menú de navegación puede recorrer las distintas secciones públicas. Si cuenta con credenciales, puede iniciar sesión para acceder a funciones exclusivas según su rol. El pie de página y la barra de navegación se mantienen visibles en todo el sitio.

---

## 🙏 Carta de Compromiso

> 
> Reconozco que entregué este proyecto con retraso y que durante el proceso cometí errores que afectaron la calidad y los tiempos de entrega. **Comprendo la gravedad de entregar el trabajo fuera del plazo establecido** y asumo la responsabilidad total de mis acciones.
> 
> 
> Entiendo que el cumplimiento de los tiempos y la confianza que se deposita en mi trabajo son aspectos fundamentales en mi formación académica y profesional. Por ello, estoy completamente dispuesto a realizar las mejoras, correcciones o ajustes que sean necesarios, siguiendo al pie de la letra las instrucciones que me sean indicadas. Revisaré y fortaleceré cada aspecto del proyecto hasta alcanzar los estándares requeridos, y trabajaré con mayor compromiso y puntualidad en las próximas entregas.
> 
> 
> Agradezco la orientación y la oportunidad de mejorar.

---

**Última actualización:** 03 de diciembre de 2026
**Desarrollado por:** Estudiante ADSO — Medellín, Colombia
