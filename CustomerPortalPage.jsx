import { useEffect, useState } from 'react'
import { api } from '../api'
import { formatINR } from '../constants'
import { useLang } from '../i18n.jsx'
import PipelineTracker from '../components/PipelineTracker'

export default function CustomerPortalPage() {
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')
  const { t, tValue, stages, stageMessages } = useLang()

  useEffect(() => {
    api
      .get('/api/portal/me')
      .then((data) => setOrder(data.order))
      .catch((err) => setError(err.message))
  }, [])

  if (error) {
    return (
      <div className="bg-white rounded-2xl border border-line p-10 text-center">
        <p className="text-sm text-clay-dark">{error}</p>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="flex justify-center p-12">
        <p className="text-sm text-mute">{t('loadingOrder')}</p>
      </div>
    )
  }

  const outstanding = order.contract_value - order.amount_paid
  const isDone = order.current_stage >= stages.length

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="text-center pt-4">
        <h2 className="font-serif text-2xl text-ink tracking-tight">
          {t('portalGreeting', { name: order.name })}
        </h2>
        <p className="text-sm text-mute mt-2">{t('portalSubtitle')}</p>
      </div>

      {/* Current status */}
      <div className="bg-white rounded-2xl border border-line p-6 text-center space-y-3">
        <p className="text-xs text-faint uppercase tracking-wider">{t('orderStatus')}</p>
        <p className="font-serif text-xl text-ink">
          {isDone ? '🎉 ' : ''}
          {t('stepOf', {
            a: order.current_stage,
            b: stages.length,
            name: stages[order.current_stage - 1],
          })}
        </p>
        <p className="text-sm text-mute max-w-md mx-auto leading-relaxed">
          {stageMessages[order.current_stage]}
        </p>
        <PipelineTracker currentStage={order.current_stage} />
      </div>

      {/* Payments */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-line p-5 text-center">
          <p className="text-xs text-faint uppercase tracking-wider">{t('totalPrice')}</p>
          <p className="font-serif text-lg text-ink mt-1">{formatINR(order.contract_value)}</p>
        </div>
        <div className="bg-white rounded-2xl border border-line p-5 text-center">
          <p className="text-xs text-faint uppercase tracking-wider">{t('youPaid')}</p>
          <p className="font-serif text-lg text-moss mt-1">{formatINR(order.amount_paid)}</p>
        </div>
        <div className="bg-white rounded-2xl border border-line p-5 text-center">
          <p className="text-xs text-faint uppercase tracking-wider">{t('stillToPay')}</p>
          <p
            className={`font-serif text-lg mt-1 ${
              outstanding > 0 ? 'text-clay-dark' : 'text-faint'
            }`}
          >
            {formatINR(outstanding)}
          </p>
        </div>
      </div>
      {outstanding <= 0 && (
        <p className="text-center text-sm text-moss -mt-2">{t('fullyPaid')}</p>
      )}

      {/* Order updates */}
      <div className="bg-white rounded-2xl border border-line p-6 space-y-4">
        <h3 className="text-xs text-faint uppercase tracking-wider">{t('orderUpdates')}</h3>
        <div className="flex justify-between items-baseline gap-4 border-b border-line pb-3">
          <p className="text-sm text-mute">{t('pspclRow')}</p>
          <p className="text-sm text-ink font-medium text-right">{tValue(order.pspcl_status)}</p>
        </div>
        <div className="flex justify-between items-baseline gap-4">
          <p className="text-sm text-mute">{t('hardwareRow')}</p>
          <p className="text-sm text-ink font-medium text-right">
            {tValue(order.inventory_status)}
          </p>
        </div>
      </div>

      <p className="text-xs text-faint text-center pb-6">{t('questions')}</p>
    </div>
  )
}
