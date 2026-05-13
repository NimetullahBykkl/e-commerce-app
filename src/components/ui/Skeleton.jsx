import styles from '../../styles/modules/Skeleton.module.css'

export const SkeletonLine = ({ width = 'full', style }) => (
  <div
    className={`${styles.skeleton} ${styles.line} ${styles[width]}`}
    style={style}
  />
)

export const SkeletonCard = () => (
  <div className={styles.card}>
    <div className={`${styles.skeleton} ${styles.image}`} />
    <div className={styles.text}>
      <SkeletonLine width="full" />
      <SkeletonLine width="medium" />
      <SkeletonLine width="short" />
    </div>
  </div>
)

const Skeleton = ({ count = 1 }) => (
  <>
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </>
)

export default Skeleton
