import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../lib/AuthProvider';

interface RequireAuthProps {
  children: JSX.Element;
  adminOnly?: boolean;
}

export default function RequireAuth({ children, adminOnly = false }: RequireAuthProps) {
  const navigate = useNavigate();
  const { user, loading, isAdmin, adminChecked } = useAuth();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (loading) return;

    if (!user) {
      navigate('/login');
      return;
    }

    if (adminOnly) {
      if (!adminChecked) return;
      if (!isAdmin) {
        navigate('/not-authorized');
        return;
      }
    }

    setReady(true);
  }, [loading, user, adminOnly, isAdmin, adminChecked, navigate]);

  if (loading || (adminOnly && !adminChecked) || !ready) {
    return <div className="flex items-center justify-center h-screen text-lg">Loading...</div>;
  }

  return children;
}
