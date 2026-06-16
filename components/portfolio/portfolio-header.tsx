import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withDelay,
} from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface PortfolioHeaderProps {
  name: string;
  tagline: string;
}

export function PortfolioHeader({ name, tagline }: PortfolioHeaderProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const imageScale = useSharedValue(0.8);
  const imageOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(16);

  useEffect(() => {
    imageScale.value = withSpring(1, { damping: 12, stiffness: 100 });
    imageOpacity.value = withDelay(100, withSpring(1, { damping: 12, stiffness: 100 }));
    textOpacity.value = withDelay(300, withSpring(1, { damping: 16, stiffness: 120 }));
    textTranslateY.value = withDelay(300, withSpring(0, { damping: 16, stiffness: 120 }));
  }, [imageScale, imageOpacity, textOpacity, textTranslateY]);

  const imageAnimatedStyle = useAnimatedStyle(() => ({
    opacity: imageOpacity.value,
    transform: [{ scale: imageScale.value }],
  }));

  const textAnimatedStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));

  return (
    <ThemedView style={styles.container}>
      <Animated.View
        style={[
          styles.avatarContainer,
          {
            backgroundColor: Colors[colorScheme].card,
            borderColor: Colors[colorScheme].primary,
            shadowColor: Colors[colorScheme].primary,
          },
          imageAnimatedStyle,
        ]}>
        <Image
          source={require('@/assets/images/avatar.jpg')}
          style={styles.avatar}
          contentFit="cover"
          transition={400}
        />
      </Animated.View>
      <Animated.View style={[styles.textContainer, textAnimatedStyle]}>
        <ThemedText type="title" style={styles.name}>
          {name}
        </ThemedText>
        <View style={styles.taglineContainer}>
          <ThemedText style={styles.tagline}>{tagline}</ThemedText>
        </View>
      </Animated.View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 32,
    paddingHorizontal: 16,
  },
  avatarContainer: {
    width: 132,
    height: 132,
    borderRadius: 66,
    overflow: 'hidden',
    borderWidth: 4,
    marginBottom: 20,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    alignItems: 'center',
  },
  name: {
    fontSize: 32,
    lineHeight: 40,
    textAlign: 'center',
    fontWeight: '800',
  },
  taglineContainer: {
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  tagline: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.5,
    textAlign: 'center',
    opacity: 0.85,
  },
});
