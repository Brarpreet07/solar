import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../api'
import {
  SHADING_OPTIONS,
  PSPCL_OPTIONS,
  INVENTORY_OPTIONS,
  formatINR,
  formatDateTime,
} from '../constants'
import { useLang } from '../i18n.jsx'
import PipelineTracker from '../components/PipelineTracker'
import StageBadge from '../components/StageBadge'

const PANELS = [
  {
    key: 'sales',
    titleKey: 'panel_sales',
    fields: [
      { name: 'name', labelKey: 'f_name', type: 'text' },
      { name: 'phone', labelKey: 'phone', type: 'text' },
      { name: 'email', labelKey: 'email', type: 'text' },
      { name: 'address', labelKey: 'address', type: 'text' },
      { name: 'contract_value', labelKey: 'contractValue', type: 'number' },
    ],
  },
  {
    key: 'surveyor',
    titleKey: 'panel_surveyor',
    fields: [
      { name: 'roof_area', labelKey: 'f_roof', type: 'number' },
      { name: 'shading_status', labelKey: 'f_shading', type: 'select', options: SHADING_OPTIONS },
    ],
  },
  {
    key: 'pspcl',
    titleKey: 'panel_pspcl',
    fields: [
      { name: 'pspcl_status', labelKey: 'f_pspcl', type: 'select', options: PSPCL_OPTIONS },
    ],
  },
  {
    key: 'inventory',
    titleKey: 'panel_inventory',
    fields: [
      { name: 'inventory_status', labelKey: 'f_inventory', type: 'select', options: INVENTORY_OPTIONS },
    ],
  },
  {
    key: 'accountant',
    titleKey: 'panel_accountant',
    fields: [{ name: 'amount_paid', labelKey: 'f_paid', type: 'number' }],
  },
  {
    key: 'installer',
    titleKey: 'panel_installer',
    fields: [{ name: 'current_stage', labelKey: 'f_stage', type: 'stage-select' }],
  },
]

const NUMBER_FIELDS = new Set(['contract_value', 'amount_paid', 'roof_area', 'current_stage'])

const inputClass =
  'w-full text-sm px-3 py-2 border border-line rounded-lg bg-paper focus:border-clay focus:ring-2 focus:ring-clay/20 outline-none transition-colors'

function Panel({ panel, customer, onSaved }) {
  const [form, setForm] = useState(() =>
    Object.fromEntries(panel.fields.map((f) => [f.name, customer[f.name]]))
  )
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [flash, setFlash] = useState(false)
  const { t, tValue, stages } = useLang()

  // Reset the form when another panel's save refreshes the customer record
  const [lastCustomer, setLastCustomer] = useState(customer)
  if (customer !== lastCustomer) {
    setLastCustomer(customer)
    setForm(Object.fromEntries(panel.fields.map((f) => [f.name, customer[f.name]])))
  }

  async function handleSave() {
    setError('')
    setBusy(true)
    try {
      const updates = {}
      for (const f of panel.fields) {
        updates[f.name] = NUMBER_FIELDS.has(f.name) ? Number(form[f.name]) : form[f.name]
      }
      const data = await api.patch(`/api/customers/${customer.id}`, updates)
      onSaved(data.customer)
      setFlash(true)
      setTimeout(() => setFlash(false), 1200)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  function setField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="bg-white rounded-2xl border border-line p-5 space-y-4">
      <h3 className="font-serif text-lg text-ink">{t(panel.titleKey)}</h3>

      {panel.fields.map((f) => (
        <div key={f.name}>
          <label className="block text-sm text-mute mb-1.5">{t(f.labelKey)}</label>
          {f.type === 'stage-select' ? (
            <select
              value={form[f.name]}
              onChange={(e) => setField(f.name, Number(e.target.value))}
              className={inputClass}
            >
              {stages.map((name, i) => (
                <option key={i + 1} value={i + 1}>
                  {t('stageOption', { num: i + 1, name })}
                </option>
              ))}
            </select>
          ) : f.type === 'select' ? (
            <select
              value={form[f.name]}
              onChange={(e) => setField(f.name, e.target.value)}
              className={inputClass}
            >
              {f.options.map((opt) => (
                <option key={opt} value={opt}>
                  {tValue(opt)}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={f.type}
              min={f.type === 'number' ? 0 : undefined}
              value={form[f.name]}
              onChange={(e) => setField(f.name, e.target.value)}
              className={inputClass}
            />
          )}
        </div>
      ))}

      {error && (
        <p className="text-sm text-clay-dark bg-clay-soft border border-clay/30 rounded-lg px-3 py-2.5">
          {error}
        </p>
      )}

      <button
        onClick={handleSave}
        disabled={busy}
        className={`w-full text-sm font-medium py-2 rounded-lg transition-colors ${
          flash
            ? 'bg-moss text-white'
            : 'bg-clay hover:bg-clay-dark disabled:opacity-40 text-white'
        }`}
      >
        {busy ? t('saving') : flash ? t('saved') : t('saveChanges')}
      </button>
    </div>
  )
}

function OverviewItem({ label, value }) {
  return (
    <div>
      <p className="text-xs text-faint uppercase tracking-wider">{label}</p>
      <p className="text-sm text-ink mt-1">{value}</p>
    </div>
  )
}

export default function CustomerDetailPage({ user }) {
  const { id } = useParams()
  const [customer, setCustomer] = useState(null)
  const [auditLog, setAuditLog] = useState([])
  const [error, setError] = useState('')
  const [pinBusy, setPinBusy] = useState(false)
  const { t, tValue } = useLang()

  const loadAudit = useCallback(() => {
    api
      .get(`/api/customers/${id}/audit`)
      .then((data) => setAuditLog(data.log))
      .catch(() => {})
  }, [id])

  useEffect(() => {
    api
      .get(`/api/customers/${id}`)
      .then((data) => setCustomer(data.customer))
      .catch((err) => setError(err.message))
    loadAudit()
  }, [id, loadAudit])

  if (error) {
    return (
      <div className="bg-white rounded-2xl border border-line p-10 text-center space-y-3">
        <p className="text-sm text-clay-dark">{error}</p>
        <Link to="/" className="text-sm text-clay hover:text-clay-dark">
          {t('backToCustomers')}
        </Link>
      </div>
    )
  }

  if (!customer) {
    return (
      <div className="flex justify-center p-12">
        <p className="text-sm text-mute">{t('loading')}</p>
      </div>
    )
  }

  const outstanding = customer.contract_value - customer.amount_paid
  const isOwner = user.role === 'owner'
  // Each staff member only sees their own editable section; the owner sees all
  const myPanels = PANELS.filter((p) => isOwner || p.key === user.role)
  const canSeePin = ['sales', 'owner'].includes(user.role)

  function handleSaved(updated) {
    setCustomer(updated)
    loadAudit()
  }

  async function handleGeneratePin() {
    setPinBusy(true)
    try {
      const data = await api.post(`/api/customers/${customer.id}/regenerate-pin`)
      setCustomer(data.customer)
      loadAudit()
    } finally {
      setPinBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <Link to="/" className="text-sm text-mute hover:text-ink transition-colors">
            {t('backToCustomers')}
          </Link>
          <h2 className="font-serif text-2xl text-ink tracking-tight mt-1">{customer.name}</h2>
          <p className="text-sm text-mute mt-0.5">
            {[customer.phone, customer.email, customer.address].filter(Boolean).join(' · ') ||
              t('noContact')}
          </p>
        </div>
        <StageBadge stage={customer.current_stage} />
      </div>

      <div className="bg-white rounded-2xl border border-line p-5">
        <PipelineTracker currentStage={customer.current_stage} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-line p-5">
          <p className="text-xs text-faint uppercase tracking-wider">{t('contract')}</p>
          <p className="font-serif text-xl text-ink mt-1">{formatINR(customer.contract_value)}</p>
        </div>
        <div className="bg-white rounded-2xl border border-line p-5">
          <p className="text-xs text-faint uppercase tracking-wider">{t('paid')}</p>
          <p className="font-serif text-xl text-moss mt-1">{formatINR(customer.amount_paid)}</p>
        </div>
        <div className="bg-white rounded-2xl border border-line p-5">
          <p className="text-xs text-faint uppercase tracking-wider">{t('outstanding')}</p>
          <p className={`font-serif text-xl mt-1 ${outstanding > 0 ? 'text-clay-dark' : 'text-faint'}`}>
            {formatINR(outstanding)}
          </p>
        </div>
      </div>

      {/* Your editable section(s) */}
      <div className={isOwner ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : ''}>
        {myPanels.map((panel) => (
          <Panel key={panel.key} panel={panel} customer={customer} onSaved={handleSaved} />
        ))}
      </div>

      {/* Read-only context for everyone who isn't the owner */}
      {!isOwner && (
        <div className="bg-ivory rounded-2xl border border-line p-5">
          <h3 className="text-xs text-faint uppercase tracking-wider mb-4">{t('overviewTitle')}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <OverviewItem label={t('ovRoof')} value={t('sqft', { n: customer.roof_area })} />
            <OverviewItem label={t('ovShading')} value={tValue(customer.shading_status)} />
            <OverviewItem label={t('ovPspcl')} value={tValue(customer.pspcl_status)} />
            <OverviewItem label={t('ovHardware')} value={tValue(customer.inventory_status)} />
          </div>
        </div>
      )}

      {/* Customer portal access — Sales/Owner share these details with the customer */}
      {canSeePin && (
        <div className="bg-clay-soft rounded-2xl border border-clay/30 p-5 space-y-3">
          <h3 className="text-xs text-clay-dark uppercase tracking-wider">
            {t('portalAccessTitle')}
          </h3>
          <p className="text-sm text-ink">{t('portalAccessText')}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <p className="text-xs text-faint uppercase tracking-wider">{t('phone')}</p>
              <p className="text-sm text-ink font-medium mt-0.5">{customer.phone || '—'}</p>
            </div>
            <div>
              <p className="text-xs text-faint uppercase tracking-wider">{t('email')}</p>
              <p className="text-sm text-ink font-medium mt-0.5">{customer.email || '—'}</p>
            </div>
            <div>
              <p className="text-xs text-faint uppercase tracking-wider">{t('portalPin')}</p>
              <p className="text-sm text-ink font-medium tracking-widest mt-0.5">
                {customer.portal_pin || '—'}
              </p>
            </div>
          </div>
          <button
            onClick={handleGeneratePin}
            disabled={pinBusy}
            className="text-sm text-clay-dark hover:text-ink border border-clay/40 hover:border-clay px-4 py-1.5 rounded-lg transition-colors disabled:opacity-40"
          >
            {pinBusy ? t('generatingPin') : t('generatePin')}
          </button>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-line p-5">
        <h3 className="text-xs text-faint uppercase tracking-wider mb-4">{t('activity')}</h3>
        {auditLog.length === 0 ? (
          <p className="text-sm text-faint">{t('noActivity')}</p>
        ) : (
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {auditLog.map((entry) => (
              <div key={entry.id} className="flex gap-3 text-sm">
                <span className="text-faint whitespace-nowrap text-xs pt-0.5">
                  {formatDateTime(entry.timestamp)}
                </span>
                <p className="text-mute">
                  <span className="text-ink font-medium">{entry.user_name}</span> {entry.action}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {!isOwner && (
        <p className="text-xs text-faint text-center pb-4">
          {t('roleNote', { name: user.displayName })}
        </p>
      )}
    </div>
  )
}
