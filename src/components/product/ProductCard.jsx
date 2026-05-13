import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHeart, FiArrowRight } from 'react-icons/fi'
import { FaHeart } from 'react-icons/fa'
import { useDispatch } from 'react-redux'
import { setSelectedProduct } from '../../redux/slices/productSlice'
import StarRating from '../ui/StarRating'
import { formatPrice } from '../../utils/formatPrice'
import styles from '../../styles/modules/ProductCard.module.css'

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
}

const ProductCard = ({ product }) => {
  const { id, title, price, image, category, rating } = product
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [isFav, setIsFav] = useState(false)

  const handleNavigate = () => {
    dispatch(setSelectedProduct(product))
    navigate(`/product/${id}`)
  }

  const handleFav = (e) => {
    e.stopPropagation()
    setIsFav((prev) => !prev)
  }

  return (
    <motion.div
      variants={cardVariants}
      className={styles.card}
      onClick={handleNavigate}
      role="article"
      aria-label={title}
    >
      {/* Image */}
      <div className={styles.imageWrapper}>
        <img
          src={image}
          alt={title}
          className={styles.image}
          loading="lazy"
        />

        {/* Category badge */}
        <span className={styles.categoryBadge} title={category}>
          {category}
        </span>

        {/* Favorite button */}
        <button
          className={`${styles.favoriteBtn} ${isFav ? styles.active : ''}`}
          onClick={handleFav}
          aria-label={isFav ? 'Favorilerden kaldır' : 'Favorilere ekle'}
          title={isFav ? 'Favorilerden kaldır' : 'Favorilere ekle'}
        >
          {isFav ? <FaHeart /> : <FiHeart />}
        </button>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>

        {rating && (
          <div className={styles.ratingRow}>
            <StarRating rating={rating.rate} count={rating.count} />
          </div>
        )}

        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(price)}</span>
          <span className={styles.detailBtn}>
            Detay <FiArrowRight />
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard
