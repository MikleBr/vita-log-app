import { CircleUserRoundIcon, HomeIcon } from "lucide-react-native";
import Animated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import * as Haptics from 'expo-haptics';
import { StyleSheet, View } from "react-native";
import { TabList, TabTrigger } from "expo-router/ui";
import { usePathname } from "expo-router";
import { useEffect } from "react";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";


export function TabBar({ state }: BottomTabBarProps) {
  const pathname = usePathname();
  const activeTab = useSharedValue(0);

  useEffect(() => {
    // Определяем активный таб по текущему пути
    if (pathname === '/' || pathname === '/home') {
      activeTab.value = withSpring(0, {
        damping: 15,
        stiffness: 150,
      });
    } else if (pathname === '/general-data' || pathname.startsWith('/general-data')) {
      activeTab.value = withSpring(1, {
        damping: 15,
        stiffness: 150,
      });
    }
  }, [pathname, activeTab]);

  // Анимированный стиль для фонового круга
  const animatedBackgroundStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: activeTab.value * 56 }, // 56 = ширина таба + gap
      ],
    };
  });

  // Анимированные стили для иконок
  const homeIconActiveStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      activeTab.value,
      [0, 1],
      [1, 0],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      activeTab.value,
      [0, 1],
      [1.1, 0.9],
      Extrapolation.CLAMP
    );
    return {
      opacity,
      transform: [{ scale }],
      position: 'absolute',
    };
  });

  const homeIconInactiveStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      activeTab.value,
      [0, 1],
      [0, 1],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      activeTab.value,
      [0, 1],
      [1.1, 0.9],
      Extrapolation.CLAMP
    );
    return {
      opacity,
      transform: [{ scale }],
      position: 'absolute',
    };
  });

  const profileIconActiveStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      activeTab.value,
      [0, 1],
      [0, 1],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      activeTab.value,
      [0, 1],
      [0.9, 1.1],
      Extrapolation.CLAMP
    );
    return {
      opacity,
      transform: [{ scale }],
      position: 'absolute',
    };
  });

  const profileIconInactiveStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      activeTab.value,
      [0, 1],
      [1, 0],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      activeTab.value,
      [0, 1],
      [0.9, 1.1],
      Extrapolation.CLAMP
    );
    return {
      opacity,
      transform: [{ scale }],
      position: 'absolute',
    };
  });

  return <View style={styles.tabListContainer}>
    <TabList style={styles.tabList}>
      {/* Анимированный фоновый круг */}
      <Animated.View
        style={[
          styles.activeTabBackground,
          animatedBackgroundStyle
        ]}
      />

      <TabTrigger
        name="home"
        href="/"
        style={styles.tabTrigger}
        onPressIn={() => {
          if (process.env.EXPO_OS === 'ios') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }
        }}
      >
        <View style={styles.iconContainer}>
          <Animated.View style={homeIconActiveStyle}>
            <HomeIcon size={28} color="#3b82f6" />
          </Animated.View>
          <Animated.View style={homeIconInactiveStyle}>
            <HomeIcon size={28} color="#9ca3af" />
          </Animated.View>
        </View>
      </TabTrigger>

      <TabTrigger
        name="search"
        href="/general-data"
        style={styles.tabTrigger}
        onPressIn={() => {
          if (process.env.EXPO_OS === 'ios') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }
        }}
      >
        <View style={styles.iconContainer}>
          <Animated.View style={profileIconActiveStyle}>
            <CircleUserRoundIcon size={28} color="#3b82f6" />
          </Animated.View>
          <Animated.View style={profileIconInactiveStyle}>
            <CircleUserRoundIcon size={28} color="#9ca3af" />
          </Animated.View>
        </View>
      </TabTrigger>
    </TabList>
  </View>
}


const styles = StyleSheet.create({
  tabListContainer: {
    position: "absolute",
    bottom: 16,
    alignSelf: "center",
  },
  tabList: {
    display: "flex",
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: '#ffffff',
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    position: 'relative',
  },
  tabTrigger: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  iconContainer: {
    width: 28,
    height: 28,
    position: 'relative',
  },
  activeTabBackground: {
    position: 'absolute',
    width: 48,
    height: 48,
    backgroundColor: '#eff6ff',
    borderRadius: 24,
    top: 8,
    left: 8,
    zIndex: 1,
  },
});
