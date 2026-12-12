// AI 음성 기록 — W2-0a(듣는 중) 스타일을 코드로. 브라우저 음성 인식이 되면 실제로 받아쓰고,
// 안 되면 예시 문장을 보여 줌. '말하기 완료'를 누르면 W2-9로 돌아가 증상 · 시작 시점을 채움.
import { useEffect, useRef, useState } from 'react';
import { Icon, StatusBar } from '../components/ui';
import { defaultTranscript, readSpeech } from '../data/farm';
import { useNav } from '../nav';
import './voice.css';

type Phase = 'idle' | 'listening' | 'paused';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
const demo = defaultTranscript.replace(/[“”]/g, '');

export default function Voice() {
  const { back, draft, setDraft, showToast } = useNav();
  const [phase, setPhase] = useState<Phase>('idle');
  const [text, setText] = useState('');
  const [interim, setInterim] = useState('');
  const [sec, setSec] = useState(0);
  const [mode, setMode] = useState<'live' | 'demo'>(SR ? 'live' : 'demo');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rec = useRef<any>(null);
  const timer = useRef<number>(0);
  const typer = useRef<number>(0);

  useEffect(() => () => { rec.current?.abort?.(); clearInterval(timer.current); clearInterval(typer.current); }, []);
  useEffect(() => {
    if (phase !== 'listening') { clearInterval(timer.current); return; }
    timer.current = window.setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(timer.current);
  }, [phase]);

  const runDemo = () => {
    setMode('demo');
    let i = text.length;
    clearInterval(typer.current);
    typer.current = window.setInterval(() => {
      i += 2;
      setText(demo.slice(0, i));
      if (i >= demo.length) clearInterval(typer.current);
    }, 90);
  };

  const start = () => {
    setPhase('listening');
    if (mode === 'demo' || !SR) { runDemo(); return; }
    try {
      const r = new SR();
      r.lang = 'ko-KR'; r.continuous = true; r.interimResults = true;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      r.onresult = (e: any) => {
        let fin = '', mid = '';
        for (let i = 0; i < e.results.length; i++) (e.results[i].isFinal ? (fin += e.results[i][0].transcript) : (mid += e.results[i][0].transcript));
        setText(fin); setInterim(mid);
      };
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      r.onerror = (e: any) => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'audio-capture') { showToast('마이크를 쓸 수 없어 예시 문장으로 보여 줘요'); runDemo(); } };
      r.start();
      rec.current = r;
    } catch { runDemo(); }
  };

  const finish = () => {
    rec.current?.stop?.();
    clearInterval(typer.current);
    const said = (text + interim).trim() || demo;
    const parsed = readSpeech(said);
    setDraft({
      transcript: `“${said}”`,
      voiceSec: Math.max(sec, 3),
      symptoms: Array.from(new Set([...draft.symptoms, ...parsed.symptoms])),
      onset: parsed.onset ?? draft.onset,
    });
    if (parsed.symptoms.length) showToast(`AI가 증상 ${parsed.symptoms.length}개를 정리했어요`);
    back();
  };

  const center = () => (phase === 'idle' ? start() : finish());
  const retry = () => { rec.current?.abort?.(); clearInterval(typer.current); setText(''); setInterim(''); setSec(0); setPhase('idle'); };
  const pause = () => {
    if (phase === 'listening') { rec.current?.stop?.(); clearInterval(typer.current); setPhase('paused'); }
    else if (phase === 'paused') start();
  };
  const listening = phase !== 'idle';
  const shown = text + interim;
  const cut = Math.max(0, shown.length - 10);

  return (
    <div className="screen voice">
      <StatusBar dark />
      <div className="v-head">
        <button className="v-back" onClick={back} aria-label="닫기"><Icon name="back" size={24} style={{ filter: 'invert(1)' }} /></button>
        <b>진료 부탁</b>
        <span style={{ width: 40 }} />
      </div>
      <h2 className="v-title">어디가 어떻게 이상한가요?</h2>
      {!listening && <p className="v-hint">{mode === 'live' ? '아래 버튼을 누르고 말씀해 주세요' : '이 브라우저는 음성 인식이 안 돼 예시 문장으로 보여 줘요'}</p>}
      {listening && <div className="v-state"><i />{phase === 'paused' ? '일시정지' : '듣는 중'} · {Math.floor(sec / 60)}:{String(sec % 60).padStart(2, '0')}</div>}

      <div className={'v-glow' + (listening ? ' up' : '')}>
        <div className="v-light l" /><div className="v-light r" /><div className="v-body" />
        {listening && (
          <p className="v-text">
            {shown ? <>{shown.slice(0, cut)}<span>{shown.slice(cut)}</span></> : <span>말씀을 기다리는 중…</span>}
          </p>
        )}
      </div>
      <div className="v-notch" />
      <button className="v-main" onClick={center} aria-label={listening ? '말하기 완료' : '눌러서 말하기'}>
        {listening ? <svg width="28" height="28" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#ff6a1f" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          : <Icon name="mic-orange" size={28} />}
      </button>
      {listening && (
        <>
          <button className="v-side l" onClick={retry} aria-label="다시 말하기">
            <svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="#8e8e95" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button className="v-side r" onClick={pause} aria-label="일시정지">
            <svg width="20" height="20" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.5" fill="#8e8e95" /><rect x="14" y="5" width="4" height="14" rx="1.5" fill="#8e8e95" /></svg>
          </button>
        </>
      )}
    </div>
  );
}
