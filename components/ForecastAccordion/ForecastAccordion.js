import { useState } from 'react'
import styles from './ForecastAccordion.module.css'

const ChevronIcon = ({ open }) => (
  <svg
    className={`${styles.chevron} ${open ? styles.open : ''}`}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M5 7.5L10 12.5L15 7.5"
      stroke="#FF0045"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const ForecastItem = ({ item }) => {
  const iconUrl = `https://openweathermap.org/img/wn/${item.icon}@2x.png`
  return (
    <li className={styles.forecastItem}>
      {/* 아이콘 */}
      <div className={styles.iconSmall}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={iconUrl} alt={item.description} width={32} height={32} />
      </div>

      {/* 시간 */}
      <span className={styles.timeLabel}>{item.timeLabel}</span>

      {/* 오른쪽: description(위) / 온도(아래) */}
      <div className={styles.tempGroup}>
        <span className={styles.itemDesc}>{item.description}</span>
        <span className={styles.itemTemp}>
          {item.tempMax.toFixed(2)}°C / {item.tempMin.toFixed(2)}°C
        </span>
      </div>
    </li>
  )
}

const DayAccordion = ({ day }) => {
  const [open, setOpen] = useState(false)

  return (
    <li className={styles.dayItem}>
      <button
        type="button"
        className={styles.dayHeader}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span className={styles.dayLabel}>{day.date}</span>
        <ChevronIcon open={open} />
      </button>

      {open && (
        <ul className={styles.itemList}>
          {day.items.map((item) => (
            <ForecastItem key={item.dt} item={item} />
          ))}
        </ul>
      )}
    </li>
  )
}

const ForecastAccordion = ({ forecast }) => (
  <section className={styles.container}>
    <h3 className={styles.title}>5-day Forecast</h3>
    <ul className={styles.dayList}>
      {forecast.days.map((day) => (
        <DayAccordion key={day.date} day={day} />
      ))}
    </ul>
  </section>
)

export default ForecastAccordion
