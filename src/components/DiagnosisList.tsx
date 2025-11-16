import React from 'react';
import type { Patient } from '../types/patient';

interface Props {
  patient: Patient;
}

export default function DiagnosisList({ patient }: Props): React.ReactElement {
  const rows = patient.diagnostic_list || [];
  return (
    <div className="card">
      <h2 className="card-title-24pt">Diagnostic List</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0 }}>
          <thead>
            <tr style={{ textAlign: 'left' }}>
              <th className="body-secondary-info-14pt" style={{ padding: '12px 14px' }}>Problem</th>
              <th className="body-secondary-info-14pt" style={{ padding: '12px 14px' }}>Description</th>
              <th className="body-secondary-info-14pt" style={{ padding: '12px 14px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.name + i} style={{ background: i % 2 ? '#FAFBFC' : '#FFFFFF' }}>
                <td className="body-regular-14" style={{ padding: '14px' }}>{r.name}</td>
                <td className="body-regular-14" style={{ padding: '14px' }}>{r.description}</td>
                <td style={{ padding: '14px' }}>
                  <span className="pill purple">{r.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

