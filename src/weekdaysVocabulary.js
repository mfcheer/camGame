// Days of the week vocabulary cards (Monday to Sunday).
const data = [
  ['monday', '星期一', '#4A90D9', ['mondays']],
  ['tuesday', '星期二', '#3FB89D', ['tuesdays']],
  ['wednesday', '星期三', '#58BA6F', ['wednesdays']],
  ['thursday', '星期四', '#F3A83B', ['thursdays']],
  ['friday', '星期五', '#EE7E4E', ['fridays']],
  ['saturday', '星期六', '#EB6B88', ['saturdays']],
  ['sunday', '星期日', '#9D74D8', ['sundays']]
];

export const WEEKDAYS_WORDS = data.map(([id, zh, accent, aliases]) => {
  const image = `/images/words/learning/${id}.svg`;
  return {
    id,
    word: id,
    zh,
    wordCn: zh,
    chinese: zh,
    category: 'weekdays',
    accent,
    aliases,
    sources: [{ bookId: 'weekdays-discovery', form: id, kind: 'common-weekdays' }],
    image,
    itemImage: image,
    bubbleImage: image,
    svg: image,
    itemSvg: image,
    bubbleSvg: image,
    audio: `/audio/words/${id}.mp3`,
    reviewAudio: `/audio/words/review/${id}.mp3`
  };
});
