import { useEffect, useMemo, useState } from 'react';
import type { Patient } from '../types/patient';
import { fetchPatients } from '../api/api';

export interface UsePatientDataResult {
  patients: Patient[] | null;
  jessica: Patient | null;
  loading: boolean;
  error: string | null;
}

export function usePatientData(): UsePatientDataResult {
  const [patients, setPatients] = useState<Patient[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetchPatients()
      .then((all) => {
        if (!isMounted) return;
        setPatients(all);
      })
      .catch((e: unknown) => {
        if (!isMounted) return;
        setError(e instanceof Error ? e.message : 'Unknown error');
      })
      .finally(() => {
        if (!isMounted) return;
        setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const jessica = useMemo<Patient | null>(() => {
    if (!patients) return null;
    return patients.find((p) => p.name === 'Jessica Taylor') ?? null;
  }, [patients]);

  return { patients, jessica, loading, error };
}


