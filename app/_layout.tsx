import { Stack } from 'expo-router';
import { StyleSheet } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function StackLayout() {
  return <SafeAreaView style={styles.container}>
  <Stack screenOptions={{
    headerShown: false
  }} />
</SafeAreaView>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
});
