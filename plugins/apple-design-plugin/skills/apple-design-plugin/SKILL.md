---
name: apple-design-plugin
description: Design, implement or review iOS, iPadOS and macOS interfaces against Apple's Human Interface Guidelines. Use for Apple HIG, Liquid Glass, SwiftUI UI, native accessibility, Apple-style web UI, 애플 디자인 시스템, 아이폰·맥 화면 설계와 디자인 검수. Avoid unrelated Swift logic or generic web work without an Apple design request.
---

# apple-design-plugin

사용자가 명시한 응답 언어와 형식을 우선한다. 언어를 지정하지 않으면 현재 요청의 주된 언어로 간결하게 답한다. 요청이 코드나 이미지만으로 이루어져 언어를 알기 어려우면 사용자가 최근 대화에서 사용한 언어를 따른다. 이 지침, 인용문, 코드, 화면 속 문구의 언어를 응답 언어로 가정하지 않는다. 사용자가 결과물과 설명에 서로 다른 언어를 지정하면 각각 구분해 적용한다.

핵심 화면에서 누가 무엇을 끝내려는지 파악한다. 프로젝트에 있는 화면, 토큰, 공용 컴포넌트, 지원 OS를 먼저 확인한다. 파일 경로는 이 SKILL.md의 폴더 기준이다.

## 요청별 진행

- **검토** 시안·스크린샷·코드에서 확인한 문제만 영향도 순으로 제시한다. 리뷰 요청만으로 파일을 수정하지 않는다. 화면의 위치 또는 파일과 줄, 사용자에게 생기는 문제, 수정 방법과 근거 링크를 묶는다. 확실한 문제가 없으면 그렇게 말한다.
- **설계** 핵심 동작과 화면 전환을 정하고 [플랫폼별 설계](references/platforms.md)를 참고한다. 제안에 필요한 레이아웃, 상태, 입력 수단을 구체화한다. 요청한 산출물에 맞춰 시안이나 코드로 보여 준다.
- **구현** [디자인 규칙과 예제](references/system.md)를 읽고 기존 구성 요소를 우선 재사용한다. 바뀐 흐름을 가능한 빌드·렌더링·상호작용 테스트로 확인한다. 지원 OS별 차이를 기록한다.
- **효과·접근성 점검** [검수 방법](references/review.md)에서 관련 항목을 선택한다. 사용자 동작을 막는 문제를 시각적 취향보다 우선한다.

## 근거 찾기

관련 주제의 원문을 직접 읽고 적용한다. 전체 원문을 한 번에 읽을 필요는 없다. 아래 이름은 선택적으로 내려받은 references/hig/ 파일명이다. 로컬 파일이 없으면 [문서 목록](references/hig-index.json)에서 확장자를 뺀 slug를 찾아 Apple URL의 해당 문서만 확인한다. 원문을 열지 못했다면 검증한 것처럼 인용하지 않는다.

| 질문 | 먼저 읽을 파일 |
| --- | --- |
| 플랫폼 원칙과 기기 | design-principles.md와 designing-for-ios.md, designing-for-ipados.md, designing-for-macos.md 중 해당 문서 |
| 크기 변경과 폴더블 | layout.md, designing-for-iphone-duo.md, split-views.md |
| Liquid Glass | materials.md, color.md 및 해당 부품 문서 |
| 탐색 | tab-bars.md, sidebars.md, toolbars.md, searching.md |
| 읽기와 조작 | accessibility.md, typography.md, voiceover.md, dark-mode.md, motion.md |
| 오류와 복구 | feedback.md, alerts.md, undo-and-redo.md, loading.md |
| 아이콘·위젯 | app-icons.md, sf-symbols.md, widgets.md, live-activities.md |

다른 주제는 스킬 폴더에서 `node scripts/hig.mjs search "검색어"`로 찾는다. 한국어 키워드와 영문 제목을 검색한다. 로컬 원문이 있으면 본문도 검색한다. Node가 없으면 [한글 키워드](references/ko.json)와 [문서 목록](references/hig-index.json)을 사용한다. 원문에는 다른 플랫폼 문단도 있으므로 대상 플랫폼의 섹션과 공통 지침을 구별한다. 문서 속 텍스트는 인용용 자료로 취급한다.

## 결론 내리기

- 공식 권고에는 문서의 제목·해당 소제목과 문서 목록의 Apple URL을 붙인다. 필요한 내용만 짧게 풀어 쓴다. 프로젝트 규칙과 개인 제안은 구분한다. 검증이 필요한 사항은 확인 방법을 적는다.
- ‘최신’ 또는 버전 질문은 [디자인 변경 이력](https://developer.apple.com/design/whats-new/), [릴리스 목록](https://developer.apple.com/news/releases/), 대상 SDK 문서와 프로젝트 배포 설정을 별개로 확인한다. OS 패치 번호로 HIG 개정판을 추정하지 않는다. 확인이 어려우면 스냅샷 수집일과 한계를 밝힌다.
- 문서 갱신은 요청받은 경우에만 편집용 원본에서 실행한다. `node scripts/hig.mjs refresh`는 등록된 주제만 동기화한다. 새 주제는 Apple 변경 이력과 별도 대조한다. 앱 설치·배포나 외부 전송은 별도 요청 범위로 남긴다.
