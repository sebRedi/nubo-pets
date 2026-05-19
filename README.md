# Nubo Pets Store

Tienda online premium para **Nubo Pets**, con catálogo editable en **Sanity CMS**, carrito sin cuentas y checkout por **WhatsApp**.

La página está pensada para vender por tráfico de Instagram/TikTok, con experiencia mobile-first, diseño responsive, animaciones suaves y catálogo editable sin tocar código.

---

## Stack

- **Next.js + React + TypeScript** para la tienda.
- **Tailwind CSS** para el diseño responsive.
- **Framer Motion** para animaciones.
- **Sanity CMS** para editar catálogo, categorías, imágenes, precios, textos y logo.
- **WhatsApp Checkout** para enviar el carrito completo al número de Nubo Pets.
- **Vercel** para despliegue con HTTPS.

---

## Qué incluye

- Página principal premium y responsive.
- Catálogo real leído desde Sanity, no hardcodeado.
- Categorías iniciales:
  - Ansiedad
  - Mordida
  - Entrenamiento mental
  - Energía
  - Diversión
- Productos editables desde Sanity.
- Logo editable desde Sanity y logo fallback en `public/brand/logo-nubo-pets.png`.
- Carrito guardado en el navegador.
- Checkout sin cuenta.
- Formulario de comprador:
  - nombre,
  - ciudad,
  - dirección,
  - número de contacto.
- Botón de WhatsApp que envía:
  - todos los productos del carrito,
  - cantidades,
  - precios,
  - total aproximado,
  - datos del comprador.
- Panel editable en `/studio`.
- Productos de prueba cargables a Sanity con `npm run seed:sanity`.

---

## Requisitos

Instala antes:

- Node.js 20 o superior.
- Git.
- Una cuenta en GitHub.
- Una cuenta en Sanity.
- Una cuenta en Vercel.

---

## 1. Descomprimir el proyecto

Descomprime el `.zip` y entra a la carpeta:

```bash
cd nubo-pets
```

---

## 2. Instalar dependencias

```bash
npm install
```

---

## 3. Crear proyecto en Sanity

Entra a Sanity, crea un proyecto nuevo llamado, por ejemplo:

```text
Nubo Pets CMS
```

Usa dataset:

```text
production
```

Luego copia el **Project ID**.

---

## 4. Crear token de escritura en Sanity

En el panel de Sanity:

1. Entra al proyecto.
2. Ve a **API**.
3. Crea un token.
4. Tipo de permiso recomendado para cargar datos iniciales: **Editor**.
5. Copia el token.

Ese token solo se usa para ejecutar el seed inicial. No lo subas a GitHub.

---

## 5. Crear archivo `.env.local`

Copia el ejemplo:

```bash
cp .env.example .env.local
```

En Windows PowerShell puedes usar:

```powershell
Copy-Item .env.example .env.local
```

Abre `.env.local` y llena mínimo:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=TU_PROJECT_ID_DE_SANITY
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
SANITY_API_WRITE_TOKEN=TU_TOKEN_DE_SANITY

NEXT_PUBLIC_STORE_NAME=Nubo Pets
NEXT_PUBLIC_WHATSAPP_NUMBER=573054093993
NEXT_PUBLIC_INSTAGRAM_HANDLE=nubopets
NEXT_PUBLIC_TIKTOK_HANDLE=nubopets
NEXT_PUBLIC_BASE_CITY=Bogotá
```

El número `573054093993` queda como WhatsApp temporal. Luego lo puedes cambiar desde Sanity o desde las variables de entorno.

---

## 6. Cargar categorías, logo y productos de prueba a Sanity

Ejecuta:

```bash
npm run seed:sanity
```

Esto crea en Sanity:

- la configuración de tienda,
- las 5 categorías iniciales,
- el logo oficial,
- 5 productos de prueba reales dentro del CMS.

Esos productos no están hardcodeados en la tienda. Vienen desde Sanity.

---

## 7. Correr localmente

```bash
npm run dev
```

Abre:

```text
http://localhost:3000
```

Panel editable:

```text
http://localhost:3000/studio
```

Desde `/studio` puedes cambiar:

- logo,
- WhatsApp,
- Instagram/TikTok,
- textos base,
- categorías,
- productos,
- imágenes,
- precios,
- descripciones,
- disponibilidad.

---

## 8. Configurar CORS en Sanity

Para que el Studio y la tienda puedan usar Sanity correctamente, agrega estos orígenes en Sanity > API > CORS:

```text
http://localhost:3000
```

Cuando tengas la URL de Vercel, agrega también algo como:

```text
https://nubo-pets.vercel.app
```

Activa credenciales si Sanity te lo solicita para Studio.

---

## 9. Probar el flujo completo

1. Entra a la tienda.
2. Filtra por una categoría.
3. Agrega varios productos al carrito.
4. Abre el carrito.
5. Llena nombre, ciudad, dirección y número de contacto.
6. Presiona **Comprar por WhatsApp**.
7. Debe abrirse WhatsApp con el pedido completo.

---

## 10. Subir a GitHub

Crea un repositorio vacío en GitHub, por ejemplo:

```text
nubo-pets-store
```

Luego desde la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Initial Nubo Pets store"
git branch -M main
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```

Ejemplo de URL:

```bash
git remote add origin https://github.com/tu-usuario/nubo-pets-store.git
```

No subas `.env.local`; ya está protegido por `.gitignore`.

---

## 11. Desplegar en Vercel

1. Entra a Vercel.
2. Clic en **Add New Project**.
3. Importa el repositorio de GitHub.
4. Vercel detectará Next.js automáticamente.
5. Agrega estas variables de entorno en Vercel:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=TU_PROJECT_ID_DE_SANITY
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
NEXT_PUBLIC_STORE_NAME=Nubo Pets
NEXT_PUBLIC_WHATSAPP_NUMBER=573054093993
NEXT_PUBLIC_INSTAGRAM_HANDLE=nubopets
NEXT_PUBLIC_TIKTOK_HANDLE=nubopets
NEXT_PUBLIC_BASE_CITY=Bogotá
```

No necesitas poner `SANITY_API_WRITE_TOKEN` en Vercel para que la tienda funcione. Ese token solo fue para cargar datos iniciales.

6. Presiona **Deploy**.

Vercel te dará una URL tipo:

```text
https://nubo-pets-store.vercel.app
```

Luego puedes conectar un dominio propio.

---

## 12. Cambiar el logo en el futuro

Opción recomendada:

1. Entra a `/studio`.
2. Abre **Configuración de tienda**.
3. Cambia el campo **Logo principal**.
4. Publica.

Opción por archivo:

Reemplaza este archivo:

```text
public/brand/logo-nubo-pets.png
```

---

## 13. Cambiar categorías

En `/studio` entra a **Categoría**.

Puedes:

- crear una categoría nueva,
- ocultar una categoría,
- cambiar nombre,
- cambiar descripción,
- cambiar ícono,
- cambiar color,
- cambiar orden.

Luego en cada producto puedes asignar o quitar categorías.

---

## 14. Cambiar productos

En `/studio` entra a **Producto**.

Puedes modificar:

- nombre,
- precio,
- precio anterior,
- descripción corta,
- descripción completa,
- imágenes,
- categorías,
- estado disponible/agostado/próximamente,
- etiquetas,
- recomendado para,
- medidas,
- notas de uso.

---

## 15. Cambiar WhatsApp

La forma más fácil:

1. Entra a `/studio`.
2. Abre **Configuración de tienda**.
3. Cambia **Número de WhatsApp**.
4. Publica.

Usa formato internacional sin `+`:

```text
573001112233
```

---

## 16. Estructura importante

```text
nubo-pets/
├─ public/brand/                 # logo y favicon
├─ sanity/schemaTypes/            # modelos editables de Sanity
├─ scripts/seed-sanity.mjs        # carga datos iniciales reales en Sanity
├─ seed/assets/                   # imágenes usadas por el seed
├─ src/app/                       # páginas Next.js
├─ src/components/                # UI de tienda y carrito
├─ src/lib/                       # tipos, formato, WhatsApp y Sanity
├─ .env.example                   # plantilla de variables
└─ README.md                      # instrucciones
```

---

## Nota sobre autenticación futura

La V1 no pide cuenta. El flujo actual es:

```text
Catálogo → Carrito → Datos del comprador → WhatsApp
```

La estructura queda preparada para agregar después:

- login,
- usuarios,
- historial de pedidos,
- panel de cliente,
- pagos online,
- backend propio si hace falta.

No necesitas rediseñar toda la tienda para agregar eso más adelante.
