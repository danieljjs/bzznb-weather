import styles from './Layout.module.css'

const Layout = ({ children }) => (
  <div className={styles.wrapper}>
    <main className={styles.container}>{children}</main>
  </div>
)

export default Layout
