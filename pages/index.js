import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/Home.module.css'

const CITIES = ['Seoul', 'Tokyo', 'Paris', 'London']

const Home = () => (
  <>
    <Head>
      <title>Weather App</title>
      <meta name="description" content="Check weather for major cities" />
    </Head>

    <section className={styles.hero}>
      <h1 className={styles.title}>
        Welcome to
        <br />
        <span className={styles.highlight}>Weather App!</span>
      </h1>
      <p className={styles.subtitle}>
        Choose a city from the list below to check the weather.
      </p>

      <nav aria-label="City navigation">
        <ul className={styles.cityList}>
          {CITIES.map((city) => (
            <li key={city}>
              <Link href={`/${city}`}>
                <a className={styles.cityBtn}>{city}</a>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <figure className={styles.globeWrapper} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/globe.svg"
          alt="Globe"
          className={styles.globeImage}
          width={430}
          height={331}
        />
      </figure>
    </section>
  </>
)

export default Home
