import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function BookClub() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Book Club (Intermediate)</ThemedText>

        <ThemedText style={styles.lead}>
          Read a short chapter together and discuss characters, setting, and plot — great for comprehension practice.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">Discussion prompts</ThemedText>
          <ThemedText style={styles.step}>• Who is the main character? What do they want?</ThemedText>
          <ThemedText style={styles.step}>• What was the problem and how was it solved?</ThemedText>
          <ThemedText style={styles.step}>• How would you change the ending?</ThemedText>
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
