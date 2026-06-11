# SDR Beauty — Catálogo de Perfumes

Catálogo minimalista con link directo a WhatsApp. Construido con Next.js + Tailwind CSS, listo para Vercel.

---

## Cómo correrlo localmente

```bash
npm install
npm run dev
```

Abrí http://localhost:3000

---

## Cómo agregar o modificar productos

Editá el archivo `data/products.js`. Cada producto tiene esta estructura:

```js
{
  id: 10,                          // número único
  brand: "Marca",
  name: "Nombre del perfume",
  edition: "Edición especial",     // dejá "" si no tiene
  ml: 100,
  type: "Eau de Parfum",
  family: "Familia olfativa",
  notes: ["Nota 1", "Nota 2"],     // array de notas
  price: 18500,                    // en pesos, sin puntos
  image: "nombre-archivo.jpg",     // debe estar en /public/images/
}
```

---

## Cómo agregar imágenes

Poné los archivos `.jpg` o `.png` en la carpeta `/public/images/`.

El nombre del archivo tiene que coincidir exactamente con el campo `image` en `data/products.js`.

Ejemplo: si pusiste `image: "tyrant.jpg"`, el archivo tiene que ser `/public/images/tyrant.jpg`.

---

## Deploy en Vercel

1. Subí el proyecto a GitHub
2. Entrá a vercel.com → New Project → importá el repo
3. Sin configuración extra — Vercel detecta Next.js solo
4. Cada vez que hacés `git push`, el sitio se actualiza automáticamente

---

## Cambiar número de WhatsApp

En `components/ProductCard.jsx`, línea 4:

```js
const WA_NUMBER = "5491125531991"
```

Formato: `549` + código de área sin 0 + número sin 15.

---

## Próximos pasos posibles

- Filtro por familia olfativa
- Página de detalle por perfume
- Panel admin para editar productos sin tocar código
- Integración con Mercado Pago
