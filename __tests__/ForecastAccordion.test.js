import '@testing-library/jest-dom'
import { render, screen, fireEvent } from '@testing-library/react'
import ForecastAccordion from '../components/ForecastAccordion/ForecastAccordion'

const mockForecast = {
  city: 'Seoul',
  country: 'KR',
  days: [
    {
      date: '1월 15일',
      items: [
        {
          dt: 1705291200,
          tempMin: 18.0,
          tempMax: 24.5,
          description: 'clear sky',
          icon: '01d',
          timeLabel: '09:00am',
        },
        {
          dt: 1705302000,
          tempMin: 17.5,
          tempMax: 23.0,
          description: 'few clouds',
          icon: '02d',
          timeLabel: '12:00pm',
        },
      ],
    },
    {
      date: '1월 16일',
      items: [
        {
          dt: 1705377600,
          tempMin: 15.0,
          tempMax: 20.0,
          description: 'overcast clouds',
          icon: '04d',
          timeLabel: '09:00am',
        },
      ],
    },
  ],
}

describe('ForecastAccordion', () => {
  it('"5-day Forecast" 타이틀을 렌더링한다', () => {
    render(<ForecastAccordion forecast={mockForecast} />)
    expect(screen.getByText('5-day Forecast')).toBeInTheDocument()
  })

  it('모든 날짜 행을 렌더링한다', () => {
    render(<ForecastAccordion forecast={mockForecast} />)
    expect(screen.getByText('1월 15일')).toBeInTheDocument()
    expect(screen.getByText('1월 16일')).toBeInTheDocument()
  })

  it('초기에는 시간별 예보가 숨겨져 있다', () => {
    render(<ForecastAccordion forecast={mockForecast} />)
    expect(screen.queryByText('09:00am')).not.toBeInTheDocument()
  })

  it('날짜 버튼 클릭 시 해당 날의 예보가 펼쳐진다', () => {
    render(<ForecastAccordion forecast={mockForecast} />)
    fireEvent.click(screen.getByText('1월 15일'))
    expect(screen.getByText('09:00am')).toBeInTheDocument()
    expect(screen.getByText('12:00pm')).toBeInTheDocument()
  })

  it('이미 펼쳐진 날짜를 다시 클릭하면 닫힌다', () => {
    render(<ForecastAccordion forecast={mockForecast} />)
    const btn = screen.getByText('1월 15일')
    fireEvent.click(btn)
    expect(screen.getByText('09:00am')).toBeInTheDocument()
    fireEvent.click(btn)
    expect(screen.queryByText('09:00am')).not.toBeInTheDocument()
  })

  it('펼쳐진 항목에서 날씨 description이 표시된다', () => {
    render(<ForecastAccordion forecast={mockForecast} />)
    fireEvent.click(screen.getByText('1월 15일'))
    expect(screen.getByText('clear sky')).toBeInTheDocument()
  })

  it('<section> 시멘틱 태그를 사용한다', () => {
    const { container } = render(<ForecastAccordion forecast={mockForecast} />)
    expect(container.querySelector('section')).toBeInTheDocument()
  })

  it('날짜 버튼에 aria-expanded 속성이 있다', () => {
    render(<ForecastAccordion forecast={mockForecast} />)
    const btn = screen.getByRole('button', { name: '1월 15일' })
    expect(btn).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(btn)
    expect(btn).toHaveAttribute('aria-expanded', 'true')
  })
})
