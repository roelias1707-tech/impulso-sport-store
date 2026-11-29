# Impulso Sport Store

E-commerce de indumentaria y equipamiento deportivo construido con **React 19** y **Vite**. Actualmente se encuentra en su etapa de estructura inicial y configuración base.

## Tecnologías
- React 19
- Vite
- JavaScript (ES6+)
- Git y GitHub

## Estructura del proyecto
- `index.html`: plantilla base de la aplicación.
- `src/App.jsx`: componente principal de la tienda.
- `src/index.css`: estilos base del proyecto.
- `src/components/`: carpeta destinada a los componentes de la interfaz.

## Instalación y ejecución
1. Instalar dependencias:
   ```bash
   npm install

## Componentes principales (Pre-entrega 2)
**Navbar (`src/components/Navbar.jsx`):** barra de navegación con el nombre de la tienda (**Impulso Sport Store**), categorías de productos (`Indumentaria`, `Zapatillas`, `Accesorios`, `Entrenamiento`) e integración de `CartWidget`.
**CartWidget (`src/components/CartWidget.jsx`):** componente del carrito de compras con ícono y contador de ítems.
**ItemListContainer (`src/components/ItemListContainer.jsx`):** contenedor principal que recibe el mensaje de bienvenida (`greeting`) por `props` y lo muestra centrado en pantalla.