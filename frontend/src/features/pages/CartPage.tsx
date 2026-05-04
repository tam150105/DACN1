import { useState } from 'react'
import { Link } from 'react-router-dom'
import { mockProducts } from '../../shared/data/mock'
import { Btn, SectionHeader } from '../../shared/components/Ui'

type CartItem = {
  id: string
  name: string
  price: number
  image: string
  qty: number
}

const initialCart: CartItem[] = mockProducts.slice(0, 2).map((p, i) => ({
  id: p.id,
  name: p.name,
  price: parseInt(p.price.replace(/\D/g, ''), 10),
  image: p.image,
  qty: i === 0 ? 1 : 2,
}))

const formatVND = (n: number) => `${n.toLocaleString('vi-VN')} ₫`

export function CartPage() {
  const [items, setItems] = useState<CartItem[]>(initialCart)

  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0)
  const shipping = items.length > 0 ? 30000 : 0
  const total = subtotal + shipping

  function setQty(id: string, qty: number) {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, qty: Math.max(1, qty) } : it)))
  }

  function remove(id: string) {
    setItems((prev) => prev.filter((it) => it.id !== id))
  }

  return (
    <div className="page-padding content-shell">
      <section className="hero-panel compact">
        <p className="eyebrow">Cửa hàng</p>
        <h1>Giỏ hàng</h1>
        <p>{items.length} sản phẩm trong giỏ.</p>
      </section>

      <div className="two-col">
        <div className="section-stack">
          {items.length === 0 ? (
            <div className="surface-card" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <p style={{ margin: 0, color: 'var(--muted)' }}>Giỏ hàng trống.</p>
              <div style={{ marginTop: '1rem' }}>
                <Link to="/store">
                  <Btn>Khám phá cửa hàng</Btn>
                </Link>
              </div>
            </div>
          ) : (
            <div className="surface-card" style={{ padding: 0, overflow: 'hidden' }}>
              {items.map((it, idx) => (
                <div
                  key={it.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '88px 1fr auto',
                    gap: '1rem',
                    padding: '1rem 1.15rem',
                    borderBottom: idx === items.length - 1 ? 'none' : '1px solid var(--line)',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '88px',
                      height: '72px',
                      borderRadius: '10px',
                      backgroundImage: `url(${it.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      border: '1px solid var(--line)',
                    }}
                  />
                  <div style={{ display: 'grid', gap: '0.4rem', minWidth: 0 }}>
                    <strong style={{ fontSize: '0.95rem', fontWeight: 600 }}>{it.name}</strong>
                    <span style={{ color: 'var(--muted)', fontSize: '0.82rem', fontVariantNumeric: 'tabular-nums' }}>
                      {formatVND(it.price)}
                    </span>
                    <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', marginTop: '0.2rem' }}>
                      <button
                        type="button"
                        onClick={() => setQty(it.id, it.qty - 1)}
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '6px',
                          border: '1px solid var(--line)',
                          background: 'transparent',
                          color: 'var(--text)',
                          cursor: 'pointer',
                        }}
                      >
                        −
                      </button>
                      <span
                        style={{
                          minWidth: '32px',
                          textAlign: 'center',
                          fontVariantNumeric: 'tabular-nums',
                          fontWeight: 600,
                        }}
                      >
                        {it.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty(it.id, it.qty + 1)}
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '6px',
                          border: '1px solid var(--line)',
                          background: 'transparent',
                          color: 'var(--text)',
                          cursor: 'pointer',
                        }}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(it.id)}
                        style={{
                          marginLeft: '0.5rem',
                          background: 'none',
                          border: 'none',
                          color: 'var(--muted-2)',
                          cursor: 'pointer',
                          fontSize: '0.78rem',
                        }}
                      >
                        Xoá
                      </button>
                    </div>
                  </div>
                  <strong
                    style={{
                      fontSize: '1rem',
                      fontVariantNumeric: 'tabular-nums',
                      color: 'var(--accent-2)',
                      fontWeight: 700,
                    }}
                  >
                    {formatVND(it.price * it.qty)}
                  </strong>
                </div>
              ))}
            </div>
          )}

          <Link to="/store" className="link-inline" style={{ fontSize: '0.85rem' }}>
            ← Tiếp tục mua sắm
          </Link>
        </div>

        <aside>
          <div className="surface-card">
            <SectionHeader title="Tóm tắt đơn" />
            <div style={{ display: 'grid', gap: '0.55rem', marginTop: '0.85rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--muted)' }}>Tạm tính</span>
                <span style={{ fontVariantNumeric: 'tabular-nums' }}>{formatVND(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--muted)' }}>Phí giao hàng</span>
                <span style={{ fontVariantNumeric: 'tabular-nums' }}>{formatVND(shipping)}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: '0.85rem',
                  borderTop: '1px solid var(--line)',
                  marginTop: '0.4rem',
                }}
              >
                <strong>Tổng cộng</strong>
                <strong
                  style={{
                    fontSize: '1.15rem',
                    color: 'var(--accent-2)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {formatVND(total)}
                </strong>
              </div>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <Link to="/checkout">
                <Btn>Tiến hành thanh toán</Btn>
              </Link>
            </div>
          </div>

          <div className="surface-card" style={{ marginTop: '0.85rem' }}>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.5 }}>
              Hỗ trợ thanh toán: thẻ ngân hàng, ví điện tử và COD. Đổi trả trong 7 ngày với sản phẩm chưa qua sử dụng.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
