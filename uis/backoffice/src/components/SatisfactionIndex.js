import React from 'react';
import './SatisfactionIndex.css';

const SCORE_LABELS = {
  1: 'Muy insatisfecho',
  2: 'Insatisfecho',
  3: 'Neutral',
  4: 'Satisfecho',
  5: 'Muy satisfecho',
};

/**
 * Component displaying satisfaction metrics for closed cases.
 *
 * @param {Object} satisfaction - Satisfaction metrics object
 *   - total_closed: Total closed cases
 *   - scored_cases: Cases with score
 *   - average_score: Average satisfaction score
 *   - distribution: Object mapping score (1-5) to count
 */
const SatisfactionIndex = ({ satisfaction }) => {
  if (!satisfaction || satisfaction.total_closed === 0) {
    return null;
  }

  const { total_closed, scored_cases, average_score, distribution } = satisfaction;
  const scorePercentage = total_closed > 0 ? ((scored_cases / total_closed) * 100).toFixed(1) : 0;

  return (
    <div className="satisfaction-index">
      <h3>Índice de Satisfacción (Casos Cerrados)</h3>

      <div className="satisfaction-stats">
        <div className="stat-box">
          <div className="stat-value">{total_closed}</div>
          <div className="stat-label">Casos Cerrados</div>
        </div>
        <div className="stat-box">
          <div className="stat-value">{scored_cases}</div>
          <div className="stat-label">Con Puntuación</div>
        </div>
        <div className="stat-box">
          <div className="stat-value">{average_score?.toFixed(2) || 'N/A'}</div>
          <div className="stat-label">Puntuación Promedio</div>
        </div>
      </div>

      {scored_cases > 0 && (
        <>
          <table className="distribution-table">
            <thead>
              <tr>
                <th>Puntuación</th>
                <th>Descripción</th>
                <th className="align-right">Cantidad</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((score) => (
                <tr key={score} className={`score-${score}`}>
                  <td>
                    <span className="score-badge">{score}</span>
                  </td>
                  <td>{SCORE_LABELS[score]}</td>
                  <td className="align-right">{distribution?.[score] || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="satisfaction-chart">
            <div className="chart-label">Distribución Visual</div>
            <div className="bars">
              {[1, 2, 3, 4, 5].map((score) => {
                const count = distribution?.[score] || 0;
                const maxCount = Math.max(...[1, 2, 3, 4, 5].map((s) => distribution?.[s] || 0));
                const percentage = maxCount > 0 ? (count / maxCount) * 100 : 0;

                return (
                  <div key={score} className="bar-container">
                    <div
                      className={`bar bar-${score}`}
                      style={{ height: `${percentage}%` }}
                      title={`${count} casos`}
                    ></div>
                    <div className="bar-label">{score}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SatisfactionIndex;
