import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { Text, ActivityIndicator, useTheme, IconButton } from 'react-native-paper';
import NetInfo from '@react-native-community/netinfo';
import TopicCard from '../components/TopicCard';
import { debateTopics } from '../services/mockData';

export default function HomeScreen({ navigation }) {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(true);
  const theme = useTheme();

  useEffect(() => {
    // Add Logout Button to Header
    navigation.setOptions({
      headerRight: () => (
        <IconButton
          icon="logout"
          iconColor="#FFFFFF"
          size={24}
          onPress={() => {
            Alert.alert(
              "Logout",
              "Are you sure you want to log out?",
              [
                { text: "Cancel", style: "cancel" },
                { text: "Logout", style: "destructive", onPress: () => navigation.replace('Login') }
              ]
            );
          }}
        />
      ),
    });

    // Check internet connection
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
      if (!state.isConnected) {
        Alert.alert('No Internet', 'Please check your connection.');
      }
    });

    loadData();

    return () => {
      unsubscribe();
    };
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      // Simulating API call with mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTopics(debateTopics);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleTopicSelect = (topic) => {
    if (!isConnected) {
      Alert.alert('Offline', 'You need an internet connection to start a debate.');
      return;
    }
    navigation.navigate('Debate', { topic });
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.loadingText}>Loading Topics...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {!isConnected && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>You are currently offline</Text>
        </View>
      )}
      
      <FlatList
        data={topics}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TopicCard topic={item} onPress={() => handleTopicSelect(item)} />
        )}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <Text variant="titleLarge" style={styles.headerTitle}>Select a Topic</Text>
            <Text variant="bodyMedium" style={styles.headerSubtitle}>Choose a topic to practice your debate skills.</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  loadingText: {
    marginTop: 16,
    color: '#64748B',
  },
  listContainer: {
    paddingVertical: 16,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  headerTitle: {
    fontWeight: 'bold',
    color: '#0F172A',
  },
  headerSubtitle: {
    color: '#64748B',
    marginTop: 4,
  },
  offlineBanner: {
    backgroundColor: '#EF4444',
    padding: 8,
    alignItems: 'center',
  },
  offlineText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
