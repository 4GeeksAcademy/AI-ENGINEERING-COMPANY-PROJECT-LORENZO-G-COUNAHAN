import React from 'react';
import './InvalidRecordsTable.css';

const ERROR_LABELS = {
  missing_location_id: 'ID de ubicación faltante',
  invalid_category: 'Categoría inválida',
  empty_description: 'Descripción vacía',
  missing_reporter_id: 'ID de reportero faltante',
  closed_no_score: 'Caso cerrado sin puntuación',
  score_out_of_range: 'Puntuación fuera de rango',
};

/**
 * Table displaying invalid records breakdown.
 *
 * @param {Object} invalidBreakdown - Map of error type to count
 */
const InvalidRecordsTable = ({ invalidBreakdown }) => {
  if (!invalidBreakdown || Object.keys(invalidBreakdown).length === 0) {
    return null;
  }

  return (
    <div className="invalid-records-table">
      <h3>Registros Inválidos</h3>
      <table>
        <thead>
          <tr>
            <th>Tipo de Error</th>
            <th className="align-right">Cantidad</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(invalidBreakdown).map(([errorCode, count]) => (
            <tr key={errorCode}>
              <td>{ERROR_LABELS[errorCode] || errorCode}</td>
              <td className="align-right">{count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InvalidRecordsTable;
