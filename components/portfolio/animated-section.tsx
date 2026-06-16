import { StyleProp, View, ViewStyle } from 'react-native';

interface AnimatedSectionProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  delay?: number;
}

export function AnimatedSection({ children, style }: AnimatedSectionProps) {
  return <View style={style}>{children}</View>;
}
