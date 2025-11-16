import React from 'react';
import type { Patient } from '../types/patient';

interface ProfileCardProps {
  patient: Patient;
}

export default function ProfileCard({ patient }: ProfileCardProps): React.ReactElement {
  return (
    <section className="card tall" aria-label="Profile">
      <div style={{ display: 'grid', justifyItems: 'center', gap: 16 }}>
        <img
          src={patient.profile_picture}
          alt={patient.name}
          style={{ width: 180, height: 180, borderRadius: '50%', objectFit: 'cover' }}
        />
        <h3 className="card-title-24pt" style={{ margin: 0 }}>
          {patient.name}
        </h3>
      </div>

      <div className="divider" />

      <div style={{ display: 'grid', gap: 14 }}>
        <InfoRow label="Date Of Birth" value={formatDate(patient.date_of_birth)} />
        <InfoRow label="Gender" value={patient.gender} />
        <InfoRow label="Contact Info." value={patient.phone_number} />
        <InfoRow label="Emergency Contacts" value={patient.emergency_contact} />
        <InfoRow label="Insurance Provider" value={patient.insurance_type} />
      </div>

      <div style={{ marginTop: 16 }}>
        <button className="btn btn-primary" style={{ width: '100%' }}>
          Show All Information
        </button>
      </div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }): React.ReactElement {
  return (
    <div className="row" style={{ justifyContent: 'space-between' }}>
      <span className="body-secondary-info-14pt">{label}</span>
      <span className="body-emphasized-14pt">{value}</span>
    </div>
  );
}

function formatDate(input: string): string {
  // Accepts both ISO 8601 and MM/DD/YYYY present in the dataset
  const tryDate = new Date(input);
  if (!Number.isNaN(tryDate.getTime())) {
    return tryDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: '2-digit' });
  }
  // fallback: return original if parsing fails
  return input;
}

