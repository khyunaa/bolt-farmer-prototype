import type { ReactNode } from 'react';
import { useNav } from '../nav';

const A = (n: string) => `/assets/${n}`;

export function StatusBar({ dark }: { dark?: boolean }) {
  return (
    <div className={'statusbar' + (dark ? ' dark' : '')}>
      <b>9:41</b>
      <img src={A('statusbar.png')} alt="" />
    </div>
  );
}

export function BackButton({ onClick }: { onClick?: () => void }) {
  const { back } = useNav();
  return (
    <button className="back-btn" onClick={onClick ?? back} aria-label="뒤로">
      <img src={A('back.png')} alt="" />
    </button>
  );
}

export function Header({ title, right, center }: { title?: string; right?: ReactNode; center?: ReactNode }) {
  return (
    <div className="header">
      <BackButton />
      {center ?? <div className="title">{title}</div>}
      {right ?? <div className="spacer" />}
    </div>
  );
}

// DS/개체 칩 · 크기=M
export function CowChip({ tag, onClick }: { tag: string; onClick?: () => void }) {
  return (
    <span className="cow-chip" onClick={onClick} role={onClick ? 'button' : undefined}>
      <img src={A('cow-graphic.png')} alt="" />
      <span>{tag}</span>
    </span>
  );
}

export function Icon({ name, size = 16, style }: { name: string; size?: number; style?: React.CSSProperties }) {
  const src = name.endsWith('.svg') ? A(name) : A(name + '.png');
  return <img src={src} alt="" style={{ width: size, height: size, flex: 'none', ...style }} />;
}

export function Steps({ n, label }: { n: 1 | 2 | 3 | 4; label: string }) {
  return (
    <div className="steps">
      <b>{String(n).padStart(2, '0')} {label}</b>
      <div className="bar">
        {[1, 2, 3, 4].map((i) => <i key={i} className={i < n ? 'done' : i === n ? 'now' : ''} />)}
      </div>
    </div>
  );
}

export function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button className={'chip' + (on ? ' on' : '')} onClick={onClick} aria-pressed={on}>
      <span className="check"><img src={A('check.png')} alt="" /></span>
      {children}
    </button>
  );
}

export function Segment<T extends string>({ value, options, onChange, render }: { value: T; options: readonly T[]; onChange: (v: T) => void; render?: (v: T) => ReactNode }) {
  return (
    <div className="segment" role="tablist">
      {options.map((o) => (
        <button key={o} className={o === value ? 'on' : ''} onClick={() => onChange(o)} role="tab" aria-selected={o === value}>
          {render ? render(o) : o}
        </button>
      ))}
    </div>
  );
}

// DS/하단 내비 — 코드로 만든 화면은 홈 탭에서만 쓰임
export function BottomNav({ current = 'home' }: { current?: 'home' }) {
  const { tab } = useNav();
  return (
    <div className="bottom-nav">
      <div className="bar">
        <button className={'tab' + (current === 'home' ? ' on' : '')} onClick={() => tab('W2-1')} aria-label="홈">
          <img src={A('nav-home.png')} alt="" />
        </button>
        <button className="tab jinryo" onClick={() => tab('W4-1')} aria-label="진료">
          <img src={A('nav-jinryo.png')} alt="" />
          <span>진료</span>
        </button>
        <button className="tab" onClick={() => tab('W8-1')} aria-label="마이">
          <img src={A('nav-my.png')} alt="" />
        </button>
      </div>
    </div>
  );
}

export function BottomButton({ children, onClick, kind = 'primary', disabled }: { children: ReactNode; onClick: () => void; kind?: 'primary' | 'call' | 'urgent'; disabled?: boolean }) {
  return (
    <div className="bottom-fixed">
      <button className={'btn ' + kind} onClick={onClick} disabled={disabled}>{children}</button>
    </div>
  );
}
