import React from 'react';
import type { Patient } from '../types/patient';

interface SidebarProps {
  patients: Patient[];
  selectedName?: string;
}

export default function Sidebar({ patients, selectedName }: SidebarProps): React.ReactElement {
  return (
    <aside className="card">
      <h2 className="card-title-24pt">Patients</h2>
      <div className="scroll" aria-label="Patients list">
        <div style={{ display: 'grid', gap: 10 }}>
          {patients.map((p) => (
            <div
              key={p.name}
              className={`patient-item ${p.name === selectedName ? 'selected' : ''}`}
            >
              <img className="avatar" alt={p.name} src={p.profile_picture} />
              <div style={{ display: 'grid', gap: 2 }}>
                <p className="body-emphasized-14pt" style={{ margin: 0 }}>{p.name}</p>
                <p className="body-secondary-info-14pt" style={{ margin: 0 }}>
                  {p.gender}, {p.age}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

