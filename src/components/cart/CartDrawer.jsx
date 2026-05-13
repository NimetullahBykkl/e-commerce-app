import { useDispatch, useSelector } from 'react-redux'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX, FiArrowRight, FiShoppingCart } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { setDrawer, clearBasket } from '../../redux/slices/basketSlice'
import CartItem from './CartItem'
import Button from '../ui/Button'
import { formatPrice } from '../../utils/formatPrice'
import styles from '../../styles/modules/CartDrawer.module.css'

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const drawerVariants = {
  hidden: { x: '100%' },
  visible: { x: 0, transition: { type: 'spring', damping: 26, stiffness: 300 } },
  exit: { x: '100%', transition: { duration: 0.25 } },
}

const CartDrawer = () => {
  const dispatch = useDispatch()
  const { products, totalAmount, drawer } = useSelector((state) => state.basket)

  const totalItems = products.reduce((acc, p) => acc + p.count, 0)
  const shipping = totalAmount > 0 && totalAmount < 500 ? 29.99 : 0

  const handleClose = () => dispatch(setDrawer(false))

  const handleClear = () => {
    dispatch(clearBasket())
    toast.success('Sepet temizlendi')
  }

  const handleCheckout = () => {
    toast.success('Ödeme sayfası yakında!', { icon: '🚀' })
  }

  return (
    <AnimatePresence>
      {drawer && (
        <>
          {/* Overlay */}
          <motion.div
            className={styles.overlay}
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.aside
            className={styles.drawer}
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Sepet"
          >
            {/* Header */}
            <div className={styles.header}>
              <div className={styles.title}>
                <FiShoppingCart />
                Sepetim
                {totalItems > 0 && (
                  <span className={styles.itemCount}>({totalItems} ürün)</span>
                )}
              </div>
              <button className={styles.closeBtn} onClick={handleClose} aria-label="Sepeti kapat">
                <FiX />
              </button>
            </div>

            {/* Body */}
            {products.length === 0 ? (
              <div className={styles.empty}>
                <div className={styles.emptyIcon}>🛒</div>
                <h3 className={styles.emptyTitle}>Sepetiniz boş</h3>
                <p className={styles.emptyDesc}>
                  Favori ürünlerinizi sepete ekleyin ve alışverişe başlayın.
                </p>
                <Button variant="ghost" onClick={handleClose}>
                  Alışverişe Devam Et
                </Button>
              </div>
            ) : (
              <>
                <div className={styles.body}>
                  <AnimatePresence initial={false}>
                    {products.map((product) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <CartItem product={product} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Footer */}
                <div className={styles.footer}>
                  <div className={styles.totals}>
                    <div className={styles.totalRow}>
                      <span className={styles.totalLabel}>Ara toplam</span>
                      <span className={styles.totalValue}>{formatPrice(totalAmount)}</span>
                    </div>
                    <div className={styles.totalRow}>
                      <span className={styles.totalLabel}>Kargo</span>
                      <span className={styles.totalValue}>
                        {shipping === 0 ? '🎉 Ücretsiz' : formatPrice(shipping)}
                      </span>
                    </div>
                    {shipping > 0 && (
                      <div className={styles.totalRow}>
                        <span className={styles.totalLabel} style={{ fontSize: '11px', color: 'var(--warning)' }}>
                          {formatPrice(500 - totalAmount)} daha alın, kargo ücretsiz!
                        </span>
                      </div>
                    )}
                    <div className={styles.grandRow}>
                      <span className={styles.grandLabel}>Toplam</span>
                      <span className={styles.grandValue}>{formatPrice(totalAmount + shipping)}</span>
                    </div>
                  </div>

                  <button className={styles.checkoutBtn} onClick={handleCheckout} id="checkout-btn">
                    Siparişi Tamamla <FiArrowRight />
                  </button>

                  <button className={styles.clearBtn} onClick={handleClear}>
                    Sepeti temizle
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

export default CartDrawer
