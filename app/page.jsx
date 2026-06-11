"use client"

import { useState, useRef } from "react"
import ProductCard from "@/components/ProductCard"
import ProductModal from "@/components/ProductModal"
import { products } from "@/data/products"

export default function Home() {
  const [selected, setSelected] = useState(null)
  const sliderRef = useRef(null)

  const scroll = (dir) => {
    const el = sliderRef.current
    if (!el) return
    const cardWidth = el.querySelector(".card-item")?.offsetWidth + 16 || 280
    el.scrollBy({ left: dir === "left" ? -cardWidth * 2 : cardWidth * 2, behavior: "smooth" })
  }

  return (
    <>
      <div className="flex min-h-screen">

        {/* Sidebar vertical izquierdo */}
        <aside className="hidden md:flex flex-col items-center justify-center w-12 bg-[#B85C38] rounded-r-2xl fixed left-0 top-0 h-full z-10">
          <p
            className="text-[#F2E8DC] text-[11px] tracking-[0.25em] font-medium uppercase"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            SDR Beauty
          </p>
        </aside>

        {/* Contenido principal */}
        <div className="flex-1 md:ml-12 flex flex-col min-h-screen">

          {/* Header */}
          <header className="border-b border-gray-100 bg-white px-8 py-6">
            <div className="max-w-6xl mx-auto flex items-end justify-between">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-gray-400 uppercase mb-1">Colección</p>
                <h1 className="font-serif text-3xl font-semibold text-gray-800">
                  Perfumes Importados
                </h1>
                <p className="text-sm text-[#B85C38] tracking-widest uppercase mt-1 font-medium">
                  SDR Beauty
                </p>
              </div>
              <p className="text-[11px] text-gray-400 text-right hidden sm:block">
                {products.length} fragancias disponibles
              </p>
            </div>
          </header>

          {/* Carrusel */}
          <main className="flex-1 px-8 py-10 max-w-6xl mx-auto w-full">

            <div className="relative">
              {/* Flecha izquierda */}
              <button
                onClick={() => scroll("left")}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:border-[#B85C38] hover:text-[#B85C38] transition-all"
              >
                ←
              </button>

              {/* Track del carrusel */}
              <div
                ref={sliderRef}
                className="flex gap-4 overflow-x-auto scroll-smooth pb-2"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="card-item flex-shrink-0 w-[calc(25%-12px)]"
                    style={{ minWidth: "220px" }}
                  >
                    <ProductCard
                      product={product}
                      onClick={() => setSelected(product)}
                    />
                  </div>
                ))}
              </div>

              {/* Flecha derecha */}
              <button
                onClick={() => scroll("right")}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:border-[#B85C38] hover:text-[#B85C38] transition-all"
              >
                →
              </button>
            </div>

            {/* Indicador */}
            <p className="text-center text-[11px] text-gray-300 mt-8 tracking-wide">
              Deslizá para ver más fragancias
            </p>
          </main>

          {/* Footer */}
          <footer className="border-t border-gray-100 bg-white">
            <div className="max-w-6xl mx-auto px-8 py-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">

                {/* Marca */}
                <div>
                  <div className="inline-block bg-[#B85C38] text-[#F2E8DC] px-4 py-1.5 rounded text-xs tracking-[0.2em] font-medium mb-2">
                    SDR beauty
                  </div>
                  <p className="text-[11px] text-gray-400">Perfumería árabe de autor</p>
                </div>

                {/* Links */}
                <div className="flex flex-col gap-1 text-[12px] text-gray-400">
                  <p className="font-medium text-gray-600 mb-1">Contacto</p>
                  <a
                    href="https://wa.me/5491125531991"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#B85C38] transition-colors flex items-center gap-1"
                  >
                    <span>WhatsApp</span>
                    <span className="text-[#25D366]">●</span>
                  </a>
                  <p>Envíos a todo el país</p>
                </div>

                {/* Info */}
                <div className="flex flex-col gap-1 text-[12px] text-gray-400">
                  <p className="font-medium text-gray-600 mb-1">Fragancias</p>
                  <p>Originales importadas</p>
                  <p>Alta duración y proyección</p>
                  <p>Árabes y europeas</p>
                </div>

              </div>

              <div className="border-t border-gray-100 mt-6 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2">
                <p className="text-[11px] text-gray-300">
                  © {new Date().getFullYear()} SDR Beauty. Todos los derechos reservados.
                </p>
                <p className="text-[11px] text-gray-300">
                  Argentina · Envíos a todo el país
                </p>
              </div>
            </div>
          </footer>

        </div>
      </div>

      {/* Modal */}
      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  )
}
