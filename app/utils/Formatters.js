export const impactFormatter = data => {
  if (!(!!data && data.length)) return []
  const formattedData = data.map(item => {
    if (!!item.top_performing_sub_factor && !item.top_performing_sub_factor.reports)
      delete item.top_performing_sub_factor
    return item
  })

  return formattedData
}

export const dontKnowFormatter = (data, removeDontKnow) => {
  if (!data.dontknow) return data
  let dataFormatted = {}
  for (const [key, value] of Object.entries(data)) {
    if (!(removeDontKnow && key === 'dontknow')) {
      dataFormatted[key] = value
    }
  }
  return dataFormatted
}
