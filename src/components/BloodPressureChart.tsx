import React, { useMemo } from 'react';
import type { Patient } from '../types/patient';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

interface Props {
  patient: Patient;
}

export default function BloodPressureChart({ patient }: Props): React.ReactElement {
  const history = patient.diagnosis_history.slice().reverse(); // oldest -> newest for labels
  const labels = history.map((d) => `${d.month.slice(0, 3)}, ${d.year}`);

  const data = useMemo(() => {
    return {
      labels,
      datasets: [
        {
          label: 'Systolic',
          data: history.map((d) => d.blood_pressure.systolic.value),
          borderColor: '#C26EB4',
          backgroundColor: 'rgba(194, 110, 180, 0.2)',
          pointBackgroundColor: '#C26EB4',
          pointBorderWidth: 0,
          tension: 0.4,
        },
        {
          label: 'Diastolic',
          data: history.map((d) => d.blood_pressure.diastolic.value),
          borderColor: '#7E6CAB',
          backgroundColor: 'rgba(126, 108, 171, 0.2)',
          pointBackgroundColor: '#7E6CAB',
          pointBorderWidth: 0,
          tension: 0.4,
        },
      ],
    };
  }, [patient]);

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          mode: 'index' as const,
          intersect: false,
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#6B7280' },
        },
        y: {
          grid: { color: '#EEF2F6' },
          ticks: { color: '#6B7280' },
          beginAtZero: false,
        },
      },
      elements: { point: { radius: 4, hoverRadius: 5 } },
    }),
    []
  );

  const latest = patient.diagnosis_history?.[0];

  return (
    <div className="card tall" style={{ display: 'grid', gap: 16 }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h2 className="card-title-24pt" style={{ margin: 0 }}>Blood Pressure</h2>
        <div className="body-secondary-info-14pt">Last 6 months</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: 16, minHeight: 260 }}>
        <div style={{ minHeight: 240 }}>
          <Line data={data} options={options} />
        </div>
        <div className="chart-legend card" style={{ boxShadow: 'none' }}>
          <LegendRow label="Systolic" value={latest?.blood_pressure.systolic.value} dotClass="dot-sys" level={latest?.blood_pressure.systolic.levels} />
          <LegendRow label="Diastolic" value={latest?.blood_pressure.diastolic.value} dotClass="dot-dia" level={latest?.blood_pressure.diastolic.levels} />
        </div>
      </div>
    </div>
  );
}

function LegendRow({
  label,
  value,
  dotClass,
  level,
}: {
  label?: string;
  value?: number;
  dotClass: string;
  level?: string;
}): React.ReactElement {
  return (
    <div className="legend-item">
      <span className={`dot ${dotClass}`} />
      <div style={{ display: 'grid' }}>
        <span className="body-emphasized-14pt">{label}</span>
        <span className="card-title-24pt">{value}</span>
        <span className="body-secondary-info-14pt">{level}</span>
      </div>
    </div>
  );
}

