// W2-1 홈 — 피그마 415:3058
import { BottomNav, CowChip, Icon, StatusBar } from '../components/ui';
import { useNav } from '../nav';
import './home.css';

type Seat = 's' | 'a' | 'e'; // 소 · 주의 · 빈 자리
const miniLeft: Seat[][] = [['s', 's'], ['s'], ['a'], ['s', 's'], ['s']];
const miniRight: Seat[][] = [['s'], ['s', 's'], ['s'], ['s'], ['a', 's']];
const penTops = [-71, -20.17, 31.5, 82.33, 133.17];

function MiniPen({ seats, left, top }: { seats: Seat[]; left: number; top: number }) {
  const all: Seat[] = [...seats, ...Array(8 - seats.length).fill('e')];
  return (
    <div className="mini-seats" style={{ left, top }}>
      {all.map((s, i) => <i key={i} className={'seat-' + s} style={{ left: (i % 4) * 25.17, top: Math.floor(i / 4) * 19.92 }} />)}
    </div>
  );
}

export default function Home() {
  const { push } = useNav();
  return (
    <div className="screen home glow-tr">
      <div className="scroll">
        <StatusBar />
        <div className="home-body">
          <button className="notice glass" onClick={() => push('W7-1')}>
            <Icon name="bell" size={18} />
            <span>정기 접종 D-3 · 구제역 명단 확인</span>
          </button>

          <section className="farm">
            <div className="farm-head">
              <button className="farm-name" onClick={() => push('W5-3')}>
                <div>
                  <b>태양농장 2동</b>
                  <span><Icon name="location" size={10} />장흥군 부산면 성자길 19</span>
                </div>
                <Icon name="chev-d" size={24} />
              </button>
              <button className="settings glass" onClick={() => push('W8-4')} aria-label="설정"><Icon name="settings" size={20} /></button>
            </div>

            <div className="farm-stack">
              <div className="map glass" onClick={() => push('W5-1')} role="button">
                {[32, 202].map((x) => (
                  <div key={x} className="mini-col" style={{ left: x }}>
                    {[45.83, 46.67, 45.83, 45.83, 45.83].map((h, i) => <i key={i} style={{ height: h }} />)}
                  </div>
                ))}
                <div className="mini-arrows">{Array.from({ length: 6 }, (_, i) => <img key={i} src="/assets/mc-arrows_up_fill.svg" alt="" />)}</div>
                {miniLeft.map((s, i) => <MiniPen key={'l' + i} seats={s} left={40} top={penTops[i]} />)}
                {miniRight.map((s, i) => <MiniPen key={'r' + i} seats={s} left={210} top={penTops[i]} />)}
                <span className="more">자세히 보기</span>
              </div>

              <div className="status-row">
                <button className="stat glass" onClick={() => push('W5-2', { tag: '1024' })}>
                  <div className="stat-name">분만 예정<Icon name="chev" size={18} /></div>
                  <div className="stat-mid">
                    <b>D-2</b>
                    <div className="days">
                      {Array.from({ length: 14 }, (_, i) => <i key={i} className={i === 2 || i === 9 ? 'hi' : ''} />)}
                    </div>
                    <div className="axis"><span>오늘</span><span>2주</span></div>
                  </div>
                  <div className="stat-cow"><CowChip tag="1024" /><span>외 1두</span></div>
                </button>
                <button className="stat glass between" onClick={() => push('W5-4')}>
                  <div className="stat-name">수정 적기<Icon name="chev" size={18} /></div>
                  <div className="stat-mid">
                    <b>내일 새벽</b>
                    <div className="track"><i style={{ left: '50%', right: '25%' }} /></div>
                    <div className="axis"><span>관찰</span><span>+24시간</span></div>
                  </div>
                  <div className="stat-cow"><CowChip tag="0871" /><span>징후 2 / 3</span></div>
                </button>
                <button className="stat glass between" onClick={() => push('W5-5')}>
                  <div className="stat-name">휴약 중<Icon name="chev" size={18} /></div>
                  <div className="stat-mid">
                    <b>D-7</b>
                    <div className="segs">{Array.from({ length: 7 }, (_, i) => <i key={i} className={i === 0 ? 'on' : ''} />)}</div>
                    <div className="axis"><span>오늘</span><span>12/7 해제</span></div>
                  </div>
                  <div className="stat-cow"><CowChip tag="0533" /><span>페니실린</span></div>
                </button>
                <button className="stat glass" onClick={() => push('W5-5')}>
                  <div className="stat-name">상비약<Icon name="chev" size={18} /></div>
                  <b className="stat-val">부족 1종</b>
                  <div className="meds">
                    {[['med-oxy', '3'], ['med-peni', '2'], ['med-melo', '1'], ['med-glu', '4']].map(([m, n]) => (
                      <div key={m}><Icon name={m} size={28} /><span className={n === '1' ? 'c-pri' : ''}>{n}</span></div>
                    ))}
                  </div>
                  <div className="stat-cow"><span>포도당 기한 12/20</span></div>
                </button>
              </div>
            </div>
          </section>

          <div className="care-row">
            <div className="care normal">
              <div className="care-text">
                <b className="metal">일반진료</b>
                <p>원하는 날짜와 시간을<br />선택해 진료를 요청하세요.</p>
              </div>
              <button className="btn call small" onClick={() => push('W2-8')}>호출 요청</button>
            </div>
            <div className="care urgent">
              <div className="care-text">
                <b className="metal red">긴급진료</b>
                <p>긴급한 증상 발생 시<br />즉시 진료를 요청합니다.</p>
              </div>
              <button className="btn urgent small" onClick={() => push('W1-0', undefined, 'up')}>즉시 전화</button>
            </div>
          </div>

          <section className="list-sec">
            <div className="sec-head"><b>진행 중인 진료</b><button onClick={() => push('W4-1')}>모두 보기 ›</button></div>
            <div className="list glass">
              <button className="row" onClick={() => push('C1')}>
                <img className="thumb" src="/assets/photo-0533.webp" alt="" />
                <div className="row-main">
                  <div className="l1"><CowChip tag="0533" /><b>뒷다리 절음</b></div>
                  <div className="l2"><span className="sched"><Icon name="calendar" size={14} />오늘 15:00 방문</span><i /><em className="c-pri">촬영 요청</em></div>
                </div>
                <Icon name="chev" size={18} />
              </button>
              <button className="row" onClick={() => push('W2-5')}>
                <img className="thumb" src="/assets/photo-0871.webp" alt="" />
                <div className="row-main">
                  <div className="l1"><CowChip tag="0871" /><b>기침</b><small>16:30</small></div>
                  <div className="l2"><span className="c-ter">물어보기</span><i /><em className="c-pri">답변 도착</em></div>
                </div>
                <Icon name="chev" size={18} />
              </button>
            </div>
          </section>

          <section className="list-sec">
            <div className="sec-head"><b>오늘 할 일</b><button onClick={() => push('T1')}>모두 보기 ›</button></div>
            <div className="list glass todo">
              <button className="row" onClick={() => push('W3-5')}>
                <div className="row-main">
                  <div className="when now"><span className="dot" />18:00<span className="tag square orange">지금</span></div>
                  <div className="todo-body">
                    <div className="l1"><CowChip tag="0533" /><b>경과 보고</b></div>
                    <p>2 / 3일차 · 음성 + 동일 구도 사진</p>
                  </div>
                </div>
                <Icon name="chev" size={18} />
                <i className="rail down" />
              </button>
              <button className="row" onClick={() => push('W2-5')}>
                <div className="row-main">
                  <div className="when"><span className="dot" />20:00</div>
                  <div className="todo-body">
                    <div className="l1"><CowChip tag="0871" /><b>기침 횟수 확인</b></div>
                    <p>원격 답 관찰 항목 · 하루 10회 이상 여부</p>
                  </div>
                </div>
                <Icon name="chev" size={18} />
                <i className="rail up" />
              </button>
            </div>
          </section>

          <section className="list-sec">
            <div className="sec-head"><b>농장 관리</b></div>
            <div className="manage">
              <button className="glass" onClick={() => push('W5-3')}>
                <div className="m-name"><span className="m-ic"><img src="/assets/mc-layout_6_fill.svg" alt="" /></span>우사 배치</div>
                <span className="tag square gray">64두 · 3개 동</span>
              </button>
              <button className="glass" onClick={() => push('W5-6')}>
                <div className="m-name"><span className="m-ic"><img src="/assets/mc-directions_fill.svg" alt="" /></span>현장 정보</div>
                <span className="tag square orange">92일 전 확인</span>
              </button>
            </div>
          </section>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
