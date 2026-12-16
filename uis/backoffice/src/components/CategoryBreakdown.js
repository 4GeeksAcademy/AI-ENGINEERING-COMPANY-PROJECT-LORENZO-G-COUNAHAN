import React from 'react';
import './CategoryBreakdown.css';

const CATEGORY_ORDER = [
  'CUSTOMER_COMPLAINT',
  'EQUIPMENT',
  'SUPPLY',
  'FOOD_QUALITY',
  'STAFF',
];

const CATEGORY_LABELS = {
  CUSTOMER_COMPLAINT: 'Queja de Cliente',
  EQUIPMENT: 'Equipo',
  SUPPLY: 'Abastecimiento',
  FOOD_QUALITY: 'Calidad de Alimento',
  STAFF: 'Personal',
};

/**
 * Table displaying incident breakdown by category.
 *
 * @param {Array} categories - Array of {name, count, percentage} objects
 */
const CategoryBreakdown = ({ categories }) => {
  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <div className="category-breakdown">
      <h3>Desglose por Categoría</h3>
      <table>
        <thead>
          <tr>
            <th>Categoría</th>
            <th className="align-right">Cantidad</th>
            <th className="align-right">Porcentaje</th>
          </tr>
        </thead>
        <tbody>
          {CATEGORY_ORDER.map((categoryName) => {
            const categoryData = categories.find((c) => c.name === categoryName);
            if (!categoryData) return null;

            return (
              <tr key={categoryName}>
                <td>{CATEGORY_LABELS[categoryName] || categoryName}</td>
                <td className="align-right">{categoryData.count}</td>
                <td className="align-right">{categoryData.percentage?.toFixed(1)}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default CategoryBreakdown;
