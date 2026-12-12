// 진료 부탁(일반) 4단계 — W2-8 개체 선택 · W2-9 증상 기록 · W2-10 기록 첨부 · W2-11 보내기
// 피그마 531:2221 · 532:2283 · 532:2450 · 534:2323. 앞 단계에서 고른 값이 마지막 요청서로 이어짐.
import { useRef, useState } from 'react';
import { BottomButton, Chip, CowChip, Header, Icon, Segment, StatusBar, Steps } from '../components/ui';
import { cows, defaultTranscript, getCow, myCows, onsetOptions, recentCows, symptomOptions, timeOptions, vet } from '../data/farm';
import { useNav } from '../nav';
import './request.css';

function Shell({ children, bottom }: { children: React.ReactNode; bottom: React.ReactNode }) {
  return (
    <div className="screen glow-tr">
      <div className="scroll">
        <StatusBar />
        <Header title="진료 부탁" />
        <div className="req-body">{children}</div>
      </div>
      {bottom}
    </div>
  );
}

const sensorTag = (tag: string) => {
  const s = cows[tag]?.sensor;
  if (s && s.temp >= 39.5) return { text: `체온 ${s.temp}°C`, warn: true };
  return null;
};

/* ───────── W2-8 개체 선택 ───────── */
const statusOf: Record<string, [string, boolean]> = {
  '3091': ['센서 · 활동량 32% 감소 · 1시간 전', true],
  '7265': ['정기 백신 접종 · 3일 전', false],
  '2950': ['정기 백신 접종 · 3일 전', false],
  '1024': ['분만 D-2', true],
  '0877': ['분만 D-9', true],
  '0871': ['휴약 중 · 페니실린', false],
  '0533': ['진료 중 · 뒷다리 절음', false],
};

export function SelectCow() {
  const { push, draft, setDraft, showToast } = useNav();
  const [tab, setTab] = useState<'최근 기록된 개체' | '내가 등록한 개체'>('최근 기록된 개체');
  const [digits, setDigits] = useState(draft.cow);
  const input = useRef<HTMLInputElement>(null);
  const cow = getCow(draft.cow);
  const list = tab === '최근 기록된 개체' ? recentCows : myCows;

  const lookup = () => {
    if (digits.length < 4) { input.current?.focus(); return; }
    const known = cows[digits] || myCows.includes(digits);
    if (!known) { showToast(`${digits} — 등록된 개체가 없어요`); return; }
    setDraft({ cow: digits });
  };
  const pick = (tag: string) => { setDraft({ cow: tag }); setDigits(tag); };

  return (
    <Shell bottom={<BottomButton onClick={() => push('W2-9')}>다음</BottomButton>}>
      <Steps n={1} label="개체 선택" />
      <h1 className="h-title">진료받을 소를 선택해 주세요</h1>

      <div className="glass card lookup">
        <div className="lk-head"><b className="t15">개체 조회</b><span className="t12 c-ter">스캔 또는 번호 입력</span></div>
        <div className="found">
          <img src={cow.photo} alt="" />
          <div className="found-main">
            <div className="row6"><CowChip tag={cow.tag} />{cow.sensor?.note === '체온 경고' && <span className="tag red">체온 경고</span>}</div>
            <span className="t12 c-sec">{cow.kind} · {cow.age} · 2동 {cow.pen}</span>
          </div>
          <button className="scan-btn" onClick={() => push('W2-8a', undefined, 'up')} aria-label="귀표 스캔"><Icon name="rescan" size={18} /></button>
        </div>
        <div className="or"><i /><span>또는 귀표 번호로 찾기</span><i /></div>
        <div className="lk-head"><span className="t13 c-sec">귀표 큰 숫자 4자리</span><span className="t12 c-ter">귀표 아래쪽 큰 숫자</span></div>
        <div className="digits" onClick={() => input.current?.focus()}>
          {[0, 1, 2, 3].map((i) => <span key={i} className={digits[i] ? 'on' : ''}>{digits[i] ?? ''}</span>)}
          <button className="lk-btn" onClick={(e) => { e.stopPropagation(); lookup(); }}><Icon name="lookup" size={16} />조회</button>
          <input ref={input} className="digit-input" inputMode="numeric" maxLength={4} value={digits}
            onChange={(e) => setDigits(e.target.value.replace(/\D/g, '').slice(0, 4))} onKeyDown={(e) => e.key === 'Enter' && lookup()} aria-label="귀표 번호 4자리" />
        </div>
      </div>

      <Segment value={tab} options={['최근 기록된 개체', '내가 등록한 개체'] as const} onChange={setTab}
        render={(t) => <>{t}<span className={'tag ' + (t === tab ? 'orange' : 'gray')} style={{ padding: '1px 7px' }}>{t === '최근 기록된 개체' ? 3 : 42}</span></>} />

      <div className="cow-list">
        {list.map((tag) => {
          const c = getCow(tag);
          const [st, hot] = statusOf[tag] ?? ['', false];
          const on = draft.cow === tag;
          return (
            <button key={tag} className={'glass cow-item' + (on ? ' on' : '')} onClick={() => pick(tag)}>
              <img src={c.photo} alt="" />
              <div className="ci-main">
                <CowChip tag={tag} />
                <span className="t12 c-sec">{c.kind} · {c.age} · {c.pen.startsWith('1동') ? c.pen : '2동 ' + c.pen}</span>
                <span className={'ci-status' + (hot ? ' hot' : '')}><i />{st}</span>
              </div>
              <span className={'radio' + (on ? ' on' : '')}>{on && <Icon name="check" size={12} />}</span>
            </button>
          );
        })}
      </div>
    </Shell>
  );
}

/* ───────── W2-9 증상 기록 ───────── */
export function Symptoms() {
  const { push, popTo, draft, setDraft } = useNav();
  const cow = getCow(draft.cow);
  const st = sensorTag(cow.tag);
  const [custom, setCustom] = useState<string | null>(null);
  const toggle = (s: string) => setDraft({ symptoms: draft.symptoms.includes(s) ? draft.symptoms.filter((x) => x !== s) : [...draft.symptoms, s] });
  const options = [...symptomOptions, ...draft.symptoms.filter((s) => !symptomOptions.includes(s))];
  const bars = [8, 14, 22, 12, 28, 18, 32, 20, 26, 14, 30, 22, 16, 24, 12, 20, 10];
  const heard = draft.transcript && draft.transcript !== '';

  return (
    <Shell bottom={<BottomButton onClick={() => push('W2-10')} disabled={draft.symptoms.length === 0}>다음</BottomButton>}>
      <Steps n={2} label="증상 기록" />
      <h1 className="h-title">어떤 증상이 보이나요?</h1>

      <div className="glass picked">
        <img src={cow.photo} alt="" />
        <div className="found-main">
          <div className="row6"><CowChip tag={cow.tag} />{st && <span className="tag red"><Icon name="thermo" size={11} />{st.text}</span>}</div>
          <span className="t12 c-sec">{cow.kind} · {cow.age} · 2동 {cow.pen}</span>
        </div>
        <button className="change" onClick={() => popTo('W2-8')}>변경</button>
      </div>

      <div className="chips">
        {options.map((s) => (
          <Chip key={s} on={draft.symptoms.includes(s)} onClick={() => toggle(s)}>
            {s}{s === '발열' && st && <span className="tag orange" style={{ padding: '1px 6px' }}>센서</span>}
          </Chip>
        ))}
        {custom === null ? (
          <button className="chip ghost" onClick={() => setCustom('')}><Icon name="pencil" size={12} />직접 입력</button>
        ) : (
          <input className="chip custom-input" autoFocus placeholder="증상 입력 후 Enter" value={custom}
            onChange={(e) => setCustom(e.target.value)} onBlur={() => setCustom(null)}
            onKeyDown={(e) => { if (e.key === 'Enter' && custom.trim()) { setDraft({ symptoms: [...draft.symptoms, custom.trim()] }); setCustom(null); } }} />
        )}
      </div>

      <div className="onset">
        <div className="lk-head"><span className="t13 c-sec">증상이 시작된 때</span>
          {heard && <span className="tag orange lg"><Icon name="sparkle" size={11} />AI 추정 · {draft.onset === '어제' ? '어제 저녁' : draft.onset}</span>}
        </div>
        <Segment value={draft.onset} options={onsetOptions} onChange={(o) => setDraft({ onset: o })} />
      </div>

      <button className="glass card voice-card" onClick={() => push('VOICE', undefined, 'up')}>
        <div className="vc-head">
          <span className="vc-ic"><Icon name="mic-white" size={18} /></span>
          <div className="vc-title"><b className="t15">AI 음성 기록</b><span className="t12 c-sec">말하면 증상 · 시점 · 체온을 정리해요</span></div>
          <span className="tag red rec"><i />{heard ? `00:${String(draft.voiceSec).padStart(2, '0')}` : '말하기'}</span>
        </div>
        <div className="wave">
          <div className="bars">
            {bars.map((h, i) => <i key={i} style={{ height: heard ? h : 6, opacity: heard ? 0.45 + i * 0.033 : 1, background: heard ? undefined : '#e6e8ea' }} />)}
            {Array.from({ length: 18 }, (_, i) => <i key={'g' + i} className="g" />)}
          </div>
          <span className="stop"><Icon name="stop" size={14} /></span>
        </div>
        <p className="transcript">{heard ? draft.transcript : '눌러서 말하면 받아쓴 내용이 여기에 보여요'}</p>
      </button>
    </Shell>
  );
}

/* ───────── W2-10 기록 첨부 ───────── */
export function Attach() {
  const { push, draft } = useNav();
  const cow = getCow(draft.cow);
  const s = cow.sensor ?? { temp: 38.9, activity: 0, rumination: 9 };
  const hiT = s.temp >= 39.5, hiA = s.activity <= -20, hiR = s.rumination < 6;
  const count = 3 + (draft.extraVideo ? 1 : 0);
  const needStand = draft.symptoms.includes('기립 불능');
  return (
    <Shell bottom={<BottomButton onClick={() => push('W2-11')}>다음</BottomButton>}>
      <Steps n={3} label="기록 첨부" />
      <h1 className="h-title">함께 보낼 기록을 확인해 주세요</h1>

      <div className="glass card att-card">
        <div className="att-head"><Icon name="sensor" size={16} /><b className="t15">센서 기록</b><span className="tag orange">자동 첨부</span><i /><span className="t12 c-ter">09:12 동기화</span></div>
        <div className="linked"><span className="c-ter">연동</span><b>TAGO 스마트 이어태그</b><b>BoviQ 볼루스</b></div>
        <div className="nums3">
          <div><span>체온</span><b className={hiT ? 'hot' : ''}>{s.temp}<small>°C</small></b><em>기준 38.5~39.5</em></div>
          <div><span>활동량</span><b className={hiA ? 'hot' : ''}>{s.activity > 0 ? '+' : s.activity < 0 ? '−' : ''}{Math.abs(s.activity)}<small>%</small></b><em>최근 24시간</em></div>
          <div><span>반추</span><b className={hiR ? 'hot' : ''}>{s.rumination}<small>회/일</small></b><em>평소 9회</em></div>
        </div>
        <hr />
        <div className="treat">
          <div><span className="tb"><Icon name="pill" size={16} /></span><div><b>해열진통제 자가 투여 1회</b><span>어제 18:20 · 농장 상비약</span></div></div>
          <div><span className="tb"><Icon name="syringe" size={16} /></span><div><b>구제역 백신 접종</b><span>11/12 · 정기 접종</span></div></div>
        </div>
      </div>

      <div className="glass card att-card">
        <div className="att-head"><Icon name="camera" size={16} /><b className="t15">사진 · 영상</b><span className="tag gray">선택</span><i /><span className="t12 c-ter">{count}/10</span></div>
        <div className="media">
          <img src="/assets/att-photo.webp" alt="사진" />
          <img src="/assets/att-video.webp" alt="영상 0:12" />
          {draft.extraVideo && <img src="/assets/att-video.webp" alt="기립 시도 영상" />}
          <div className="m-box voice"><Icon name="mic-orange" size={18} /><span>음성 0:{String(draft.voiceSec).padStart(2, '0')}</span></div>
          {!draft.extraVideo && <button className="m-box add" onClick={() => push('W2-3', { attach: '1' }, 'up')}><Icon name="plus" size={16} /><span>추가</span></button>}
        </div>
        {needStand && !draft.extraVideo && (
          <button className="next-one" onClick={() => push('W2-3', { attach: '1' }, 'up')}>
            <span className="no-ic"><Icon name="video-orange" size={16} /></span>
            <div><b>기립 시도 10초 영상</b><span>AI 추천 · 기립 불능 확인용</span></div>
            <Icon name="chev-orange" size={16} />
          </button>
        )}
      </div>
    </Shell>
  );
}

/* ───────── W2-11 보내기 ───────── */
export function Review() {
  const { push, popTo, draft, setDraft, home, resetDraft } = useNav();
  const cow = getCow(draft.cow);
  const st = sensorTag(cow.tag);
  const temp = cow.sensor?.temp;
  const urgent = draft.symptoms.includes('기립 불능') && (temp ?? 0) >= 40;
  const summary = draft.transcript === defaultTranscript
    ? ['어제 저녁부터 사료를 거의 안 먹음.', `오늘 아침 기립 불능 · 체온 ${temp ?? 40.2}°C`]
    : [`${draft.onset === '오늘' ? '오늘' : draft.onset}부터 ${draft.symptoms.slice(0, 2).join(' · ') || '이상 증상'}.`,
      [...draft.symptoms.slice(2), st ? `체온 ${temp}°C` : ''].filter(Boolean).join(' · ') || '자세한 내용은 음성 원본 참고'];
  const videos = 1 + (draft.extraVideo ? 1 : 0);
  const send = () => { home(`${vet.name}에게 전송했어요`); resetDraft(); };

  return (
    <Shell bottom={<BottomButton onClick={send}>수의사에게 전송</BottomButton>}>
      <Steps n={4} label="보내기" />
      <h1 className="h-title">요청 내용을 확인해 주세요</h1>

      <div className="glass vet-card">
        <img src={vet.photo} alt="" />
        <div><span className="t12 c-ter">받는 수의사</span><b className="t15">{vet.name}</b></div>
        <span className="tag orange">담당</span>
      </div>

      <div className="ring-row">
        <img src="/assets/ring-full.png" alt="" />
        <div><b>근거 충분</b><span className="t12 c-ter">센서 · 음성 · 영상으로 확인했어요</span></div>
      </div>

      <div className="glass card form">
        <div className="form-head"><Icon name="doc" size={16} /><b className="t15">진료 요청서</b><i /><span className="t12 c-ter">11/30 09:12</span>
          <button className="fix" onClick={() => popTo('W2-9')}>고치기</button></div>
        <div className="f-row">
          <span className="f-label">대상 개체</span>
          <div className="f-cow"><img src={cow.photo} alt="" /><div><CowChip tag={cow.tag} /><span className="t12 c-sec">{cow.kind} · {cow.age} · 2동 {cow.pen}</span><span className="t11 c-ter">이력번호 {cow.trace}</span></div></div>
        </div>
        <div className="f-row">
          <span className="f-label">증상</span>
          <div className="f-col">
            <div className="row6 wrap">{draft.symptoms.map((s) => <span key={s} className="tag orange lg">{s === '발열' && temp ? `발열 ${temp}°C` : s}</span>)}</div>
            <span className="t12 c-sec">시작 · {draft.onset === '어제' ? '어제 저녁' : draft.onset}</span>
          </div>
        </div>
        <div className="f-row">
          <span className="f-label">AI 요약</span>
          <div className="f-col">
            <p className="sum-text">{summary[0]}<br />{summary[1]}</p>
            <div className="row6">
              <span className="tag gray"><Icon name="tag-voice" size={11} />음성</span>
              {cow.sensor && <span className="tag gray"><Icon name="tag-sensor" size={11} />센서</span>}
              <span className="orig"><span className="play"><Icon name="play-white" size={10} /></span>음성 원본 0:{String(draft.voiceSec).padStart(2, '0')}</span>
            </div>
          </div>
        </div>
        <div className="f-row">
          <span className="f-label">첨부</span>
          <div className="f-col">
            <b className="t13 c-body" style={{ fontWeight: 600 }}>센서 3건 · 투약 · 접종 2건</b>
            <div className="row6"><img className="att28" src="/assets/att-photo2.webp" alt="" /><img className="att28" src="/assets/att-photo2.webp" alt="" />
              <span className="att28 v"><Icon name="mic-small" size={14} /></span><span className="t12 c-sec">사진 1 · 영상 {videos} · 음성 1</span></div>
          </div>
        </div>
      </div>

      {urgent && (
        <div className="urgent-note">
          <Icon name="siren" size={16} />
          <b>체온 {temp}°C에 일어서지 못해요.<br />긴급으로 요청할까요?</b>
          <button onClick={() => push('W1-0', undefined, 'up')}>긴급 전환</button>
        </div>
      )}

      <div className="field">
        <span className="t13 c-sec">진료 방식</span>
        <Segment value={draft.method} options={['방문 진료', '원격 상담 먼저'] as const} onChange={(m) => setDraft({ method: m })} />
      </div>
      <div className="field">
        <span className="t13 c-sec">진료 가능 시간</span>
        <div className="chips">{timeOptions.map((t) => <Chip key={t} on={draft.time === t} onClick={() => setDraft({ time: t })}>{t}</Chip>)}</div>
      </div>
    </Shell>
  );
}
