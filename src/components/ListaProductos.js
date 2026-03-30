import React, { useState, useEffect } from 'react';
import ProductoService from '../services/ProductoServices'; // Importamos el archivo

const ListaProductos = () => {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        cargarProductos();
    }, []);

    const cargarProductos = () => {
        ProductoService.getTodos()
            .then(response => {
                // Axios guarda la información en .data
                // Verificamos si response.data es el arreglo que vimos en el navegador
                const datos = response.data;
                console.log("Datos cargados:", datos);
                setProductos(datos);               
            })
            .catch(e => {
                console.error("Error al conectar con el backend:", e);
            });
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h1 style={{ color: '#5D3FD3' }}>Catálogo Perfumería Violeta</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                {productos.map(producto => (
                    <div key={producto.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
                        <h3>{producto.nombre}</h3>
                        <p><strong>Marca:</strong> {producto.marca}</p>
                        <p><strong>Género:</strong> {producto.genero}</p>
                        <p style={{ color: 'green', fontWeight: 'bold' }}>${producto.precio.toLocaleString('es-CO')}</p>
                        <p>Stock: {producto.stock}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ListaProductos;