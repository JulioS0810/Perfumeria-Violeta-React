import axios from 'axios';

// Esta es la puerta de entrada a tu proyecto de Java
const API_URL = "http://localhost:8080/api/productos";

class ProductoService {
    // Trae todos los perfumes de MySQL
    getTodos() {
        return axios.get(API_URL);
    }

    // Busca por nombre (para tu barra de búsqueda)
    buscarPorNombre(nombre) {
        return axios.get(`${API_URL}/buscar?nombre=${nombre}`);
    }

    // Filtra por género (Hombre, Mujer, Unisex)
    filtrarPorGenero(genero) {
        return axios.get(`${API_URL}/genero/${genero}`);
    }
}

export default new ProductoService();