# BOLT 농장주 앱 · 웹 프로토타입

피그마 **「농장주 앱 _ 레퍼런스 스타일」(v4, 415:2351)** 화면을 휴대폰에서 실제로 눌러 볼 수 있게 옮긴 웹 프로토타입입니다.

- **데모:** Vercel 배포 주소 (연결 후 여기에 적기)
- **휴대폰에서:** 링크를 열고 '홈 화면에 추가'하면 주소창 없이 앱처럼 열립니다.
- **화면 목록:** 데스크톱에서는 오른쪽 패널, 휴대폰에서는 화면 맨 위(상태바)를 길게 누르면 열립니다.

## 무엇이 실제로 동작하나

| 흐름 | 화면 | 동작 |
|---|---|---|
| 홈 | W2-1 | 평면도 · 농장 현황 카드 · 진행 중인 진료 · 오늘 할 일 · 하단 내비가 모두 다음 화면으로 이어짐 |
| 우사 평면도 | W5-1 → W5-1b → W5-2 | 소 자리를 누르면 나머지를 흐리게 하고 아래 시트가 올라옴. 소마다 다른 정보. 아래 칸의 소를 고르면 평면도를 올려 보여 줌 |
| 진료 부탁 4단계 | W2-8 → W2-9 → W2-10 → W2-11 | 귀표 스캔(자동 인식 연출) · 번호 4자리 입력 · 목록에서 고르기 → 증상 칩 · 시작 시점 → 기록 첨부 → 앞에서 고른 값이 요청서에 그대로 채워짐 |
| AI 음성 기록 | W2-9 → 음성 | 크롬 · 사파리에서 마이크를 허용하면 실제로 받아쓰고, 말한 내용에서 증상 · 시작 시점을 찾아 W2-9에 채움. 음성 인식이 안 되는 브라우저는 예시 문장으로 보여 줌 |
| 나머지 | 이미지 화면 | 피그마 화면 이미지 위에 누르는 영역. 빈 곳을 누르면 누를 수 있는 곳이 잠깐 표시됨 |

## 피그마를 고치면

웹은 피그마를 옮긴 복사본이라 자동으로 바뀌지 않습니다. 고친 화면 번호(예: `W2-9`)를 알려 주면 그 프레임을 읽어 반영하고, GitHub에 올리면 Vercel이 다시 배포합니다.

| 피그마에서 바뀐 것 | 고칠 곳 |
|---|---|
| 색 · 글자 · 그림자 변수 | `src/styles/tokens.css` 한 파일 |
| 개체 칩 · 버튼 · 칩 · 세그먼트 · 하단 내비 | `src/components/ui.tsx` |
| 이름 · 귀표 번호 · 칸 배치 같은 예시 데이터 | `src/data/farm.ts` |
| 코드로 만든 화면 | `src/screens/` 안 같은 이름의 파일 |
| 이미지 화면 | `public/screens/화면번호.webp` 다시 내보내기 + `src/data/screens.ts`의 누르는 영역 |

## 폴더

```
src/styles/tokens.css   피그마 변수 (색 · 글자 · 효과)
src/components/ui.tsx   공용 컴포넌트 (DS/개체 칩 · DS/뒤로 · DS/하단 내비 · 칩 · 세그먼트 · 단계 표시)
src/data/farm.ts        예시 데이터 — 태양농장 2동, 김서진 수의사
src/data/screens.ts     화면 목록 · 피그마 노드 · 이미지 화면의 누르는 영역
src/screens/            코드로 만든 화면 (Home · Barn · CowDetail · Request · Voice)
public/screens/         피그마에서 내보낸 화면 이미지
public/assets/          아이콘 · 그래픽 · 사진 (피그마에서 내보냄)
```

## 실행

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

## 화면과 피그마 프레임

**홈**

| 화면 | 이름 | 방식 | 피그마 |
|---|---|---|---|
| `W2-1` | 홈 | 코드 | [415:3058](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-3058) |
| `T1` | 오늘 할 일 | 이미지 | [415:6525](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6525) |
| `W7-1` | 정기 접종 | 이미지 | [415:2627](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-2627) |
| `W7-2` | 정기 접종 · 동별 명단 | 이미지 | [415:5832](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-5832) |

**농장**

| 화면 | 이름 | 방식 | 피그마 |
|---|---|---|---|
| `W5-1` | 우사 평면도 · 소 고르기 | 코드 | [415:4986](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4986) |
| `W5-2` | 개체 상세 | 코드 | [415:2730](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-2730) |
| `W5-3` | 우사 배치도 | 이미지 | [415:2807](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-2807) |
| `W5-4` | 관찰 기록 | 이미지 | [415:2882](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-2882) |
| `W5-5` | 상비약 | 이미지 | [415:2919](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-2919) |
| `W5-6` | 농장 현장 정보 | 이미지 | [415:2992](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-2992) |
| `W5-7` | 개체 목록 · 검색 | 이미지 | [415:6615](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6615) |

**진료 부탁**

| 화면 | 이름 | 방식 | 피그마 |
|---|---|---|---|
| `W2-8` | 01 개체 선택 | 코드 | [531:2221](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=531-2221) |
| `W2-8a` | 귀표 스캔 · 맞추는 중 | 이미지 | [542:2363](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=542-2363) |
| `W2-8b` | 귀표 스캔 · 인식됨 | 이미지 | [542:2429](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=542-2429) |
| `W2-9` | 02 증상 기록 | 코드 | [532:2283](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=532-2283) |
| `VOICE` | AI 음성 기록 (실제 받아쓰기) | 코드 | [415:6079](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6079) |
| `W2-10` | 03 기록 첨부 | 코드 | [532:2450](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=532-2450) |
| `W2-3` | 가이드 촬영 (영상) | 이미지 | [415:4556](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4556) |
| `W2-11` | 04 확인 · 전송 | 코드 | [534:2323](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=534-2323) |
| `W2-0` | 말로 먼저 (이전 흐름) | 이미지 | [415:6045](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6045) |
| `W2-0a` | 말로 먼저 · 듣는 중 | 이미지 | [415:6079](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6079) |
| `W2-2` | AI 정리 확인 (→ W2-11 병합) | 이미지 | [415:4485](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4485) |
| `W2-4` | 진료 방식 · 일시 (→ W2-11 병합) | 이미지 | [415:4596](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4596) |
| `W2-6` | 순차 안내 | 이미지 | [415:6802](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6802) |
| `W2-7` | CCTV에서 보내기 | 이미지 | [415:6845](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6845) |
| `W6-1` | 다두 발생 · 전염 의심 | 이미지 | [415:4644](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4644) |

**긴급 호출**

| 화면 | 이름 | 방식 | 피그마 |
|---|---|---|---|
| `W0-1` | 잠금 화면 · 앱 밖 진입 | 이미지 | [415:2381](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-2381) |
| `W1-0` | 긴급 호출 · 수의사 확인 중 | 이미지 | [415:5947](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-5947) |
| `W1-0a` | 상황 말하기 · 시작 전 | 이미지 | [415:5996](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-5996) |
| `W1-0b` | 증상 고르기 | 이미지 | [415:6011](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6011) |
| `W1-1` | 상황 말하기 · 듣는 중 | 이미지 | [415:4229](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4229) |
| `W1-2` | AI 정리 확인 · 근거 다이얼 | 이미지 | [415:4268](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4268) |
| `W1-3` | 도착 전 질문 | 이미지 | [415:4360](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4360) |
| `W1-4` | 후구 촬영 | 이미지 | [415:4391](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4391) |
| `W1-5` | 도착 예정 | 이미지 | [415:4439](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4439) |
| `W1-6` | 30초 무응답 | 이미지 | [415:4467](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4467) |
| `W1-7` | 귀표 비추기 | 이미지 | [415:6888](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6888) |
| `W1-8` | 사진 먼저 | 이미지 | [415:6917](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6917) |
| `W1-9` | 체온계 표시창 | 이미지 | [415:6954](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6954) |

**진료 · 대화**

| 화면 | 이름 | 방식 | 피그마 |
|---|---|---|---|
| `W4-1` | 진료 탭 | 이미지 | [415:2435](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-2435) |
| `W4-2` | 진료 탭 · 진행 중 없음 | 이미지 | [415:2530](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-2530) |
| `D1` | 대화 · 수의사별 | 이미지 | [415:3406](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-3406) |
| `D2` | 대화 · 개체별 | 이미지 | [415:3484](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-3484) |
| `D3` | 대화 · 증상별 | 이미지 | [415:3555](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-3555) |
| `C1` | 대화방 · 김서진 수의사 | 이미지 | [415:3631](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-3631) |
| `C2` | 대화방 · 요청 사항 | 이미지 | [415:5539](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-5539) |
| `C3` | 대화방 · 진료 종료 | 이미지 | [415:3877](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-3877) |
| `W3-1` | 도착 전 준비 | 이미지 | [415:3809](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-3809) |
| `W3-3` | 도착 임박 | 이미지 | [415:2574](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-2574) |
| `W3-4` | 처방 확인 | 이미지 | [415:4045](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4045) |
| `W3-5` | 경과 보고 | 이미지 | [415:4119](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4119) |
| `W3-6` | 설명 확인 | 이미지 | [415:6759](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6759) |
| `W2-5` | 원격 답변 · 0871 기침 | 이미지 | [415:4182](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4182) |
| `W9-1` | 진료 기록함 | 이미지 | [415:4709](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4709) |

**마이**

| 화면 | 이름 | 방식 | 피그마 |
|---|---|---|---|
| `W8-1` | 마이 | 이미지 | [415:4778](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4778) |
| `W8-2` | 정보 공유 | 이미지 | [415:4838](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4838) |
| `W8-3` | 함께 관리하는 사람 | 이미지 | [415:4893](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4893) |
| `W8-4` | 설정 | 이미지 | [415:4930](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-4930) |
| `W8-5` | 수의사 · 호출 순서 | 이미지 | [415:6690](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6690) |

**첫 실행**

| 화면 | 이름 | 방식 | 피그마 |
|---|---|---|---|
| `O1` | 농장 · 우사 등록 | 이미지 | [415:6364](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6364) |
| `O2` | 개체 불러오기 | 이미지 | [415:6416](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6416) |
| `O3` | 수의사 · 긴급 호출 연결 | 이미지 | [415:6469](https://www.figma.com/design/6jOIRKj29ST8V7WTtCxn1l/?node-id=415-6469) |

## 알아 둘 것

- 예시 데이터는 모두 가상입니다(태양농장 · 김서진 수의사 · 귀표 번호).
- 하단 내비의 '진료' 글꼴은 피그마의 Paperlogy 대신 Pretendard로 보입니다.
- 피그마에서 아직 정하지 않은 화면(상태 화면 · 오프라인 등)은 들어 있지 않습니다.
