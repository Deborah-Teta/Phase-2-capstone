'use client';
import useUser from '../../hooks/useUser';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { supabase } from '../../lib/supabase'; // remove this if not using supabase
import { logoutUser } from '../../lib/auth'; // your own logout function

export default function ProfilePage() {
  const user = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push('/login'); // redirect if not logged in
  }, [user]);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="max-w-md mx-auto mt-20">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Name:</strong> {user.name}</p>
      <button
        className="mt-4 bg-red-500 text-white p-2"
        onClick={async () => {
          await logoutUser(); // call your JWT-based logout
          router.push('/login');
        }}
      >
        Logout
      </button>
    </div>
  );
}
