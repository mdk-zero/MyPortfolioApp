import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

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

  return (
    <ThemedView style={styles.container}>
      <View
        style={[
          styles.avatarContainer,
          {
            backgroundColor: Colors[colorScheme].card,
            borderColor: Colors[colorScheme].primary,
            shadowColor: Colors[colorScheme].primary,
          },
        ]}>
        <Image
          source={require('@/assets/images/avatar.jpg')}
          style={styles.avatar}
          contentFit="cover"
        />
      </View>
      <View style={styles.textContainer}>
        <ThemedText type="title" style={styles.name}>
          {name}
        </ThemedText>
        <View style={styles.taglineContainer}>
          <ThemedText style={styles.tagline}>{tagline}</ThemedText>
        </View>
      </View>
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
