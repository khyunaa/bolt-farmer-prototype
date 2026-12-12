// W5-1 우사 평면도 · W5-1b 소를 고른 상태 — 피그마 415:4986 · 415:5162
import { useEffect, useRef, useState } from 'react';
import { BackButton, BottomNav, CowChip, Icon, Segment, StatusBar } from '../components/ui';
import { alertCows, barn, getCow, type Pen } from '../data/farm';
import { useNav } from '../nav';
import './barn.css';

const COL_Y = 190;
const PEN_Y = (i: number) => 24 + i * 104;
const seatPos = (i: number) => ({ x: (i % 4) * 36.75, y: Math.floor(i / 4) * 38 });

type Pick = { tag: string; pen: string; x: number; y: number; labelX: number; labelY: number };

export default function Barn({ params }: { params?: Record<string, string> }) {
  const { push } = useNav();
  const [dong, setDong] = useState<'1동' | '2동' | '3동'>('2동');
  const [pick, setPick] = useState<Pick | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  const select = (tag: string, pen: string, colX: number, penIdx: number, seatIdx: number) => {
    const s = seatPos(seatIdx);
    const p: Pick = { tag, pen, x: colX + 6 + 3 + s.x, y: COL_Y + PEN_Y(penIdx) + 3 + s.y, labelX: colX + 8, labelY: COL_Y + 5 + penIdx * 104 };
    setPick(p);
    // 고른 소가 아래 시트에 가리면 평면도를 올려 보여 줌
    const el = scroller.current;
    if (el) el.scrollTo({ top: Math.max(0, p.y - 300), behavior: 'smooth' });
  };

  useEffect(() => {
    const initial = params?.tag;
    if (!initial) return;
    const all = [...barn.left.map((p, i) => ({ p, i, x: 16 })), ...barn.right.map((p, i) => ({ p, i, x: 211 }))];
    const hit = all.find(({ p }) => p.cows?.includes(initial));
    if (hit) select(initial, hit.p.name, hit.x, hit.i, hit.p.cows!.indexOf(initial));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const column = (pens: Pen[], x: number) => (
    <div className="barn-col glass" style={{ left: x, top: COL_Y }}>
      {pens.map((pen, i) => (
        <div key={pen.name}>
          <span className="pen-label" style={{ top: 5 + i * 104 }}>{pen.name}</span>
          <div className="pen" style={{ top: PEN_Y(i) }}>
            {pen.cows && Array.from({ length: 8 }, (_, j) => {
              const tag = pen.cows![j];
              const s = seatPos(j);
              if (!tag) return <i key={j} className="seat seat-e" style={{ left: 3 + s.x, top: 3 + s.y }} />;
              return (
                <button key={j} className={'seat ' + (alertCows.includes(tag) ? 'seat-a' : 'seat-s')} style={{ left: 3 + s.x, top: 3 + s.y }}
                  onClick={() => select(tag, pen.name, x, i, j)} aria-label={tag}>
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  const cow = pick ? getCow(pick.tag) : null;

  return (
    <div className="screen barn glow-cream">
      <div className="scroll" ref={scroller}>
        <div className="barn-canvas" style={{ height: pick ? 879 + 330 : 879 }}>
          <StatusBar />
          <div className="abs" style={{ left: 16, top: 73 }}><BackButton /></div>
          <b className="barn-title">태양농장</b>
          <button className="icon-btn abs" style={{ left: 290, top: 74 }} onClick={() => push('W5-7')} aria-label="개체 검색"><Icon name="search" size={18} /></button>
          <button className="icon-btn abs" style={{ left: 336, top: 74 }} onClick={() => push('W5-3')} aria-label="우사 배치도"><Icon name="menu" size={18} /></button>
          <div className="abs" style={{ left: 16, top: 124, width: 358 }}>
            <Segment value={dong} options={['1동', '2동', '3동'] as const} onChange={setDong}
              render={(d) => <>{d}{d !== '2동' && <span className="tag orange" style={{ padding: '1px 7px' }} aria-label="주의 1">1</span>}</>} />
          </div>
          {column(barn.left, 16)}
          {column(barn.right, 211)}
          {[220, 312, 405, 497, 590, 682].map((y) => <img key={y} className="barn-arrow" style={{ top: y }} src="/assets/mc-arrows_up_fill.svg" alt="" />)}
          <div className="alert-row">
            <span>주의</span>
            <button onClick={() => push('W5-2', { tag: '1024' })}><CowChip tag="1024" /><b>분만 D-2</b></button>
            <button onClick={() => push('W5-2', { tag: '0877' })}><CowChip tag="0877" /><b>분만 D-9</b></button>
          </div>
          {dong !== '2동' && <div className="dong-note">{dong} 평면도는 2동과 같은 방식으로 보여요 — 프로토타입에서는 2동만</div>}

          {pick && (
            <>
              <div className="veil" onClick={() => setPick(null)} />
              <span className="pen-label raised" style={{ left: pick.labelX, top: pick.labelY }}>{pick.pen}</span>
              <button className="seat seat-a raised" style={{ left: pick.x, top: pick.y }} onClick={() => setPick(null)}>{pick.tag}</button>
            </>
          )}
        </div>
      </div>

      {pick && cow && (
        <div className="sheet glass enter-up">
          <i className="handle" />
          <button className="sheet-cow" onClick={() => push('W5-2', { tag: cow.tag })}>
            <img className="sheet-photo" src={cow.photo} alt="" />
            <div className="sheet-info">
              <div className="sheet-l1">
                <span className="sex">{cow.sex}</span>
                <CowChip tag={cow.tag} />
                <b>{cow.nickname ?? cow.kind}</b>
              </div>
              <div className="sheet-trace">{cow.trace}</div>
              <div className="sheet-meta">{cow.born && <span>{cow.born}</span>}<span className="dim">{[cow.age, cow.parity].filter(Boolean).join(' · ')}</span></div>
            </div>
          </button>
          <div className="sheet-status">
            <div className="ss-head">
              <b>현재 상태</b>
              {cow.caution && <><Icon name="alert" size={16} /><span className="c-pri">{cow.caution.split(' · ')[0]} 주의</span></>}
            </div>
            <div className="ss-tiles">
              {(cow.tiles ?? []).map((t) => (
                <button key={t.label} className="ss-tile" onClick={() => t.to && push(t.to, t.to === 'W5-2' ? { tag: cow.tag } : undefined)}>
                  <div className="ss-name">{t.label}{t.to && <Icon name="chev-r" size={18} />}</div>
                  <b>{t.value}</b>
                  <span>{t.sub}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {!pick && <BottomNav />}
    </div>
  );
}
