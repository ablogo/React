import { createContext } from 'react';
import WebSocketClient from '@/utils/ws';

export const WsClientContext = createContext<WebSocketClient>(new WebSocketClient());
