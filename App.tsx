import './global.css';
import React, { useEffect } from 'react';
import {
  StatusBar,
  Text,
  View,
  Pressable,
  useColorScheme,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const insets = useSafeAreaInsets();

  // --- Reanimated test ---
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  useEffect(() => {
    // bounce animation loop
    const interval = setInterval(() => {
      scale.value = withSpring(scale.value === 1 ? 1.2 : 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View
      className="flex-1 items-center justify-center bg-blue-500"
      style={{ paddingTop: insets.top }}
    >
      <Animated.View
        className="w-32 h-32 bg-white rounded-2xl items-center justify-center shadow-lg"
        style={animatedStyle}
      >
        <Text className="text-lg font-bold text-blue-600">
          NativeWind ✅
        </Text>
      </Animated.View>

      <Pressable
        onPress={() => (scale.value = withSpring(1.5))}
        className="mt-10 px-6 py-3 bg-white rounded-full"
      >
        <Text className="text-blue-600 font-semibold text-base">
          Reanimated Test
        </Text>
      </Pressable>
    </View>
  );
}

export default App;
