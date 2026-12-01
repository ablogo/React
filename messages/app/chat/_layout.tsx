import { Stack } from 'expo-router';
import { useContext, useEffect } from 'react';

import { WsClientContext } from '@/hooks/wsContext';

export default function AppLayout() {
  console.log('_layout chat render');
  const ws = useContext(WsClientContext);

  useEffect(() => {
    ws.start();
  }, []);

  return (
    <WsClientContext value={ws}>
      <Stack screenOptions={{ headerShown: false }} />
    </WsClientContext>
  );
}
