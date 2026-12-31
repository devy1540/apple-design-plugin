# apple-design-plugin

**English** · [한국어](README.ko.md)

A Codex plugin for designing, building, and reviewing iOS, iPadOS, and macOS interfaces with [Apple’s Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) (HIG).

Give Codex a screenshot, a design, or a SwiftUI view. It checks the relevant guidelines, takes your existing components and design tokens into account, and separates Apple’s recommendations from project-specific suggestions.

## What a review looks like

> $apple-design-plugin Review this notes screen in English. Every note card uses Liquid Glass. The delete icon looks 32 pt wide. What should I change? Leave the code untouched.

An example response might flag two different things.

- **Change the card backgrounds.** Use a standard background for the notes. Reserve Liquid Glass for controls and navigation that float above the content. [Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- **Check the delete button’s hit area.** A 32 pt icon can sit inside a larger button. Inspect the tappable area and surrounding spacing before resizing the icon. [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)

The skill defaults to Korean responses. Ask for English in the prompt to get an English review.

## Try it without installing

Clone the repository and open [index.html](index.html) locally. GitHub displays the HTML source. The catalog lets you search an index of 123 HIG pages by English title or Korean keyword, switch themes, enlarge text, and preview loading, empty, and error states. The catalog controls are in Korean.

```sh
git clone https://github.com/devy1540/apple-design-plugin.git
cd apple-design-plugin
open index.html
```

## Install in Codex

Use a version of the Codex CLI that supports plugins.

```sh
codex plugin marketplace add devy1540/apple-design-plugin
codex plugin add apple-design-plugin@apple-design-local
```

Invoke the skill with `$apple-design-plugin`. For example, ask it to build a settings screen with your existing tokens, preserve the iOS 16 deployment target, and include a retry action for failed loads.

## Explore the project

| Resource | What it covers |
| --- | --- |
| [Skill](plugins/apple-design-plugin/skills/apple-design-plugin/SKILL.md) | How Codex handles reviews, designs, and implementation requests |
| [Platform guide](plugins/apple-design-plugin/skills/apple-design-plugin/references/platforms.md) | Navigation, window sizes, keyboard, pointer, and touch |
| [Review guide](plugins/apple-design-plugin/skills/apple-design-plugin/references/review.md) | Liquid Glass, contrast, VoiceOver, and interaction checks |
| [Design tokens](plugins/apple-design-plugin/skills/apple-design-plugin/references/system.md) | Project defaults and examples for [SwiftUI](plugins/apple-design-plugin/skills/apple-design-plugin/assets/AppleDesignPlugin.swift) and [CSS](plugins/apple-design-plugin/skills/apple-design-plugin/assets/apple-design-plugin.css) |

## Search, verify, and refresh

Run these commands from the repository root with Node.js 22 or later. No npm dependencies are required.

```sh
skill=plugins/apple-design-plugin/skills/apple-design-plugin
node "$skill/scripts/hig.mjs" search "Liquid Glass"
node "$skill/scripts/hig.mjs" verify
node "$skill/scripts/contrast.mjs" '#005DC7' '#FFFFFF' 4.5
```

The [document index](plugins/apple-design-plugin/skills/apple-design-plugin/references/hig-index.json) records the source URLs, available change dates, and SHA-256 hashes for the December 31, 2026 snapshot. By default, verification checks the index and keyword mappings. If you have downloaded the Markdown files, it also verifies their contents against the local hashes. The contrast tool compares two opaque sRGB colors. Check translucent surfaces over actual content.

### Optional offline library

The public repository links to Apple’s pages. To search the full text offline, download the 123 Markdown files directly from Apple and generate `index.local.html`. Refresh validates the files before replacing any existing cache.

```sh
node plugins/apple-design-plugin/skills/apple-design-plugin/scripts/hig.mjs refresh && node tools/catalog.mjs --local
```

New topics require a manual check of [Apple’s design updates](https://developer.apple.com/design/whats-new/) and edits to `references/topics.json` and `references/ko.json` in the skill folder. Refreshing a checkout leaves installed copies unchanged.

## Sources and rights

This independent project draws on the topic selection and review approach of [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill). See the [upstream MIT notice](UPSTREAM-LICENSE.txt).

Apple retains the rights to its HIG documents. The upstream MIT notice does not cover those documents. The optional cache preserves Apple’s Markdown and copyright notices. Git ignores the cache and local preview.
