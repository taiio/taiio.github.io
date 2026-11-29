import { useSearchParams } from 'react-router-dom';
import RoomView from './RoomView';

export default function RoomClient() {
  const [sp] = useSearchParams();
  return <RoomView code={(sp.get('c') || '').toUpperCase()} auto={sp.get('auto') === '1'} />;
}
