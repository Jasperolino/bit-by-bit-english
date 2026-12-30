import { useState, type ReactNode } from 'react';
import { CalendarPlus, Download, LogOut, Trash2, Upload } from 'lucide-react';
import type { Lang, Settings } from '../types';
import { Speak } from '../components/ui';
import { LANGUAGES, useT } from '../lib/i18n';
import { askToNotify, calendarFile, canNotify, download } from '../lib/reminders';
import { go } from '../lib/router';
import { deleteAccount, getState, logOut, rename, restore, update, useUser } from '../lib/store';
import { dayKey } from '../lib/util';

function Choice<T extends string | number>({ title, name, value, options, onPick, children }: {
  title: string;
  name: string;
  value: T;
  options: [T, string][];
  onPick: (v: T) => void;
  children?: ReactNode;
}) {
  return (
    <fieldset className="choices">
      <legend>{title}</legend>
      {options.map(([v, label]) => (
        <label key={v}>
          <input type="radio" name={name} checked={v === value} onChange={() => onPick(v)} />
          <span>{label}</span>
        </label>
      ))}
      {children}
    </fieldset>
  );
}

export function SettingsPage() {
  const user = useUser();
  const t = useT();
  const s = user.settings;
  const [name, setName] = useState(user.name);
  const [message, setMessage] = useState<{ at: 'name' | 'remind' | 'copy'; text: string } | null>(null);
  const [sure, setSure] = useState(false);
  const set = (change: Partial<Settings>) =>
    update((u) => {
      u.settings = { ...u.settings, ...change };
    });
  const say = (at: 'name' | 'remind' | 'copy') =>
    message?.at === at && (
      <p className="note" role="status">
        {message.text}
      </p>
    );
  const native = LANGUAGES.find((l) => l.id === user.lang)!;

  return (
    <main className="page settings">
      <h1 dir="auto">{t('settings')}</h1>

      <section className="panel">
        <h2>Language</h2>
        <div className="field">
          <label htmlFor="s-lang" dir="auto">
            {t('iSpeak')}
          </label>
          <select id="s-lang" value={user.lang} onChange={(e) => update((u) => void (u.lang = e.target.value as Lang))}>
            {LANGUAGES.map((l) => (
              <option key={l.id} value={l.id}>
                {l.own}
              </option>
            ))}
          </select>
        </div>
        {user.lang !== 'en' && (
          <>
            <Choice
              title="Menus and buttons"
              name="menus"
              value={s.menus}
              options={[
                ['native', native.own],
                ['english', 'English'],
              ]}
              onPick={(menus) => set({ menus })}
            />
            <Choice
              title={`Show ${native.english} next to English words`}
              name="translate"
              value={s.translate ? 'yes' : 'no'}
              options={[
                ['yes', 'Yes'],
                ['no', 'No'],
              ]}
              onPick={(v) => set({ translate: v === 'yes' })}
            />
          </>
        )}
      </section>

      <section className="panel">
        <h2>Screen</h2>
        <Choice
          title="Colors"
          name="theme"
          value={s.theme}
          options={[
            ['auto', 'Same as my device'],
            ['light', 'Light'],
            ['dark', 'Dark'],
          ]}
          onPick={(theme) => set({ theme })}
        />
        <Choice
          title="Text size"
          name="text"
          value={s.text}
          options={[
            ['normal', 'Normal'],
            ['large', 'Large'],
            ['xlarge', 'Very large'],
          ]}
          onPick={(text) => set({ text })}
        />
      </section>

      <section className="panel">
        <h2>Voice</h2>
        <Choice
          title="Accent"
          name="accent"
          value={s.accent}
          options={[
            ['en-US', 'American'],
            ['en-GB', 'British'],
          ]}
          onPick={(accent) => set({ accent })}
        />
        <Choice
          title="Speed"
          name="speed"
          value={s.speed}
          options={[
            ['slow', 'Slow'],
            ['normal', 'Normal'],
          ]}
          onPick={(speed) => set({ speed })}
        />
        <Speak text="Hello! This is how I sound." big />
      </section>

      <section className="panel">
        <h2>My learning</h2>
        <Choice
          title="Answers each day"
          name="goal"
          value={s.goal}
          options={[
            [10, '10, easy'],
            [20, '20, good'],
            [40, '40, strong'],
          ]}
          onPick={(goal) => set({ goal })}
        />
        <p dir="auto">
          {t('level')} {user.startLevel}: {t(`level${user.startLevel}`)} <small>(the level you started from)</small>
        </p>
        <a className="btn line" href="#/start">
          Change or check my level
        </a>
      </section>

      <section className="panel">
        <h2>Daily reminder</h2>
        <div className="field">
          <label htmlFor="s-time">Time</label>
          <input id="s-time" type="time" value={s.remindAt} onChange={(e) => e.target.value && set({ remindAt: e.target.value })} />
        </div>
        <Choice
          title="Show a reminder with the word of the day"
          name="remind"
          value={s.remind ? 'on' : 'off'}
          options={[
            ['on', 'On'],
            ['off', 'Off'],
          ]}
          onPick={async (v) => {
            setMessage(null);
            if (v === 'off') return set({ remind: false });
            const ok = await askToNotify();
            set({ remind: ok });
            if (!ok) {
              setMessage({
                at: 'remind',
                text: canNotify
                  ? 'Your browser is blocking notifications. Allow them for this page in your browser settings, or use the calendar button.'
                  : 'This browser cannot show notifications. Use the calendar button.',
              });
            }
          }}
        />
        {say('remind')}
        <p className="help">This reminder works while the app is open. To be reminded when it is closed, add it to your calendar.</p>
        <button
          type="button"
          className="btn line"
          onClick={() => download('english-reminder.ics', 'text/calendar', calendarFile(s.remindAt, Date.now()))}
        >
          <CalendarPlus aria-hidden />
          Add to my calendar
        </button>
      </section>

      <section className="panel">
        <h2 dir="auto">{t('getApp')}</h2>
        <p>Put it on your phone or computer, or download it as one file.</p>
        <a className="btn line" href="#/download">
          <Download aria-hidden />
          {t('getApp')}
        </a>
      </section>

      <section className="panel">
        <h2>My account</h2>
        <form
          className="field"
          onSubmit={(e) => {
            e.preventDefault();
            const problem = rename(name);
            const texts = { nameEmpty: 'Please write your name.', nameTaken: 'Someone on this device already uses this name.' };
            setMessage({ at: 'name', text: problem ? texts[problem as keyof typeof texts] : 'Your name is saved.' });
          }}
        >
          <label htmlFor="s-name" dir="auto">
            {t('yourName')}
          </label>
          <div className="with-button">
            <input id="s-name" value={name} maxLength={30} onChange={(e) => setName(e.target.value)} />
            <button className="btn line">{t('save')}</button>
          </div>
          {say('name')}
        </form>
        <p className="help">
          Your progress is saved only in this browser, on this device. Save a copy to move it to another device, or to keep it safe.
        </p>
        <div className="actions start">
          <button
            type="button"
            className="btn line"
            onClick={() => {
              download(`english-progress-${dayKey(Date.now())}.json`, 'application/json', JSON.stringify(getState().user));
              setMessage({ at: 'copy', text: 'A copy of your progress is in your downloads.' });
            }}
          >
            <Download aria-hidden />
            Save a copy
          </button>
          <label className="btn line file">
            <Upload aria-hidden />
            Open a saved copy
            <input
              type="file"
              accept=".json,application/json"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                if (!file) return;
                const ok = restore(await file.text());
                setMessage({ at: 'copy', text: ok ? 'Your saved progress is back.' : 'This file is not a copy of your progress. Nothing was changed.' });
              }}
            />
          </label>
          <button
            type="button"
            className="btn line"
            onClick={() => {
              logOut();
              go('');
            }}
          >
            <LogOut aria-hidden />
            {t('logOut')}
          </button>
        </div>
        {say('copy')}
        {sure ? (
          <div className="danger" role="alert">
            <p>
              <b>Delete {user.name}'s account?</b> All lessons, words and scores will be gone. You cannot undo this.
            </p>
            <div className="actions start">
              <button
                type="button"
                className="btn try"
                onClick={() => {
                  deleteAccount();
                  go('');
                }}
              >
                Yes, delete it
              </button>
              <button type="button" className="btn line" onClick={() => setSure(false)}>
                No, keep it
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className="btn plain" onClick={() => setSure(true)}>
            <Trash2 aria-hidden />
            Delete my account
          </button>
        )}
      </section>
    </main>
  );
}
