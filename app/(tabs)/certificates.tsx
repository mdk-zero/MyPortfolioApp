import { Linking, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnimatedSection } from '@/components/portfolio/animated-section';
import { CertificateItem } from '@/components/portfolio/certificate-item';
import { SectionHeader } from '@/components/portfolio/section-header';
import { StaggeredItem } from '@/components/portfolio/staggered-list';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { portfolioProfile } from '@/constants/portfolio-data';

export default function CertificatesScreen() {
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
            <SectionHeader title="Certificates" />
            <ThemedText style={styles.intro}>
              Professional certifications and achievements across {portfolioProfile.certificatesCount}{' '}
              tech areas.
            </ThemedText>
          </AnimatedSection>
          {portfolioProfile.certificates.map((certificate, index) => (
            <StaggeredItem key={certificate.id} index={index} staggerDelay={60}>
              <CertificateItem certificate={certificate} onOpenLink={handleOpenLink} />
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
