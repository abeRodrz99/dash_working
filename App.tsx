import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { AddRunForm } from './src/components/AddRunForm';
import { RunList } from './src/components/RunList';
import { StatsCards } from './src/components/StatsCards';
import { useRunStore } from './src/hooks/useRunStore';

export default function App() {
  const { runs, addRun, weeklyMiles, typeCounts, isHydrated } = useRunStore();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Run Log</Text>
          <Text style={styles.subtitle}>Cross-platform React Native edition</Text>
        </View>

        <StatsCards weeklyMiles={weeklyMiles} typeCounts={typeCounts} />
        <AddRunForm onAdd={addRun} />
        <Text style={styles.sectionTitle}>{isHydrated ? 'Recent Runs' : 'Loading runs...'}</Text>
        {isHydrated ? <RunList runs={runs} /> : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F3F4F6' },
  container: { padding: 16, paddingTop: 24, paddingBottom: 40 },
  header: { marginBottom: 16 },
  title: { fontSize: 30, fontWeight: '800', color: '#111827' },
  subtitle: { color: '#4B5563' },
  sectionTitle: { fontSize: 20, fontWeight: '700', marginBottom: 10, color: '#111827' }
});
