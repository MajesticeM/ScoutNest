import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function LiteratureLab() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Literature Lab (Advanced)</ThemedText>

        <ThemedText style={styles.lead}>
          Deep-dive into themes and symbolism — write a short reflection on an assigned passage.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">Exercise</ThemedText>
          <ThemedText style={styles.step}>• Read the assigned passage carefully.</ThemedText>
          <ThemedText style={styles.step}>• Identify recurring images and what they might represent.</ThemedText>
          <ThemedText style={styles.step}>• Write a short paragraph explaining your interpretation.</ThemedText>
        </View>

        <Link href={'/adventures/reading' as any} style={styles.link}>
          <ThemedText type="link">Back</ThemedText>
        </Link>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { padding: 20, alignItems: 'center' },
  lead: { marginTop: 12, fontSize: 16, textAlign: 'center' },
  section: { width: '100%', marginTop: 16 },
  step: { marginTop: 8, fontSize: 15 },
  link: { marginTop: 24, paddingVertical: 12 },
});
