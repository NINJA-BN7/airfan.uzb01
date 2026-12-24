import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

const AUTH_STORAGE_KEY = 'airfan_admin_session_v1';

export interface AdminUser {
  id?: string;
  username: string;
  displayName: string;
  role: 'admin';
  provider: 'local' | 'supabase';
  loggedInAt: string;
}

interface AdminAuthContextValue {
  user: AdminUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  authMode: 'supabase' | 'demo';
  login: (usernameOrEmail: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

function loadLocalSession(): AdminUser | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminUser;
    if (parsed && parsed.provider === 'local' && typeof parsed.username === 'string') return parsed;
    return null;
  } catch {
    return null;
  }
}

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(() =>
    isSupabaseConfigured ? null : loadLocalSession()
  );
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  // When Supabase is configured, strictly verify auth session + profiles.role === 'admin'
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;
    const client = supabase;

    async function verifySession(userId: string, email: string) {
      const { data: profile, error } = await client
        .from('profiles')
        .select('role, full_name')
        .eq('id', userId)
        .maybeSingle();

      if (!mounted) return;

      if (error || profile?.role !== 'admin') {
        await client.auth.signOut();
        setUser(null);
        setLoading(false);
        return;
      }

      setUser({
        id: userId,
        username: email,
        displayName: profile.full_name || email,
        role: 'admin',
        provider: 'supabase',
        loggedInAt: new Date().toISOString(),
      });
      setLoading(false);
    }

    client.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      if (data.session?.user) {
        void verifySession(data.session.user.id, data.session.user.email ?? 'admin');
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    const { data: subscription } = client.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      if (session?.user) {
        void verifySession(session.user.id, session.user.email ?? 'admin');
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  const login = useCallback(async (usernameOrEmail: string, password: string) => {
    const identity = usernameOrEmail.trim();
    const secret = password.trim();

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: identity,
        password: secret,
      });

      if (error || !data.user) {
        return { ok: false, error: error?.message || 'Ошибка авторизации Supabase Auth' };
      }

      const { data: profile, error: profileErr } = await supabase
        .from('profiles')
        .select('role, full_name')
        .eq('id', data.user.id)
        .maybeSingle();

      if (profileErr || profile?.role !== 'admin') {
        await supabase.auth.signOut();
        return { ok: false, error: 'Недостаточно прав: требуется роль admin в таблице profiles.' };
      }

      setUser({
        id: data.user.id,
        username: data.user.email ?? identity,
        displayName: profile.full_name || identity,
        role: 'admin',
        provider: 'supabase',
        loggedInAt: new Date().toISOString(),
      });
      return { ok: true };
    }

    // Local Demo Fallback — active ONLY when .env Supabase credentials are not set
    if (identity.toLowerCase() === 'admin' && secret === '0000') {
      const session: AdminUser = {
        username: 'admin',
        displayName: 'AIRFAN Admin (Demo)',
        role: 'admin',
        provider: 'local',
        loggedInAt: new Date().toISOString(),
      };
      setUser(session);
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
      } catch {
        // Ignore storage errors
      }
      return { ok: true };
    }

    return { ok: false, error: 'Неверный логин или пароль. Для демо-режима: admin / 0000' };
  }, []);

  const logout = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        authMode: isSupabaseConfigured ? 'supabase' : 'demo',
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used within AdminAuthProvider');
  return ctx;
}
