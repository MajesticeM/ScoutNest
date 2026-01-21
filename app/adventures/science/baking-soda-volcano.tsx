import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function BakingSodaVolcano() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Baking Soda Volcano</ThemedText>

        <ThemedText style={styles.lead}>
          A safe and loud demonstration of an acid-base reaction using household ingredients.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">Materials</ThemedText>
          <ThemedText style={styles.step}>• Small plastic bottle</ThemedText>
          <ThemedText style={styles.step}>• Baking soda (2 tbsp)</ThemedText>
          <ThemedText style={styles.step}>• Vinegar (1/2 cup)</ThemedText>
          <ThemedText style={styles.step}>• Dish soap (a squirt)</ThemedText>
          <ThemedText style={styles.step}>• Clay or playdough to make the volcano shape (optional)</ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle">Steps</ThemedText>
          <ThemedText style={styles.step}>1. Build a small volcano shape around the bottle using clay or playdough.</ThemedText>
          <ThemedText style={styles.step}>2. Add 2 tablespoons of baking soda into the bottle.</ThemedText>
          <ThemedText style={styles.step}>3. Add a squirt of dish soap.</ThemedText>
          <ThemedText style={styles.step}>4. Pour in 1/2 cup vinegar and step back to watch the eruption.</ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle">Safety</ThemedText>
          <ThemedText style={styles.step}>• Do this experiment outdoors or over a washable surface.</ThemedText>
          <ThemedText style={styles.step}>• Keep vinegar away from eyes and mouth; supervise children closely.</ThemedText>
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
