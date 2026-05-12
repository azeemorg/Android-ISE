# AI Voice Debate Practice App

This is a cross-platform React Native application built with Expo for a college Mobile Application Development mini-project. The app allows users to practice their debating skills against a simulated AI opponent.

## 1. Flow Diagram Explanation

The application follows a straightforward linear flow:
1. **Splash Screen**: Displays a loading animation (Lottie) for 3 seconds upon app launch.
2. **Login Screen**: A simple mock authentication screen where users input a username and password.
3. **Home Screen**: The main dashboard that verifies internet connectivity and displays a list of debate topics using a `FlatList`. Features a **Logout Button** in the top right to end the session.
4. **Debate Screen**: The core interaction area where the user starts the debate. It features:
   - A microphone button to simulate voice input.
   - A chat-like interface displaying alternating messages between the User and the AI.
   - After 3 turns, the debate concludes.
5. **Result Screen**: Shows the user's performance metrics (Confidence and Fluency scores) and provides overall feedback before allowing them to return to the Home Screen.

## 2. Folder Structure Explanation

* `assets/`: Contains static files like images and the Lottie animation JSON file (`splash-anim.json`).
* `components/`: Reusable UI components.
  - `TopicCard.jsx`: A card component used in the Home screen to display individual debate topics.
* `navigation/`: Handles routing and screen transitions.
  - `AppNavigator.jsx`: Configures the Stack Navigator using React Navigation.
* `screens/`: Contains the main React component views of the application.
  - `SplashScreen.jsx`: Entry screen with Lottie animation.
  - `LoginScreen.jsx`: User authentication UI.
  - `HomeScreen.jsx`: Topic selection list with Logout functionality.
  - `DebateScreen.jsx`: The active debate interface.
  - `ResultScreen.jsx`: Post-debate evaluation summary.
* `services/`: Contains logic for data management and external API calls.
  - `mockData.js`: Hardcoded debate topics and dummy AI responses.
  - `apiService.js`: Simulates an Axios API call to fetch AI responses.
* `App.jsx`: The root component that wraps the application in state providers (NavigationContainer, PaperProvider).

## 3. Plugin List & Functionality

| Package Name | Version | Functionality |
|--------------|---------|---------------|
| `expo` | ^54.0.0 | The framework used to build and run the React Native app. |
| `react-native` | 0.81.5 | The core library for building native apps using React. |
| `react-native-web` | ^0.21.0 | Enables running the app directly in a Web Browser. |
| `@react-navigation/native` | ^6.1.17 | Provides the core navigation functionality for the app. |
| `@react-navigation/native-stack` | ^6.9.26 | Provides native stack navigation (transitions between screens). |
| `react-native-paper` | ^5.12.3 | A Material Design component library used for UI elements like Cards, Buttons, and TextInputs. |
| `@expo/vector-icons` | ^15.0.3 | Provides customizable icons (MaterialCommunityIcons used for mic, home, profile, etc.). |
| `axios` | ^1.6.8 | A promise-based HTTP client used to simulate the API call to the AI backend. |
| `@react-native-community/netinfo` | 11.4.1 | Used to detect if the device has an active internet connection on the Home Screen. |
| `lottie-react-native` | ~7.3.1 | Renders After Effects animations natively (used for the splash screen). |

## 4. Setup & Installation Commands

To run this project locally, ensure you have Node.js installed, then follow these steps:

1. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Start the Expo server:**
   ```bash
   npx expo start -c
   ```

3. **Run on a device/emulator:**
   - Scan the QR code with the Expo Go app on your physical device.
   - Or press `a` to open in an Android Emulator.
   - Or press `w` to run it in your Web Browser.

## 5. App Icon Suggestion

**Design Concept**: A clean, modern icon featuring a minimalist white microphone inside a speech bubble, set against a dark blue (`#1E3A8A`) background. 
**Why**: It immediately conveys the "Voice" and "Debate" aspects of the app while adhering to the dark blue and white theme.

## 6. Splash Screen Design Suggestion

**Design Concept**: A centered Lottie animation of a microphone pulsing or sound waves fluctuating, indicating "listening" or "AI thinking". Below the animation, the text "AI Voice Debate" in bold dark blue, and a subtitle "Practice & Improve" in slate gray.
**Background**: Pure white (`#FFFFFF`) to make the dark blue animation and text stand out, providing a crisp, professional entry point to the app.
