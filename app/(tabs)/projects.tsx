import { Linking, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnimatedSection } from '@/components/portfolio/animated-section';
import { ProjectCard } from '@/components/portfolio/project-card';
import { SectionHeader } from '@/components/portfolio/section-header';
import { StaggeredItem } from '@/components/portfolio/staggered-list';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { portfolioProfile } from '@/constants/portfolio-data';

export default function ProjectsScreen() {
  const handleOpenLink = async (url: string) => {
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedView style={styles.container}>
          <AnimatedSection>
            <SectionHeader title="Featured Projects" />
            <ThemedText style={styles.intro}>
              A selection of projects that showcase full-stack development, UI/UX design, and
              real-world problem solving.
            </ThemedText>
          </AnimatedSection>
          {portfolioProfile.projects.map((project, index) => (
            <StaggeredItem key={project.id} index={index} staggerDelay={100}>
              <ProjectCard project={project} onOpenLink={handleOpenLink} />
            </StaggeredItem>
          ))}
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
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  intro: {
    fontSize: 14,
    lineHeight: 22,
    opacity: 0.8,
    marginBottom: 18,
  },
});
