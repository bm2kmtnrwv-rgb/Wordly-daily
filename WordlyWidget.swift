import WidgetKit
import SwiftUI

struct WordlyEntry: TimelineEntry {
    let date: Date
    let word: Word
}

struct WordlyProvider: TimelineProvider {
    func placeholder(in context: Context) -> WordlyEntry {
        WordlyEntry(date: Date(), word: Word.starterWords[0])
    }

    func getSnapshot(in context: Context, completion: @escaping (WordlyEntry) -> Void) {
        completion(WordlyEntry(date: Date(), word: WordStore.currentWord()))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<WordlyEntry>) -> Void) {
        let now = Date()
        let entry = WordlyEntry(date: now, word: WordStore.currentWord())

        let tomorrow = Calendar.current.startOfDay(for: now)
            .addingTimeInterval(24 * 60 * 60)

        completion(Timeline(entries: [entry], policy: .after(tomorrow)))
    }
}

struct WordlyWidgetView: View {
    @Environment(\.widgetFamily) private var family
    let entry: WordlyEntry

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text("WORDLY")
                .font(.system(size: 9, weight: .bold, design: .rounded))
                .tracking(1.5)
                .foregroundStyle(.secondary)

            Text(entry.word.english)
                .font(family == .accessoryRectangular ? .headline : .title2.bold())
                .minimumScaleFactor(0.65)
                .lineLimit(2)

            Text(entry.word.turkish)
                .font(family == .accessoryRectangular ? .caption : .subheadline)
                .foregroundStyle(.secondary)
                .lineLimit(2)

            if family != .accessoryRectangular {
                Spacer(minLength: 0)
                Text("GÜNÜN KELİMESİ")
                    .font(.system(size: 8, weight: .semibold))
                    .tracking(1)
                    .foregroundStyle(.tertiary)
            }
        }
        .containerBackground(.background, for: .widget)
    }
}

@main
struct WordlyWidget: Widget {
    let kind = "WordlyWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: WordlyProvider()) { entry in
            WordlyWidgetView(entry: entry)
        }
        .configurationDisplayName("Günün İngilizce kelimesi")
        .description("Her gün yeni bir İngilizce kelime ve Türkçe anlamı.")
        .supportedFamilies([.accessoryRectangular, .systemSmall, .systemMedium])
    }
}
