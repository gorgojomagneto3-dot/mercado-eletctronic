# 📱 David Tech - Catálogo de Accesorios

Este es el catálogo online para **David Tech**, especializado en accesorios tecnológicos en Puente Piedra y Lima Norte. Construido con **Astro 5.0**, **TailwindCSS** y **React**.

## 🚀 Inicio rápido

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Correr en desarrollo:**
   ```bash
   npm run dev
   ```

3. **Build para producción:**
   ```bash
   npm run build
   ```

## 📋 Cómo agregar nuevos productos

Todos los productos se gestionan desde un solo archivo central para facilitar la actualización:

1. Abre el archivo `src/data/products.ts`.
2. Agrega un nuevo objeto al array `products` siguiendo esta estructura:

```typescript
{
  id: 'nombre-del-producto-unico',
  name: 'Nombre Comercial',
  category: 'cargadores', // Ver categorías disponibles abajo
  price: 50,
  originalPrice: 70, // Opcional, para mostrar descuento
  description: 'Descripción breve para atraer al cliente.',
  image: '/images/products/foto.webp',
  featured: true,
  tags: ['nuevo', 'popular'], // Opcional: 'nuevo', 'popular', 'oferta'
  stock: true,
  whatsappMessage: 'Mensaje que recibirá David al chat'
}
```

### Categorías disponibles:
- `cargadores`
- `cables`
- `audifonos`
- `powerbanks`
- `smartwatches`
- `accesorios`

## 🎨 Personalización

### Colores y Estilos
Los colores principales están definidos en `tailwind.config.mjs`. Puedes cambiarlos allí y se aplicarán a todo el sitio:
- `primary`: Azul tecnológico
- `secondary`: Verde WhatsApp
- `accent`: Naranja de ofertas

### Imágenes
Coloca las imágenes de tus productos en la carpeta `public/images/products/`. Se recomienda usar formato **WebP** para máxima velocidad de carga.

## 🌐 Despliegue (Hosting)

Este proyecto está optimizado para:
- **Vercel:** Simplemente conecta tu repo de GitHub.
- **Netlify:** Arrastra la carpeta `dist` después de correr `npm run build`.
- **Cloudflare Pages:** Excelente opción gratuita y rápida.

## ⚡ Características incluidas
- ✅ Filtros por categoría en tiempo real.
- ✅ Búsqueda instantánea de productos.
- ✅ Botones de WhatsApp con mensajes personalizados por producto.
- ✅ Diseño 100% responsive (optimizado para celulares).
- ✅ SEO optimizado para Puente Piedra y Lima Norte.
- ✅ Animaciones fluidas con Framer Motion.

---
*Desarrollado con ❤️ para dominar el mercado de Lima Norte.*
