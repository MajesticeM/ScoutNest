import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function WordScavengerHunt() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Word Scavenger Hunt (Beginner)</ThemedText>

        <ThemedText style={styles.lead}>
          A fun hunt to find words around the home. Great for letter recognition and early vocabulary.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">How to play</ThemedText>
          <ThemedText style={styles.step}>• Create a simple list of words or picture prompts.</ThemedText>
          <ThemedText style={styles.step}>• Walk around the house and check off found words/items.</ThemedText>
          <ThemedText style={styles.step}>• Draw or write one sentence using a found word.</ThemedText>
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
