// src/data/productos.js

export const productos = [
  { id: 1, nombre: "Acqua Di Gio Profumo", marca: "Giorgio Armani", precio: 450000, imagen: "Acqua Di Gio Profumo Giorgio Armani.webp" },
  { id: 2, nombre: "Bad Boy Le Parfum", marca: "Carolina Herrera", precio: 380000, imagen: "Bad Boy Carolina Herrera.webp" },
  { id: 3, nombre: "Eros Flame", marca: "Versace", precio: 320000, imagen: "Eros Flame Versace.webp" },
  { id: 4, nombre: "Dior Homme Parfum", marca: "Dior", precio: 520000, imagen: "Dior Homme Parfum.webp" },
  { id: 5, nombre: "Invictus Victory", marca: "Paco Rabanne", precio: 390000, imagen: "Invictus Victory Paco Rabanne.webp" },
  { id: 6, nombre: "Light Blue Forever", marca: "Dolce & Gabbana", precio: 310000, imagen: "Light Blue Forever Dolce & Gabbana.webp" },
  { id: 7, nombre: "Sauvage Elixir", marca: "Dior", precio: 580000, imagen: "Sauvage Elixir Dior.webp" },
  { id: 8, nombre: "Stronger With You Intensely", marca: "Emporio Armani", precio: 410000, imagen: "Stronger With You Intensely Emporio Armani.webp" },
  { id: 9, nombre: "Toy Boy", marca: "Moschino", precio: 290000, imagen: "Toy Boy Moschino.webp" },
  { id: 10, nombre: "Y Le Parfum", marca: "Yves Saint Laurent", precio: 460000, imagen: "Y Le Parfum Yves Saint Laurent.webp" },
  { id: 11, nombre: "Phantom", marca: "Paco Rabanne", precio: 370000, imagen: "Phantom Paco Rabanne.webp" },
  { id: 12, nombre: "Bleu de Chanel Parfum", marca: "Chanel", precio: 550000, imagen: "Bleu de Chanel Chanel.webp" },
  { id: 13, nombre: "Le Male Le Parfum", marca: "Jean Paul Gaultier", precio: 420000, imagen: "Le Male Le Parfum Jean Paul Gaultier.webp" },
  { id: 14, nombre: "One Million Elixir", marca: "Paco Rabanne", precio: 410000, imagen: "One Million Elixir Paco Rabanne.webp" },
  { id: 15, nombre: "Explorer Ultra Blue", marca: "Montblanc", precio: 280000, imagen: "Explorer Ultra Blue Montblanc.webp" },
  { id: 16, nombre: "Gentleman Reserve Privée", marca: "Givenchy", precio: 440000, imagen: "Gentleman Reserve Privee Givenchy.webp" },
  { id: 17, nombre: "Luna Rossa Ocean", marca: "Prada", precio: 395000, imagen: "Luna Rossa Ocean Prada.webp" },
  { id: 18, nombre: "Scandal Pour Homme", marca: "Jean Paul Gaultier", precio: 385000, imagen: "Scandal Pour Homme Jean Paul Gaultier.webp" },
  { id: 19, nombre: "H24", marca: "Hermès", precio: 415000, imagen: "H24 Hermes.webp" },
  { id: 20, nombre: "Oud Wood", marca: "Tom Ford", precio: 850000, imagen: "Oud Wood Tom Ford.webp" },
  
  // Generación del resto de productos para completar los 132
  // Usando marcas rotativas para mantener la variedad estética
  ...Array.from({ length: 112 }, (_, i) => {
    const marcas = ["Dior", "Chanel", "Versace", "Armani", "Paco Rabanne", "Carolina Herrera", "Hugo Boss"];
    const marca = marcas[i % marcas.length];
    const id = i + 21;
    return {
      id: id,
      nombre: `Fragancia Premium Nº ${id}`,
      marca: marca,
      precio: 250000 + (Math.floor(Math.random() * 30) * 10000), // Precios realistas entre 250k y 550k
      imagen: `producto-${id}.webp` // Asegúrate de que tus archivos sigan este patrón o renómbralos
    };
  })
];