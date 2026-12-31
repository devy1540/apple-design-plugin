import SwiftUI

// Personal layout choices. System colors, type and controls remain adaptive.
enum ADPSpace {
    static let compact: CGFloat = 8
    static let group: CGFloat = 16
    static let section: CGFloat = 24
}

/// Use inside a toolbar or as a floating action over content.
struct ADPAction: View {
    let title: LocalizedStringKey
    let systemImage: String
    let action: () -> Void
    @Environment(\.accessibilityReduceTransparency) private var solid

    private var button: some View {
        Button(action: action) {
            Label(title, systemImage: systemImage)
        }
    }

    var body: some View {
        if #available(iOS 26.0, macOS 26.0, *), !solid {
            button.buttonStyle(.glassProminent)
        } else {
            button.buttonStyle(.borderedProminent)
        }
    }
}

/// Basic content row that reflows for long Korean values and large text.
struct ADPValueRow: View {
    let title: LocalizedStringKey
    let value: String

    var body: some View {
        ViewThatFits(in: .horizontal) {
            HStack(spacing: ADPSpace.group) {
                Text(title).fixedSize()
                Spacer(minLength: 0)
                Text(value).monospacedDigit().fixedSize()
            }
            VStack(alignment: .leading, spacing: ADPSpace.compact) {
                Text(title).foregroundStyle(.secondary)
                Text(value).monospacedDigit()
            }
            .fixedSize(horizontal: false, vertical: true)
        }
        .accessibilityElement(children: .combine)
    }
}

enum ADPPhase<Value> {
    case loading, empty, failed(String), ready(Value)
}

/// The caller supplies user-safe messages and a retry that preserves the input.
struct ADPContent<Value, Content: View>: View {
    let phase: ADPPhase<Value>
    let emptyTitle: LocalizedStringKey
    let retry: () -> Void
    @ViewBuilder let content: (Value) -> Content

    var body: some View {
        switch phase {
        case .loading:
            ProgressView("불러오는 중")
        case .empty:
            Label(emptyTitle, systemImage: "tray").foregroundStyle(.secondary)
        case .failed(let message):
            VStack(spacing: ADPSpace.group) {
                Label("불러오지 못했어요", systemImage: "exclamationmark.circle")
                    .font(.headline)
                Text(message).multilineTextAlignment(.center)
                Button("다시 시도", action: retry).buttonStyle(.borderedProminent)
            }
        case .ready(let value):
            content(value)
        }
    }
}
