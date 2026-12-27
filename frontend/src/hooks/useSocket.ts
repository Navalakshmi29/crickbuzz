import { useContext } from 'react';
import { SocketContext } from '../context/SocketContext.tsx';

export function useSocket() {
  return useContext(SocketContext);
}
