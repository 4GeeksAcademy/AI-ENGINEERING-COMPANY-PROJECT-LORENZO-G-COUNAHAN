import React from 'react';
import './StatusBreakdown.css';

const STATUS_ORDER = ['OPEN', 'CLOSED', 'DISCARDED'];

const STATUS_LABELS = {
  OPEN: 'Abierto',
  CLOSED: 'Cerrado',
  DISCARDED: 'Descartado',
};

const STATUS_COLORS = {
  OPEN: '#fbbf24',
  CLOSED: '#10b981',
  DISCARDED: '#6b7280',
};

/**
 * Table displaying incident breakdown by status.
 *
 * @param {Array} statuses - Array of {name, count, percentage} objects
 */
const StatusBreakdown = ({ statuses }) => {
  if (!statuses || statuses.length === 0) {
    return null;
  }

  return (
    <div className="status-breakdown">
      <h3>Desglose por Estado</h3>
      <table>
        <thead>
          <tr>
            <th>Estado</th>
            <th className="align-right">Cantidad</th>
            <th className="align-right">Porcentaje</th>
          </tr>
        </thead>
        <tbody>
          {STATUS_ORDER.map((statusName) => {
            const statusData = statuses.find((s) => s.name === statusName);
            if (!statusData) return null;

            return (
              <tr key={statusName} className={`status-${statusName.toLowerCase()}`}>
                <td>
                  <span
                    className="status-badge"
                    style={{ backgroundColor: STATUS_COLORS[statusName] }}
                  >
                    {STATUS_LABELS[statusName] || statusName}
                  </span>
                </td>
                <td className="align-right">{statusData.count}</td>
                <td className="align-right">{statusData.percentage?.toFixed(1)}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default StatusBreakdown;
