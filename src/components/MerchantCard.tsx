import type { Merchant } from '../types/merchant'
import { formatMinOrder } from '../utils/merchantFormat'
import { StatusBadge } from './StatusBadge'

interface MerchantCardProps {
  merchant: Merchant
}

export function MerchantCard({ merchant }: MerchantCardProps) {
  const tierLabel = {
    verified: 'Verified',
    unggulan: 'Unggulan',
    reguler: 'Reguler',
  }

  const tierVariant = {
    verified: 'success',
    unggulan: 'warning',
    reguler: 'neutral',
  } as const

  return (
    <article
      className={`merchant-card ${
        merchant.is_open === false ? 'merchant-closed' : ''
      }`}
    >
      <div className="merchant-card-header">
        <h3>{merchant.name}</h3>

        <StatusBadge
          label={merchant.is_open ? 'Buka' : 'Tutup'}
          variant={merchant.is_open ? 'success' : 'danger'}
        />
      </div>

      <p className="merchant-city">{merchant.city}</p>

      <div className="merchant-badges">
        <StatusBadge
          label={tierLabel[merchant.tier]}
          variant={tierVariant[merchant.tier]}
        />
      </div>

      <p className="merchant-rating">
        ⭐ {merchant.rating.toFixed(1)}
      </p>

      <p className="merchant-min-order">
        {formatMinOrder(merchant.min_order)}
      </p>

      {merchant.promo_text && (
        <div className="merchant-promo">
          🎉 {merchant.promo_text}
        </div>
      )}
    </article>
  )
}
