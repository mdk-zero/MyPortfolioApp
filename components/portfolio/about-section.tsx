import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

import { AnimatedSection } from './animated-section';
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
  delay: number;
}

function StatItem({ value, label, delay }: StatItemProps) {
  const colorScheme = useColorScheme() ?? 'light';

  return (
    <AnimatedSection
      delay={delay}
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
    </AnimatedSection>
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
      <AnimatedSection>
        <SectionHeader title="About Me" />
      </AnimatedSection>
      <AnimatedSection delay={100}>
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
      </AnimatedSection>
      <View style={styles.statsRow}>
        <StatItem value={`${yearsOfExperience}+`} label="Years" delay={200} />
        <StatItem value={`${projectsCompleted}+`} label="Projects" delay={300} />
        <StatItem value={certificatesCount} label="Certificates" delay={400} />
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
