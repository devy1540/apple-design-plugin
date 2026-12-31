# apple-design-plugin

[English](README.md) · **한국어**

[Apple의 휴먼 인터페이스 가이드라인](https://developer.apple.com/design/human-interface-guidelines/)(HIG)을 바탕으로 iOS, iPadOS, macOS 화면을 설계하고 구현·검수하는 Codex 플러그인입니다.

스크린샷이나 시안, SwiftUI 코드를 주면 관련 지침을 찾아 기존 컴포넌트와 디자인 토큰을 함께 살펴봅니다. Apple의 공식 권고와 프로젝트에 맞춘 제안을 구분해서 설명합니다.

## 검수 예시

> $apple-design-plugin 메모 화면을 검토해 줘. 모든 메모 카드에 Liquid Glass를 적용했고 삭제 아이콘은 너비가 32pt 정도로 보여. 어디를 고치면 좋을까? 코드는 수정하지 마.

이런 요청에는 바로 개선할 부분과 추가 확인이 필요한 부분을 나눠 답합니다.

- **카드 배경은 변경을 권장합니다.** 메모 본문은 일반 배경으로 두고, Liquid Glass는 콘텐츠 위에 떠 있는 조작 버튼과 탐색 영역에 사용하세요. [소재 지침](https://developer.apple.com/design/human-interface-guidelines/materials)
- **삭제 버튼은 터치 영역을 먼저 확인하세요.** 32pt 아이콘을 감싸는 버튼은 더 클 수 있습니다. 아이콘 크기를 바꾸기 전에 실제로 누를 수 있는 영역과 주변 간격을 확인하세요. [접근성 지침](https://developer.apple.com/design/human-interface-guidelines/accessibility)

기본 응답 언어는 한국어이며, 요청에 영어로 답해 달라고 적으면 영어로 검토합니다.

## 설치 없이 둘러보기

저장소를 복제하고 Mac에서 [index.html](index.html)을 여세요. GitHub에서 링크를 누르면 HTML 소스가 표시됩니다. 로컬 화면에서는 HIG 문서 123개의 목록을 영문 제목이나 한국어 키워드로 검색하고, 다크 모드·큰 글자·로딩·빈 화면·오류 상태를 미리 볼 수 있습니다.

```sh
git clone https://github.com/devy1540/apple-design-plugin.git
cd apple-design-plugin
open index.html
```

## Codex에 설치하기

플러그인을 지원하는 Codex CLI가 필요합니다.

```sh
codex plugin marketplace add devy1540/apple-design-plugin
codex plugin add apple-design-plugin@apple-design-local
```

설치 후 `$apple-design-plugin`으로 호출할 수 있습니다. 예를 들어 기존 토큰으로 설정 화면을 만들고, iOS 16 지원을 유지하면서 불러오기에 실패했을 때 재시도 버튼을 넣어 달라고 요청해 보세요.

## 구성 살펴보기

| 자료 | 주요 내용 |
| --- | --- |
| [스킬](plugins/apple-design-plugin/skills/apple-design-plugin/SKILL.md) | 검토, 설계, 구현 요청을 처리하는 방식 |
| [플랫폼별 설계](plugins/apple-design-plugin/skills/apple-design-plugin/references/platforms.md) | 화면 탐색, 창 크기, 키보드, 포인터, 터치 |
| [검수 방법](plugins/apple-design-plugin/skills/apple-design-plugin/references/review.md) | Liquid Glass, 명도 대비, VoiceOver, 상호작용 점검 |
| [디자인 토큰](plugins/apple-design-plugin/skills/apple-design-plugin/references/system.md) | 프로젝트 기본값과 [SwiftUI](plugins/apple-design-plugin/skills/apple-design-plugin/assets/AppleDesignPlugin.swift) 및 [CSS](plugins/apple-design-plugin/skills/apple-design-plugin/assets/apple-design-plugin.css) 예제 |

## 검색, 검증, 갱신

저장소 최상위 폴더에서 Node.js 22 이상으로 실행합니다. 별도 npm 패키지는 필요 없습니다.

```sh
skill=plugins/apple-design-plugin/skills/apple-design-plugin
node "$skill/scripts/hig.mjs" search "리퀴드 글래스"
node "$skill/scripts/hig.mjs" verify
node "$skill/scripts/contrast.mjs" '#005DC7' '#FFFFFF' 4.5
```

[문서 목록](plugins/apple-design-plugin/skills/apple-design-plugin/references/hig-index.json)에는 2026년 12월 31일에 수집한 원문 주소, Apple이 표시한 변경일, SHA-256 해시가 들어 있습니다. 검증 명령은 문서 목록과 한국어 키워드를 확인합니다. 원문을 내려받았다면 파일 내용과 로컬 해시도 대조합니다. 명도 대비 도구는 불투명한 sRGB 두 색을 비교합니다. 반투명한 표면은 실제 콘텐츠 위에서 확인하세요.

### 오프라인 원문 검색 (선택)

공개 저장소에는 Apple 문서로 연결되는 링크가 있습니다. 아래 명령은 Apple에서 Markdown 원문 123개를 직접 받아 본문 검색을 활성화하고 로컬 미리보기 `index.local.html`을 만듭니다. 기존 원문은 새 파일의 검증이 끝난 뒤 교체합니다.

```sh
node plugins/apple-design-plugin/skills/apple-design-plugin/scripts/hig.mjs refresh && node tools/catalog.mjs --local
```

새 주제는 [Apple 디자인 변경 이력](https://developer.apple.com/design/whats-new/)을 확인해 스킬 폴더의 `references/topics.json`과 `references/ko.json`에 추가합니다. 저장소에서 갱신해도 이미 설치된 사본은 그대로 유지됩니다.

## 출처와 권리

Apple과 별개로 만든 개인용 프로젝트입니다. [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill)의 문서 선별과 검수 방식을 참고했습니다. [원본 프로젝트의 MIT 고지](UPSTREAM-LICENSE.txt)를 함께 제공합니다.

HIG 문서의 권리는 Apple에 있으며 원본 프로젝트의 MIT 고지는 Apple 문서에 적용되지 않습니다. 내려받은 사본에는 Apple의 영문 Markdown과 저작권 표시가 그대로 유지됩니다. 원문과 로컬 미리보기는 Git 추적 대상에서 제외했습니다.
