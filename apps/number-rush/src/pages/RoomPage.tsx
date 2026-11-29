import RoomClient from '@/components/RoomClient';

// A static site cannot pre-build every room code, so the code travels as /room/?c=ABCDE.
export default function RoomPage() {
  return <RoomClient />;
}
