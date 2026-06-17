import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

import { SectionHeader } from './section-header';

interface AboutSectionProps {
  bio: string;
  yearsOfExperience: number;
  projectsCompleted: number;
  certificatesCount: number;
}

interface StatItemProps {
  value: number | string;
  label: string;
}

function StatItem({ value, label }: StatItemProps) {
  const colorScheme = useColorScheme() ?? 'light';

  return (
    <ThemedView
      style={[
        styles.statCard,
        {
          backgroundColor: Colors[colorScheme].card,
          shadowColor: Colors[colorScheme].text,
        },
      ]}>
      <ThemedText type="title" style={styles.statValue}>
        {value}
      </ThemedText>
      <ThemedText style={styles.statLabel}>{label}</ThemedText>
    </ThemedView>
  );
}

export function AboutSection({
  bio,
  yearsOfExperience,
  projectsCompleted,
  certificatesCount,
}: AboutSectionProps) {
  const colorScheme = useColorScheme() ?? 'light';

  return (
    <ThemedView style={styles.container}>
      <ThemedView>
        <SectionHeader title="About Me" />
      </ThemedView>
      <ThemedView>
        <ThemedView
          style={[
            styles.bioCard,
            {
              backgroundColor: Colors[colorScheme].card,
              shadowColor: Colors[colorScheme].text,
            },
          ]}>
          <ThemedText style={styles.bio}>{bio}</ThemedText>
        </ThemedView>
      </ThemedView>
      <View style={styles.statsRow}>
        <StatItem value={`${yearsOfExperience}+`} label="Years" />
        <StatItem value={`${projectsCompleted}+`} label="Projects" />
        <StatItem value={certificatesCount} label="Certificates" />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  bioCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },
  bio: {
    fontSize: 15,
    lineHeight: 26,
    opacity: 0.9,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 18,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },
  statValue: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 6,
    opacity: 0.7,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
