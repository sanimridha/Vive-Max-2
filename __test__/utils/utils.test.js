import { dontKnowFormatter, impactFormatter } from '../../app/utils/Formatters'

describe('Utils functions', () => {
  it('ImpactFormatter', () => {
    const testData = [
      {
        avg_ratings: 7.258064516129032,
        impact: 0.53,
        key: 'time_of_day',
        name: 'Time of day',
      },
      {
        avg_ratings: 7.258064516129032,
        impact: 0.5,
        key: 'exercise.timepoint',
        name: 'Exercise or not',
        top_performing_sub_factor: { key: 'no', name: 'No', reports: 2, score: 7.5 },
      },
      {
        avg_ratings: 7.258064516129032,
        impact: 0.5,
        key: 'exercise.timepoint',
        name: 'Exercise or not',
        top_performing_sub_factor: { key: 'no', name: 'No', reports: 0, score: 0 },
      },
    ]

    const result = impactFormatter(testData)

    expect(result.length).toBe(3)
    expect(result[0]).not.toHaveProperty('top_performing_sub_factor')
    expect(result[1]).toHaveProperty('top_performing_sub_factor')
    expect(result[2]).not.toHaveProperty('top_performing_sub_factor')
  })

  it('dontKnowFormatter', () => {
    const testData = {
      a: '1',
      b: '2',
      dontknow: '3',
    }

    const result1 = dontKnowFormatter(testData, true)
    const result2 = dontKnowFormatter(testData, false)

    expect(result1).not.toHaveProperty('dontknow')
    expect(result2).toMatchObject(testData)
  })
})
