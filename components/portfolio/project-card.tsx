import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { Project } from '@/constants/portfolio-data';

import { AnimatedPressableCard } from './animated-pressable';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface ProjectCardProps {
  project: Project;
  onOpenLink: (url: string) => void;
}

export function ProjectCard({ project, onOpenLink }: ProjectCardProps) {
  const colorScheme = useColorScheme() ?? 'light';

  return (
    <AnimatedPressableCard scale={0.98}>
      <ThemedView
        style={[
          styles.card,
          {
            backgroundColor: Colors[colorScheme].card,
            shadowColor: Colors[colorScheme].text,
            borderColor: Colors[colorScheme].border,
          },
        ]}>
        <View
          style={[
            styles.imagePlaceholder,
            { backgroundColor: `${Colors[colorScheme].primary}12` },
          ]}>
          <FontAwesome5
            name="code"
            size={48}
            color={Colors[colorScheme].primary}
            style={styles.projectIcon}
          />
        </View>

        <View style={styles.content}>
          <ThemedText type="subtitle" style={styles.title}>
            {project.title}
          </ThemedText>
          <ThemedText style={styles.description}>{project.description}</ThemedText>

          <View style={styles.techRow}>
            {project.technologies.map((tech) => (
              <View
                key={tech}
                style={[
                  styles.techChip,
                  { backgroundColor: Colors[colorScheme].border },
                ]}>
                <ThemedText style={styles.techText}>{tech}</ThemedText>
              </View>
            ))}
          </View>

          <View style={styles.actionsRow}>
            {project.liveUrl && (
              <AnimatedPressableCard
                scale={0.95}
                onPress={() => onOpenLink(project.liveUrl!)}
                style={styles.actionButton}>
                <IconSymbol
                  name="paperplane.fill"
                  size={16}
                  color={Colors[colorScheme].primary}
                />
                <ThemedText type="link" style={styles.actionText}>
                  Live
                </ThemedText>
              </AnimatedPressableCard>
            )}
            {project.codeUrl && (
              <AnimatedPressableCard
                scale={0.95}
                onPress={() => onOpenLink(project.codeUrl!)}
                style={styles.actionButton}>
                <IconSymbol
                  name="chevron.left.forwardslash.chevron.right"
                  size={16}
                  color={Colors[colorScheme].primary}
                />
                <ThemedText type="link" style={styles.actionText}>
                  Code
                </ThemedText>
              </AnimatedPressableCard>
            )}
          </View>
        </View>
      </ThemedView>
    </AnimatedPressableCard>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  imagePlaceholder: {
    height: 160,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  projectIcon: {
    opacity: 0.8,
  },
  content: {
    padding: 18,
  },
  title: {
    fontSize: 18,
    marginBottom: 8,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    opacity: 0.8,
    marginBottom: 14,
  },
  techRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  techChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  techText: {
    fontSize: 12,
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  actionText: {
    lineHeight: 20,
    fontWeight: '600',
  },
});
