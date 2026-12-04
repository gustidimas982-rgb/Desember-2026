import type { Merchant } from '../types/merchant'
import { MerchantCard } from './MerchantCard'

interface MerchantListProps {
  merchants: Merchant[]
}

export function MerchantList({ merchants }: MerchantListProps) {
  const openCount = merchants.filter(
    (merchant) => merchant.is_open
  ).length

  return (
    <section className="merchant-list">
      <p className="merchant-summary">
        Menampilkan {merchants.length} mitra ({openCount} sedang buka)
      </p>

      {merchants.length === 0 ? (
        <p className="merchant-empty">
          Belum ada mitra UMKM yang terdaftar.
        </p>
      ) : (
        <div className="merchant-grid">
          {merchants.map((merchant) => (
            <MerchantCard
              key={merchant.id}
              merchant={merchant}
            />
          ))}
        </div>
      )}
    </section>
  )
}
