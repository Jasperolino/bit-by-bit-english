import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import { Award, Ellipsis, House, Layers, ListChecks, NotebookPen, Route, Search, Settings, type LucideIcon } from 'lucide-react';
import type { LessonKind } from './types';
import { KIND, Logo } from './components/ui';
import { useT } from './lib/i18n';
import { BADGES } from './lib/progress';
import { startReminders } from './lib/reminders';
import { useRoute } from './lib/router';
import { stopSpeaking } from './lib/speech';
import { useStore } from './lib/store';
import { CardSession, CardsPage } from './pages/Flashcards';
import { GetApp } from './pages/GetApp';
import { Home } from './pages/Home';
import { LessonPage } from './pages/LessonPage';
import { LibraryPage, MorePage, Notebook, PathPage, ProgressPage, SearchPage } from './pages/Lists';
import { QuizList, QuizPage } from './pages/Quiz';
import { SettingsPage } from './pages/SettingsPage';
import { Placement, StartLevel } from './pages/StartLevel';
import { LogIn, SignUp, Welcome } from './pages/Welcome';

const kindOf = Object.fromEntries(Object.entries(KIND).map(([kind, k]) => [k.route, kind])) as Record<string, LessonKind>;

/** Pages without menus, so nothing takes attention away from the task. */
function focusPage([page, a, b]: string[]): ReactNode {
  if (page === 'start') return <StartLevel />;
  if (page === 'download') return <GetApp />;
  if (page === 'placement') return <Placement />;
  if (page === 'lesson') return <LessonPage id={a ?? ''} />;
  if (page === 'cards' && a) return <CardSession deck={a} />;
  if (page === 'quiz' && a) return <QuizPage mode={a} count={b} />;
  return null;
}
function menuPage([page]: string[]): ReactNode {
  if (kindOf[page]) return <LibraryPage key={page} kind={kindOf[page]} />;
  switch (page) {
    case 'learn':
      return <PathPage />;
    case 'cards':
      return <CardsPage />;
    case 'quizzes':
    case 'quiz':
      return <QuizList />;
    case 'notebook':
      return <Notebook />;
    case 'progress':
      return <ProgressPage />;
    case 'search':
      return <SearchPage />;
    case 'settings':
      return <SettingsPage />;
    case 'more':
      return <MorePage />;
    default:
      return <Home />;
  }
}

function Menu({ page }: { page: string }) {
  const t = useT();
  const link = (to: string, key: string, Icon: LucideIcon, where = '') => {
    const here = page === to || (to === 'home' && page === '');
    return (
      <a key={to} href={`#/${to}`} className={where} aria-current={here ? 'page' : undefined}>
        <Icon aria-hidden />
        <span dir="auto">{t(key)}</span>
      </a>
    );
  };
  return (
    <nav className="menu" aria-label="Main menu">
      <a className="menu-logo" href="#/home">
        <Logo />
      </a>
      {link('home', 'home', House)}
      {link('learn', 'learn', Route)}
      {Object.values(KIND).map((k) => link(k.route, k.key, k.icon, 'wide-only sub'))}
      {link('cards', 'cards', Layers)}
      {link('quizzes', 'quizzes', ListChecks)}
      {link('notebook', 'notebook', NotebookPen, 'wide-only')}
      {link('progress', 'progress', Award, 'wide-only')}
      {link('search', 'search', Search, 'wide-only')}
      {link('settings', 'settings', Settings, 'wide-only')}
      {link('more', 'more', Ellipsis, 'small-only')}
    </nav>
  );
}

/** Says so when a new badge arrives. */
function BadgeNews() {
  const { user } = useStore();
  const seen = useRef<{ id: string; ids: string[] } | null>(null);
  const [news, setNews] = useState<string | null>(null);
  useEffect(() => {
    if (!user) {
      seen.current = null;
      return;
    }
    const ids = Object.keys(user.badges);
    const before = seen.current;
    seen.current = { id: user.id, ids };
    if (before?.id !== user.id) return;
    const fresh = BADGES.filter((b) => ids.includes(b.id) && !before.ids.includes(b.id));
    if (fresh.length) setNews(fresh.map((b) => b.name).join(', '));
  }, [user]);
  useEffect(() => {
    if (!news) return;
    const timer = setTimeout(() => setNews(null), 5000);
    return () => clearTimeout(timer);
  }, [news]);
  return (
    <div role="status" className="toast-area">
      {news && (
        <p className="toast">
          <Award aria-hidden />
          <span>
            New badge: <b>{news}</b>
          </span>
        </p>
      )}
    </div>
  );
}

function useScreenSettings() {
  const { user } = useStore();
  const theme = user?.settings.theme ?? 'auto';
  const size = user?.settings.text ?? 'normal';
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.text = size;
  }, [theme, size]);
}

export function App() {
  const route = useRoute();
  const { user, notSaving } = useStore();
  useScreenSettings();
  useEffect(startReminders, []);
  const address = route.join('/');
  useEffect(() => {
    window.scrollTo(0, 0);
    return stopSpeaking;
  }, [address]);

  if (!user) {
    if (route[0] === 'signup') return <SignUp key={route[1]} first={route[1]} />;
    if (route[0] === 'download') return <GetApp />;
    if (route[0] === 'login') return <LogIn />;
    return <Welcome />;
  }
  const focus = !user.ready && !['placement', 'download'].includes(route[0]) ? <StartLevel /> : focusPage(route);
  return (
    <>
      {notSaving && (
        <p className="warning" role="alert">
          This browser is not saving your progress. Leave private mode or free some space, or your work will be lost when you close this page.
        </p>
      )}
      {focus ?? (
        <div className="shell">
          <Menu page={route[0]} />
          {menuPage(route)}
        </div>
      )}
      <BadgeNews />
    </>
  );
}

/** If something breaks, show a way back. Saved progress is not touched. */
export class SafetyNet extends Component<{ children: ReactNode }, { broken: boolean }> {
  state = { broken: false };
  static getDerivedStateFromError() {
    return { broken: true };
  }
  componentDidCatch(error: unknown) {
    console.error(error);
  }
  render() {
    if (!this.state.broken) return this.props.children;
    return (
      <main className="session results">
        <h1>Something went wrong on this page.</h1>
        <p className="lead">Your progress is safe. Go back to the start and try again.</p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            window.location.hash = '#/home';
            window.location.reload();
          }}
        >
          Go to Home
        </button>
      </main>
    );
  }
}
