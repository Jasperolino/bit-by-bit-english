import { CircleCheck, Download, FileDown } from 'lucide-react';
import { Logo } from '../components/ui';
import { useT } from '../lib/i18n';
import { isOnline, useInstall } from '../lib/install';
import { useStore } from '../lib/store';

const STEPS: [string, string[]][] = [
  ['iPhone or iPad', ['Open this page in Safari.', 'Tap the Share button (a square with an arrow).', 'Tap “Add to Home Screen”.']],
  ['Android phone', ['Open this page in Chrome.', 'Tap the menu (three dots).', 'Tap “Install app” or “Add to Home screen”.']],
  ['Computer', ['Open this page in Chrome or Edge.', 'Click the install button at the right end of the address bar.']],
];

export function GetApp() {
  const t = useT();
  const { user } = useStore();
  const { ready, done, install } = useInstall();
  return (
    <main className="session">
      <a href={user ? '#/home' : '#/'} className="plain-link">
        <Logo />
      </a>
      <h1 dir="auto">{t('getApp')}</h1>

      {isOnline ? (
        <>
          <section className="panel">
            <h2>Put it on your phone or computer</h2>
            <p>It opens like any other app. After the first time, it also works without internet.</p>
            {done ? (
              <p className="with-icon ok">
                <CircleCheck aria-hidden />
                The app is installed on this device.
              </p>
            ) : (
              <>
                {ready && (
                  <button type="button" className="btn wide" onClick={install}>
                    <Download aria-hidden />
                    {t('install')}
                  </button>
                )}
                {STEPS.map(([device, steps]) => (
                  <details key={device} className="level" open={!ready}>
                    <summary>
                      <span className="row-text">
                        <b>{device}</b>
                      </span>
                    </summary>
                    <ol className="how">
                      {steps.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ol>
                  </details>
                ))}
              </>
            )}
          </section>
          <section className="panel">
            <h2>Download it as one file</h2>
            <p>Best for a computer. Open the file with a double click. You can copy it to a USB stick and share it with friends.</p>
            <a className="btn line" href="./" download="bit-by-bit-english.html">
              <FileDown aria-hidden />
              {t('downloadFile')}
            </a>
          </section>
          <p className="help">
            The installed app or the file may start without your progress. To bring it with you, use “Save a copy” in Settings here, and “Open a saved copy” there.
          </p>
        </>
      ) : (
        <p className="lead">You already have the app: this file is all you need. Copy it to another computer to use it there.</p>
      )}
      <a className="btn line" href={user ? '#/home' : '#/'}>
        {t('home')}
      </a>
    </main>
  );
}
