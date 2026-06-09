import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'
import { formatINR } from '../constants'
import { useLang } from '../i18n.jsx'
import StageBadge from '../components/StageBadge'

const inputClass =
  'w-full text-sm px-3 py-2 border border-line rounded-lg bg-paper focus:border-clay focus:ring-2 focus:ring-clay/20 outline-none transition-colors'

function AddCustomerForm({ onCreated, onCancel }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    email: '',
    contract_value: '',
  })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { t } = useLang()

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const data = await api.post('/api/customers', {
        name: form.name,
        phone: form.phone,
        address: form.address,
        email: form.email,
        contract_value: Number(form.contract_value) || 0,
      })
      onCreated(data.customer)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-line p-6 space-y-4">
      <h3 className="font-serif text-lg text-ink">{t('newCustomer')}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-mute mb-1.5">{t('customerNameReq')}</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
            autoFocus
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm text-mute mb-1.5">{t('phone')}</label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => set('phone', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm text-mute mb-1.5">{t('email')}</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => set('email', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm text-mute mb-1.5">{t('address')}</label>
          <input
            type="text"
            value={form.address}
            onChange={(e) => set('address', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm text-mute mb-1.5">{t('contractValue')}</label>
          <input
            type="number"
            min="0"
            value={form.contract_value}
            onChange={(e) => set('contract_value', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {error && (
        <p className="text-sm text-clay-dark bg-clay-soft border border-clay/30 rounded-lg px-3 py-2.5">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={busy || !form.name.trim()}
          className="bg-clay hover:bg-clay-dark disabled:opacity-40 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
        >
          {busy ? t('saving') : t('saveCustomer')}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="text-sm text-mute hover:text-ink px-5 py-2 rounded-lg border border-line hover:border-faint transition-colors"
        >
          {t('cancel')}
        </button>
      </div>
    </form>
  )
}

export default function CustomerListPage({ user }) {
  const [customers, setCustomers] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)
  const navigate = useNavigate()
  const { t } = useLang()

  const canAdd = ['sales', 'owner'].includes(user.role)

  async function load(q = '') {
    setLoading(true)
    try {
      const data = await api.get('/api/customers' + (q ? `?q=${encodeURIComponent(q)}` : ''))
      setCustomers(data.customers)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const t = setTimeout(() => load(query), query ? 250 : 0)
    return () => clearTimeout(t)
  }, [query])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-serif text-2xl text-ink tracking-tight">{t('customersTitle')}</h2>
          <p className="text-sm text-mute mt-1">{t('projectsCount', { n: customers.length })}</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search')}
            className="flex-1 sm:w-56 text-sm px-3 py-2 border border-line rounded-lg bg-white focus:border-clay focus:ring-2 focus:ring-clay/20 outline-none transition-colors"
          />
          {canAdd && (
            <button
              onClick={() => setShowAdd((s) => !s)}
              className="bg-clay hover:bg-clay-dark text-white text-sm font-medium px-4 py-2 rounded-lg whitespace-nowrap transition-colors"
            >
              {t('addCustomer')}
            </button>
          )}
        </div>
      </div>

      {showAdd && (
        <AddCustomerForm
          onCreated={(customer) => {
            setShowAdd(false)
            navigate(`/customers/${customer.id}`)
          }}
          onCancel={() => setShowAdd(false)}
        />
      )}

      <div className="bg-white rounded-2xl border border-line overflow-hidden">
        {loading ? (
          <p className="p-6 text-sm text-mute">{t('loading')}</p>
        ) : customers.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm text-mute">
              {query ? t('noCustomersSearch') : t('noCustomers')}
              {canAdd && !query && t('addFirst')}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-faint uppercase tracking-wider border-b border-line">
                  <th className="px-5 py-3 font-medium">{t('thCustomer')}</th>
                  <th className="px-5 py-3 font-medium">{t('thStage')}</th>
                  <th className="px-5 py-3 font-medium text-right">{t('contract')}</th>
                  <th className="px-5 py-3 font-medium text-right">{t('paid')}</th>
                  <th className="px-5 py-3 font-medium text-right">{t('outstanding')}</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => {
                  const outstanding = c.contract_value - c.amount_paid
                  return (
                    <tr
                      key={c.id}
                      onClick={() => navigate(`/customers/${c.id}`)}
                      className="border-b border-line last:border-b-0 hover:bg-ivory/60 cursor-pointer transition-colors"
                    >
                      <td className="px-5 py-3.5">
                        <p className="text-ink font-medium">{c.name}</p>
                        <p className="text-xs text-faint mt-0.5">
                          {[c.phone, c.email, c.address].filter(Boolean).join(' · ') || '—'}
                        </p>
                      </td>
                      <td className="px-5 py-3.5">
                        <StageBadge stage={c.current_stage} />
                      </td>
                      <td className="px-5 py-3.5 text-right text-ink">
                        {formatINR(c.contract_value)}
                      </td>
                      <td className="px-5 py-3.5 text-right text-moss">
                        {formatINR(c.amount_paid)}
                      </td>
                      <td
                        className={`px-5 py-3.5 text-right ${
                          outstanding > 0 ? 'text-clay-dark' : 'text-faint'
                        }`}
                      >
                        {formatINR(outstanding)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
