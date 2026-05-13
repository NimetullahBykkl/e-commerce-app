import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiShoppingCart, FiSearch, FiSun, FiMoon } from 'react-icons/fi'
import { setDrawer } from '../../redux/slices/basketSlice'
import { setSearchQuery } from '../../redux/slices/filterSlice'
import { useTheme } from '../../hooks/useTheme'
import { useDebounce } from '../../hooks/useDebounce'
import styles from '../../styles/modules/Header.module.css'
import logo from '../../assets/logo.png'

const Header = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { isDark, toggle } = useTheme()
  const { products } = useSelector((state) => state.basket)
  const [scrolled, setScrolled] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const debouncedSearch = useDebounce(searchValue, 400)

  const totalItems = products.reduce((acc, p) => acc + p.count, 0)

  useEffect(() => {
    dispatch(setSearchQuery(debouncedSearch))
  }, [debouncedSearch, dispatch])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo */}
        <div className={styles.logo} onClick={() => navigate('/')} role="button" aria-label="Ana sayfa">
          <img src={logo} alt="Shopedia" className={styles.logoImg} />
          <span className={styles.logoText}>Shopedia</span>
        </div>

        {/* Search */}
        <div className={styles.searchWrapper}>
          <FiSearch className={styles.searchIcon} />
          <input
            id="header-search"
            type="search"
            className={styles.searchInput}
            placeholder="Ürün veya kategori ara..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            aria-label="Ürün ara"
          />
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          {/* Theme toggle */}
          <button
            id="theme-toggle"
            className={styles.iconBtn}
            onClick={toggle}
            aria-label={isDark ? 'Aydınlık temaya geç' : 'Karanlık temaya geç'}
            title={isDark ? 'Aydınlık mod' : 'Karanlık mod'}
          >
            {isDark ? <FiSun /> : <FiMoon />}
          </button>

          {/* Cart */}
          <button
            id="cart-button"
            className={`${styles.iconBtn} ${styles.cartBtn}`}
            onClick={() => dispatch(setDrawer(true))}
            aria-label={`Sepet — ${totalItems} ürün`}
            title="Sepet"
          >
            <FiShoppingCart />
            {totalItems > 0 && (
              <span className={styles.badge}>{totalItems > 99 ? '99+' : totalItems}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
