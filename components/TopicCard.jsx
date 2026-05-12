import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function TopicCard({ topic, onPress }) {
  const theme = useTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <View style={[styles.iconContainer, { backgroundColor: theme.colors.primary }]}>
            <MaterialCommunityIcons name={topic.icon} size={32} color="#FFFFFF" />
          </View>
          <View style={styles.textContainer}>
            <Text variant="titleMedium" style={styles.title}>{topic.title}</Text>
            <Text variant="bodyMedium" numberOfLines={2} style={styles.description}>
              {topic.description}
            </Text>
            <View style={styles.badgeContainer}>
              <Text style={styles.badgeText}>{topic.difficulty}</Text>
            </View>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.primary} />
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    marginHorizontal: 16,
    elevation: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 4,
  },
  description: {
    color: '#64748B',
    marginBottom: 8,
  },
  badgeContainer: {
    backgroundColor: '#E2E8F0',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    color: '#475569',
    fontWeight: 'bold',
  },
});
