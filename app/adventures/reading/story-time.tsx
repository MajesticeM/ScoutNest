import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function StoryTime() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Story Time (Beginner)</ThemedText>

        <ThemedText style={styles.lead}>
          Short illustrated stories read aloud help build vocabulary and confidence. Try reading one paragraph and discussing it.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">Activity</ThemedText>
          <ThemedText style={styles.step}>• Choose a short picture book or a 1-page story.</ThemedText>
          <ThemedText style={styles.step}>• Read aloud together, then ask simple who/what/where questions.</ThemedText>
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
