export type RecentChapter = {
  version: string
  book: string
  chapter: number
}

function key(item: RecentChapter): string {
  return `${item.version}:${item.book}:${item.chapter}`
}

/** Most recent chapter first. Opening the same chapter again does not grow the list. */
export function rememberChapter(recent: readonly RecentChapter[], next: RecentChapter, limit = 8): RecentChapter[] {
  if (recent[0] && key(recent[0]) === key(next)) return recent as RecentChapter[]
  return [next, ...recent.filter((item) => key(item) !== key(next))].slice(0, limit)
}
