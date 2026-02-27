import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { runTypes } from '../types';
import type { RunEntry, RunType } from '../types';

interface AddRunFormProps {
  onAdd: (run: Omit<RunEntry, 'id'>) => Promise<void>;
}

export function AddRunForm({ onAdd }: AddRunFormProps) {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [distance, setDistance] = useState('');
  const [type, setType] = useState<RunType>('Easy');

  const submit = async () => {
    if (!title.trim()) return;

    await onAdd({
      title: title.trim(),
      notes: notes.trim(),
      dateISO: new Date().toISOString(),
      type,
      distanceMiles: distance ? Number(distance) : undefined
    });

    setTitle('');
    setNotes('');
    setDistance('');
    setType('Easy');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add Run</Text>
      <TextInput placeholder="Run title" value={title} onChangeText={setTitle} style={styles.input} />
      <TextInput
        placeholder="Notes"
        value={notes}
        onChangeText={setNotes}
        style={[styles.input, styles.notesInput]}
        multiline
      />
      <TextInput
        placeholder="Distance (miles)"
        value={distance}
        onChangeText={setDistance}
        keyboardType="decimal-pad"
        style={styles.input}
      />
      <View style={styles.typeRow}>
        {runTypes.map((runType) => (
          <Pressable
            key={runType}
            onPress={() => setType(runType)}
            style={[styles.typeChip, type === runType && styles.typeChipSelected]}
          >
            <Text style={type === runType ? styles.typeTextSelected : styles.typeText}>{runType}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable style={styles.button} onPress={submit}>
        <Text style={styles.buttonText}>Save Run</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 10, backgroundColor: '#FFFFFF', borderRadius: 12, padding: 14, marginBottom: 16 },
  heading: { fontSize: 18, fontWeight: '700' },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: '#F9FAFB'
  },
  notesInput: { minHeight: 60, textAlignVertical: 'top' },
  typeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  typeChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#D1D5DB'
  },
  typeChipSelected: { backgroundColor: '#111827', borderColor: '#111827' },
  typeText: { color: '#111827' },
  typeTextSelected: { color: '#FFFFFF' },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: '#0F766E',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10
  },
  buttonText: { color: '#FFFFFF', fontWeight: '600' }
});
