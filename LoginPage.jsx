import { useState } from 'react'
import { api } from '../api'
import { useLang } from '../i18n.jsx'
import { LanguageToggle } from '../App.jsx'

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { t } = useLang()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const data = await api.post('/api/auth/login', { username, password })
      onLogin(data.user)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-paper flex items-center justify-center p-6 relative">
      <div className="absolute top-5 right-5">
        <LanguageToggle />
      </div>

      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <img src="/logo-full.png" alt="Excellent Solar" className="h-20 w-auto mx-auto mb-4" />
          <p className="text-sm text-mute mt-2">{t('loginSubtitle')} ਸਤ ਸ੍ਰੀ ਅਕਾਲ ਜੀ।</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-line p-6 space-y-5"
        >
          <div>
            <label className="block text-sm text-mute mb-1.5">{t('usernameLabel')}</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
              autoComplete="username"
              className="w-full text-sm px-3 py-2.5 border border-line rounded-lg bg-paper focus:border-clay focus:ring-2 focus:ring-clay/20 outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-mute mb-1.5">{t('passwordLabel')}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className="w-full text-sm px-3 py-2.5 border border-line rounded-lg bg-paper focus:border-clay focus:ring-2 focus:ring-clay/20 outline-none transition-colors"
            />
          </div>

          {error && (
            <p className="text-sm text-clay-dark bg-clay-soft border border-clay/30 rounded-lg px-3 py-2.5">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy || !username || !password}
            className="w-full bg-clay hover:bg-clay-dark disabled:opacity-40 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
          >
            {busy ? t('signingIn') : t('signIn')}
          </button>
        </form>

        <div className="text-center mt-6 space-y-1">
          <p className="text-xs text-faint">{t('staffHint')}</p>
          <p className="text-xs text-faint">{t('customerHint')}</p>
        </div>
      </div>
    </div>
  )
}
