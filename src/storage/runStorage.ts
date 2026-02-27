import AsyncStorage from '@react-native-async-storage/async-storage';
import type { RunEntry } from '../types';

const STORAGE_KEY = 'dash_working_runs';

export async function loadRuns(): Promise<RunEntry[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as RunEntry[];
    return parsed.sort((a, b) => +new Date(b.dateISO) - +new Date(a.dateISO));
  } catch {
    return [];
  }
}

export async function saveRuns(runs: RunEntry[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(runs));
}
