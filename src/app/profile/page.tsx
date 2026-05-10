'use client';
import { useSession } from 'next-auth/react';

export default function UserProfile() {
  const { data: session, status } = useSession();

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'unauthenticated') return <p>Not logged in</p>;

  return (
    <div>
      <p>Name: {session?.user.name}</p>
      <p>Email: {session?.user.email}</p>
      <p>ID: {session?.user.id}</p>
    </div>
  );
}