import { gql } from 'apollo-server-micro'

export const typeDefs = gql`
  type CurrentWeather {
    city: String!
    country: String!
    temp: Float!
    feelsLike: Float!
    description: String!
    icon: String!
    humidity: Int!
    windSpeed: Float!
    dt: Int!
    coordLat: Float
    coordLon: Float
    cityId: Int
  }

  type ForecastItem {
    dt: Int!
    tempMin: Float!
    tempMax: Float!
    description: String!
    icon: String!
    timeLabel: String!
  }

  type DayForecast {
    date: String!
    items: [ForecastItem!]!
  }

  type Forecast {
    city: String!
    country: String!
    population: Int
    days: [DayForecast!]!
  }

  type Query {
    currentWeather(city: String!): CurrentWeather
    forecast(city: String!): Forecast
  }
`
