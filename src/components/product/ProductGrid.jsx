import { useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { setSortBy } from '../../redux/slices/filterSlice'
import ProductCard from './ProductCard'
import Skeleton from '../ui/Skeleton'
import styles from '../../styles/modules/ProductGrid.module.css'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
}

const ProductGrid = () => {
  const dispatch = useDispatch()
  const { products, loading, error } = useSelector((state) => state.product)
  const { searchQuery, selectedCategory, sortBy } = useSelector((state) => state.filter)

  const filtered = useMemo(() => {
    let result = [...products]

    // Kategori filtresi
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory)
    }

    // Arama filtresi
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }

    // Sıralama
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0))
        break
      case 'name':
        result.sort((a, b) => a.title.localeCompare(b.title))
        break
      default:
        break
    }

    return result
  }, [products, searchQuery, selectedCategory, sortBy])

  return (
    <section className={styles.section} aria-label="Ürün listesi">
      {/* Controls */}
      {!loading && !error && (
        <div className={styles.controls}>
          <p className={styles.count}>
            <strong>{filtered.length}</strong> ürün bulundu
          </p>
          <div className={styles.sort}>
            <label htmlFor="sort-select" className={styles.sortLabel}>
              Sırala:
            </label>
            <select
              id="sort-select"
              className={styles.sortSelect}
              value={sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
            >
              <option value="default">Varsayılan</option>
              <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
              <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
              <option value="rating">En Yüksek Puan</option>
              <option value="name">İsme Göre (A-Z)</option>
            </select>
          </div>
        </div>
      )}

      {/* Grid */}
      <motion.div
        className={styles.grid}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {loading && <Skeleton count={8} />}

        {error && !loading && (
          <div className={styles.error}>
            <p>⚠️ Ürünler yüklenirken hata oluştu: {error}</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🔍</div>
            <h3 className={styles.emptyTitle}>Ürün bulunamadı</h3>
            <p className={styles.emptyDesc}>
              Farklı arama terimleri veya kategori deneyin.
            </p>
          </div>
        )}

        <AnimatePresence>
          {!loading &&
            !error &&
            filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

export default ProductGrid
