import { FiGithub, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi'
import styles from '../../styles/modules/Footer.module.css'
import logo from '../../assets/logo.png'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.brandLogo}>
            <img src={logo} alt="Shopedia" className={styles.brandImg} />
            <span className={styles.brandName}>Shopedia</span>
          </div>
          <p className={styles.brandDesc}>
            En iyi ürünleri en uygun fiyatlarla keşfedin. Güvenli alışveriş,
            hızlı teslimat ve mükemmel müşteri deneyimi.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialBtn} aria-label="GitHub">
              <FiGithub />
            </a>
            <a href="#" className={styles.socialBtn} aria-label="Twitter">
              <FiTwitter />
            </a>
            <a href="#" className={styles.socialBtn} aria-label="Instagram">
              <FiInstagram />
            </a>
            <a href="#" className={styles.socialBtn} aria-label="LinkedIn">
              <FiLinkedin />
            </a>
          </div>
        </div>

        {/* Shop */}
        <div className={styles.col}>
          <h4>Alışveriş</h4>
          <ul>
            <li><a href="/">Tüm Ürünler</a></li>
            <li><a href="/?category=electronics">Elektronik</a></li>
            <li><a href="/?category=jewelery">Mücevher</a></li>
            <li><a href="/?category=men's clothing">Erkek Giyim</a></li>
            <li><a href="/?category=women's clothing">Kadın Giyim</a></li>
          </ul>
        </div>

        {/* Info */}
        <div className={styles.col}>
          <h4>Bilgi</h4>
          <ul>
            <li><a href="#">Hakkımızda</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Kariyer</a></li>
            <li><a href="#">Basın</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className={styles.col}>
          <h4>Destek</h4>
          <ul>
            <li><a href="#">Yardım Merkezi</a></li>
            <li><a href="#">İade & Değişim</a></li>
            <li><a href="#">Kargo Takibi</a></li>
            <li><a href="#">İletişim</a></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>
          © {year} Shopedia. Tüm hakları saklıdır.
        </p>
        <div className={styles.bottomLinks}>
          <a href="#">Gizlilik Politikası</a>
          <a href="#">Kullanım Şartları</a>
          <a href="#">Çerez Politikası</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
