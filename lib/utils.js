const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const formatDateTime = (dt) => {
  const d = new Date(dt * 1000)
  const month = MONTHS[d.getMonth()]
  const day = d.getDate()
  const h = d.getHours()
  const m = d.getMinutes().toString().padStart(2, '0')
  const ampm = h >= 12 ? 'pm' : 'am'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${month} ${day}. ${String(h12).padStart(2, '0')}:${m}${ampm}`
}

// 디자인 기준: 영문 월 표기 (예: May 23)
export const formatDate = (dt) => {
  const date = new Date(dt * 1000)
  const month = MONTHS[date.getMonth()]
  const day = date.getDate()
  return `${month} ${day}`
}

// 디자인 기준: 24시간 포맷 유지 + am/pm 표기 (예: 15:00pm, 18:00pm)
export const formatTime = (dt) => {
  const date = new Date(dt * 1000)
  const hours = date.getHours()
  const minutes = date.getMinutes().toString().padStart(2, '0')
  const ampm = hours >= 12 ? 'pm' : 'am'
  return `${String(hours).padStart(2, '0')}:${minutes}${ampm}`
}
