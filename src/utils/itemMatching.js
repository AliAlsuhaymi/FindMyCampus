const words = s =>
  String(s)
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) || [];
// Award نقطة for shared characteristics, then rank likely matches.
export function matchItems(item, items) {
  return items
    .filter(i => i.id !== item.id && i.type !== item.type && i.status !== 'Returned')
    .map(i => {
      let score = 0;
      if (i.category === item.category) score += 30;
      if (i.location === item.location) score += 20;
      if (words(item.title).some(w => words(i.title).includes(w))) score += 25;
      if (
        words(item.description)
          .filter(w => w.length > 3)
          .some(w => words(i.description).includes(w))
      )
        score += 15;
      if (Math.abs(new Date(i.date) - new Date(item.date)) <= 7 * 86400000) score += 10;
      return { ...i, score };
    })
    .filter(i => i.score >= 45)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
}
