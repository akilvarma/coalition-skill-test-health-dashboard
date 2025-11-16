import React from 'react';

export default function Topbar(): React.ReactElement {
  return (
    <header className="topbar">
      <div className="row" style={{ gap: 14 }}>
        <Logo />
      </div>
      <nav className="nav">
        <NavItem icon={<HomeIcon />} label="Overview" />
        <NavItem icon={<PatientsIcon />} label="Patients" active />
        <NavItem icon={<CalendarIcon />} label="Schedule" />
        <NavItem icon={<MessageIcon />} label="Message" />
        <NavItem icon={<CardIcon />} label="Transactions" />
      </nav>
      <div className="row" style={{ gap: 12 }}>
        <img
          alt="General Practitioner"
          className="avatar"
          src="/gp-avatar.png"
          onError={(e) => {
            const img = e.currentTarget as HTMLImageElement;
            img.onerror = null;
            img.src = 'https://fedskillstest.ct.digital/4.png';
          }}
          style={{ width: 36, height: 36 }}
        />
        <div style={{ display: 'grid', lineHeight: 1 }}>
          <span style={{ fontWeight: 700 }}>Dr. Jose Simmons</span>
          <span className="muted" style={{ fontSize: 12 }}>General Practitioner</span>
        </div>
        <SettingsIcon />
        <MoreIcon />
      </div>
    </header>
  );
}

function NavItem({ icon, label, active }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div className={`nav-item ${active ? 'active' : ''}`}>
      {icon}
      <span>{label}</span>
    </div>
  );
}

function Logo(): React.ReactElement {
  return (
    <div className="row" style={{ gap: 10 }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2l5 3-5 3-5-3 5-3z" fill="#17B26A" />
        <path d="M17 7l5 3-5 3-5-3 5-3z" fill="#2ED3B7" />
        <path d="M7 7l5 3v6l-5-3V7z" fill="#1D9BF0" />
      </svg>
      <div style={{ fontWeight: 800, fontSize: 22 }}>
        Tech<span style={{ color: '#1ED6BB' }}>.</span>Care
      </div>
    </div>
  );
}

/* Icons (inline SVG) */
function HomeIcon(): React.ReactElement {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#072635" strokeWidth="2">
      <path d="M3 10l9-7 9 7" />
      <path d="M9 22V12h6v10" />
    </svg>
  );
}
function PatientsIcon(): React.ReactElement {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#072635" strokeWidth="2">
      <circle cx="9" cy="7" r="3" />
      <path d="M2 21a7 7 0 0114 0" />
      <circle cx="19" cy="9" r="2" />
      <path d="M19 21v-2a4 4 0 00-3-3" />
    </svg>
  );
}
function CalendarIcon(): React.ReactElement {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#072635" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}
function MessageIcon(): React.ReactElement {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#072635" strokeWidth="2">
      <path d="M21 15a4 4 0 01-4 4H7l-4 3V7a4 4 0 014-4h10a4 4 0 014 4z" />
    </svg>
  );
}
function CardIcon(): React.ReactElement {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#072635" strokeWidth="2">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </svg>
  );
}
function SettingsIcon(): React.ReactElement {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#072635" strokeWidth="2">
      <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V22a2 2 0 01-4 0v-.07a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H2a2 2 0 010-4h.07a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H8a1.65 1.65 0 001-1.51V2a2 2 0 014 0v.07a1.65 1.65 0 001 1.51h0a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V8a1.65 1.65 0 001.51 1H22a2 2 0 010 4h-.07a1.65 1.65 0 00-1.51 1z" />
    </svg>
  );
}
function MoreIcon(): React.ReactElement {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#072635">
      <circle cx="5" cy="12" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
    </svg>
  );
}


