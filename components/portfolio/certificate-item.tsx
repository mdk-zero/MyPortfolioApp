import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { Certificate } from '@/constants/portfolio-data';

import { AnimatedPressableCard } from './animated-pressable';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface CertificateItemProps {
  certificate: Certificate;
  onOpenLink: (url: string) => void;
}

export function CertificateItem({ certificate, onOpenLink }: CertificateItemProps) {
  const colorScheme = useColorScheme() ?? 'light';

  return (
    <AnimatedPressableCard
      scale={0.98}
      onPress={() => certificate.url && onOpenLink(certificate.url)}
      disabled={!certificate.url}
      style={[
        styles.item,
        {
          backgroundColor: Colors[colorScheme].card,
          shadowColor: Colors[colorScheme].text,
          borderColor: Colors[colorScheme].border,
          opacity: certificate.url ? 1 : 0.8,
        },
      ]}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: `${Colors[colorScheme].primary}20` },
        ]}>
        <IconSymbol name="medal.fill" size={22} color={Colors[colorScheme].primary} />
      </View>
      <ThemedText style={styles.title}>{certificate.title}</ThemedText>
      {certificate.url && (
        <IconSymbol name="chevron.right" size={20} color={Colors[colorScheme].icon} />
      )}
    </AnimatedPressableCard>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
    gap: 14,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    flex: 1,
    lineHeight: 22,
    fontWeight: '500',
  },
});
