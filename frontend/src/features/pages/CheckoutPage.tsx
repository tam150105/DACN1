import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Btn, SectionHeader } from '../../shared/components/Ui'

const formatVND = (n: number) => `${n.toLocaleString('vi-VN')} ₫`

export function CheckoutPage() {
  const navigate = useNavigate()
  const [method, setMethod] = useState<'card' | 'momo' | 'cod'>('card')

  const subtotal = 2670000
  const shipping = 30000
  const total = subtotal + shipping

  function onPlaceOrder(e: React.FormEvent) {
    e.preventDefault()
    navigate('/order/success')
  }

  return (
    <div className="page-padding content-shell">
      <Link to="/cart" className="link-inline" style={{ fontSize: '0.84rem' }}>
        ← Giỏ hàng
      </Link>

      <section className="hero-panel compact">
        <p className="eyebrow">Thanh toán</p>
        <h1>Hoàn tất đơn hàng</h1>
        <p>Điền thông tin giao hàng và chọn phương thức thanh toán.</p>
      </section>

      <form onSubmit={onPlaceOrder} className="two-col">
        <div className="section-stack">
          <div className="surface-card">
            <SectionHeader title="Thông tin giao hàng" />
            <div style={{ display: 'grid', gap: '0.85rem', marginTop: '0.85rem' }}>
              <div className="field">
                <label htmlFor="full">Họ và tên</label>
                <input id="full" placeholder="Nguyễn Văn A" required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div className="field">
                  <label htmlFor="phone">Số điện thoại</label>
                  <input id="phone" type="tel" placeholder="0901 234 567" required />
                </div>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" type="email" placeholder="ban@email.com" required />
                </div>
              </div>
              <div className="field">
                <label htmlFor="address">Địa chỉ</label>
                <input id="address" placeholder="Số nhà, tên đường" required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.85rem' }}>
                <div className="field">
                  <label htmlFor="city">Tỉnh/TP</label>
                  <select id="city" defaultValue="hcm">
                    <option value="hcm">Hồ Chí Minh</option>
                    <option value="hn">Hà Nội</option>
                    <option value="dn">Đà Nẵng</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="district">Quận/Huyện</label>
                  <input id="district" placeholder="Quận 1" />
                </div>
                <div className="field">
                  <label htmlFor="ward">Phường/Xã</label>
                  <input id="ward" placeholder="Bến Nghé" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="note">Ghi chú</label>
                <textarea id="note" rows={2} placeholder="Ví dụ: gọi trước khi giao" />
              </div>
            </div>
          </div>

          <div className="surface-card">
            <SectionHeader title="Phương thức thanh toán" />
            <div style={{ display: 'grid', gap: '0.65rem', marginTop: '0.85rem' }}>
              {(
                [
                  { id: 'card', label: 'Thẻ ngân hàng', sub: 'Visa / Mastercard / nội địa' },
                  { id: 'momo', label: 'Ví điện tử', sub: 'MoMo · ZaloPay · VNPay' },
                  { id: 'cod', label: 'Thanh toán khi nhận hàng', sub: 'COD trên toàn quốc' },
                ] as const
              ).map((m) => (
                <label
                  key={m.id}
                  style={{
                    display: 'flex',
                    gap: '0.75rem',
                    alignItems: 'center',
                    padding: '0.85rem 1rem',
                    borderRadius: '10px',
                    border: '1px solid',
                    borderColor: method === m.id ? 'var(--accent-line)' : 'var(--line)',
                    background: method === m.id ? 'var(--accent-soft)' : 'transparent',
                    cursor: 'pointer',
                    transition: 'border-color 0.15s ease, background 0.15s ease',
                  }}
                >
                  <input
                    type="radio"
                    name="pay"
                    checked={method === m.id}
                    onChange={() => setMethod(m.id)}
                    style={{ accentColor: 'var(--accent)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '0.92rem', fontWeight: 600 }}>{m.label}</strong>
                    <p style={{ margin: '0.2rem 0 0', color: 'var(--muted)', fontSize: '0.8rem' }}>{m.sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <aside>
          <div className="surface-card" style={{ position: 'sticky', top: '5rem' }}>
            <SectionHeader title="Tóm tắt đơn" />
            <div style={{ display: 'grid', gap: '0.5rem', marginTop: '0.85rem', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--muted)' }}>Tạm tính</span>
                <span style={{ fontVariantNumeric: 'tabular-nums' }}>{formatVND(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--muted)' }}>Giao hàng</span>
                <span style={{ fontVariantNumeric: 'tabular-nums' }}>{formatVND(shipping)}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: '0.85rem',
                  borderTop: '1px solid var(--line)',
                  marginTop: '0.3rem',
                }}
              >
                <strong>Tổng</strong>
                <strong style={{ color: 'var(--accent-2)', fontVariantNumeric: 'tabular-nums', fontSize: '1.1rem' }}>
                  {formatVND(total)}
                </strong>
              </div>
            </div>
            <div style={{ marginTop: '1.1rem' }}>
              <Btn type="submit">Đặt hàng</Btn>
            </div>
            <p style={{ margin: '0.85rem 0 0', fontSize: '0.74rem', color: 'var(--muted-2)', lineHeight: 1.55 }}>
              Khi đặt hàng, bạn đồng ý với điều khoản và chính sách đổi trả của chúng tôi.
            </p>
          </div>
        </aside>
      </form>
    </div>
  )
}
