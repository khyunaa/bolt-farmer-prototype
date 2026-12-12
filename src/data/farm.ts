// 예시 데이터 — 태양농장 2동 (피그마 W5-1 · W5-2 · W5-7 · W2-8 기준).
// 화면들이 모두 이 한 곳에서 읽으므로, 이름 · 번호를 바꿀 때는 여기만 고치면 됩니다.

export type CowState = 'normal' | 'alert';
export type Tile = { label: string; value: string; sub: string; to?: string };

export type Cow = {
  tag: string;            // 귀표 끝 4자리 (개체 칩)
  nickname?: string;
  sex: '암' | '수';
  kind: string;           // 한우 암소 · 한우 암송아지 …
  age: string;            // 48개월 · 3개월 …
  parity?: string;        // 3산
  pen: string;            // 분만 A …
  trace: string;          // 이력번호 12자리
  born?: string;
  feature?: string;
  caution?: string;       // 다룰 때 주의
  state: CowState;
  photo: string;
  tiles?: [Tile, Tile];   // W5-1b 시트 '현재 상태' 두 칸
  sensor?: { temp: number; activity: number; rumination: number; note?: string };
  withdrawal?: string;
};

const P = (n: string) => `/assets/${n}.webp`;

export const cows: Record<string, Cow> = {
  '1024': {
    tag: '1024', nickname: '큰 누렁이', sex: '암', kind: '한우 암소', age: '48개월', parity: '3산', pen: '분만 A',
    trace: '002 1607 9599 5', born: '2022-11-03', feature: '왼쪽 귀 끝 갈라짐', caution: '뒷발질 · 분만 전 예민', state: 'alert',
    photo: P('photo-1024-sq'),
    tiles: [
      { label: '분만', value: 'D-2', sub: '분만 예정 12/2', to: 'W5-2' },
      { label: '임신', value: '283일', sub: '임신 감정 8/14' },
    ],
  },
  '0877': {
    tag: '0877', nickname: '흰 점박이', sex: '암', kind: '한우 암소', age: '36개월', parity: '2산', pen: '분만 B',
    trace: '002 1607 9612 8', born: '2023-11-21', state: 'alert', photo: P('photo-7265'),
    tiles: [
      { label: '분만', value: 'D-9', sub: '분만 예정 12/9' },
      { label: '임신', value: '276일', sub: '임신 감정 8/21' },
    ],
  },
  '0871': {
    tag: '0871', nickname: '꼬리 짧은 소', sex: '암', kind: '한우 암소', age: '30개월', parity: '1산', pen: '대기 A',
    trace: '002 1607 9640 3', state: 'normal', photo: P('photo-0871'), withdrawal: '페니실린 · 12/7 해제',
    tiles: [
      { label: '수정 적기', value: '내일 새벽', sub: '발정 징후 2 / 3', to: 'W5-4' },
      { label: '휴약', value: 'D-7', sub: '페니실린 · 12/7 해제', to: 'W5-5' },
    ],
  },
  '0533': {
    tag: '0533', nickname: '작은 누렁이', sex: '암', kind: '한우 암소', age: '26개월', pen: '대기 B',
    trace: '002 1607 9655 1', caution: '뒷발질', state: 'normal', photo: P('photo-0533'),
    tiles: [
      { label: '진료', value: '오늘 15:00', sub: '뒷다리 절음 · 김서진', to: 'C1' },
      { label: '경과 보고', value: '18:00', sub: '2 / 3일차', to: 'W3-5' },
    ],
  },
  '3087': {
    tag: '3087', sex: '암', kind: '한우 암송아지', age: '3개월', pen: '송아지 B', trace: '002 1452 3087 1', state: 'alert', photo: P('photo-3087'),
    sensor: { temp: 40.2, activity: -48, rumination: 3, note: '체온 경고' },
  },
  '3091': {
    tag: '3091', sex: '수', kind: '한우 수송아지', age: '3개월', pen: '송아지 B', trace: '002 1452 3091 6', state: 'normal', photo: P('photo-3091'),
    sensor: { temp: 39.3, activity: -32, rumination: 6, note: '활동량 32% 감소 · 1시간 전' },
  },
  '7265': {
    tag: '7265', sex: '수', kind: '한우 수송아지', age: '7개월', pen: '송아지 C', trace: '002 1452 7265 2', state: 'normal', photo: P('photo-7265'),
    sensor: { temp: 38.9, activity: 2, rumination: 9 },
  },
  '2950': {
    tag: '2950', sex: '수', kind: '한우 수소', age: '7개월', pen: '1동 육성우', trace: '002 1452 2950 9', state: 'normal', photo: P('photo-2950'),
    sensor: { temp: 38.8, activity: 0, rumination: 9 },
  },
};

// 2동 우사 평면도 — 칸마다 자리 8개(2줄 × 4), 왼쪽 위부터 채움 (W5-1). cows: null = 시설 칸(자리 없음)
export type Pen = { name: string; cows: string[] | null };
export const barn: { left: Pen[]; right: Pen[] } = {
  left: [
    { name: '분만 A', cows: ['1024'] },
    { name: '분만 B', cows: ['0877'] },
    { name: '대기 A', cows: ['0871', '0954', '1102'] },
    { name: '대기 B', cows: ['0533', '0768', '1137'] },
    { name: '격리', cows: [] },
  ],
  right: [
    { name: '송아지 A', cows: ['0612', '0645', '0703'] },
    { name: '송아지 B', cows: ['0819', '0926', '1015'] },
    { name: '송아지 C', cows: ['1063', '1150'] },
    { name: '보정틀', cows: null },
    { name: '사료', cows: null },
  ],
};

export const alertCows = ['1024', '0877'];

// 평면도에만 있고 따로 정보가 없는 소는 기본 정보로 채움
export function getCow(tag: string): Cow {
  if (cows[tag]) return cows[tag];
  const pen = [...barn.left, ...barn.right].find((p) => p.cows?.includes(tag))?.name ?? '2동';
  const calf = pen.startsWith('송아지');
  return {
    tag, sex: '암', kind: calf ? '한우 송아지' : '한우 암소', age: calf ? '2개월' : '28개월', pen,
    trace: `002 1607 ${tag.padStart(4, '0')} 0`, state: 'normal', photo: calf ? P('photo-3091') : P('photo-2950'),
    tiles: [
      { label: '최근 진료', value: '없음', sub: '지난 90일' },
      { label: '다음 일정', value: '12/3', sub: '구제역 정기 접종', to: 'W7-1' },
    ],
  };
}

// 진료 부탁(일반) 흐름 — 최근 기록된 개체 · 내가 등록한 개체
export const recentCows = ['3091', '7265', '2950'];
export const myCows = ['1024', '0877', '0871', '0533'];

export const symptomOptions = ['식욕 부진', '기립 불능', '발열', '설사', '기침 · 호흡 이상', '파행', '복부 팽만', '외상 · 출혈'];
export const onsetOptions = ['오늘', '어제', '2~3일 전', '4일 이상'];
export const timeOptions = ['오늘 오후', '내일 오전', '내일 오후', '이번 주 중 무관'];

export const vet = { name: '김서진 수의사', role: '담당', photo: '/assets/vet-kim.webp' };

export const defaultTranscript = '“어제 저녁부터 사료를 거의 안 먹고, 오늘 아침엔 일어나질 못해요. 체온은 40.2도 나왔어요.”';

// 말한 내용에서 증상 · 시작 시점을 찾음 (AI 음성 기록 흉내)
export function readSpeech(text: string) {
  const found = new Set<string>();
  const t = text.replace(/\s/g, '');
  if (/사료|안먹|못먹|밥|식욕/.test(t)) found.add('식욕 부진');
  if (/일어나|못일어|기립|주저앉/.test(t)) found.add('기립 불능');
  if (/열|체온|도나왔|뜨거/.test(t)) found.add('발열');
  if (/설사|묽/.test(t)) found.add('설사');
  if (/기침|숨|호흡|콧물/.test(t)) found.add('기침 · 호흡 이상');
  if (/절|다리|파행/.test(t)) found.add('파행');
  if (/배가|부풀|팽만|고창/.test(t)) found.add('복부 팽만');
  if (/피|상처|출혈/.test(t)) found.add('외상 · 출혈');
  let onset: string | undefined;
  if (/어제/.test(t)) onset = '어제';
  else if (/오늘|아침|방금/.test(t)) onset = '오늘';
  else if (/사흘|이틀|며칠|2일|3일/.test(t)) onset = '2~3일 전';
  else if (/일주일|나흘|오래/.test(t)) onset = '4일 이상';
  const temp = t.match(/(\d{2})(?:\.|점)(\d)/);
  return { symptoms: [...found], onset, temp: temp ? `${temp[1]}.${temp[2]}` : undefined };
}
