import { type ReactNode, useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';

import { auth } from '../services/firebaseConnection';

interface PrivateProps {
  children: ReactNode;
}

export function Private({ children }: PrivateProps) {
  const [loading, setLoading] = useState(true);
  const [signed, setSigned] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setSigned(user ? true : false);
      setLoading(false);
    });

    return () => {
      unsub();
    };
  }, []);

  if (loading) {
    return <></>;
  }

  if (!signed) {
    return <Navigate to="/login" />;
  }

  return children;
}
