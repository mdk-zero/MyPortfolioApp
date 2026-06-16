import { Linking, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { SocialLink } from '@/constants/portfolio-data';

import { AnimatedPressableCard } from './animated-pressable';
import { AnimatedSection } from './animated-section';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface ContactSectionProps {
  email: string;
  location: string;
  socials: SocialLink[];
}

export function ContactSection({ email, location, socials }: ContactSectionProps) {
  const colorScheme = useColorScheme() ?? 'light';

  const handleEmailPress = async () => {
    const mailtoUrl = `mailto:${email}`;
    const canOpen = await Linking.canOpenURL(mailtoUrl);
    if (canOpen) {
      await Linking.openURL(mailtoUrl);
    }
  };

  const handleSocialPress = async (url: string) => {
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <AnimatedSection style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          Let&apos;s Work Together
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Have a project in mind? Send a message and I&apos;ll get back to you within 24 hours.
        </ThemedText>
      </AnimatedSection>

      <AnimatedSection delay={150} style={styles.cardContainer}>
        <ThemedView
          style={[
            styles.contactCard,
            {
              backgroundColor: Colors[colorScheme].card,
              shadowColor: Colors[colorScheme].text,
              borderColor: Colors[colorScheme].border,
            },
          ]}>
          <AnimatedPressableCard
            onPress={handleEmailPress}
            style={[
              styles.emailButton,
              { backgroundColor: Colors[colorScheme].primary },
            ]}>
            <IconSymbol name="envelope.fill" size={22} color="#ffffff" />
            <ThemedText style={styles.emailButtonText}>Email Me</ThemedText>
          </AnimatedPressableCard>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View
              style={[
                styles.infoIcon,
                { backgroundColor: Colors[colorScheme].border },
              ]}>
              <IconSymbol name="envelope.fill" size={16} color={Colors[colorScheme].primary} />
            </View>
            <ThemedText style={styles.infoText}>{email}</ThemedText>
          </View>

          <View style={styles.infoRow}>
            <View
              style={[
                styles.infoIcon,
                { backgroundColor: Colors[colorScheme].border },
              ]}>
              <IconSymbol name="paperplane.fill" size={16} color={Colors[colorScheme].primary} />
            </View>
            <ThemedText style={styles.infoText}>{location}</ThemedText>
          </View>
        </ThemedView>
      </AnimatedSection>

      <AnimatedSection delay={300}>
        <ThemedText style={styles.socialsLabel}>Find me on</ThemedText>
        <View style={styles.socialsContainer}>
          {socials.map((social, index) => (
            <AnimatedPressableCard
              key={social.id}
              onPress={() => handleSocialPress(social.url)}
              scale={0.95}
              style={[
                styles.socialButton,
                {
                  backgroundColor: Colors[colorScheme].card,
                  shadowColor: Colors[colorScheme].text,
                  borderColor: Colors[colorScheme].border,
                },
              ]}>
              <ThemedText style={styles.socialName}>{social.name}</ThemedText>
            </AnimatedPressableCard>
          ))}
        </View>
      </AnimatedSection>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 16,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  title: {
    fontSize: 30,
    marginBottom: 10,
    textAlign: 'center',
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    opacity: 0.75,
    lineHeight: 24,
  },
  cardContainer: {
    marginBottom: 28,
  },
  contactCard: {
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 6,
  },
  emailButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    width: '100%',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
  emailButtonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    marginVertical: 22,
    backgroundColor: 'rgba(128, 128, 128, 0.25)',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 14,
  },
  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    fontSize: 15,
    opacity: 0.9,
    fontWeight: '500',
  },
  socialsLabel: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    opacity: 0.6,
    marginBottom: 14,
  },
  socialsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 14,
  },
  socialButton: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 16,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },
  socialName: {
    fontSize: 15,
    fontWeight: '700',
  },
});
