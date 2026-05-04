import { useState } from 'react'
import { Link } from 'react-router-dom'
import { IMG, mockProducts } from '../../shared/data/mock'
import { Badge, Btn, SectionHeader, Tabs } from '../../shared/components/Ui'

const categories = [
  { id: 'all', label: 'Tất cả' },
  { id: 'jersey', label: 'Áo đội' },
  { id: 'gear', label: 'Gear' },
  { id: 'acc', label: 'Phụ kiện' },
]

export function StorePage() {
  const [cat, setCat] = useState<string>('all')

  return (
    <div className="page-padding content-shell">
      {/* Hero */}
      <section
        style={{
          position: 'relative',
          borderRadius: 'var(--r-lg)',
          overflow: 'hidden',
          border: '1px solid var(--line)',
          backgroundImage: `url(${IMG.jersey})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '220px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(105deg, rgb(7 9 14 / 88%) 0%, rgb(7 9 14 / 50%) 60%, transparent 100%)',
          }}
        />
        <div style={{ position: 'relative', padding: '2rem', maxWidth: '520px' }}>
          <Badge tone="warn">Mới</Badge>
          <h1 style={{ margin: '0.6rem 0 0.5rem', fontSize: 'clamp(1.6rem, 2.6vw, 2rem)', letterSpacing: '-0.025em', fontWeight: 800 }}>
            Cửa hàng esports
          </h1>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.55 }}>
            Áo đội, gear chuyên dụng và phụ kiện chính hãng cho người chơi và fan.
          </p>
        </div>
      </section>

      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
        <Tabs tabs={categories} active={cat} onChange={setCat} />
        <select className="tab" defaultValue="featured">
          <option value="featured">Sắp xếp: Nổi bật</option>
          <option value="price-asc">Giá: thấp đến cao</option>
          <option value="price-desc">Giá: cao đến thấp</option>
          <option value="rating">Đánh giá</option>
        </select>
      </div>

      <SectionHeader title="Sản phẩm" subtitle={`${mockProducts.length} mẫu`} />
      <div className="product-grid">
        {mockProducts.map((p) => (
          <Link key={p.id} to="/store/detail" className="product-card" style={{ color: 'inherit' }}>
            <div className="product-card-img" style={{ backgroundImage: `url(${p.image})` }}>
              {p.badge ? <span className="product-badge">{p.badge}</span> : null}
            </div>
            <div className="product-card-body">
              <strong>{p.name}</strong>
              <span style={{ color: 'var(--accent-2)', fontWeight: 700, fontSize: '0.95rem', fontVariantNumeric: 'tabular-nums' }}>
                {p.price}
              </span>
              <Btn variant="ghost">Xem chi tiết</Btn>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
