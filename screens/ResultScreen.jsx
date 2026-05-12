import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Card, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ResultScreen({ navigation }) {
  const theme = useTheme();

  // Simulated scores
  const confidenceScore = 85;
  const fluencyScore = 78;

  const handleReturnHome = () => {
    navigation.popToTop(); // Go back to Home
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="trophy-outline" size={80} color="#F59E0B" />
        <Text variant="headlineMedium" style={styles.title}>Debate Completed!</Text>
        <Text variant="bodyLarge" style={styles.subtitle}>Here is your performance summary</Text>
      </View>

      <View style={styles.scoresContainer}>
        <Card style={styles.scoreCard}>
          <Card.Content style={styles.scoreContent}>
            <MaterialCommunityIcons name="brain" size={32} color={theme.colors.primary} />
            <Text style={styles.scoreValue}>{confidenceScore}%</Text>
            <Text style={styles.scoreLabel}>Confidence</Text>
          </Card.Content>
        </Card>

        <Card style={styles.scoreCard}>
          <Card.Content style={styles.scoreContent}>
            <MaterialCommunityIcons name="waveform" size={32} color={theme.colors.accent} />
            <Text style={styles.scoreValue}>{fluencyScore}%</Text>
            <Text style={styles.scoreLabel}>Fluency</Text>
          </Card.Content>
        </Card>
      </View>

      <Card style={styles.feedbackCard}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.feedbackTitle}>Overall Feedback</Text>
          <Text variant="bodyMedium" style={styles.feedbackText}>
            Great job! You made some strong arguments and kept a steady pace. 
            To improve, try to use more varied vocabulary and directly address 
            the counter-arguments provided by the AI.
          </Text>
        </Card.Content>
      </Card>

      <Button 
        mode="contained" 
        onPress={handleReturnHome}
        style={styles.homeButton}
        icon="home"
      >
        Return to Home
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginVertical: 32,
  },
  title: {
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginTop: 16,
  },
  subtitle: {
    color: '#64748B',
    marginTop: 8,
  },
  scoresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  scoreCard: {
    flex: 1,
    marginHorizontal: 8,
    backgroundColor: '#FFFFFF',
    elevation: 3,
  },
  scoreContent: {
    alignItems: 'center',
  },
  scoreValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 8,
  },
  scoreLabel: {
    color: '#64748B',
    marginTop: 4,
  },
  feedbackCard: {
    backgroundColor: '#E0E7FF',
    marginBottom: 32,
  },
  feedbackTitle: {
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 8,
  },
  feedbackText: {
    color: '#334155',
    lineHeight: 22,
  },
  homeButton: {
    paddingVertical: 8,
    borderRadius: 8,
  },
});
