import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const activities = [
  {
    title: 'Baking Soda Volcano',
    summary:
      'A classic, safe chemical reaction you can do with baking soda, vinegar, and a little dish soap to simulate lava flow.',
    steps: [
      'Build a small volcano shape with clay or playdough around a plastic bottle.',
      'Add 2 tbsp baking soda and a squirt of dish soap into the bottle.',
      'Pour in 1/2 cup vinegar and watch the eruption!',
    ],
  },
  {
    title: 'Leaf Rubbing Nature Hunt',
    summary: 'Collect different leaves, place paper over them and rub with a crayon to reveal textures and patterns.',
    steps: [
      'Go outside and collect 4–6 different leaves.',
      'Place each leaf under a sheet of paper and rub a crayon sideways to reveal the pattern.',
      'Compare textures and talk about why leaves differ.',
    ],
  },
  {
    title: 'Sink or Float',
    summary: 'Test household objects to learn about density and buoyancy.',
    steps: [
      'Fill a clear container with water.',
      'Predict whether each object will sink or float.',
      'Drop them in and record results.',
    ],
  },
];

export default function Science() {
  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedText type="title">Science Adventures</ThemedText>

        <ThemedText style={styles.lead}>
          Explore the wonders of nature with simple experiments, outdoor activities, and fun facts designed for curious minds.
        </ThemedText>

        <View style={styles.section}>
          <ThemedText type="subtitle">Easy Experiments</ThemedText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.rowContainer}
          >
            {activities.map((a) => {
              const slug = a.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
              const href = `/adventures/science/${slug}`;
              return (
                <Link key={a.title} href={href as any} style={styles.cardHorizontal}>
                  <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
                    {a.title}
                  </ThemedText>
                  <ThemedText style={styles.cardSummary}>{a.summary}</ThemedText>
                  <ThemedText style={styles.viewLink}>View experiment →</ThemedText>
                </Link>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle">Fun Facts</ThemedText>
          <ThemedText style={styles.lead}>
            Did you know that honey never spoils? Archaeologists have found edible honey in ancient Egyptian tombs. Also, a single bolt of lightning contains enough energy to toast 100,000 slices of bread!
          </ThemedText>
        </View>

        <Link href="/" style={styles.link}>
          <ThemedText type="link">Back to STEM</ThemedText>
        </Link>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    padding: 20,
    alignItems: 'center',
  },
  lead: {
    marginTop: 12,
    fontSize: 16,
    textAlign: 'center',
  },
  section: {
    width: '100%',
    marginTop: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginTop: 12,
    width: '100%',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#E6EEF9',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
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
  rowContainer: {
    paddingVertical: 8,
    paddingHorizontal: 2,
  },
  cardSummary: {
    marginTop: 6,
    fontSize: 14,
  },
  cardTitle: {
    marginBottom: 6,
  },
  viewLink: {
    marginTop: 8,
    color: '#0a7ea4',
    fontSize: 14,
    fontWeight: '600',
  },
  stepsTitle: {
    marginTop: 8,
    fontWeight: '600',
  },
  step: {
    fontSize: 14,
    marginTop: 4,
  },
  link: {
    marginTop: 28,
    paddingVertical: 12,
  },
});
