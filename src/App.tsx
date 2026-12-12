import { useEffect, useRef, useState } from 'react';
import { NavProvider, useNav } from './nav';
import { groups, screenById, screens } from './data/screens';
import Home from './screens/Home';
import Barn from './screens/Barn';
import CowDetail from './screens/CowDetail';
import { Attach, Review, SelectCow, Symptoms } from './screens/Request';
import Voice from './screens/Voice';
import ImageScreen from './screens/ImageScreen';

const coded: Record<string, (p: { params?: Record<string, string> }) => React.ReactElement> = {
  'W2-1': () => <Home />,
  'W5-1': (p) => <Barn params={p.params} />,
  'W5-2': (p) => <CowDetail params={p.params} />,
  'W2-8': () => <SelectCow />,
  'W2-9': () => <Symptoms />,
  'W2-10': () => <Attach />,
  'W2-11': () => <Review />,
  VOICE: () => <Voice />,
};

function Current() {
  const { top, dir } = useNav();
  const def = screenById[top.id];
  const anim = dir === 'none' ? '' : 'enter-' + dir;
  const C = coded[top.id];
  return (
    <div key={top.key} className={'layer ' + anim} style={{ position: 'absolute', inset: 0 }}>
      {C ? <C params={top.params} /> : def ? <ImageScreen def={def} /> : <ImageScreen def={screenById['W4-1']} />}
    </div>
  );
}

function Index({ onPick }: { onPick?: () => void }) {
  const { top, tab, push } = useNav();
  return (
    <div className="index-panel">
      <h1>BOLT 농장주 앱</h1>
      <p className="sub">피그마 v4(레퍼런스 스타일) 화면을 그대로 옮긴 웹 프로토타입. <b>코드</b> 표시가 붙은 화면은 실제로 입력 · 선택이 됩니다.</p>
      {groups.map((g) => (
        <div key={g}>
          <h2>{g}</h2>
          {screens.filter((s) => s.group === g).map((s) => (
            <button key={s.id} className={top.id === s.id ? 'cur' : ''} onClick={() => { if (s.id === 'W2-1') tab('W2-1'); else { tab('W2-1'); setTimeout(() => push(s.id, s.id === 'W5-2' ? { tag: '1024' } : undefined, 'fade')); } onPick?.(); }}>
              <code>{s.id === 'VOICE' ? '음성' : s.id}</code>{s.name}{s.kind === 'code' && <span className="kind">코드</span>}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

function Toast() {
  const { toast } = useNav();
  return toast ? <div className="toast" key={toast + Date.now()}>{toast}</div> : null;
}

function Stage() {
  const [vw, setVw] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const [drawer, setDrawer] = useState(false);
  const press = useRef<number>(0);
  useEffect(() => {
    const on = () => setVw({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const mobile = vw.w < 760 || vw.h < 700;
  const s = mobile ? vw.w / 390 : Math.min(1, (vw.h - 48) / 844);
  const height = mobile ? vw.h / s : 844;

  return (
    <div className={'stage' + (mobile ? ' mobile' : '')}>
      <div className="device" style={{ transform: `scale(${s})`, height, ...(mobile ? {} : { marginRight: -(390 * (1 - s)), marginBottom: -(844 * (1 - s)) }) }}>
        <Current />
        <Toast />
        {/* 모바일: 상태바를 길게 누르면 화면 목록 */}
        <div className="menu-handle" onPointerDown={() => { press.current = window.setTimeout(() => setDrawer(true), 600); }}
          onPointerUp={() => clearTimeout(press.current)} onPointerLeave={() => clearTimeout(press.current)} />
        {mobile && drawer && (
          <>
            <div className="drawer-bg" onClick={() => setDrawer(false)} />
            <div className="drawer"><Index onPick={() => setDrawer(false)} /></div>
          </>
        )}
      </div>
      {!mobile && <Index />}
    </div>
  );
}

export default function App() {
  return (
    <NavProvider>
      <Stage />
    </NavProvider>
  );
}
