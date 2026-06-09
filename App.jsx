import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom'
import { api } from './api'
import { useLang } from './i18n.jsx'
import LoginPage from './pages/LoginPage'
import CustomerListPage from './pages/CustomerListPage'
import CustomerDetailPage from './pages/CustomerDetailPage'
import CustomerPortalPage from './pages/CustomerPortalPage'

export function LanguageToggle() {
  const { lang, setLang } = useLang()
  return (
    <button
      onClick={() => setLang(lang === 'en' ? 'pa' : 'en')}
      className="text-sm text-mute hover:text-ink border border-line hover:border-faint px-3 py-1.5 rounded-full transition-colors"
    >
      {lang === 'en' ? 'ਪੰਜਾਬੀ' : 'English'}
    </button>
  )
}

function Header({ user, onLogout }) {
  const { t } = useLang()
  return (
    <header className="bg-paper/90 backdrop-blur sticky top-0 z-50 border-b border-line">
      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center gap-4">
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/logo-full.png" alt="Excellent Solar" className="h-9 w-auto" />
          <span className="text-sm text-faint">ਪੰਜਾਬ</span>
        </Link>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm text-ink leading-tight">{user.displayName}</p>
            <p className="text-xs text-mute">{t(`role_${user.role}`)}</p>
          </div>
          <LanguageToggle />
          <button
            onClick={onLogout}
            className="text-sm text-mute hover:text-ink border border-line hover:border-faint px-4 py-1.5 rounded-full transition-colors"
          >
            {t('logOut')}
          </button>
        </div>
      </div>
    </header>
  )
}

export default function App() {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true)
  const { t } = useLang()
  const navigate = useNavigate()

  useEffect(() => {
    api
      .get('/api/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setChecking(false))
  }, [])

  async function handleLogout() {
    await api.post('/api/auth/logout')
    setUser(null)
    navigate('/')
  }

  if (checking) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center">
        <p className="text-sm text-mute">{t('loading')}</p>
      </div>
    )
  }

  if (!user) {
    return <LoginPage onLogin={setUser} />
  }

  return (
    <div className="min-h-screen bg-paper text-ink antialiased">
      <Header user={user} onLogout={handleLogout} />
      <main className="max-w-5xl mx-auto px-6 py-8">
        {user.role === 'customer' ? (
          <Routes>
            <Route path="*" element={<CustomerPortalPage />} />
          </Routes>
        ) : (
          <Routes>
            <Route path="/" element={<CustomerListPage user={user} />} />
            <Route path="/customers/:id" element={<CustomerDetailPage user={user} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </main>
    </div>
  )
}
