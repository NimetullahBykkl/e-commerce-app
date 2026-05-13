import { Toaster } from 'react-hot-toast'
import { useTheme } from '../../hooks/useTheme'
import Header from './Header'
import Footer from './Footer'
import CartDrawer from '../cart/CartDrawer'
import ScrollToTop from '../ui/ScrollToTop'
import styles from '../../styles/modules/Layout.module.css'

const Layout = ({ children }) => {
  const { isDark } = useTheme()

  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main} id="main-content">
        {children}
      </main>
      <Footer />
      <CartDrawer />
      <ScrollToTop />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: isDark ? '#1E293B' : '#fff',
            color: isDark ? '#F1F5F9' : '#111827',
            border: `1px solid ${isDark ? '#334155' : '#E5E7EB'}`,
            borderRadius: '10px',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 500,
            boxShadow: isDark
              ? '0 10px 30px rgba(0,0,0,0.5)'
              : '0 10px 30px rgba(0,0,0,0.1)',
          },
          success: {
            iconTheme: { primary: '#10B981', secondary: '#fff' },
          },
          error: {
            iconTheme: { primary: '#EF4444', secondary: '#fff' },
          },
        }}
      />
    </div>
  )
}

export default Layout
