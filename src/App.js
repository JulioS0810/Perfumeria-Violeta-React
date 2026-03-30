import React, { useState, useMemo } from 'react';

/**
 * FUENTE DE DATOS: catalogoCompleto
 * Representa la persistencia de datos local (Mock Data).
 * Cada objeto define las propiedades de un perfume para su renderizado dinámico.
 */
const catalogoCompleto = [  
    { id: 1, nombre: "212 Heroes Forever Young", marca: "Carolina Herrera", precio: 299900, genero: "Hombre" },
    { id: 2, nombre: "212 NYC Carolina Herrera", marca: "Carolina Herrera", precio: 229900, genero: "Hombre" },
    { id: 3, nombre: "212 Sexy Carolina Herrera", marca: "Carolina Herrera", precio: 329900, genero: "Hombre" },
    { id: 4, nombre: "212 Vip Rose", marca: "Carolina Herrera", precio: 329900, genero: "Mujer" },
    { id: 5, nombre: "212 vip", marca: "Carolina Herrera", precio: 329900, genero: "Hombre" },
    { id: 6, nombre: "3 am Sean John", marca: "Sean John", precio: 179900, genero: "Hombre" },
    { id: 7, nombre: "9 am Dive Afnan", marca: "Afnan", precio: 149900, genero: "Hombre" },
    { id: 8, nombre: "9 am Pour Femme Afnan", marca: "Afnan", precio: 149900, genero: "Mujer" },
    { id: 9, nombre: "9 pm Afnan", marca: "Afnan", precio: 149900, genero: "Hombre" },
    { id: 10, nombre: "9 pm Pour Femme Afnan", marca: "Afnan", precio: 149900, genero: "Mujer" },
    { id: 11, nombre: "Acqua Di Gio Giorgio Armani", marca: "Giorgio Armani", precio: 279900, genero: "Hombre" },
    { id: 12, nombre: "Acqua Di Gio Profondo Giorgio Armani", marca: "Giorgio Armani", precio: 379900, genero: "Hombre" },
    { id: 13, nombre: "Acqua Di Gio Profumo Giorgio Armani", marca: "Giorgio Armani", precio: 379900, genero: "Hombre" },
    { id: 14, nombre: "Acqua Di Giogia", marca: "Giorgio Armani", precio: 279900, genero: "Mujer" },
    { id: 15, nombre: "Asad Bourbon Lattafa", marca: "Lattafa", precio: 149900, genero: "Hombre" },
    { id: 16, nombre: "Asad Lattafa", marca: "Lattafa", precio: 149900, genero: "Hombre" },
    { id: 17, nombre: "Asad Zanzibar Lattafa", marca: "Lattafa", precio: 149900, genero: "Hombre" },
    { id: 18, nombre: "Bad Boy Carolina Herrera", marca: "Carolina Herrera", precio: 229900, genero: "Hombre" },
    { id: 19, nombre: "Bad Boy Cobalt Elixir Carolina Herrera", marca: "Carolina Herrera", precio: 329900, genero: "Hombre" },
    { id: 20, nombre: "Bad Boy Extreme Carolina Herrera", marca: "Carolina Herrera", precio: 329900, genero: "Hombre" },
    { id: 21, nombre: "Baiser Vole Cartier", marca: "Cartier", precio: 329900, genero: "Mujer" },
    { id: 22, nombre: "Because it´s You Giorgio Armani", marca: "Giorgio Armani", precio: 279900, genero: "Mujer" },
    { id: 23, nombre: "Bitter Peach Tom Ford", marca: "Tom Ford", precio: 599900, genero: "Hombre" },
    { id: 24, nombre: "Black Opium Intense Yves Saint Laurent", marca: "Yves Saint Laurent", precio: 369900, genero: "Mujer" },
    { id: 25, nombre: "Blue Noir Narciso Rodriguez", marca: "Narciso Rodriguez", precio: 289900, genero: "Hombre" },
    { id: 26, nombre: "CH Carolina herrera", marca: "Carolina Herrera", precio: 229900, genero: "Mujer" },
    { id: 27, nombre: "Chance Eau Vive Chanel", marca: "Chanel", precio: 299900, genero: "Mujer" },
    { id: 28, nombre: "Chanel Nº 5 Chanel", marca: "Chanel", precio: 399900, genero: "Mujer" },
    { id: 29, nombre: "Classique Jean Paul Gaultier", marca: "Jean Paul Gaultier", precio: 279900, genero: "Mujer" },
    { id: 30, nombre: "Club de Nuit Intense Armaf", marca: "Armaf", precio: 159900, genero: "Hombre" },
    { id: 31, nombre: "Club de Nuit Maleka Armaf", marca: "Armaf", precio: 159900, genero: "Mujer" },
    { id: 32, nombre: "Club de Nuit Precieux Armaf", marca: "Armaf", precio: 159900, genero: "Hombre" },
    { id: 33, nombre: "Club de Nuit Woman Armaf", marca: "Armaf", precio: 159900, genero: "Mujer" },
    { id: 34, nombre: "Coco Eau de Parfum Chanel", marca: "Chanel", precio: 399900, genero: "Mujer" },
    { id: 35, nombre: "Coco Mademoiselle Chanel", marca: "Chanel", precio: 399900, genero: "Mujer" },
    { id: 36, nombre: "Code Profumo Giorgio Armani", marca: "Giorgio Armani", precio: 379900, genero: "Hombre" },
    { id: 37, nombre: "Costa Azzurra Tom Ford", marca: "Tom Ford", precio: 599900, genero: "Hombre" },
    { id: 38, nombre: "Declaration de Cartier Essence", marca: "Cartier", precio: 329900, genero: "Hombre" },
    { id: 39, nombre: "Declaration de Cartier Parfum", marca: "Cartier", precio: 429900, genero: "Hombre" },
    { id: 40, nombre: "Declaration de Cartier", marca: "Cartier", precio: 329900, genero: "Hombre" },
    { id: 41, nombre: "Delices Cartier", marca: "Cartier", precio: 329900, genero: "Mujer" },
    { id: 42, nombre: "Dior Homme Intense", marca: "Christian Dior", precio: 299900, genero: "Hombre" },
    { id: 43, nombre: "Dior Homme Parfum", marca: "Christian Dior", precio: 399900, genero: "Hombre" },
    { id: 44, nombre: "Dior Homme Sport", marca: "Christian Dior", precio: 299900, genero: "Hombre" },
    { id: 45, nombre: "Dylan Blue Versace", marca: "Versace", precio: 239900, genero: "Hombre" },
    { id: 46, nombre: "Eclaire Lattafa", marca: "Lattafa", precio: 149900, genero: "Mujer" },
    { id: 47, nombre: "Eros Energy Versace", marca: "Versace", precio: 239900, genero: "Hombre" },
    { id: 48, nombre: "Eros Flame Versace", marca: "Versace", precio: 339900, genero: "Hombre" },
    { id: 49, nombre: "Eros Versace", marca: "Versace", precio: 239900, genero: "Hombre" },
    { id: 50, nombre: "Fakhar Rose Lattafa", marca: "Lattafa", precio: 149900, genero: "Mujer" },
    { id: 51, nombre: "Fusion D'Issey Issey Miyake", marca: "Issey Miyake", precio: 199900, genero: "Hombre" },
    { id: 52, nombre: "Good Girl Carolina Herrera", marca: "Carolina Herrera", precio: 329900, genero: "Mujer" },
    { id: 53, nombre: "H24 Hermes", marca: "Hermes", precio: 379900, genero: "Hombre" },
    { id: 54, nombre: "Hawas Black Rasasi", marca: "Rasasi", precio: 179900, genero: "Hombre" },
    { id: 55, nombre: "Hawas Elixir Rasasi", marca: "Rasasi", precio: 179900, genero: "Hombre" },
    { id: 56, nombre: "Hawas Fire Rasasi", marca: "Rasasi", precio: 179900, genero: "Hombre" },
    { id: 57, nombre: "Hawas Ice Rasasi", marca: "Rasasi", precio: 179900, genero: "Hombre" },
    { id: 58, nombre: "Hawas Kobra Rasasi", marca: "Rasasi", precio: 179900, genero: "Hombre" },
    { id: 59, nombre: "Hawas Malibu Rasasi", marca: "Rasasi", precio: 179900, genero: "Hombre" },
    { id: 60, nombre: "Haya Lattafa", marca: "Lattafa", precio: 149900, genero: "Mujer" },
    { id: 61, nombre: "Hypnotic Poison Christian Dior", marca: "Christian Dior", precio: 299900, genero: "Mujer" },
    { id: 62, nombre: "I am King Sean John", marca: "Sean John", precio: 179900, genero: "Hombre" },
    { id: 63, nombre: "Imagination Louis Vuitton", marca: "Louis Vuitton", precio: 399900, genero: "Hombre" },
    { id: 64, nombre: "Issey Miyake Intense", marca: "Issey Miyake", precio: 199900, genero: "Hombre" },
    { id: 65, nombre: "Issey Miyake Sport", marca: "Issey Miyake", precio: 199900, genero: "Hombre" },
    { id: 66, nombre: "Issey Miyake Super Majeure", marca: "Issey Miyake", precio: 199900, genero: "Hombre" },
    { id: 67, nombre: "Joy Christian Dior", marca: "Christian Dior", precio: 399900, genero: "Mujer" },
    { id: 68, nombre: "Khamrah Lattafa", marca: "Lattafa", precio: 149900, genero: "Mujer" },
    { id: 69, nombre: "L'Homme L'intense Yves Saint Laurent", marca: "Yves Saint Laurent", precio: 269900, genero: "Hombre" },
    { id: 70, nombre: "L'Homme Prada L'Eau", marca: "Prada", precio: 259900, genero: "Hombre" },
    { id: 71, nombre: "L'Homme Prada", marca: "Prada", precio: 259900, genero: "Hombre" },
    { id: 72, nombre: "La Belle Jean Paul Gaultier", marca: "Jean Paul Gaultier", precio: 279900, genero: "Mujer" },
    { id: 73, nombre: "La Belle Paradise Garden Jean Paul Gaultier", marca: "Jean Paul Gaultier", precio: 279900, genero: "Mujer" },
    { id: 74, nombre: "La Nuit de L'Homme Yves Saint Laurent", marca: "Yves Saint Laurent", precio: 269900, genero: "Hombre" },
    { id: 75, nombre: "La Panthere Cartier", marca: "Cartier", precio: 329900, genero: "Mujer" },
    { id: 76, nombre: "La Rosa Armaf", marca: "Armaf", precio: 159900, genero: "Mujer" },
    { id: 77, nombre: "Lacoste Blanc Pure", marca: "Lacoste", precio: 189900, genero: "Hombre" },
    { id: 78, nombre: "Lacoste L'Homme Edt", marca: "Lacoste", precio: 189900, genero: "Hombre" },
    { id: 79, nombre: "Lacoste L'Homme Intense", marca: "Lacoste", precio: 189900, genero: "Hombre" },
    { id: 80, nombre: "Lacoste L.12.12 Pour Lui French Panache", marca: "Lacoste", precio: 189900, genero: "Hombre" },
    { id: 81, nombre: "Lacoste L.12.12 Rouge", marca: "Lacoste", precio: 189900, genero: "Hombre" },
    { id: 82, nombre: "Le Baiser Du Dragon Cartier", marca: "Cartier", precio: 429900, genero: "Mujer" },
    { id: 83, nombre: "Le Beau Jean Paul Gaultier", marca: "Jean Paul Gaultier", precio: 279900, genero: "Hombre" },
    { id: 84, nombre: "Le Beau Paradise Garden Jean Paul Gaultier", marca: "Jean Paul Gaultier", precio: 279900, genero: "Hombre" },
    { id: 85, nombre: "Le Femme Armaf", marca: "Armaf", precio: 159900, genero: "Mujer" },
    { id: 86, nombre: "Le Male Le Parfum Jean Paul Gaultier", marca: "Jean Paul Gaultier", precio: 379900, genero: "Hombre" },
    { id: 87, nombre: "Libre L'Absolu Platine Yves Saint Laurent", marca: "Yves Saint Laurent", precio: 369900, genero: "Mujer" },
    { id: 88, nombre: "Lovers Louis Vuitton", marca: "Louis Vuitton", precio: 399900, genero: "Hombre" },
    { id: 89, nombre: "Mayar Cherry Intense Lattafa", marca: "Lattafa", precio: 149900, genero: "Mujer" },
    { id: 90, nombre: "Mayar Lattafa", marca: "Lattafa", precio: 149900, genero: "Mujer" },
    { id: 91, nombre: "Midnight Poison Christian Dior", marca: "Christian Dior", precio: 299900, genero: "Mujer" },
    { id: 92, nombre: "Miss Armaf Chic Armaf", marca: "Armaf", precio: 159900, genero: "Mujer" },
    { id: 93, nombre: "Miss Dior Christian Dior", marca: "Christian Dior", precio: 299900, genero: "Mujer" },
    { id: 94, nombre: "Mon Paris Yves Saint Laurent", marca: "Yves Saint Laurent", precio: 269900, genero: "Mujer" },
    { id: 95, nombre: "Muscat Ormonde Jayne", marca: "Ormonde Jayne", precio: 349900, genero: "Hombre" },
    { id: 96, nombre: "My Way Giorgio Armani", marca: "Giorgio Armani", precio: 279900, genero: "Mujer" },
    { id: 97, nombre: "Nautica Life Energy", marca: "Nautica", precio: 129900, genero: "Hombre" },
    { id: 98, nombre: "Nautica Pure Blue", marca: "Nautica", precio: 129900, genero: "Hombre" },
    { id: 99, nombre: "Nautica Voyage", marca: "Nautica", precio: 129900, genero: "Hombre" },
    { id: 100, nombre: "Nuit Dissey Issey Miyake", marca: "Issey Miyake", precio: 199900, genero: "Hombre" },
    { id: 101, nombre: "Odyssey Candee Armaf", marca: "Armaf", precio: 159900, genero: "Mujer" },
    { id: 102, nombre: "Ombre Leather Tom Ford", marca: "Tom Ford", precio: 599900, genero: "Hombre" },
    { id: 103, nombre: "Ombre Nomade Louis Vuitton", marca: "Louis Vuitton", precio: 549900, genero: "Hombre" },
    { id: 104, nombre: "Ormonde Man Ormonde Jayne", marca: "Ormonde Jayne", precio: 349900, genero: "Hombre" },
    { id: 105, nombre: "Ormonde Woman Ormonde Jayne", marca: "Ormonde Jayne", precio: 349900, genero: "Mujer" },
    { id: 106, nombre: "Pasha de Cartier", marca: "Cartier", precio: 329900, genero: "Hombre" },
    { id: 107, nombre: "Poison Christian Dior", marca: "Christian Dior", precio: 299900, genero: "Mujer" },
    { id: 108, nombre: "Pur Oud Louis Vuitton", marca: "Louis Vuitton", precio: 549900, genero: "Hombre" },
    { id: 109, nombre: "Roma Passione Laura Biagiotti", marca: "Laura Biagiotti", precio: 199900, genero: "Hombre" },
    { id: 110, nombre: "Roma Uomo Laura Biagiotti", marca: "Laura Biagiotti", precio: 199900, genero: "Hombre" },
    { id: 111, nombre: "Romamor Uomo Laura Biagiotti", marca: "Laura Biagiotti", precio: 199900, genero: "Hombre" },
    { id: 112, nombre: "Royal Elixir Ormonde Jayne", marca: "Ormonde Jayne", precio: 349900, genero: "Hombre" },
    { id: 113, nombre: "Santos de Cartier", marca: "Cartier", precio: 329900, genero: "Hombre" },
    { id: 114, nombre: "Sauvage Christian Dior", marca: "Christian Dior", precio: 399900, genero: "Hombre" },
    { id: 115, nombre: "Sauvage Elixir Christian Dior", marca: "Christian Dior", precio: 499900, genero: "Hombre" },
    { id: 116, nombre: "Sauvage Parfum Christian Dior", marca: "Christian Dior", precio: 499900, genero: "Hombre" },
    { id: 117, nombre: "Scandal Absolu Jean Paul Gaultier", marca: "Jean Paul Gaultier", precio: 379900, genero: "Mujer" },
    { id: 118, nombre: "Scandal Jean Paul Gaultier", marca: "Jean Paul Gaultier", precio: 279900, genero: "Mujer" },
    { id: 119, nombre: "Si Girogio Armani", marca: "Giorgio Armani", precio: 279900, genero: "Mujer" },
    { id: 120, nombre: "Sky Di Gioa Giorgio Armani", marca: "Giorgio Armani", precio: 279900, genero: "Mujer" },
    { id: 121, nombre: "Stronger With You Giorgio Armani", marca: "Giorgio Armani", precio: 279900, genero: "Hombre" },
    { id: 122, nombre: "Stronger With You Oud Giorgio Armani", marca: "Giorgio Armani", precio: 379900, genero: "Hombre" },
    { id: 123, nombre: "Terre D'Hermes", marca: "Hermes", precio: 379900, genero: "Hombre" },
    { id: 124, nombre: "Ultra Male Jean Paul Gaultier", marca: "Jean Paul Gaultier", precio: 279900, genero: "Hombre" },
    { id: 125, nombre: "Unforgivable Sean John", marca: "Sean John", precio: 179900, genero: "Hombre" },
    { id: 126, nombre: "Very Good Girl Carolina Herrera", marca: "Carolina Herrera", precio: 229900, genero: "Mujer" },
    { id: 127, nombre: "Vetiveria Ormonde Jayne", marca: "Ormonde Jayne", precio: 349900, genero: "Hombre" },
    { id: 128, nombre: "Voyage D'Hermes", marca: "Hermes", precio: 379900, genero: "Hombre" },
    { id: 129, nombre: "Y Le Parfum Yves Saint Laurent", marca: "Yves Saint Laurent", precio: 369900, genero: "Hombre" },
    { id: 130, nombre: "Y Live Yves Saint Laurent", marca: "Yves Saint Laurent", precio: 269900, genero: "Hombre" },
    { id: 131, nombre: "Yara Lattafa", marca: "Lattafa", precio: 149900, genero: "Mujer" },
    { id: 132, nombre: "Yum Yum Armaf", marca: "Armaf", precio: 159900, genero: "Mujer" }
];

/**
 * COMPONENTE PRINCIPAL: App
 * Encargado de gestionar el estado global de la vista, filtrado y paginación.
 */
function App() {
  
  /* --- HOOKS DE ESTADO (useState) --- */
  
  // paginaActual: Controla la posición del usuario en la lista paginada. Valor inicial: 1.
  const [paginaActual, setPaginaActual] = useState(1);
  
  // filtro: Almacena la categoría de género seleccionada. Valor inicial: "Todos".
  const [filtro, setFiltro] = useState("Todos");
  
  // Constante para definir cuántos productos se renderizan por página.
  const productosPorPagina = 12;

  /* --- HOOK DE MEMORIZACIÓN (useMemo) --- */  
  
  /**
   * useMemo: Ejecuta la lógica de filtrado y segmentación de datos de forma eficiente.
   * Solo se vuelve a calcular si 'filtro' o 'paginaActual' cambian.
   */
  const { productosAMostrar, totalPaginas } = useMemo(() => {
    
    // 1. FILTRADO: Retorna solo los perfumes que coinciden con el género seleccionado.
    const filtrados = catalogoCompleto.filter(p => 
        filtro === "Todos" || p.genero === filtro
    );

    // 2. CÁLCULO DE PÁGINAS: Divide el total de filtrados por la cantidad permitida por página.
    const total = Math.ceil(filtrados.length / productosPorPagina);

    // 3. SEGMENTACIÓN (Paginación): Calcula el índice de inicio basado en la página actual.
    const inicio = (paginaActual - 1) * productosPorPagina;
    
    return {
      // slice extrae una copia de una parte del array filtrado para mostrarla.
      productosAMostrar: filtrados.slice(inicio, inicio + productosPorPagina),
      totalPaginas: total
    };
  }, [filtro, paginaActual]);

  /* --- ESTRUCTURA DE LA INTERFAZ (JSX) --- */
  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', paddingBottom: '40px' }}>
      
      {/* SECCIÓN: Header / Barra de Navegación */}
      <nav className="navbar navbar-dark mb-4 shadow-sm" style={{ backgroundColor: '#6f42c1' }}>
        <div className="container">
            <span className="navbar-brand fw-bold">PERFUMERÍA VIOLETA</span>
        </div>
      </nav>

      <div className="container">
        
        {/* SECCIÓN: Controles de Usuario (Título y Filtro) */}
        <div className="row mb-4 align-items-center">
          <div className="col-6"><h3 className="fw-bold">Catálogo</h3></div>
          <div className="col-6 text-end">
            <select 
                className="form-select w-auto d-inline" 
                value={filtro} 
                onChange={(e) => {
                    setFiltro(e.target.value); 
                    setPaginaActual(1); // Importante: Reiniciar a pág 1 al cambiar filtro.
                }}
            >
              <option value="Todos">Todos los géneros</option>
              <option value="Hombre">Hombre</option>
              <option value="Mujer">Mujer</option>
            </select>
          </div>
        </div>

        {/* SECCIÓN: Grid de Productos */}
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {/* Mapeo del array segmentado para generar las tarjetas (Cards) */}
          {productosAMostrar.map((p) => (
            <div className="col" key={p.id}>
              <div className="card h-100 shadow-sm border-0 text-center p-3" style={{ borderRadius: '15px' }}>
                
                {/* Contenedor de la Imagen */}
                <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img 
                    src={`/imagenes/productos/${p.nombre}.webp`} 
                    alt={p.nombre}
                    loading="lazy" // Atributo para carga diferida y ahorro de recursos.
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                    onError={(e) => { 
                      // Fallback: Si el archivo .webp no existe, muestra un placeholder.
                      if (!e.target.src.includes('placeholder')) {
                        e.target.src = "https://via.placeholder.com/200x200?text=Imagen+No+Encontrada"; 
                      }
                    }}
                  />
                </div>

                {/* Cuerpo de la Tarjeta con Información */}
                <div className="card-body">
                  <small className="text-uppercase text-muted fw-bold" style={{ fontSize: '0.7rem' }}>{p.marca}</small>
                  <h6 className="fw-bold mt-1" style={{ fontSize: '0.95rem', height: '2.5rem', overflow: 'hidden' }}>{p.nombre}</h6>
                  <p className="text-primary fw-bold fs-5 mb-2">
                      ${p.precio.toLocaleString()} {/* Formateo de número con separador de miles */}
                  </p>
                  {/* Badge condicional para el género */}
                  <span className={`badge rounded-pill ${p.genero === "Hombre" ? "bg-primary" : "bg-danger"}`} style={{ padding: '0.5em 1em' }}>
                    {p.genero}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SECCIÓN: Paginación Dinámica */}
        {/* Solo se muestra si hay más de una página disponible */}
        {totalPaginas > 1 && (
          <nav className="mt-5">
            <ul className="pagination justify-content-center">
              {/* Generación dinámica de botones de página basada en totalPaginas */}
              {[...Array(totalPaginas)].map((_, i) => (
                <li key={i} className={`page-item ${paginaActual === i + 1 ? 'active' : ''}`}>
                  <button 
                    className="page-link shadow-none" 
                    onClick={() => { 
                        setPaginaActual(i + 1); 
                        window.scrollTo(0,0); // Regresa el scroll al inicio para comodidad del usuario.
                    }}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}

export default App;