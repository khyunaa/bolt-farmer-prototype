// 피그마에서 내보낸 화면 이미지 + 누르는 영역. 빈 곳을 누르면 누를 수 있는 곳이 잠깐 보임(피그마 프로토타입처럼).
import { useEffect, useState } from 'react';
import type { ScreenDef } from '../data/screens';
import { useNav, type Dir } from '../nav';

export default function ImageScreen({ def }: { def: ScreenDef }) {
  const nav = useNav();
  const [hint, setHint] = useState(0);
  const h = Math.round((390 * (def.h ?? 1688)) / (def.w ?? 780));

  const run = (a: string) => {
    const [cmd, msg] = a.includes('!') ? [a.slice(0, a.indexOf('!')), a.slice(a.indexOf('!') + 1)] : [a, ''];
    if (cmd === '' && msg) return nav.showToast(msg);
    if (cmd === 'back') { nav.back(); if (msg) nav.showToast(msg); return; }
    if (cmd === 'home') return nav.home(msg || undefined);
    if (cmd.startsWith('tab:')) return nav.tab(cmd.slice(4));
    if (cmd === 'act:captureVideo') { nav.setDraft({ extraVideo: true }); nav.back(); nav.showToast('기립 시도 영상을 첨부했어요'); return; }
    if (cmd === 'act:scanDone') { nav.setDraft({ cow: '3087' }); nav.popTo('W2-8'); nav.showToast('귀표 3087을 찾았어요'); return; }
    const mode = cmd[0];
    const [id, q] = cmd.slice(1).split('?');
    const params = q ? Object.fromEntries(new URLSearchParams(q)) : undefined;
    const dir: Dir = mode === '^' ? 'up' : mode === '~' ? 'fade' : 'push';
    if (mode === '~') nav.replace(id, params, dir); else nav.push(id, params, dir);
  };

  useEffect(() => {
    if (!def.auto) return;
    const t = window.setTimeout(() => run(def.auto![1]), def.auto[0]);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [def.id]);

  return (
    <div className="screen img-screen" style={{ background: def.dark ? '#0d0c0e' : undefined }}>
      <div className="scroll">
        <div className={'img-wrap' + (hint ? ' hint' : '')} key={hint} style={{ position: 'relative', height: h }}
          onClick={(e) => { if (e.target === e.currentTarget || (e.target as HTMLElement).tagName === 'IMG') setHint((n) => n + 1); }}>
          <img className="full" src={`/screens/${def.id}.webp`} alt={def.name} draggable={false} />
          {def.hot?.map(([x, y, w, hh, a], i) => (
            <button key={i} className="hotspot" style={{ left: x, top: y, width: w, height: hh }} onClick={() => run(a)} aria-label={a} />
          ))}
        </div>
      </div>
    </div>
  );
}
