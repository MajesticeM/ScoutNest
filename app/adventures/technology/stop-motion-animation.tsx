import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function StopMotionAnimation() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Stop-motion Animation</ThemedText>

        <ThemedText style={styles.lead}>
          Create a short animation using a phone camera and small props to learn about sequencing, frames, and timing.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">Materials</ThemedText>
          <ThemedText style={styles.step}>• Phone or tablet with camera</ThemedText>
          <ThemedText style={styles.step}>• Small toys or clay figures</ThemedText>
+          <ThemedText style={styles.step}>• A stable surface or tripod</ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle">Steps</ThemedText>
          <ThemedText style={styles.step}>1. Set up a scene and keep the camera steady.</ThemedText>
          <ThemedText style={styles.step}>2. Move the object slightly and take a photo; repeat to create frames.</ThemedText>
          <ThemedText style={styles.step}>3. Use a simple stop-motion app to stitch frames into a short video.</ThemedText>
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
