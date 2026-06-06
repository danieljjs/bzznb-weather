import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import WeatherCard from '../components/WeatherCard/WeatherCard'

const mockWeather = {
  city: 'Seoul',
  country: 'KR',
  temp: 22.5,
  feelsLike: 21.0,
  description: 'clear sky',
  icon: '01d',
  humidity: 55,
  windSpeed: 3.2,
  dt: 1705291200,
  population: 10349312,
}

// windSpeed 테스트 추가

describe('WeatherCard', () => {
  it('도시 이름을 렌더링한다', () => {
    render(<WeatherCard weather={mockWeather} />)
    expect(screen.getByText(/Seoul/)).toBeInTheDocument()
  })

  it('국가 코드를 렌더링한다', () => {
    render(<WeatherCard weather={mockWeather} />)
    expect(screen.getByText(/KR/)).toBeInTheDocument()
  })

  it('온도를 소수점 두 자리로 렌더링한다', () => {
    render(<WeatherCard weather={mockWeather} />)
    expect(screen.getByText(/22\.50°C/)).toBeInTheDocument()
  })

  it('날씨 설명(description)을 렌더링한다', () => {
    render(<WeatherCard weather={mockWeather} />)
    expect(screen.getByText(/clear sky/)).toBeInTheDocument()
  })

  it('습도 정보를 렌더링한다', () => {
    render(<WeatherCard weather={mockWeather} />)
    expect(screen.getByText(/습도 55%/)).toBeInTheDocument()
  })

  it('"Feels like" 영문으로 체감온도를 렌더링한다', () => {
    render(<WeatherCard weather={mockWeather} />)
    expect(screen.getByText(/Feels like/)).toBeInTheDocument()
  })

  it('인구수를 "(인구수 : 숫자)" 형식으로 렌더링한다', () => {
    render(<WeatherCard weather={mockWeather} />)
    expect(screen.getByText(/인구수/)).toBeInTheDocument()
  })

  it('<article> 시멘틱 태그를 사용한다', () => {
    const { container } = render(<WeatherCard weather={mockWeather} />)
    expect(container.querySelector('article')).toBeInTheDocument()
  })

  it('<time> 시멘틱 태그를 사용한다', () => {
    const { container } = render(<WeatherCard weather={mockWeather} />)
    expect(container.querySelector('time')).toBeInTheDocument()
  })

  it('풍속 정보를 렌더링한다', () => {
    render(<WeatherCard weather={mockWeather} />)
    expect(screen.getByText(/풍속.*m\/s/)).toBeInTheDocument()
  })

  it('날짜가 영문 월 형식으로 렌더링된다', () => {
    render(<WeatherCard weather={mockWeather} />)
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    const hasMonth = months.some(m => screen.queryByText(new RegExp(m)))
    expect(hasMonth).toBe(true)
  })
})
