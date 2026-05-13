import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import styles from '../styles/modules/NotFound.module.css'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.inner}>
        <div className={styles.emoji}>🛍️</div>
        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>Sayfa Bulunamadı</h2>
        <p className={styles.desc}>
          Aradığınız sayfa mevcut değil veya taşınmış olabilir.
        </p>
        <div className={styles.actions}>
          <Button variant="primary" size="lg" onClick={() => navigate('/')}>
            Ana Sayfaya Dön
          </Button>
          <Button variant="secondary" onClick={() => navigate(-1)}>
            Geri Git
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

export default NotFound
