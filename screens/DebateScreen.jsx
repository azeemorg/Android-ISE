import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Button, useTheme, Card, IconButton } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { fetchAIResponse } from '../services/apiService';

export default function DebateScreen({ route, navigation }) {
  const { topic } = route.params;
  const theme = useTheme();
  
  const [isRecording, setIsRecording] = useState(false);
  const [debateStarted, setDebateStarted] = useState(false);
  const [conversation, setConversation] = useState([]);
  const [loading, setLoading] = useState(false);
  const [turnCount, setTurnCount] = useState(0);

  const startDebate = () => {
    setDebateStarted(true);
    setConversation([{
      speaker: 'AI',
      text: `Welcome to the debate! Our topic is "${topic.title}". ${topic.description} I'll let you start. Please state your opening argument.`
    }]);
  };

  const handleMicPress = async () => {
    if (!isRecording) {
      // Start recording
      setIsRecording(true);
      
      // Simulate listening for 2 seconds
      setTimeout(() => {
        setIsRecording(false);
        handleUserSpeech("This is my simulated argument for the topic. I believe it's very important because of several key factors.");
      }, 2500);
    } else {
      setIsRecording(false);
    }
  };

  const handleUserSpeech = async (text) => {
    // Add user message
    const newConv = [...conversation, { speaker: 'User', text }];
    setConversation(newConv);
    setLoading(true);

    // Call API using Axios
    const aiResponse = await fetchAIResponse(text);
    
    setConversation([...newConv, { speaker: 'AI', text: aiResponse }]);
    setLoading(false);
    
    const newTurnCount = turnCount + 1;
    setTurnCount(newTurnCount);
    
    // End debate after 3 turns
    if (newTurnCount >= 3) {
      Alert.alert(
        "Debate Finished", 
        "You have completed 3 turns. Let's see your results!",
        [{ text: "View Results", onPress: () => navigation.replace('Result') }]
      );
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.topicCard}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.topicTitle}>{topic.title}</Text>
          <Text variant="bodyMedium">{topic.description}</Text>
        </Card.Content>
      </Card>

      {!debateStarted ? (
        <View style={styles.centerContent}>
          <MaterialCommunityIcons name="gavel" size={80} color={theme.colors.primary} />
          <Text style={styles.readyText}>Ready to start the debate?</Text>
          <Button mode="contained" onPress={startDebate} style={styles.startButton}>
            Start Debate
          </Button>
        </View>
      ) : (
        <>
          <ScrollView style={styles.chatArea} contentContainerStyle={styles.chatContent}>
            {conversation.map((msg, index) => (
              <View 
                key={index} 
                style={[
                  styles.messageBubble, 
                  msg.speaker === 'User' ? styles.userMessage : styles.aiMessage
                ]}
              >
                <Text style={msg.speaker === 'User' ? styles.userText : styles.aiText}>
                  {msg.text}
                </Text>
              </View>
            ))}
            {loading && (
              <Text style={styles.typingText}>AI is thinking...</Text>
            )}
          </ScrollView>

          <View style={styles.controlsArea}>
            <IconButton
              icon={isRecording ? "stop-circle-outline" : "microphone"}
              iconColor={isRecording ? "#EF4444" : "#FFFFFF"}
              size={40}
              containerColor={isRecording ? "#FEE2E2" : theme.colors.primary}
              onPress={handleMicPress}
              disabled={loading}
              mode="contained"
            />
            <Text style={styles.controlText}>
              {isRecording ? "Listening..." : "Tap to Speak"}
            </Text>
            <Text style={styles.turnText}>Turn {turnCount}/3</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  topicCard: {
    margin: 16,
    backgroundColor: '#E0E7FF',
  },
  topicTitle: {
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 4,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  readyText: {
    fontSize: 18,
    marginTop: 16,
    marginBottom: 24,
    color: '#334155',
  },
  startButton: {
    paddingHorizontal: 20,
  },
  chatArea: {
    flex: 1,
    paddingHorizontal: 16,
  },
  chatContent: {
    paddingBottom: 20,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginVertical: 8,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#1E3A8A',
    borderBottomRightRadius: 4,
  },
  aiMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 4,
    elevation: 2,
  },
  userText: {
    color: '#FFFFFF',
  },
  aiText: {
    color: '#0F172A',
  },
  typingText: {
    fontStyle: 'italic',
    color: '#64748B',
    marginVertical: 8,
    marginLeft: 8,
  },
  controlsArea: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  controlText: {
    marginTop: 8,
    fontWeight: '500',
    color: '#334155',
  },
  turnText: {
    position: 'absolute',
    right: 20,
    top: 30,
    color: '#64748B',
    fontWeight: 'bold',
  }
});
