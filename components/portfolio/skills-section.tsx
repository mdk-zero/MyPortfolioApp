import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { Skill } from '@/constants/portfolio-data';

import { AnimatedSection } from './animated-section';
import { SectionHeader } from './section-header';
import { StaggeredItem } from './staggered-list';

interface SkillChipProps {
  skill: Skill;
  index: number;
}

function SkillChip({ skill, index }: SkillChipProps) {
  const colorScheme = useColorScheme() ?? 'light';

  return (
    <StaggeredItem index={index} staggerDelay={50}>
      <View
        style={[
          styles.chip,
          {
            backgroundColor: Colors[colorScheme].card,
            shadowColor: Colors[colorScheme].text,
            borderColor: Colors[colorScheme].border,
          },
        ]}>
        <FontAwesome5
          name={skill.icon}
          size={14}
          color={Colors[colorScheme].primary}
          style={styles.chipIcon}
          brand
        />
        <ThemedText style={styles.chipText}>{skill.name}</ThemedText>
      </View>
    </StaggeredItem>
  );
}

interface SkillsSectionProps {
  skills: Skill[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <ThemedView style={styles.container}>
      <AnimatedSection>
        <SectionHeader title="Technical Skills" />
      </AnimatedSection>
      <View style={styles.chipContainer}>
        {skills.map((skill, index) => (
          <SkillChip key={skill.name} skill={skill} index={index} />
        ))}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 24,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  chipIcon: {
    marginTop: 1,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
