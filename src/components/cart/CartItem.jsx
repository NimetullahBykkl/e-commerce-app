import { useDispatch } from 'react-redux'
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { removeFromBasket, updateCount } from '../../redux/slices/basketSlice'
import { formatPrice } from '../../utils/formatPrice'
import styles from '../../styles/modules/CartItem.module.css'

const CartItem = ({ product }) => {
  const { id, title, price, image, count } = product
  const dispatch = useDispatch()

  const handleIncrement = () => dispatch(updateCount({ id, count: count + 1 }))

  const handleDecrement = () => {
    if (count <= 1) {
      dispatch(removeFromBasket(id))
      toast.error(`"${title.slice(0, 30)}..." sepetten kaldırıldı`, { icon: '🗑️' })
    } else {
      dispatch(updateCount({ id, count: count - 1 }))
    }
  }

  const handleDelete = () => {
    dispatch(removeFromBasket(id))
    toast.error(`"${title.slice(0, 30)}..." sepetten kaldırıldı`, { icon: '🗑️' })
  }

  return (
    <div className={styles.item}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={title} className={styles.image} loading="lazy" />
      </div>

      <div className={styles.info}>
        <p className={styles.title}>{title}</p>
        <p className={styles.price}>{formatPrice(price * count)}</p>
      </div>

      <div className={styles.controls}>
        <div className={styles.counter}>
          <button className={styles.counterBtn} onClick={handleDecrement} aria-label="Azalt">
            <FiMinus />
          </button>
          <span className={styles.counterVal}>{count}</span>
          <button className={styles.counterBtn} onClick={handleIncrement} aria-label="Artır">
            <FiPlus />
          </button>
        </div>
        <button className={styles.deleteBtn} onClick={handleDelete} aria-label="Sil">
          <FiTrash2 />
        </button>
      </div>
    </div>
  )
}

export default CartItem
