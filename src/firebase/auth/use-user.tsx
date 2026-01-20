'use client';

import { onIdTokenChanged, type User as FirebaseUser } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { useAuth } from '../provider';

export interface User extends FirebaseUser {
  // add any custom properties here
}

export function useUser() {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [claims, setClaims] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (user) => {
      if (user) {
        const token = await user.getIdTokenResult();
        setUser(user as User);
        setClaims(token.claims);
      } else {
        setUser(null);
        setClaims(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  return { user, claims, loading };
}
