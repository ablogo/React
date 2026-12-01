import { Stack } from 'expo-router';

export default function AppLayout() {
  // Renders the navigation stack for all authenticated app routes
  console.log('_layout (app) render');
  return <Stack screenOptions={{ headerShown: false }} />;
}
