import React, { useEffect, ReactNode } from 'react';
import {
  Modal,
  View,
  Pressable,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  useAnimatedGestureHandler,
} from 'react-native-reanimated';
import {
  PanGestureHandler,
  PanGestureHandlerGestureEvent,
} from 'react-native-gesture-handler';

const { height: screenHeight } = Dimensions.get('window');
const DEFAULT_MODAL_HEIGHT = screenHeight * 0.5;
const CLOSE_THRESHOLD = 100;

type BaseModalProps = {
  isVisible: boolean;
  onClose: () => void;
  children: ReactNode;
  modalHeight?: number;
  enablePanGesture?: boolean;
  showDragHandle?: boolean;
  backgroundColor?: string;
};

export default function BaseModal({
  isVisible,
  onClose,
  children,
  modalHeight = DEFAULT_MODAL_HEIGHT,
  enablePanGesture = true,
  showDragHandle = true,
  backgroundColor = '#1C1C1E',
}: BaseModalProps) {
  const translateY = useSharedValue(modalHeight);
  const overlayOpacity = useSharedValue(0);

  useEffect(() => {
    if (isVisible) {
      // Показываем модальное окно
      overlayOpacity.value = withTiming(1, { duration: 300 });
      translateY.value = withSpring(0, {
        damping: 20,
        stiffness: 200,
      });
    } else {
      // Скрываем модальное окно
      overlayOpacity.value = withTiming(0, { duration: 200 });
      translateY.value = withSpring(modalHeight, {
        damping: 20,
        stiffness: 200,
      });
    }
  }, [isVisible, overlayOpacity, translateY, modalHeight]);

  const closeModal = () => {
    overlayOpacity.value = withTiming(0, { duration: 200 });
    translateY.value = withSpring(modalHeight, {
      damping: 20,
      stiffness: 200,
    }, () => {
      runOnJS(onClose)();
    });
  };

  const panGestureHandler = useAnimatedGestureHandler<PanGestureHandlerGestureEvent>({
    onStart: () => {
      // Начало жеста
    },
    onActive: (event: PanGestureHandlerGestureEvent['nativeEvent']) => {
      // Разрешаем только движение вниз
      if (event.translationY > 0) {
        translateY.value = event.translationY;
        // Уменьшаем прозрачность overlay при движении вниз
        const progress = event.translationY / CLOSE_THRESHOLD;
        overlayOpacity.value = Math.max(0, 1 - progress * 0.5);
      }
    },
    onEnd: (event: PanGestureHandlerGestureEvent['nativeEvent']) => {
      // Если свайп вниз больше порогового значения или скорость высокая - закрываем
      if (event.translationY > CLOSE_THRESHOLD || event.velocityY > 500) {
        overlayOpacity.value = withTiming(0, { duration: 200 });
        translateY.value = withSpring(modalHeight, {
          damping: 20,
          stiffness: 200,
        }, () => {
          runOnJS(onClose)();
        });
      } else {
        // Возвращаем обратно
        overlayOpacity.value = withTiming(1, { duration: 200 });
        translateY.value = withSpring(0, {
          damping: 20,
          stiffness: 200,
        });
      }
    },
  });

  const overlayAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: overlayOpacity.value,
    };
  });

  const modalAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  const modalContent = (
    <Animated.View style={[
      styles.modalContent,
      { backgroundColor, maxHeight: modalHeight },
      modalAnimatedStyle
    ]}>
      {showDragHandle && <View style={styles.dragHandle} />}
      {children}
    </Animated.View>
  );

  return (
    <Modal
      transparent={true}
      visible={isVisible}
      statusBarTranslucent
      onRequestClose={closeModal}
    >
      <View style={styles.container}>
        <Animated.View style={[styles.overlay, overlayAnimatedStyle]}>
          <Pressable style={styles.overlayPressable} onPress={closeModal} />
        </Animated.View>
        {enablePanGesture ? (
          <PanGestureHandler onGestureEvent={panGestureHandler}>
            {modalContent}
          </PanGestureHandler>
        ) : (
          modalContent
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  overlayPressable: {
    flex: 1,
  },
  modalContent: {
    position: 'absolute',
    bottom: 32,
    left: 16,
    right: 16,
    borderRadius: 32,
    minHeight: 300,
  },
  dragHandle: {
    width: 36,
    height: 4,
    backgroundColor: '#3A3A3C',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
});
