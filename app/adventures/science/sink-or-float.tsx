import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function SinkOrFloat() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Sink or Float</ThemedText>

        <ThemedText style={styles.lead}>
          Explore density by predicting whether objects will sink or float in water.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">Materials</ThemedText>
          <ThemedText style={styles.step}>• Clear container filled with water</ThemedText>
          <ThemedText style={styles.step}>• Small household objects (coins, cork, plastic toy, rock, etc.)</ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle">Steps</ThemedText>
          <ThemedText style={styles.step}>1. Predict whether each object will sink or float and write down your guess.</ThemedText>
          <ThemedText style={styles.step}>2. Place each object in the water and observe what happens.</ThemedText>
          <ThemedText style={styles.step}>3. Discuss why some items floated and some sank (density and trapped air).</ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle">Safety</ThemedText>
          <ThemedText style={styles.step}>• Clean up spills promptly to avoid slipping hazards.</ThemedText>
          <ThemedText style={styles.step}>• Supervise small children around water.</ThemedText>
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
