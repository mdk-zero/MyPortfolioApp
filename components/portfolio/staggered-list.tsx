import { useEffect } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withDelay,
} from 'react-native-reanimated';

interface StaggeredListProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  staggerDelay?: number;
  index?: number;
}

export function StaggeredItem({
  children,
  style,
  staggerDelay = 80,
  index = 0,
}: StaggeredListProps) {
  const opacity = useSharedValue(0);
  const translateX = useSharedValue(-16);

  useEffect(() => {
    opacity.value = withDelay(
      index * staggerDelay,
      withSpring(1, { damping: 18, stiffness: 120 })
    );
    translateX.value = withDelay(
      index * staggerDelay,
      withSpring(0, { damping: 18, stiffness: 120 })
    );
  }, [opacity, translateX, index, staggerDelay]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateX: translateX.value }],
  }));

  return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
}
