import React from 'react';
import { useEffect, useState } from 'react';
import { usePatientData } from './hooks/usePatientData';
import type { Patient } from './types/patient';
import Sidebar from './components/Sidebar';
import ProfileCard from './components/ProfileCard';
import Vitals from './components/Vitals';
import BloodPressureChart from './components/BloodPressureChart';
import DiagnosisList from './components/DiagnosisList';
import Topbar from './components/Topbar';

function App(): React.ReactElement {
  // One fetch, centralized
  const { patients, jessica, loading, error } = usePatientData();

  return (
    <div className="app-shell">
      <Topbar />
      <div className="grid-3">
        <div>
          {error && <div className="card" style={{ color: '#b42318', marginBottom: 12 }}>{error}</div>}
          {patients && <Sidebar patients={patients} selectedName={jessica?.name} />}
        </div>
        <div style={{ display: 'grid', gap: 16 }}>
          {jessica && <BloodPressureChart patient={jessica} />}
          {jessica && <Vitals patient={jessica} />}
          {jessica && <DiagnosisList patient={jessica} />}
        </div>
        <div>
          {jessica && <ProfileCard patient={jessica} />}
        </div>
      </div>
    </div>
  );
}

export default App;
