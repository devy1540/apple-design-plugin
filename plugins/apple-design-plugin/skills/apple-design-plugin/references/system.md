# 기본 설계안

이 파일의 간격, 조합, 웹 색은 개인용 시작값이다. 제품에 이미 있는 값을 먼저 찾는다. 아래 대응표에서 의미가 같은 역할을 연결하고, 없는 역할만 추가한다. 브랜드의 고유한 글꼴과 색은 가독성·확대 대응을 검증하며 유지한다.

| 역할 | SwiftUI | 웹 예제 |
| --- | --- | --- |
| 본문 | .body, .primary | --ink |
| 보조 정보 | .subheadline, .secondary | --muted |
| 같은 그룹 안의 간격 | ADPSpace.compact, 8pt | --space-s, 0.5rem |
| 그룹 안쪽 여백 | ADPSpace.group, 16pt | --space-m, 1rem |
| 섹션 사이 | ADPSpace.section, 24pt | --space-l, 1.5rem |
| 값과 단위 | 숫자만 .monospacedDigit(), 단위와 묶어 읽기 | .value-row |
| 주요 동작 | 표준 버튼과 앱 tint | .action, --action과 --on-action |
| 그룹 배경 | List 또는 Form의 기본 섹션 | .panel |
| 떠 있는 도구 | 시스템 toolbar, 필요 시 ADPAction | .tools |

## SwiftUI

[AppleDesignPlugin.swift](../assets/AppleDesignPlugin.swift)는 iOS·iPadOS 16 이상 및 macOS 13 이상을 목표로 한다. Liquid Glass API를 포함해 빌드할 수 있는 SDK가 필요하다. 26 이상에서만 해당 스타일을 사용한다. 기존 시스템 툴바가 배경을 제공하면 버튼에 효과를 중복해서 얹지 않는다.

```swift
ADPContent(phase: phase, emptyTitle: "저장한 항목이 없어요", retry: reload) { items in
    List(items) { item in
        ADPValueRow(title: item.title, value: item.detail)
    }
}
```

여기서 phase는 ADPPhase<[Item]>이고 Item은 Identifiable이다. title은 LocalizedStringKey, detail은 String이다. 앱에서 실제 데이터 흐름을 연결하고 메시지를 현지화한다. 실패 시 서버의 원시 오류를 그대로 보여 주지 않는다.

## 웹

[apple-design-plugin.css](../assets/apple-design-plugin.css)의 .apple-design-plugin 컨테이너에서만 토큰이 적용된다. light-dark()를 지원하는 최신 브라우저용이다. 기본값은 OS 테마이고 data-theme으로 바꿀 수 있다. 웹에서는 배경 블러를 지원하는 경우에만 도구 그룹에 적용한다. 네이티브 굴절 효과와 일치한다고 설명하지 않는다. 웹 접근성은 웹의 키보드 순서와 화면 읽기 도구로 따로 시험한다.

```html
<section class="apple-design-plugin" lang="ko" aria-label="보관함">
  <div class="panel">
    <div class="value-row"><span>저장한 문서</span><strong>12개</strong></div>
    <div class="value-row"><span>마지막 동기화</span><span class="muted">방금 전</span></div>
  </div>
</section>
```

상태 색은 뜻을 고정하기 전에 제품 관례를 확인한다. 예를 들어 한국과 미국의 시세 표시가 다를 수 있다. 색에만 의존하지 말고 부호·텍스트·접근성 값으로 같은 의미를 전달한다.
