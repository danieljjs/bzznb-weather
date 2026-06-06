import { formatDateTime } from '../../lib/utils'
import styles from './WeatherCard.module.css'

const WeatherCard = ({ weather }) => {
  const {
    city, country, temp, feelsLike,
    description, icon, humidity, windSpeed, dt, population,
  } = weather

  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`

  return (
    <article className={styles.card}>
      <div className={styles.inner}>

        {/* 왼쪽: 아이콘 + [날짜(위) / 도시명(아래)] */}
        <div className={styles.left}>
          <div className={styles.iconCircle}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={iconUrl} alt={description} width={44} height={44} />
          </div>
          <div className={styles.meta}>
            <time className={styles.datetime}>{formatDateTime(dt)}</time>
            <h2 className={styles.cityName}>
              {city},{' '}
              <span className={styles.country}>{country}</span>
              {population && (
                <span className={styles.cityId}>(인구수 : {population})</span>
              )}
            </h2>
          </div>
        </div>

        {/* 오른쪽: 온도(위) + Feels like·description·풍속·습도(아래) */}
        <div className={styles.right}>
          <p className={styles.temp}>{temp.toFixed(2)}°C</p>
          <p className={styles.subInfo}>
            {`Feels like ${feelsLike.toFixed(2)}°C ${description} 풍속 ${windSpeed?.toFixed(2)}m/s 습도 ${humidity}%`}
          </p>
        </div>

      </div>
    </article>
  )
}

export default WeatherCard
