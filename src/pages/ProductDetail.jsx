import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiMinus, FiPlus, FiShoppingCart, FiHeart } from 'react-icons/fi'
import { FaHeart } from 'react-icons/fa'
import toast from 'react-hot-toast'
import { setSelectedProduct } from '../redux/slices/productSlice'
import { addToBasket, setDrawer } from '../redux/slices/basketSlice'
import StarRating from '../components/ui/StarRating'
import Button from '../components/ui/Button'
import { formatPrice } from '../utils/formatPrice'
import { SkeletonLine } from '../components/ui/Skeleton'
import styles from '../styles/modules/ProductDetail.module.css'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit:    { opacity: 0, y: -20, transition: { duration: 0.25 } },
}

const CATEGORY_LABELS = {
  electronics: 'Elektronik',
  jewelery: 'Mücevher',
  "men's clothing": 'Erkek Giyim',
  "women's clothing": 'Kadın Giyim',
}

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { products, selectedProduct, loading } = useSelector((s) => s.product)

  const [count, setCount] = useState(1)
  const [isFav, setIsFav] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    if (!selectedProduct || String(selectedProduct.id) !== String(id)) {
      const found = products.find((p) => String(p.id) === String(id))
      if (found) dispatch(setSelectedProduct(found))
    }
  }, [id, products, selectedProduct, dispatch])

  if (loading || !selectedProduct) {
    return (
      <div className={styles.skeletonPage}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.skeletonImg} />
            <div className={styles.skeletonBody}>
              <SkeletonLine width="medium" />
              <SkeletonLine width="full" />
              <SkeletonLine width="full" />
              <SkeletonLine width="short" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  const { title, price, image, description, category, rating } = selectedProduct

  const handleAdd = () => {
    dispatch(addToBasket({ ...selectedProduct, count }))
    toast.success(`${count} adet sepete eklendi! 🛒`)
    dispatch(setDrawer(true))
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={styles.page}
    >
      <div className={styles.container}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Sayfa konumu">
          <button className={styles.backBtn} onClick={() => navigate(-1)} aria-label="Geri dön">
            <FiArrowLeft /> Geri
          </button>
          <span className={styles.breadSep}>/</span>
          <span className={styles.breadCat}>
            {CATEGORY_LABELS[category] || category}
          </span>
          <span className={styles.breadSep}>/</span>
          <span className={styles.breadCurrent} title={title}>
            {title.length > 40 ? title.slice(0, 40) + '…' : title}
          </span>
        </nav>

        {/* Main Grid */}
        <div className={styles.grid}>
          {/* Image */}
          <div className={styles.imageSection}>
            <div className={styles.imageWrapper}>
              <img
                src={image}
                alt={title}
                className={styles.image}
                loading="eager"
              />
              <button
                className={`${styles.favBtn} ${isFav ? styles.favActive : ''}`}
                onClick={() => setIsFav((p) => !p)}
                aria-label={isFav ? 'Favorilerden kaldır' : 'Favorilere ekle'}
              >
                {isFav ? <FaHeart /> : <FiHeart />}
              </button>
            </div>
          </div>

          {/* Info */}
          <div className={styles.info}>
            <div className={styles.categoryTag}>
              {CATEGORY_LABELS[category] || category}
            </div>

            <h1 className={styles.title}>{title}</h1>

            {rating && (
              <div className={styles.ratingRow}>
                <StarRating rating={rating.rate} count={rating.count} size={16} />
              </div>
            )}

            <div className={styles.price}>{formatPrice(price)}</div>

            <p className={styles.description}>{description}</p>

            <div className={styles.divider} />

            {/* Counter */}
            <div className={styles.counterSection}>
              <label className={styles.counterLabel}>Adet</label>
              <div className={styles.counter}>
                <button
                  className={styles.counterBtn}
                  onClick={() => setCount((c) => Math.max(1, c - 1))}
                  disabled={count <= 1}
                  aria-label="Azalt"
                >
                  <FiMinus />
                </button>
                <span className={styles.counterVal}>{count}</span>
                <button
                  className={styles.counterBtn}
                  onClick={() => setCount((c) => c + 1)}
                  aria-label="Artır"
                >
                  <FiPlus />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className={styles.actions}>
              <Button
                variant="primary"
                size="lg"
                full
                onClick={handleAdd}
                id="add-to-cart-btn"
              >
                <FiShoppingCart /> Sepete Ekle ({count} adet)
              </Button>
            </div>

            {/* Trust badges */}
            <div className={styles.badges}>
              <span className={styles.trustBadge}>✅ Güvenli Ödeme</span>
              <span className={styles.trustBadge}>🚚 Hızlı Teslimat</span>
              <span className={styles.trustBadge}>↩️ Kolay İade</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductDetail
