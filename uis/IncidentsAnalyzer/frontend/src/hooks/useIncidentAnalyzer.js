import { useState } from 'react';
import { uploadAndAnalyze, downloadResults } from '../services/api';

/**
 * Custom hook for managing incident analysis workflow.
 *
 * @returns {Object} Hook state and functions:
 *   - data: Analysis results or null
 *   - loading: Boolean indicating if request is in progress
 *   - error: Error message or null
 *   - handleUpload: Function to upload and analyze file
 *   - handleDownload: Function to download CSV results
 *   - reset: Function to clear all state
 */
export const useIncidentAnalyzer = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Validate file and upload for analysis.
   *
   * @param {File} file - File to upload
   */
  const handleUpload = async (file) => {
    // Clear previous errors
    setError(null);

    // Validate file extension
    if (!file.name.toLowerCase().endsWith('.csv')) {
      setError('Solo se permiten ficheros CSV');
      return;
    }

    // Validate file size (10 MB = 10 * 1024 * 1024 bytes)
    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setError('Fichero demasiado grande (máximo 10 MB)');
      return;
    }

    // Upload and analyze
    setLoading(true);
    try {
      const result = await uploadAndAnalyze(file);
      setData(result);
    } catch (err) {
      setError(err.message || 'Error durante el análisis');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Download analysis results as CSV.
   */
  const handleDownload = async () => {
    setError(null);
    setLoading(true);

    try {
      const blob = await downloadResults();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'incidents_analysis_results.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.message || 'Error al descargar los resultados');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Reset all state.
   */
  const reset = () => {
    setData(null);
    setError(null);
    setLoading(false);
  };

  return {
    data,
    loading,
    error,
    handleUpload,
    handleDownload,
    reset,
  };
};

export default useIncidentAnalyzer;
