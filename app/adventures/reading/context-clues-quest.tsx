import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ContextCluesQuest() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Context Clues Quest (Intermediate)</ThemedText>

        <ThemedText style={styles.lead}>
          Practice figuring out unknown words by using surrounding sentences and hints.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">Activity</ThemedText>
          <ThemedText style={styles.step}>• Pick a paragraph with a few challenging words.</ThemedText>
          <ThemedText style={styles.step}>• Cover the word and try to guess from the sentence.</ThemedText>
          <ThemedText style={styles.step}>• Confirm meaning with a dictionary and discuss.</ThemedText>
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
