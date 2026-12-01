import { router } from 'expo-router';

import { useSession } from '@/hooks/authContext';
import ResetPasswordScreen from '@/screens/resetPasswordScreen';

export default function Login() {
    const { signIn } = useSession();
    
    return (
    <ResetPasswordScreen></ResetPasswordScreen>
    );
}
