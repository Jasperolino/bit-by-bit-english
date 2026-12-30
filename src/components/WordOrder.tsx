import { useRef, useState, type PointerEvent } from 'react';
import { useT } from '../lib/i18n';

interface Drag {
  word: number;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  moving: boolean;
}

/** Words can be tapped, dragged with a finger or mouse, or chosen with the keyboard. */
export function WordOrder({ words, end, placed, onChange, locked }: {
  words: string[];
  end: string;
  placed: number[];
  onChange: (placed: number[]) => void;
  locked: boolean;
}) {
  const t = useT();
  const zone = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const skipClick = useRef(false);

  const toggle = (w: number) => {
    if (skipClick.current) {
      skipClick.current = false;
      return;
    }
    onChange(placed.includes(w) ? placed.filter((x) => x !== w) : [...placed, w]);
  };

  /** Finds the place between the other words that is under the pointer. */
  const drop = (w: number, x: number, y: number) => {
    const box = zone.current!.getBoundingClientRect();
    const rest = placed.filter((i) => i !== w);
    const inside = x > box.left - 20 && x < box.right + 20 && y > box.top - 30 && y < box.bottom + 20;
    if (!inside) return onChange(rest);
    const at = rest.filter((i) => {
      const r = zone.current!.querySelector(`[data-word="${i}"]`)!.getBoundingClientRect();
      return r.bottom < y || (r.top <= y && r.left + r.width / 2 < x);
    }).length;
    onChange([...rest.slice(0, at), w, ...rest.slice(at)]);
  };

  const chip = (w: number) => {
    const active = drag?.moving && drag.word === w;
    return (
      <button
        key={w}
        type="button"
        className={active ? 'chip dragging' : 'chip'}
        data-word={w}
        disabled={locked}
        style={active ? { transform: `translate(${drag.dx}px, ${drag.dy}px)` } : undefined}
        onClick={() => toggle(w)}
        onPointerDown={(e) => {
          skipClick.current = false;
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setDrag({ word: w, startX: e.clientX, startY: e.clientY, dx: 0, dy: 0, moving: false });
        }}
        onPointerMove={(e: PointerEvent) => {
          if (drag?.word !== w) return;
          const dx = e.clientX - drag.startX;
          const dy = e.clientY - drag.startY;
          setDrag({ ...drag, dx, dy, moving: drag.moving || Math.hypot(dx, dy) > 8 });
        }}
        onPointerUp={(e) => {
          if (drag?.word === w && drag.moving) {
            // The browser may send a click after the drop. It must not move the word again.
            skipClick.current = true;
            setTimeout(() => (skipClick.current = false));
            drop(w, e.clientX, e.clientY);
          }
          setDrag(null);
        }}
        onPointerCancel={() => setDrag(null)}
      >
        {words[w]}
      </button>
    );
  };

  return (
    <div className="order">
      <div ref={zone} className={drag?.moving ? 'order-zone hot' : 'order-zone'}>
        {placed.length ? placed.map(chip) : <span className="order-help">{t('arrangeHow')}</span>}
        {placed.length > 0 && <span className="order-end">{end}</span>}
      </div>
      <div className="order-bank">{words.map((_, i) => i).filter((i) => !placed.includes(i)).map(chip)}</div>
    </div>
  );
}
