import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function Engineering() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Engineering Adventures</ThemedText>
      <ThemedText style={styles.lead}>
        Build structures, solve puzzles, and learn about how everyday things are engineered.
      </ThemedText>

      <Link href="/" style={styles.link}>
        <ThemedText type="link">Back</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  lead: {
    marginTop: 16,
    fontSize: 16,
  },
  link: {
    marginTop: 24,
    paddingVertical: 12,
  },
});
