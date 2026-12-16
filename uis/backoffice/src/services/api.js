import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

/**
 * Upload and analyze incident CSV file.
 *
 * @param {File} file - CSV file to analyze
 * @returns {Promise<Object>} Analysis response with metrics
 * @throws {Error} HTTP error or validation error
 */
export const uploadAndAnalyze = async (file) => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axios.post('/api/incidents/analyze', formData, {
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  } catch (error) {
    // Handle specific HTTP errors
    if (error.response) {
      const status = error.response.status;
      const detail = error.response.data?.detail || 'Unknown error';

      if (status === 400) {
        throw new Error(`Archivo inválido: ${detail}`);
      } else if (status === 413) {
        throw new Error('Archivo demasiado grande (máximo 10 MB)');
      } else if (status === 415) {
        throw new Error('Solo se permiten ficheros CSV');
      } else if (status === 500) {
        throw new Error(`Error en el servidor: ${detail}`);
      }
    }

    throw error;
  }
};

/**
 * Download analysis results as CSV file.
 *
 * @returns {Promise<Blob>} CSV file blob
 * @throws {Error} HTTP error or if no analysis available
 */
export const downloadResults = async () => {
  try {
    const response = await axios.get('/api/incidents/results/export', {
      baseURL: API_BASE_URL,
      responseType: 'blob',
    });

    return response.data;
  } catch (error) {
    // Handle specific HTTP errors
    if (error.response) {
      const status = error.response.status;

      if (status === 404) {
        throw new Error('No hay análisis disponible. Carga un fichero primero.');
      } else if (status === 500) {
        throw new Error('Error al generar el CSV de exportación');
      }
    }

    throw error;
  }
};

export default {
  uploadAndAnalyze,
  downloadResults,
};
