import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface SectionHeaderProps {
  title: string;
}

export function SectionHeader({ title }: SectionHeaderProps) {
  const colorScheme = useColorScheme() ?? 'light';

  return (
    <View style={styles.container}>
      <View style={[styles.accent, { backgroundColor: Colors[colorScheme].primary }]} />
      <ThemedText type="subtitle" style={styles.header}>
        {title}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    marginTop: 8,
  },
  accent: {
    width: 4,
    height: 22,
    borderRadius: 2,
    marginRight: 10,
  },
  header: {
    fontSize: 20,
    fontWeight: '700',
  },
});
