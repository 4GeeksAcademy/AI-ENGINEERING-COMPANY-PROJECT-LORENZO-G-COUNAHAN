import React from 'react';
import useIncidentAnalyzer from '../hooks/useIncidentAnalyzer';
import IncidentUploader from '../components/IncidentUploader';
import AnalysisResults from '../components/AnalysisResults';
import ErrorMessage from '../components/ErrorMessage';
import './IncidentsAnalyzer.css';

/**
 * Main page for incident analysis.
 * Manages the workflow: upload → analyze → results → export.
 */
const IncidentsAnalyzer = () => {
  const { data, loading, error, handleUpload, handleDownload, reset } = useIncidentAnalyzer();

  return (
    <div className="incidents-analyzer-page">
      {/* Header with Brasaland branding */}
      <header className="page-header">
        <div className="header-content container">
          <div className="logo">
            <div className="logo-text">
              <span className="primary">BRASALAND</span>
              <span className="secondary">DIGITAL</span>
            </div>
          </div>
          <div className="header-title">
            <h1>Análisis de Incidencias</h1>
            <p>Carga tu fichero CSV para analizar registros operativos</p>
          </div>
        </div>
      </header>

      <main className="page-main">
        {error && (
          <ErrorMessage
            message={error}
            type="error"
            onDismiss={() => {}}
          />
        )}

        {!data ? (
          <IncidentUploader
            onAnalysisStart={handleUpload}
            onAnalysisError={(errMsg) => {}}
            loading={loading}
          />
        ) : (
          <AnalysisResults
            data={data}
            onNewAnalysis={reset}
            onDownload={handleDownload}
          />
        )}
      </main>

      <footer className="page-footer">
        <div className="footer-content">
          <div className="footer-divider"></div>
          <p>Brasaland Digital — Analizador de Incidencias <span className="text-gold">v1.0</span></p>
        </div>
      </footer>
    </div>
  );
};

export default IncidentsAnalyzer;
