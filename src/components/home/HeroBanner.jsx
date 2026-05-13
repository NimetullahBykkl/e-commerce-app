import { motion } from 'framer-motion'
import { FiArrowRight, FiStar } from 'react-icons/fi'
import styles from '../../styles/modules/HeroBanner.module.css'

const HeroBanner = ({ onShopNow }) => (
  <section className={styles.hero} aria-label="Ana başlık bölümü">
    {/* Dekoratif arka plan şekilleri */}
    <div className={styles.shapes} aria-hidden="true">
      <div className={`${styles.shape} ${styles.shape1}`} />
      <div className={`${styles.shape} ${styles.shape2}`} />
      <div className={`${styles.shape} ${styles.shape3}`} />
    </div>

    <div className={styles.inner}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={styles.badge}
      >
        <FiStar /> Yeni Sezon Koleksiyonu
      </motion.div>

      <motion.h1
        className={styles.title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <span>Alışverişi</span>
        <span>Yeniden Keşfet</span>
      </motion.h1>

      <motion.p
        className={styles.subtitle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        En kaliteli ürünleri en uygun fiyatlarla. Hızlı teslimat, güvenli
        ödeme ve mükemmel müşteri hizmeti.
      </motion.p>

      <motion.div
        className={styles.cta}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <button className={styles.ctaPrimary} onClick={onShopNow} id="hero-shop-btn">
          Alışverişe Başla <FiArrowRight />
        </button>
        <a href="#categories" className={styles.ctaSecondary}>
          Kategorileri Keşfet
        </a>
      </motion.div>

      <motion.div
        className={styles.stats}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <div className={styles.stat}>
          <span className={styles.statNum}>20+</span>
          <span className={styles.statLabel}>Ürün</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNum}>4</span>
          <span className={styles.statLabel}>Kategori</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNum}>4.5★</span>
          <span className={styles.statLabel}>Ort. Puan</span>
        </div>
      </motion.div>
    </div>
  </section>
)

export default HeroBanner
