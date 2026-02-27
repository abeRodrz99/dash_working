import { StyleSheet, Text, View } from 'react-native';
import type { RunType } from '../types';

interface StatsCardsProps {
  weeklyMiles: number;
  typeCounts: Record<RunType, number>;
}

export function StatsCards({ weeklyMiles, typeCounts }: StatsCardsProps) {
  return (
    <View style={styles.row}>
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Last 7 Days</Text>
        <Text style={styles.cardValue}>{weeklyMiles.toFixed(1)} mi</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Tempo + Intervals</Text>
        <Text style={styles.cardValue}>{typeCounts.Tempo + typeCounts.Intervals}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  card: { flex: 1, padding: 12, borderRadius: 10, backgroundColor: '#FFFFFF' },
  cardLabel: { fontSize: 12, color: '#6B7280' },
  cardValue: { fontSize: 24, fontWeight: '700', color: '#111827' }
});
