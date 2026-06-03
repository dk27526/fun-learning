import type { StarRecord } from '@/types';

/** Stable id for list rows (legacy records may omit `id`). */
export function starRecordId(star: StarRecord, kidId: string, indexInSortedList: number): string {
  return star.id || `legacy-${kidId}-${star.timestamp}-${indexInSortedList}`;
}

export function sortedStarsWithIds(
  stars: StarRecord[] | undefined,
  kidId: string,
): StarRecord[] {
  const list = Array.isArray(stars) ? [...stars] : [];
  list.sort((a, b) => b.timestamp - a.timestamp);
  return list.map((s, index) => ({
    ...s,
    id: starRecordId(s, kidId, index),
  }));
}
