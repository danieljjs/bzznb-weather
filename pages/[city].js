import Head from 'next/head'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import WeatherCard from '../components/WeatherCard/WeatherCard'
import styles from '../styles/City.module.css'
import { resolvers } from '../graphql/resolvers'

// 코드 스플리팅: ForecastAccordion을 동적 임포트
const ForecastAccordion = dynamic(
  () => import('../components/ForecastAccordion/ForecastAccordion'),
  { loading: () => <p className={styles.loading}>예보 불러오는 중...</p> }
)

const VALID_CITIES = ['Seoul', 'Tokyo', 'Paris', 'London']

const CityPage = ({ weather, forecast, error }) => {
  if (error) {
    return (
      <section className={styles.errorContainer}>
        <p className={styles.error}>{error}</p>
        <Link href="/">
          <a className={styles.backBtn}>← 메인으로 돌아가기</a>
        </Link>
      </section>
    )
  }

  return (
    <>
      <Head>
        <title>{weather.city} 날씨 | Weather App</title>
        <meta name="description" content={`${weather.city}의 현재 날씨와 5일 예보`} />
      </Head>

      <div className={styles.pageWrapper}>
        <header className={styles.pageHeader}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/globe.svg" alt="" className={styles.globeImg} aria-hidden="true" />
          <h1 className={styles.pageTitle}>Weather Information for {weather.city}</h1>
        </header>

        <WeatherCard weather={weather} />
        <ForecastAccordion forecast={forecast} />

        <nav className={styles.backNav} aria-label="Navigation">
          <Link href="/">
            <a className={styles.backBtn}>← 메인으로 돌아가기</a>
          </Link>
        </nav>
      </div>
    </>
  )
}

export async function getServerSideProps({ params }) {
  const { city } = params

  const normalizedCity = VALID_CITIES.find(
    (c) => c.toLowerCase() === city.toLowerCase()
  )

  if (!normalizedCity) {
    return { notFound: true }
  }

  try {
    const [weather, forecast] = await Promise.all([
      resolvers.Query.currentWeather(null, { city: normalizedCity }),
      resolvers.Query.forecast(null, { city: normalizedCity }),
    ])

    // population은 forecast API에서만 제공 → weather props에 병합
    const weatherWithPopulation = {
      ...weather,
      population: forecast.population ?? null,
    }

    return {
      props: {
        weather: JSON.parse(JSON.stringify(weatherWithPopulation)),
        forecast: JSON.parse(JSON.stringify(forecast)),
        error: null,
      },
    }
  } catch (err) {
    return {
      props: {
        weather: null,
        forecast: null,
        error: err.message || '날씨 정보를 불러오지 못했습니다.',
      },
    }
  }
}

export default CityPage
