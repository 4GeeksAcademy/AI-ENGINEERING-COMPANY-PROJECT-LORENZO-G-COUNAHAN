import React from 'react';
import InvalidRecordsTable from './InvalidRecordsTable';
import CategoryBreakdown from './CategoryBreakdown';
import StatusBreakdown from './StatusBreakdown';
import SatisfactionIndex from './SatisfactionIndex';
import './AnalysisResults.css';

/**
 * Component displaying analysis results.
 *
 * @param {Object} data - Analysis response data
 * @param {Function} onNewAnalysis - Callback for "New Analysis" button
 * @param {Function} onDownload - Callback for "Download" button
 */
const AnalysisResults = ({ data, onNewAnalysis, onDownload }) => {
  if (!data) return null;

  const { summary, invalid_breakdown, metrics } = data;
  const { total_records, valid_records, invalid_records } = summary;
  const { by_category, by_status, satisfaction } = metrics;

  // Prepare category data
  const categoryData = Object.entries(by_category || {}).map(([name, count]) => ({
    name,
    count,
    percentage: total_records > 0 ? (count / total_records) * 100 : 0,
  }));

  // Prepare status data
  const statusData = Object.entries(by_status || {}).map(([name, count]) => ({
    name,
    count,
    percentage: valid_records > 0 ? (count / valid_records) * 100 : 0,
  }));

  return (
    <div className="analysis-results">
      <div className="summary-section">
        <h2>Resumen del Análisis</h2>
        <div className="summary-cards">
          <div className="summary-card">
            <div className="card-value">{total_records}</div>
            <div className="card-label">Total de Registros</div>
          </div>
          <div className="summary-card success">
            <div className="card-value">{valid_records}</div>
            <div className="card-label">Registros Válidos</div>
          </div>
          <div className="summary-card warning" style={{ display: invalid_records > 0 ? 'block' : 'none' }}>
            <div className="card-value">{invalid_records}</div>
            <div className="card-label">Registros Inválidos</div>
          </div>
        </div>

        {invalid_records > 0 && (
          <div className="warning-banner">
            ⚠️ Se encontraron {invalid_records} registros inválidos. Ver detalles abajo.
          </div>
        )}
      </div>

      {invalid_breakdown && Object.keys(invalid_breakdown).length > 0 && (
        <InvalidRecordsTable invalidBreakdown={invalid_breakdown} />
      )}

      <CategoryBreakdown categories={categoryData} />

      <StatusBreakdown statuses={statusData} />

      {by_status && by_status.CLOSED > 0 && (
        <SatisfactionIndex satisfaction={satisfaction} />
      )}

      <div className="actions-section">
        <button className="btn btn-primary" onClick={onNewAnalysis}>
          Nuevo Análisis
        </button>
        <button className="btn btn-secondary" onClick={onDownload}>
          Descargar Resultados (CSV)
        </button>
      </div>
    </div>
  );
};

export default AnalysisResults;
