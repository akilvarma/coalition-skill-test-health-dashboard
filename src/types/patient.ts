export type DiagnosisLevel = 'Lower than Average' | 'Normal' | 'Higher than Average';

export interface BloodPressureReading {
  value: number;
  levels: DiagnosisLevel | string;
}

export interface BloodPressure {
  systolic: BloodPressureReading;
  diastolic: BloodPressureReading;
}

export interface NumericVital {
  value: number;
  levels: DiagnosisLevel | string;
}

export interface DiagnosisEntry {
  month: string;
  year: number;
  blood_pressure: BloodPressure;
  heart_rate: NumericVital;
  respiratory_rate: NumericVital;
  temperature: NumericVital;
}

export interface DiagnosticListItem {
  name: string;
  description: string;
  status: string;
}

export interface Patient {
  name: string;
  gender: string;
  age: number;
  profile_picture: string;
  date_of_birth: string;
  phone_number: string;
  emergency_contact: string;
  insurance_type: string;
  diagnosis_history: DiagnosisEntry[];
  diagnostic_list: DiagnosticListItem[];
  lab_results: string[];
}

export type PatientsResponse = Patient[];

