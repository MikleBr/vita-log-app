import { colors } from '@/constants/theme';
import { Stack } from 'expo-router';

export default function GeneralDataLayout() {
  return (
    <Stack screenOptions={{
      headerShown: false,
      contentStyle: {
        backgroundColor: colors.background
      }
    }}>
      <Stack.Screen
        name="index"
        options={{
          title: 'Общие данные',
          headerShown: false,
          headerStyle: {
            backgroundColor: '#ffffff',
          },
          headerTitleStyle: {
            color: '#0f172a',
            fontSize: 18,
            fontWeight: '600',
          },
          headerTintColor: '#0f172a',
        }}
      />
      <Stack.Screen
        name="edit"
        options={{
          title: 'Редактирование',
          headerShown: false,
          presentation: 'modal',
        }}
      />
    </Stack>
  );
}
