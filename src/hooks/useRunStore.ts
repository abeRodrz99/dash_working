import { useEffect, useMemo, useState } from 'react';
import { loadRuns, saveRuns } from '../storage/runStorage';
import type { RunEntry, RunType } from '../types';

export function useRunStore() {
  const [runs, setRuns] = useState<RunEntry[]>([]);
  const [isHydrated, setHydrated] = useState(false);

  useEffect(() => {
    loadRuns()
      .then((loaded) => setRuns(loaded))
      .finally(() => setHydrated(true));
  }, []);

  const addRun = async (payload: Omit<RunEntry, 'id'>) => {
    const next: RunEntry = { ...payload, id: crypto.randomUUID() };
    const updated = [next, ...runs].sort((a, b) => +new Date(b.dateISO) - +new Date(a.dateISO));
    setRuns(updated);
    await saveRuns(updated);
  };

  const weeklyMiles = useMemo(() => {
    const now = new Date();
    const oneWeekAgo = new Date(now);
    oneWeekAgo.setDate(now.getDate() - 7);

    return runs
      .filter((run) => new Date(run.dateISO) >= oneWeekAgo)
      .reduce((sum, run) => sum + (run.distanceMiles ?? 0), 0);
  }, [runs]);

  const typeCounts = useMemo<Record<RunType, number>>(() => {
    return runs.reduce(
      (acc, run) => {
        acc[run.type] += 1;
        return acc;
      },
      {
        Easy: 0,
        'Long Run': 0,
        Tempo: 0,
        Intervals: 0,
        Other: 0
      }
    );
  }, [runs]);

  return { runs, isHydrated, addRun, weeklyMiles, typeCounts };
}
