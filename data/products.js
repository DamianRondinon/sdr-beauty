// ─────────────────────────────────────────────
//  PRODUCTOS — editá acá para agregar o cambiar
//
//  Campos:
//   id        → identificador único (no repetir)
//   brand     → marca del fabricante
//   name      → nombre del perfume
//   edition   → edición especial (opcional, puede ser "")
//   ml        → contenido en ml
//   type      → tipo (Eau de Parfum, etc.)
//   family    → familia olfativa
//   notes     → notas destacadas (array)
//   price     → precio en pesos (número sin puntos)
//   image     → nombre del archivo en /public/images/
//
//  Para agregar un perfume: copiá un objeto y pegalo al final del array.
// ─────────────────────────────────────────────

export const products = [
  {
    id: 1,
    brand: "Armaf Odyssey",
    name: "Tyrant",
    edition: "Special Edition",
    ml: 100,
    type: "Eau de Parfum",
    family: "Amaderada Especiada",
    notes: ["Bergamota", "Pimienta", "Lavanda", "Vetiver", "Pachulí", "Ámbar"],
    price: 18500,
    image: "tyrant.jpg",
  },
  {
    id: 2,
    brand: "Al Haramain",
    name: "Amber Oud",
    edition: "Gold Edition",
    ml: 60,
    type: "Eau de Parfum",
    family: "Ámbar Amaderada",
    notes: ["Bergamota", "Melón", "Vainilla", "Almízcle", "Maderas Ambaradas"],
    price: 22000,
    image: "amber-oud.jpg",
  },
  {
    id: 3,
    brand: "Lattafa",
    name: "Badee Al Oud",
    edition: "Honor & Glory",
    ml: 100,
    type: "Eau de Parfum",
    family: "Oud Amaderado",
    notes: ["Oud", "Sándalo", "Rosas", "Almizcle"],
    price: 17500,
    image: "badee-al-oud.jpg",
  },
  {
    id: 4,
    brand: "Lattafa",
    name: "Khamrah Qahwa",
    edition: "",
    ml: 100,
    type: "Eau de Parfum",
    family: "Ámbar Especiada Gourmand",
    notes: ["Canela", "Cardamomo", "Jengibre", "Café", "Vainilla", "Benjuí"],
    price: 20000,
    image: "khamrah-qahwa.jpg",
  },
  {
    id: 5,
    brand: "French Avenue",
    name: "Vulcan Feu",
    edition: "",
    ml: 100,
    type: "Eau de Parfum",
    family: "Amaderada Especiada",
    notes: ["Bergamota", "Pimienta Rosa", "Azafrán", "Incienso", "Ámbar", "Vetiver"],
    price: 19000,
    image: "vulcan-feu.jpg",
  },
  {
    id: 6,
    brand: "French Avenue",
    name: "Vulcan Sable",
    edition: "",
    ml: 100,
    type: "Eau de Parfum",
    family: "Amaderada Especiada",
    notes: ["Bergamota", "Pimienta Rosa", "Azafrán", "Incienso", "Ámbar", "Vetiver"],
    price: 19000,
    image: "vulcan-sable.jpg",
  },
  {
    id: 7,
    brand: "Armaf",
    name: "Club de Nuit Woman",
    edition: "",
    ml: 105,
    type: "Eau de Parfum",
    family: "Floral Amaderada",
    notes: ["Rosa", "Jazmín", "Frutas Rojas", "Almizcle", "Vainilla"],
    price: 16500,
    image: "club-de-nuit-woman.jpg",
  },
  {
    id: 8,
    brand: "Lattafa",
    name: "Asad",
    edition: "",
    ml: 100,
    type: "Eau de Parfum",
    family: "Amaderada Especiada",
    notes: ["Bergamota", "Cardamomo", "Oud", "Sándalo", "Vainilla", "Almizcle"],
    price: 18000,
    image: "asad.jpg",
  },
  {
    id: 9,
    brand: "Lattafa",
    name: "Yara Candy",
    edition: "",
    ml: 100,
    type: "Eau de Parfum",
    family: "Floral Frutal Dulce",
    notes: ["Fresa", "Vainilla", "Flores Blancas", "Almizcle"],
    price: 15500,
    image: "yara-candy.jpg",
  },
]
