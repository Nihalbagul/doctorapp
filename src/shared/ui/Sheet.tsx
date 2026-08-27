import { useEffect, useRef, type PropsWithChildren } from 'react';
import { Animated, Modal, Pressable, StyleSheet, View } from 'react-native';

import { useTheme } from '@/shared/theme/ThemeProvider';

interface SheetProps extends PropsWithChildren {
  visible: boolean;
  onClose: () => void;
}

/**
 * Hand-rolled Modal + Animated bottom sheet — deliberately avoids pulling in
 * @gorhom/bottom-sheet (reanimated + gesture-handler wiring) for this single
 * use case. Trade-off documented in the README.
 */
export function Sheet({ visible, onClose, children }: SheetProps) {
  const { palette, radius, spacing } = useTheme();
  const translateY = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: visible ? 0 : 300,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [visible, translateY]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={[StyleSheet.absoluteFill, { backgroundColor: palette.overlay }]} onPress={onClose} />
      <Animated.View
        style={[
          styles.sheet,
          {
            backgroundColor: palette.surface,
            borderTopLeftRadius: radius.lg,
            borderTopRightRadius: radius.lg,
            padding: spacing.lg,
            transform: [{ translateY }],
          },
        ]}
      >
        <View style={[styles.grabber, { backgroundColor: palette.border }]} />
        {children}
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '80%' },
  grabber: { width: 36, height: 4, borderRadius: 2, alignSelf: 'center', marginBottom: 12 },
});
