import React, { useState } from 'react';
import './IncidentUploader.css';

/**
 * File upload component with drag & drop support.
 *
 * @param {Function} onAnalysisStart - Callback when file is selected and valid
 * @param {Function} onAnalysisError - Callback when validation fails
 * @param {Boolean} loading - Loading state
 */
const IncidentUploader = ({ onAnalysisStart, onAnalysisError, loading }) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file) => {
    if (!file.name.toLowerCase().endsWith('.csv')) {
      onAnalysisError('Solo se permiten ficheros CSV');
      return;
    }

    const MAX_SIZE = 10 * 1024 * 1024; // 10 MB
    if (file.size > MAX_SIZE) {
      onAnalysisError('Fichero demasiado grande (máximo 10 MB)');
      return;
    }

    onAnalysisStart(file);
  };

  return (
    <div className="incident-uploader">
      <div
        className={`drop-zone ${dragActive ? 'active' : ''} ${loading ? 'loading' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {loading ? (
          <div className="spinner">
            <div className="spinner-inner"></div>
            <p>Analizando fichero...</p>
          </div>
        ) : (
          <>
            <svg className="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <p className="main-text">Arrastra tu fichero CSV aquí</p>
            <p className="sub-text">o</p>
            <label htmlFor="file-input" className="file-input-label">
              haz clic para seleccionar
            </label>
            <input
              id="file-input"
              type="file"
              accept=".csv"
              onChange={handleInputChange}
              disabled={loading}
              className="file-input"
            />
          </>
        )}
      </div>
      <p className="file-requirements">
        Máximo: 10 MB • Formato: CSV con 9 columnas
      </p>
    </div>
  );
};

export default IncidentUploader;
