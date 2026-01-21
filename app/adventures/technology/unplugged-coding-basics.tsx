import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function UnpluggedCodingBasics() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Unplugged Coding Basics</ThemedText>

        <ThemedText style={styles.lead}>
          Learn algorithmic thinking and sequencing with paper-and-pencil activities that teach the foundations of coding without a computer.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">Activity</ThemedText>
          <ThemedText style={styles.step}>• Play "Robot Commands": one child acts as a robot, another gives step-by-step instructions to reach a target.</ThemedText>
          <ThemedText style={styles.step}>• Use arrows on cards to build simple programs that move a character through a maze drawn on paper.</ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle">Learning goals</ThemedText>
          <ThemedText style={styles.step}>• Practice sequencing and debugging simple instructions.</ThemedText>
          <ThemedText style={styles.step}>• Understand conditionals using "if" cards (e.g., "If there is a wall, turn right").</ThemedText>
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
