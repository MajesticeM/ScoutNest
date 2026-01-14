import { Link } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const stemTopics = [
    {
        title: 'Science',
        description: 'Explore the wonders of nature, conduct fun experiments, and learn about the world around you!',
    },
    {
        title: 'Technology',
        description: 'Discover cool gadgets, learn about computers, and try out simple coding activities!',
    },
    {
        title: 'Engineering',
        description: 'Build awesome structures, solve puzzles, and find out how things work!',
    },
    {
        title: 'Math',
        description: 'Play math games, solve riddles, and see how math is used every day!',
    },
];

const STEM: React.FC = () => (
    <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>STEM Adventures</Text>
        <Text style={styles.intro}>
            Welcome to the STEM section! Dive into Science, Technology, Engineering, and Math with fun activities and cool facts.
        </Text>
        <View style={styles.cardsContainer}>
            {stemTopics.map((topic, idx) => {
                const path = '/adventures/' + topic.title.toLowerCase();
                return (
                    <Link key={topic.title} href={path as any} style={styles.card}>
                        <Text style={styles.topicTitle}>{topic.title}</Text>
                        <Text style={styles.description}>{topic.description}</Text>
                    </Link>
                );
            })}
        </View>
    </ScrollView>
);

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#F3F8FF',
        alignItems: 'center',
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2A4D69',
        marginBottom: 10,
    },
    intro: {
        fontSize: 16,
        color: '#4B86B4',
        marginBottom: 20,
        textAlign: 'center',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 18,
        width: '48%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 2,
    },
    cardsContainer: {
        width: '100%',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    // image style removed since icons are currently disabled
    topicTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#2A4D69',
        marginBottom: 6,
    },
    description: {
        fontSize: 15,
        color: '#333',
        textAlign: 'center',
    },
});

export default STEM;