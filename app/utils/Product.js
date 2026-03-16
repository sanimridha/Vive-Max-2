export function getProductUrl(covers) {
  let coverImageLink = ''
  if (covers && covers.length && covers[0].link) {
    coverImageLink = covers[0].link
  }

  return coverImageLink
}

export function checkProductKeys(score, item, key = 'avg') {
  return score && score[item] && score[item][key]
}
