import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ContactSection } from '@/components/portfolio/contact-section';
import { ThemedView } from '@/components/themed-view';
import { portfolioProfile } from '@/constants/portfolio-data';

export default function ContactScreen() {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ThemedView style={styles.container}>
        <ContactSection
          email={portfolioProfile.email}
          location={portfolioProfile.location}
          socials={portfolioProfile.socials}
        />
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
});
