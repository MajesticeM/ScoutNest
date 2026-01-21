import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const exercises = [
  {
    title: 'Unplugged Coding Basics',
    summary: 'Learn algorithmic thinking with paper-and-pencil activities (no computer required).',
  },
  {
    title: 'Build a Simple Circuit',
    summary: 'Use a battery, LED, and wires to make a working circuit and learn about electricity.',
  },
  {
    title: 'Stop-motion Animation',
    summary: 'Create a short animation using a phone camera and small props to learn sequencing.',
  },
];

export default function Technology() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Technology Adventures</ThemedText>

        <ThemedText style={styles.lead}>
          Discover gadgets, basic coding exercises, and tech projects that are fun and beginner-friendly.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">Exercises</ThemedText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.rowContainer}>
            {exercises.map((e) => {
              const slug = e.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
              const href = `/adventures/technology/${slug}`;
              return (
                <Link key={e.title} href={href as any} style={styles.cardHorizontal}>
                  <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
                    {e.title}
                  </ThemedText>
                  <ThemedText style={styles.cardSummary}>{e.summary}</ThemedText>
                  <ThemedText style={styles.viewLink}>Open exercise →</ThemedText>
                </Link>
              );
            })}
          </ScrollView>
        </View>

        <Link href="/" style={styles.link}>
          <ThemedText type="link">Back to home</ThemedText>
        </Link>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { padding: 20, alignItems: 'center' },
  lead: { marginTop: 12, fontSize: 16, textAlign: 'center' },
  section: { width: '100%', marginTop: 20 },
  rowContainer: { paddingVertical: 8, paddingHorizontal: 2 },
  cardHorizontal: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginTop: 12,
    width: 280,
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#E6EEF9',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    marginRight: 12,
  },
  cardTitle: { marginBottom: 6 },
  cardSummary: { marginTop: 6, fontSize: 14 },
  viewLink: { marginTop: 8, color: '#0a7ea4', fontSize: 14, fontWeight: '600' },
  link: { marginTop: 28, paddingVertical: 12 },
});
