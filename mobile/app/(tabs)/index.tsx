import { Redirect } from 'expo-router';

// (tabs)/index — just bounce to the first real tab
export default function TabsIndex() {
  return <Redirect href="/(tabs)/arizalar" />;
}
