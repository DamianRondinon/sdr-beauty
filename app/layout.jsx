import './globals.css'

export const metadata = {
  title: 'SDR Beauty — Perfumería Árabe',
  description: 'Catálogo de perfumes árabes de autor. Consultá disponibilidad y precios por WhatsApp.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-[#FAF8F5] text-gray-800 antialiased">
        {children}
      </body>
    </html>
  )
}
