import { SplashScreen } from 'expo-router';
import { useSession } from '@/hooks/authContext';

SplashScreen.preventAutoHideAsync();

export default function SplashScreenController() {
  const { isLoading } = useSession();
  console.log('splash: ' + isLoading);

  if (!isLoading) {
    SplashScreen.hide();
  }

  return null;
}
