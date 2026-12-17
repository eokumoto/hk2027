import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { loginEmail, supabase, tripId } from './backend';
import App from './App';

export default function Login() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, next) => { setSession(next); setReady(true); });
    supabase.auth.getSession().then(({ data, error }) => { if (error) setError(error.message); setSession(data.session); setReady(true); });
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    setAllowed(false);
    if (!session || !supabase) return;
    let cancelled = false;
    supabase.from('trips').select('id').eq('id', tripId).single().then(({ error }) => {
      if (cancelled) return;
      if (error) setError('Unable to access this trip. Check the connection and trip membership.');
      else { setError(''); setAllowed(true); }
    });
    return () => { cancelled = true; };
  }, [session?.user.id]);
  if (session && allowed) return <App />;
  return <main className="login-card">
    <h1>Hong Kong</h1>
    {!supabase ? <p>Sign-in is not configured. Add the four Supabase environment variables and redeploy.</p>
      : !ready ? <p>Loading…</p>
      : session ? <><p>{error || 'Opening trip…'}</p><button onClick={() => location.reload()}>Retry</button><button onClick={() => supabase!.auth.signOut({ scope: 'local' })}>Sign out on this device</button></>
      : <form onSubmit={async e => {
        e.preventDefault(); setBusy(true); setError('');
        try {
          const { error } = await supabase!.auth.signInWithPassword({ email: loginEmail, password });
          if (error) setError('Could not sign in. Check your password and connection.');
          else setPassword('');
        } catch { setError('Unable to connect. Try again.'); }
        finally { setBusy(false); }
      }}>
        <label htmlFor="password">Secret password</label>
        <input id="password" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} />
        <button disabled={busy}>{busy ? 'Signing in…' : 'Open trip'}</button>
        
        {error && <p role="alert">{error}</p>}
      </form>}
  </main>;
}
