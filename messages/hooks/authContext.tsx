import { use, createContext, type PropsWithChildren, useState } from 'react';
import { setStorageItem, removeStorageItem } from './useStorageState';
import { signIn } from '@/utils/user';

const AuthContext = createContext<{
  signIn: (email: string, password: string) => Promise<boolean>;
  signOut: () => void;
  session: boolean;
  isLoading: boolean;
}>({
  signIn: async () => false,
  signOut: () => null,
  session: false,
  isLoading: true,
});

// This hook can be used to access the user info.
export function useSession() {
  const value = use(AuthContext);
  if (!value) {
    throw new Error('useSession must be wrapped in a <SessionProvider />');
  }
  return value;
}

function signOut() {
  console.log("Bye bye")
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [isLoading, setLoading] = useState(true);
  const [session, setSession] = useState(false);

  return (
    <AuthContext.Provider
      value={{
        signIn: async (email: string, password: string) => {
          let result = await signIn(email, password);
          setSession(result);
          return result;
        },
        signOut: () => {
          setSession(false);
          removeStorageItem('token');
        },
        session: session,
        isLoading,
      }}>
      {children}
    </AuthContext.Provider>
  );
}
