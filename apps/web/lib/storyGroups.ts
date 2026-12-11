import type { NewsItem, StoryGroup } from "./api";

export type FeedRow = { key: string; items: NewsItem[]; story?: StoryGroup };

export function groupByDate(
  items: NewsItem[],
  formatter: Intl.DateTimeFormat,
  stories: StoryGroup[],
  hotLabel?: string,
): [string, FeedRow[]][] {
  const groups = new Map<string, FeedRow[]>();
  const storyForItem = new Map<string, StoryGroup>();
  const loaded = new Set(items.map((item) => item.id));
  for (const story of stories) {
    const members = story.itemIds.filter((id) => loaded.has(id));
    if (members.length >= 2 && members.every((id) => !storyForItem.has(id))) {
      for (const id of members) storyForItem.set(id, story);
    }
  }
  const emitted = new Set<string>();
  for (const item of items) {
    const story = storyForItem.get(item.id);
    if (story && emitted.has(story.id)) continue;
    if (story) emitted.add(story.id);
    const row: FeedRow = story
      ? { key: `story-${story.id}`, story, items: items.filter((entry) => storyForItem.get(entry.id) === story) }
      : { key: `item-${item.id}`, items: [item] };
    const key = hotLabel ?? formatter.format(new Date(item.publishedAt));
    const bucket = groups.get(key);
    if (bucket) bucket.push(row);
    else groups.set(key, [row]);
  }
  return Array.from(groups.entries());
}
