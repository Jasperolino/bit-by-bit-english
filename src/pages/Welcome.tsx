import { useState } from 'react';
import { Download, Eye, EyeOff, LockKeyhole, UserRound } from 'lucide-react';
import type { Lang } from '../types';
import { Logo } from '../components/ui';
import { LANGUAGES, text } from '../lib/i18n';
import { go } from '../lib/router';
import { canUsePassword, logIn, signUp, useStore, type AccountError } from '../lib/store';

const CLIMB = ['Hello!', 'I am happy.', 'Where do you live?', 'I went to school.', 'I have learned a lot.', 'If I were you, I would try it.'];

const ERRORS: Record<AccountError, string> = {
  nameEmpty: 'Please write your name.',
  nameTaken: 'Someone on this device already uses this name. Choose another name, or log in.',
  wrongPassword: 'This is not the right password. Please try again.',
  notFound: 'We could not find this account on this device.',
};

export function Welcome() {
  const { accounts } = useStore();
  return (
    <div className="welcome">
      <header>
        <Logo />
        <div className="actions">
          <a className="btn line" href="#/download">
            <Download aria-hidden />
            Get the app
          </a>
          {accounts.length > 0 && (
            <a className="btn line" href="#/login">
              Log in
            </a>
          )}
        </div>
      </header>
      <main>
        <section className="hero">
          <h1>Learn English, one small step at a time.</h1>
          <p className="lead">Start with one word. Free, and made for beginners.</p>
          <h2 id="pick">What language do you speak?</h2>
          <ul className="langs" aria-labelledby="pick">
            {LANGUAGES.map((l) => (
              <li key={l.id}>
                <a href={`#/signup/${l.id}`} lang={l.id}>
                  <b dir="auto">{l.own}</b>
                  <small>{l.english}</small>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <ol className="climb" aria-label="What you will be able to say">
          {CLIMB.map((s, i) => (
            <li key={s} style={{ '--i': i } as React.CSSProperties}>
              <span>{s}</span>
              <b aria-hidden>{i + 1}</b>
            </li>
          ))}
        </ol>
      </main>
    </div>
  );
}

function PasswordField({ label, help, value, onChange, isNew }: {
  label: string;
  help?: string;
  value: string;
  onChange: (v: string) => void;
  isNew: boolean;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="field">
      <label htmlFor="password" dir="auto">
        {label}
      </label>
      {help && (
        <p className="help" id="password-help" dir="auto">
          {help}
        </p>
      )}
      <div className="with-button">
        <input
          id="password"
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={isNew ? 'new-password' : 'current-password'}
          aria-describedby={help ? 'password-help' : undefined}
        />
        <button type="button" className="speak quiet" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>
          {show ? <EyeOff aria-hidden /> : <Eye aria-hidden />}
        </button>
      </div>
    </div>
  );
}

export function SignUp({ first }: { first?: string }) {
  const { accounts } = useStore();
  const [lang, setLang] = useState<Lang>(LANGUAGES.some((l) => l.id === first) ? (first as Lang) : 'en');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<AccountError | null>(null);
  const [busy, setBusy] = useState(false);
  const say = (key: string) => text(key, lang);
  return (
    <main className="form-page">
      <a href="#/">
        <Logo />
      </a>
      <form
        className="panel"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const problem = await signUp(name, lang, password);
          setBusy(false);
          setError(problem);
          if (!problem) go('start');
        }}
      >
        <h1 dir="auto">{say('signUp')}</h1>
        <div className="field">
          <label htmlFor="lang" dir="auto">
            {say('iSpeak')}
          </label>
          <select id="lang" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
            {LANGUAGES.map((l) => (
              <option key={l.id} value={l.id}>
                {l.own}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="name" dir="auto">
            {say('yourName')}
          </label>
          <input
            id="name"
            value={name}
            maxLength={30}
            autoComplete="nickname"
            onChange={(e) => setName(e.target.value)}
            aria-invalid={error === 'nameEmpty' || error === 'nameTaken'}
            aria-describedby={error ? 'error' : undefined}
          />
        </div>
        {canUsePassword && (
          <PasswordField label={say('password')} help={say('optional')} value={password} onChange={setPassword} isNew />
        )}
        {error && (
          <p className="error" id="error" role="alert">
            {ERRORS[error]}
          </p>
        )}
        <button className="btn wide" disabled={busy}>
          {say('signUp')}
        </button>
        <p className="help">Your account stays on this device. If you use a password, remember it. We cannot send you a new one.</p>
      </form>
      {accounts.length > 0 && (
        <a className="btn line" href="#/login">
          {say('logIn')}
        </a>
      )}
    </main>
  );
}

export function LogIn() {
  const { accounts } = useStore();
  const [id, setId] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<AccountError | null>(null);
  const [busy, setBusy] = useState(false);
  const enter = async (who: string, pass: string) => {
    setBusy(true);
    const problem = await logIn(who, pass);
    setBusy(false);
    setError(problem);
    if (!problem) go('home');
  };
  const chosen = accounts.find((a) => a.id === id);
  return (
    <main className="form-page">
      <a href="#/">
        <Logo />
      </a>
      <div className="panel">
        <h1>{accounts.length ? 'Who is learning today?' : 'There are no accounts on this device yet.'}</h1>
        <div className="rows">
          {accounts.map((a) => (
            <button
              key={a.id}
              type="button"
              className={`row open ${a.id === id ? 'chosen' : ''}`}
              disabled={busy}
              onClick={() => {
                setError(null);
                setPassword('');
                if (a.hash) setId(a.id);
                else enter(a.id, '');
              }}
            >
              <span className="row-icon">
                <UserRound aria-hidden />
              </span>
              <span className="row-text">
                <b dir="auto">{a.name}</b>
              </span>
              {a.hash && <LockKeyhole className="row-flag" aria-label="Has a password" />}
            </button>
          ))}
        </div>
        {chosen && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              enter(chosen.id, password);
            }}
          >
            <PasswordField label={`Password for ${chosen.name}`} value={password} onChange={setPassword} isNew={false} />
            {error && (
              <p className="error" role="alert">
                {ERRORS[error]}
              </p>
            )}
            <button className="btn wide" disabled={busy || !password}>
              Log in
            </button>
          </form>
        )}
      </div>
      <a className="btn line" href="#/">
        Create a new account
      </a>
    </main>
  );
}
