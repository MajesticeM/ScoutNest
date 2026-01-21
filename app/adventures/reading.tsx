import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const levels = [
  {
    level: 'Beginner',
    exercises: [
      {
        title: 'Story Time',
        summary: 'Short, illustrated stories to build confidence with reading aloud.',
        slug: 'story-time',
      },
      {
        title: 'Word Scavenger Hunt',
        summary: 'Find words around the house and make a small vocabulary book.',
        slug: 'word-scavenger-hunt',
      },
    ],
  },
  {
    level: 'Intermediate',
    exercises: [
      {
        title: 'Book Club',
        summary: 'Read a short chapter and discuss characters and plot.',
        slug: 'book-club',
      },
      {
        title: 'Context Clues Quest',
        summary: 'Use surrounding words to discover new word meanings.',
        slug: 'context-clues-quest',
      },
    ],
  },
  {
    level: 'Advanced',
    exercises: [
      {
        title: 'Literature Lab',
        summary: 'Analyze themes and write a short reflection.',
        slug: 'literature-lab',
      },
      {
        title: 'Critical Analysis Challenge',
        summary: 'Compare two texts and evaluate authors’ choices.',
        slug: 'critical-analysis-challenge',
      },
    ],
  },
];

export default function Reading() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Reading Adventures</ThemedText>

        <ThemedText style={styles.lead}>
          Choose a level and try short, fun reading activities tailored to build fluency, comprehension, and critical thinking.
        </ThemedText>

        {levels.map((l) => (
          <View key={l.level} style={styles.section}>
            <ThemedText type="subtitle">{l.level}</ThemedText>
            {l.exercises.map((e) => (
              <Link key={e.slug} href={`/adventures/reading/${e.slug}` as any} style={styles.card}>
                <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
                  {e.title}
                </ThemedText>
                <ThemedText style={styles.cardSummary}>{e.summary}</ThemedText>
                <ThemedText style={styles.viewLink}>Open →</ThemedText>
              </Link>
            ))}
          </View>
        ))}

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
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
    width: '100%',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#E6EEF9',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  cardTitle: { marginBottom: 6 },
  cardSummary: { marginTop: 6, fontSize: 14 },
  viewLink: { marginTop: 8, color: '#0a7ea4', fontSize: 14, fontWeight: '600' },
  link: { marginTop: 28, paddingVertical: 12 },
});
