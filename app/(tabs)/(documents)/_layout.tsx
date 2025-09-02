import { colors } from '@/constants/theme';
import { Stack } from 'expo-router';

export default function StackLayout() {
  return (
    <Stack screenOptions={{
      headerShown: false,
      contentStyle: {
        backgroundColor: colors.background
      }
    }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="[id]" />
      <Stack.Screen name="upload" options={{
        presentation: 'modal',
      }} />
    </Stack>
  );
}
