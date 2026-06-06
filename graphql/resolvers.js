import fetch from 'node-fetch'
import { formatDate, formatTime } from '../lib/utils'

const BASE_URL = 'https://api.openweathermap.org/data/2.5'

const getApiKey = () => {
  const key = process.env.OPENWEATHER_API_KEY
  if (!key) throw new Error('OPENWEATHER_API_KEY is not set')
  return key
}

export const resolvers = {
  Query: {
    currentWeather: async (_, { city }) => {
      const key = getApiKey()
      const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${key}&units=metric`
      const res = await fetch(url)
      if (!res.ok) throw new Error(`Weather API error: ${res.status}`)
      const data = await res.json()

      return {
        city: data.name,
        country: data.sys.country,
        temp: data.main.temp,
        feelsLike: data.main.feels_like,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        dt: data.dt,
        coordLat: data.coord?.lat,
        coordLon: data.coord?.lon,
        cityId: data.id,
      }
    },

    forecast: async (_, { city }) => {
      const key = getApiKey()
      const url = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${key}&units=metric`
      const res = await fetch(url)
      if (!res.ok) throw new Error(`Forecast API error: ${res.status}`)
      const data = await res.json()

      const dayMap = {}
      data.list.forEach((item) => {
        const dateKey = formatDate(item.dt)
        if (!dayMap[dateKey]) dayMap[dateKey] = []
        dayMap[dateKey].push({
          dt: item.dt,
          tempMin: item.main.temp_min,
          tempMax: item.main.temp_max,
          description: item.weather[0].description,
          icon: item.weather[0].icon,
          timeLabel: formatTime(item.dt),
        })
      })

      const days = Object.entries(dayMap).map(([date, items]) => ({ date, items }))

      return {
        city: data.city.name,
        country: data.city.country,
        population: data.city.population ?? null,
        days,
      }
    },
  },
}
