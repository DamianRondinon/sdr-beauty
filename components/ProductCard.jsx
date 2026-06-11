"use client";

const WA_NUMBER = "5491125531991";

export default function ProductCard({ product, onClick }) {
  const { brand, name, edition, ml, type, family, price, image } = product;

  const formattedPrice = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);

  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-100 rounded-2xl overflow-hidden flex flex-col cursor-pointer hover:border-[#B85C38] hover:shadow-md transition-all duration-200 min-w-0"
    >
      <div className="bg-[#FAF8F5] aspect-square flex items-center justify-center p-5">
        <img
          src={`/images/${image}`}
          alt={`${brand} ${name}`}
          className="w-full h-full object-contain"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }}
        />
        <div className="hidden w-full h-full items-center justify-center text-[#B85C38] text-4xl font-serif opacity-20">
          ✦
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-[10px] tracking-widest text-gray-400 uppercase mb-1">
          {brand}
        </p>
        <h2 className="font-serif text-sm font-semibold text-gray-800 leading-tight">
          {name}
        </h2>
        {edition && (
          <p className="text-[10px] text-[#B85C38] tracking-wide mt-0.5">
            {edition}
          </p>
        )}
        <p className="text-[10px] text-gray-400 mt-1">
          {ml} ml · {type}
        </p>
        <span className="mt-2 self-start text-[10px] bg-[#F2E8DC] text-[#B85C38] px-2 py-0.5 rounded-full tracking-wide">
          {family}
        </span>
        <p className="text-base font-semibold text-gray-800 mt-3">
          {formattedPrice}
        </p>
        <p className="text-[11px] text-[#B85C38] mt-2 font-medium">Ver más →</p>
      </div>
    </div>
  );
}
