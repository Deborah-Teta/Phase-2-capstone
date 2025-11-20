'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function useUser() {
  const [user, setUser] = useState(supabase.auth.getUser);

  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_, session) => {
        setUser(session?.user ?? null);
      }
    );
    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  return user;
}
