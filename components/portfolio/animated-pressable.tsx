import { PropsWithChildren } from 'react';
import { Pressable, PressableProps, StyleProp, ViewStyle } from 'react-native';

interface AnimatedPressableProps extends PressableProps {
  style?: StyleProp<ViewStyle>;
  scale?: number;
}

export function AnimatedPressableCard({
  children,
  style,
  ...pressableProps
}: PropsWithChildren<AnimatedPressableProps>) {
  return (
    <Pressable style={style} {...pressableProps}>
      {children}
    </Pressable>
  );
}
