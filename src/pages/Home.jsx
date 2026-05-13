import { useEffect, useRef } from 'react'
import { useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { getAllProducts } from '../redux/slices/productSlice'
import HeroBanner from '../components/home/HeroBanner'
import CategoryFilter from '../components/product/CategoryFilter'
import ProductGrid from '../components/product/ProductGrid'
import styles from '../styles/modules/Home.module.css'

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4 } },
  exit:    { opacity: 0, transition: { duration: 0.25 } },
}

const Home = () => {
  const dispatch = useDispatch()
  const productSectionRef = useRef(null)

  useEffect(() => {
    dispatch(getAllProducts())
  }, [dispatch])

  const scrollToProducts = () => {
    productSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <HeroBanner onShopNow={scrollToProducts} />

      <div className={styles.content} ref={productSectionRef} id="categories">
        <div className={styles.container}>
          <CategoryFilter />
          <ProductGrid />
        </div>
      </div>
    </motion.div>
  )
}

export default Home