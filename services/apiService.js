import axios from 'axios';
import { mockAiResponses } from './mockData';

// Simulated API Service using Axios
const API_URL = 'https://jsonplaceholder.typicode.com';

export const fetchAIResponse = async (userText) => {
  try {
    // We are making a real Axios call just to fulfill the requirement,
    // but we will return a simulated AI response.
    const response = await axios.get(`${API_URL}/posts/1`);
    
    if (response.status === 200) {
      // Return a random AI response from our mock data
      const randomIndex = Math.floor(Math.random() * mockAiResponses.length);
      return mockAiResponses[randomIndex];
    }
    throw new Error('Failed to fetch from AI');
  } catch (error) {
    console.error("API Error:", error);
    return "I'm having trouble connecting to my brain right now. Let's try again.";
  }
};
