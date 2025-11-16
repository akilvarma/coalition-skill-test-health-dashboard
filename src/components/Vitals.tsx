import React from 'react';
import type { Patient } from '../types/patient';

interface VitalsProps {
  patient: Patient;
}

export default function Vitals({ patient }: VitalsProps): React.ReactElement {
  const latest = patient.diagnosis_history?.[0];
  if (!latest) return <div className="card">No vitals</div>;
  const cards = [
    {
      title: 'Respiratory Rate',
      value: `${latest.respiratory_rate.value} bpm`,
      level: latest.respiratory_rate.levels,
      bg: '#E8F6FF',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="#1D9BF0"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 5v5.59l3.7 3.7-1.42 1.42L11 14V7h2z"/></svg>
      ),
    },
    {
      title: 'Temperature',
      value: `${latest.temperature.value} °F`,
      level: latest.temperature.levels,
      bg: '#FFEAF1',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="#F43F5E"><path d="M15 14.26V5a3 3 0 10-6 0v9.26A5 5 0 1015 14.26zM12 22a4 4 0 01-2-7.47V5a2 2 0 114 0v9.53A4 4 0 0112 22z"/></svg>
      ),
    },
    {
      title: 'Heart Rate',
      value: `${latest.heart_rate.value} bpm`,
      level: latest.heart_rate.levels,
      bg: '#FFEAF0',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="#EC4899"><path d="M12 21s-6.716-4.686-9.193-7.163a5.5 5.5 0 117.778-7.778L12 5.475l1.415-1.416a5.5 5.5 0 117.778 7.778C18.716 16.314 12 21 12 21z"/></svg>
      ),
    },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
      {cards.map((c) => (
        <div key={c.title} className="card" style={{ background: c.bg }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div>{c.icon}</div>
          </div>
          <div style={{ display: 'grid', gap: 4, marginTop: 8 }}>
            <span className="inner-card-title-18pt">{c.title}</span>
            <span className="card-title-24pt">{c.value}</span>
            <span className="body-secondary-info-14pt">{c.level}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

