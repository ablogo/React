import { router } from 'expo-router';

import { useSession } from '@/hooks/authContext';
import Dashboard from '@/screens/dashboardScreen';

export default function Login() {
    const { session, isLoading } = useSession();
    console.log('dashboard: ' + session + '\n' + isLoading);
    
    return (
    <Dashboard></Dashboard>
    );
}
