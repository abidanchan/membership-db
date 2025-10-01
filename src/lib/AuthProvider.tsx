import React, { createContext, useContext, useEffect, useMemo, useState, useRef, useCallback } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase } from './supabase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  adminChecked: boolean;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};

async function checkAdminStatus(user: User | null): Promise<boolean> {
  if (!user) return false;
  try {
    const { data, error } = await supabase.rpc('is_admin', { user_id: user.id });
    if (error) {
      console.error('Error checking admin status', error);
      return false;
    }
    return Boolean(data);
  } catch (error) {
    console.error('Unexpected error checking admin status', error);
    return false;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminChecked, setAdminChecked] = useState(false);
  const adminCheckToken = useRef(0);

  const evaluateUser = useCallback(async (nextUser: User | null) => {
    adminCheckToken.current += 1;
    const currentToken = adminCheckToken.current;
    setUser(nextUser);
    setLoading(false);
    setAdminChecked(false);
    const admin = await checkAdminStatus(nextUser);
    if (currentToken !== adminCheckToken.current) {
      return;
    }
    setIsAdmin(admin);
    setAdminChecked(true);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      evaluateUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      evaluateUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [evaluateUser]);

  const signOut = async () => {
    await supabase.auth.signOut();
    await evaluateUser(null);
  };

  const refreshSession = async () => {
    setLoading(true);
    const { data: { session } } = await supabase.auth.getSession();
    await evaluateUser(session?.user ?? null);
  };

  const value = useMemo(() => ({
    user,
    loading,
    isAdmin,
    adminChecked,
    signOut,
    refreshSession,
  }), [user, loading, isAdmin, adminChecked]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
