import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa'
import styles from '../../styles/modules/StarRating.module.css'

const StarRating = ({ rating = 0, count, size = 14 }) => {
  const stars = Array.from({ length: 5 }, (_, i) => {
    if (rating >= i + 1) return 'full'
    if (rating >= i + 0.5) return 'half'
    return 'empty'
  })

  return (
    <div className={styles.wrapper} aria-label={`${rating} üzerinden 5 yıldız`}>
      <div className={styles.stars}>
        {stars.map((type, i) => (
          <span key={i} className={styles.star} style={{ fontSize: size }}>
            {type === 'full' && <FaStar className={styles.fill} />}
            {type === 'half' && <FaStarHalfAlt className={styles.fill} />}
            {type === 'empty' && <FaRegStar className={styles.empty} />}
          </span>
        ))}
      </div>
      {count !== undefined && (
        <span className={styles.count}>({count})</span>
      )}
    </div>
  )
}

export default StarRating
