// W5-2 개체 상세 — 피그마 415:2730
import { BottomButton, CowChip, Header, Icon, StatusBar } from '../components/ui';
import { getCow } from '../data/farm';
import { useNav } from '../nav';
import './detail.css';

export default function CowDetail({ params }: { params?: Record<string, string> }) {
  const { push, setDraft } = useNav();
  const cow = getCow(params?.tag ?? '1024');
  const is1024 = cow.tag === '1024';
  const first = cow.tiles?.[0];
  const pregnant = first?.label === '분만';
  const days = pregnant ? parseInt(cow.tiles![1].value) : 0;

  return (
    <div className="screen glow-cream">
      <div className="scroll">
        <StatusBar />
        <div className="detail-head">
          <Header center={<div className="dh-center"><CowChip tag={cow.tag} /><b>{cow.nickname ?? cow.kind}</b></div>} />
        </div>
        <div className="detail-body">
          <img className="detail-photo" src={is1024 ? '/assets/photo-1024-wide.webp' : cow.photo} alt="" />

          <div className="summary glass card">
            {first && (
              <div className="sum-top">
                <span className="t13 c-ter">{pregnant ? '분만 예정' : first.label}</span>
                <b>{first.value}</b>
                {pregnant ? (
                  <>
                    <div className="preg"><i style={{ width: `${Math.min(100, (days / 285) * 100)}%` }} /></div>
                    <div className="preg-ends"><span>임신 {days}일</span><span>예정일 {first.sub.replace('분만 예정 ', '')}</span></div>
                  </>
                ) : <span className="t12 c-sec">{first.sub}</span>}
              </div>
            )}
            <hr />
            <div className="nums">
              {[[cow.age, '월령'], [cow.parity ?? '—', '산차'], [cow.pen.startsWith('분만') ? '2동 분만실' : `2동 ${cow.pen}`, '위치'], [cow.withdrawal ? '휴약 중' : '없음', '휴약']].map(([v, l]) => (
                <div key={l}><b>{v}</b><span>{l}</span></div>
              ))}
            </div>
            {cow.caution && (
              <>
                <hr />
                <div className="caution">
                  <Icon name="alert" size={20} />
                  <b className="c-pri">주의</b>
                  <span>{cow.caution}</span>
                  <Icon name="edit" size={18} />
                </div>
              </>
            )}
          </div>

          <div className="facts">
            <div><span>귀표</span><b>{cow.trace}</b></div>
            {cow.feature && <div><span>특징</span><b>{cow.feature}</b></div>}
          </div>

          <div className="history">
            <b className="hist-title">진료 이력</b>
            <div className="hist-row">
              <div className="hist-card glass">
                <div className="pic soft"><Icon name="med-oxy" size={48} /></div>
                <div className="hist-meta"><div><Icon name="ball-b" size={12} /><b>옥시토신 1회</b></div><span>자가처치 · 9/28 13:20</span></div>
              </div>
              <div className="hist-card glass" onClick={() => push('W3-6')}>
                <img className="pic" src="/assets/hist-nansan.webp" alt="" />
                <div className="hist-meta"><div><Icon name="ball-a" size={12} /><b>난산 교정</b></div><span>김서진 수의사 · 9/28</span></div>
              </div>
              <div className="hist-card glass">
                <img className="pic" src="/assets/hist-imsin.webp" alt="" />
                <div className="hist-meta"><div><Icon name="ball-a" size={12} /><b>임신 감정</b></div><span>김서진 수의사 · 8/14</span></div>
              </div>
            </div>
          </div>

          <button className="record-link glass card" onClick={() => push('W9-1')}>
            <div><b>번식 · 접종 · 방역 이력</b><span>한우AI 수정 · 분만 · 이력제 기록 포함</span></div>
            <Icon name="chev-r" size={18} />
          </button>
        </div>
      </div>
      <BottomButton kind="call" onClick={() => { setDraft({ cow: cow.tag }); push('W2-8'); }}>호출 요청</BottomButton>
    </div>
  );
}
