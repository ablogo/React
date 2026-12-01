import { Text, View } from 'react-native';
import { useSession } from '@/hooks/authContext';

import StartScreen from '@/screens/startScreen';

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <StartScreen></StartScreen>
    </View>
  );
}