/**
 * PUNTO DE ENTRADA DE LA APLICACIÓN (ENTRY POINT): index.js
 * Este archivo es el encargado de iniciar el ciclo de vida de React 
 * y montar la interfaz de la Perfumería Violeta en el navegador.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Importación del componente principal del catálogo

/**
 * INICIALIZACIÓN DEL NODO RAÍZ:
 * 1. document.getElementById('root') busca el contenedor vacío definido en public/index.html.
 * 2. ReactDOM.createRoot crea el "Virtual DOM" (DOM Virtual) de React en ese elemento.
 */
const root = ReactDOM.createRoot(document.getElementById('root'));

/**
 * MÉTODO RENDER:
 * Inyecta el componente <App /> dentro del elemento raíz del navegador.
 * A partir de este momento, React toma el control de lo que el usuario ve.
 */
root.render(
  <App />
);