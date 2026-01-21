import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function BuildASimpleCircuit() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Build a Simple Circuit</ThemedText>

        <ThemedText style={styles.lead}>
          Use a battery, LED, and wires to create a simple circuit and learn how electricity flows.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">Materials</ThemedText>
          <ThemedText style={styles.step}>• 1 AA or 9V battery</ThemedText>
          <ThemedText style={styles.step}>• LED</ThemedText>
          <ThemedText style={styles.step}>• Electrical tape and jumper wires</ThemedText>
          <ThemedText style={styles.step}>• Resistor (recommended for LEDs)</ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle">Steps</ThemedText>
          <ThemedText style={styles.step}>1. Identify the LED's legs: longer is positive (anode), shorter is negative (cathode).</ThemedText>
          <ThemedText style={styles.step}>2. Connect the LED's anode to the battery positive using a wire (include a resistor if available).</ThemedText>
          <ThemedText style={styles.step}>3. Connect the cathode to battery negative and observe the LED light up.</ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle">Safety</ThemedText>
          <ThemedText style={styles.step}>• Don't short the battery terminals directly; use a resistor with LEDs.</ThemedText>
+          <ThemedText style={styles.step}>• Supervise children and dispose of batteries responsibly.</ThemedText>
        </View>

        <Link href="/adventures/technology" style={styles.link}>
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
