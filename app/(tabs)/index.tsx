import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AboutSection } from '@/components/portfolio/about-section';
import { PortfolioHeader } from '@/components/portfolio/portfolio-header';
import { SkillsSection } from '@/components/portfolio/skills-section';
import { ThemedView } from '@/components/themed-view';
import { portfolioProfile } from '@/constants/portfolio-data';

export default function ProfileScreen() {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedView style={styles.container}>
          <PortfolioHeader name={portfolioProfile.name} tagline={portfolioProfile.tagline} />
          <AboutSection
            bio={portfolioProfile.bio}
            yearsOfExperience={portfolioProfile.yearsOfExperience}
            projectsCompleted={portfolioProfile.projectsCompleted}
            certificatesCount={portfolioProfile.certificatesCount}
          />
          <SkillsSection skills={portfolioProfile.skills} />
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
  },
});
