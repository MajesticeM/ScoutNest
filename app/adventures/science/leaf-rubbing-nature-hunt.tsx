import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function LeafRubbingNatureHunt() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Leaf Rubbing Nature Hunt</ThemedText>

        <ThemedText style={styles.lead}>
          Observe and record leaf textures by making crayon rubbings—great for spotting differences between species.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">Materials</ThemedText>
          <ThemedText style={styles.step}>• Paper</ThemedText>
          <ThemedText style={styles.step}>• Crayons (remove paper wrap if possible)</ThemedText>
          <ThemedText style={styles.step}>• Collected leaves (4–6 types)</ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle">Steps</ThemedText>
          <ThemedText style={styles.step}>1. Collect a few different leaves outside.</ThemedText>
          <ThemedText style={styles.step}>2. Place a leaf under a sheet of paper and hold it flat.</ThemedText>
          <ThemedText style={styles.step}>3. Rub a crayon sideways over the paper to reveal the leaf pattern.</ThemedText>
          <ThemedText style={styles.step}>4. Compare the rubbings and note differences in veins and shapes.</ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle">Safety</ThemedText>
          <ThemedText style={styles.step}>• Avoid touching unknown plants—some can irritate the skin.</ThemedText>
          <ThemedText style={styles.step}>• Supervise children while collecting outdoors.</ThemedText>
        </View>

        <Link href="/adventures/science" style={styles.link}>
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
