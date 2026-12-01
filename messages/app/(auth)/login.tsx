import { router } from 'expo-router';

import { useSession } from '@/hooks/authContext';
import LoginScreen from '@/screens/loginScreen';

export default function Login() {
  const { isLoading, session } = useSession();
  console.log('login page: ' + session + '\n' + isLoading)
  
  return (
      <LoginScreen></LoginScreen>
  );
}
