import { PatientsResponse } from '../types/patient';

const BASE_URL = (process.env.REACT_APP_API_BASE || 'https://fedskillstest.coalitiontechnologies.workers.dev').replace(/\/+$/, '');
const USERNAME = process.env.REACT_APP_API_USERNAME;
const PASSWORD = process.env.REACT_APP_API_PASSWORD;

function getAuthHeader(): string {
  if (!USERNAME || !PASSWORD) {
    throw new Error('Missing API credentials. Define REACT_APP_API_USERNAME and REACT_APP_API_PASSWORD in a .env file.');
  }
  const encoded = btoa(`${USERNAME}:${PASSWORD}`);
  return `Basic ${encoded}`;
}

export async function fetchPatients(): Promise<PatientsResponse> {
  const response = await fetch(`${BASE_URL}`, {
    method: 'GET',
    headers: {
      Authorization: getAuthHeader(),
      Accept: 'application/json',
    },
    redirect: 'follow',
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`API error ${response.status}: ${text || response.statusText}`);
  }

  const data: PatientsResponse = await response.json();
  return data;
}

// Prefer filtering in the consumer/hook to avoid double-fetching

