import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function CriticalAnalysisChallenge() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Critical Analysis Challenge (Advanced)</ThemedText>

        <ThemedText style={styles.lead}>
          Compare two short texts and evaluate author choices, tone, and evidence.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">Steps</ThemedText>
          <ThemedText style={styles.step}>• Read both texts and note differences in tone and perspective.</ThemedText>
          <ThemedText style={styles.step}>• Identify evidence each author uses to support claims.</ThemedText>
          <ThemedText style={styles.step}>• Write a brief comparison highlighting strengths and weaknesses.</ThemedText>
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
