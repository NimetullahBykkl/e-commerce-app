import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { getCategories } from '../../redux/slices/productSlice'
import { setSelectedCategory } from '../../redux/slices/filterSlice'
import styles from '../../styles/modules/CategoryFilter.module.css'

const CATEGORY_LABELS = {
  all: 'Tümü',
  electronics: '💻 Elektronik',
  jewelery: '💎 Mücevher',
  "men's clothing": '👔 Erkek Giyim',
  "women's clothing": '👗 Kadın Giyim',
}

const CategoryFilter = () => {
  const dispatch = useDispatch()
  const { categories } = useSelector((state) => state.product)
  const { selectedCategory } = useSelector((state) => state.filter)
  const { products } = useSelector((state) => state.product)

  useEffect(() => {
    dispatch(getCategories())
  }, [dispatch])

  const allCategories = ['all', ...categories]

  const countForCategory = (cat) => {
    if (cat === 'all') return products.length
    return products.filter((p) => p.category === cat).length
  }

  return (
    <nav className={styles.wrapper} aria-label="Kategori filtresi">
      <div className={styles.inner}>
        {allCategories.map((cat) => (
          <motion.button
            key={cat}
            className={`${styles.btn} ${selectedCategory === cat ? styles.active : ''}`}
            onClick={() => dispatch(setSelectedCategory(cat))}
            whileTap={{ scale: 0.95 }}
            aria-pressed={selectedCategory === cat}
            aria-label={`${CATEGORY_LABELS[cat] || cat} kategorisini seç`}
          >
            {CATEGORY_LABELS[cat] || cat}
            <span className={styles.count}>{countForCategory(cat)}</span>
          </motion.button>
        ))}
      </div>
    </nav>
  )
}

export default CategoryFilter
