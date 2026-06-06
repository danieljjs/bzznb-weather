import { gql } from '@apollo/client'

export const GET_CURRENT_WEATHER = gql`
  query GetCurrentWeather($city: String!) {
    currentWeather(city: $city) {
      city
      country
      temp
      feelsLike
      description
      icon
      humidity
      windSpeed
      dt
      cityId
    }
  }
`

export const GET_FORECAST = gql`
  query GetForecast($city: String!) {
    forecast(city: $city) {
      city
      country
      days {
        date
        items {
          dt
          tempMin
          tempMax
          description
          icon
          timeLabel
        }
      }
    }
  }
`
