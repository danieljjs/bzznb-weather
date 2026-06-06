import { formatDateTime, formatDate, formatTime } from '../lib/utils'

// 2024-01-15 03:00:00 UTC → KST(+9) = 12:00pm
const DT_NOON = 1705291200 // 2024-01-15 00:00:00 UTC

describe('formatDate', () => {
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  it('타임스탬프를 "Mon D" 영문 형식으로 반환한다', () => {
    const d = new Date(DT_NOON * 1000)
    const expected = `${MONTHS[d.getMonth()]} ${d.getDate()}`
    expect(formatDate(DT_NOON)).toBe(expected)
  })

  it('영문 월 약자와 일(숫자)이 포함된다', () => {
    const result = formatDate(DT_NOON)
    expect(result).toMatch(/^[A-Z][a-z]{2} \d+$/)
  })
})

describe('formatTime', () => {
  it('결과가 HH:MMam/pm 형식이다 (24시간 유지)', () => {
    const result = formatTime(DT_NOON)
    expect(result).toMatch(/^\d{2}:\d{2}(am|pm)$/)
  })

  it('24시간 포맷(HH)을 유지하며 am/pm만 추가한다', () => {
    // 어떤 타임스탬프든 HH:MMam/pm 형식이어야 함
    const result = formatTime(DT_NOON)
    const hourPart = parseInt(result.slice(0, 2), 10)
    // 24시간 포맷이므로 시간은 0~23 사이
    expect(hourPart).toBeGreaterThanOrEqual(0)
    expect(hourPart).toBeLessThanOrEqual(23)
  })

  it('분이 두 자리로 패딩된다', () => {
    const result = formatTime(DT_NOON)
    const minutePart = result.slice(3, 5)
    expect(minutePart).toHaveLength(2)
  })
})

describe('formatDateTime', () => {
  it('"Mon DD. HH:MMam/pm" 영문 형식을 반환한다', () => {
    const result = formatDateTime(DT_NOON)
    // 예: "Jan 15. 09:00am"
    expect(result).toMatch(/^[A-Z][a-z]{2} \d+\. \d{2}:\d{2}(am|pm)$/)
  })

  it('서로 다른 타임스탬프는 다른 결과를 반환한다', () => {
    const dt1 = 1705291200
    const dt2 = 1705377600 // +24시간
    expect(formatDateTime(dt1)).not.toBe(formatDateTime(dt2))
  })
})
