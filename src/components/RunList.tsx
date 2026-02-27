import { StyleSheet, Text, View } from 'react-native';
import { runTypeColor } from '../types';
import type { RunEntry } from '../types';

interface RunListProps {
  runs: RunEntry[];
}

export function RunList({ runs }: RunListProps) {
  if (!runs.length) return <Text style={styles.empty}>No runs yet. Add one above.</Text>;

  return (
    <View style={styles.list}>
      {runs.map((run) => (
        <View key={run.id} style={styles.item}>
          <View style={[styles.dot, { backgroundColor: runTypeColor[run.type] }]} />
          <View style={styles.content}>
            <Text style={styles.title}>{run.title}</Text>
            <Text style={styles.meta}>
              {new Date(run.dateISO).toLocaleDateString()} · {run.type}
              {run.distanceMiles ? ` · ${run.distanceMiles.toFixed(1)} mi` : ''}
            </Text>
            {run.notes ? <Text style={styles.notes}>{run.notes}</Text> : null}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 10 },
  item: { flexDirection: 'row', gap: 10, padding: 12, borderRadius: 10, backgroundColor: '#FFFFFF' },
  dot: { width: 12, height: 12, borderRadius: 999, marginTop: 4 },
  content: { flex: 1, gap: 2 },
  title: { fontWeight: '700', fontSize: 16 },
  meta: { color: '#4B5563', fontSize: 12 },
  notes: { color: '#111827' },
  empty: { color: '#6B7280', fontStyle: 'italic' }
});
