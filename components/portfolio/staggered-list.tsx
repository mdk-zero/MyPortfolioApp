import { StyleProp, View, ViewStyle } from 'react-native';

interface StaggeredListProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  staggerDelay?: number;
  index?: number;
}

export function StaggeredItem({
  children,
  style,
}: StaggeredListProps) {
  return <View style={style}>{children}</View>;
}
