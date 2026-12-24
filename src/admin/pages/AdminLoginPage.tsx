import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, ShieldCheck, User } from 'lucide-react';
import { toast } from 'sonner';
import { AirfanLogo } from '@/components/brand/AirfanLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAdminAuth } from '@/admin/context/AdminAuthContext';
import { useAdminI18n } from '@/admin/context/AdminI18nContext';
import type { AdminLang } from '@/types/admin';
import { cn } from '@/lib/utils';

const loginSchema = z.object({
  username: z.string().trim().min(1, 'Введите логин'),
  password: z.string().trim().min(1, 'Введите пароль'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function AdminLoginPage() {
  const { isAuthenticated, login, authMode } = useAdminAuth();
  const { lang, setLang, t } = useAdminI18n();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const onSubmit = async (values: LoginFormValues) => {
    setAuthError(null);
    const result = await login(values.username, values.password);
    if (!result.ok) {
      setAuthError(result.error || t.login.error);
      return;
    }
    toast.success('Добро пожаловать в AIRFAN Admin');
    navigate('/admin', { replace: true });
  };

  const fillDemo = () => {
    setValue('username', 'salom', { shouldValidate: true });
    setValue('password', '0000', { shouldValidate: true });
    setAuthError(null);
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-navy-950 px-4 py-12 text-white">
      <div className="tech-grid-dark pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute inset-0 bg-navy-radial" />

      {/* Top language bar */}
      <div className="absolute right-5 top-5 z-10 flex items-center gap-1 rounded-lg border border-white/10 bg-navy-900/80 p-1 backdrop-blur-md">
        {(['ru', 'uz', 'en'] as AdminLang[]).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            className={cn(
              'rounded px-2.5 py-1 font-mono text-xs font-bold uppercase transition-colors',
              lang === code ? 'bg-electric-500 text-navy-950' : 'text-slate-300 hover:text-white'
            )}
          >
            {code}
          </button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <AirfanLogo variant="light" showTagline />
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-electric-500/35 bg-electric-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-electric-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Protected Console
          </div>
          <h1 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
            {t.login.title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">{t.login.subtitle}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-navy-900/90 p-7 shadow-industrial-lg backdrop-blur-xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="admin-username" className="text-slate-200">
                {authMode === 'supabase' ? 'Email' : t.login.username}
              </Label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="admin-username"
                  type={authMode === 'supabase' ? 'email' : 'text'}
                  autoComplete="username"
                  placeholder={authMode === 'supabase' ? 'admin@airfan.uz' : 'salom'}
                  className="h-11 border-white/15 bg-navy-950 pl-10 text-white placeholder:text-slate-500 focus-visible:border-electric-400"
                  {...register('username')}
                />
              </div>
              {errors.username && <p className="text-xs text-red-400">{errors.username.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="admin-password" className="text-slate-200">
                {t.login.password}
              </Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••"
                  className="h-11 border-white/15 bg-navy-950 pl-10 pr-10 text-white placeholder:text-slate-500 focus-visible:border-electric-400"
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Показать или скрыть пароль"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-400">{errors.password.message}</p>}
            </div>

            {authError && (
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-300">
                {authError}
              </div>
            )}

            <Button type="submit" variant="electric" size="lg" className="h-11 w-full" disabled={isSubmitting}>
              <KeyRound className="h-4 w-4" />
              {t.login.submit}
            </Button>
          </form>

          {/* Demo credentials helper (hidden when Supabase Auth is connected) */}
          {authMode === 'demo' ? (
            <div className="mt-5 flex items-center justify-between gap-3 rounded-lg border border-electric-500/25 bg-navy-950/70 px-3.5 py-2.5 text-xs text-slate-300">
              <span className="truncate font-mono">{t.login.demoHint}</span>
              <button
                type="button"
                onClick={fillDemo}
                className="shrink-0 font-semibold text-electric-400 hover:underline"
              >
                Подставить
              </button>
            </div>
          ) : (
            <div className="mt-5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300">
              Подключена серверная авторизация Supabase Auth (требуется роль <code>admin</code> в таблице <code>profiles</code>).
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-electric-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t.login.backToSite}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

