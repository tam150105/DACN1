import { Link } from 'react-router-dom'
import { IMG, mockComments } from '../../shared/data/mock'
import { Badge, Btn, ReactionBar, SectionHeader } from '../../shared/components/Ui'

export function ProductDetailPage() {
  const thumbs = [IMG.jersey, IMG.keyboard, IMG.gear]

  return (
    <div className="page-padding content-shell">
      <Link to="/store" className="link-inline" style={{ fontSize: '0.84rem' }}>
        ← Cửa hàng
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '2rem', alignItems: 'start' }} className="product-detail-grid">
        <div style={{ display: 'grid', gap: '0.85rem' }}>
          <div
            style={{
              borderRadius: 'var(--r-lg)',
              aspectRatio: '4 / 3',
              backgroundImage: `url(${IMG.jersey})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              border: '1px solid var(--line)',
            }}
          />
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            {thumbs.map((t) => (
              <div
                key={t}
                style={{
                  width: '88px',
                  height: '64px',
                  borderRadius: '10px',
                  backgroundImage: `url(${t})`,
                  backgroundSize: 'cover',
                  border: '1px solid var(--line)',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gap: '1rem' }}>
          <Badge tone="warn">Áo đội</Badge>
          <h1 style={{ margin: 0, fontSize: 'clamp(1.5rem, 2.6vw, 2rem)', fontWeight: 800, letterSpacing: '-0.025em' }}>
            Team Edition Jersey 2026
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: '1.6rem',
              fontWeight: 800,
              color: 'var(--accent-2)',
              fontVariantNumeric: 'tabular-nums',
              letterSpacing: '-0.02em',
            }}
          >
            890.000 ₫
          </p>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.55 }}>
            Vải thoáng khí, form chuẩn esports, đường may chắc chắn. Chính hãng đội tuyển.
          </p>

          <div style={{ display: 'grid', gap: '0.65rem', marginTop: '0.5rem' }}>
            <div className="field">
              <label htmlFor="size">Kích cỡ</label>
              <select id="size">
                <option>S</option>
                <option>M</option>
                <option>L</option>
                <option>XL</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="color">Màu</label>
              <select id="color">
                <option>Đen vàng</option>
                <option>Trắng xanh</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
            <Btn>Thêm vào giỏ</Btn>
            <Btn variant="ghost">Yêu thích</Btn>
          </div>
        </div>
      </div>

      <section className="surface-card">
        <SectionHeader title={`Đánh giá (${mockComments.length})`} />
        <div style={{ display: 'grid', gap: '0.85rem', marginTop: '0.85rem' }}>
          {mockComments.map((c, i) => (
            <div key={c.id} className="comment-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.6rem' }}>
                <strong>@{c.user}</strong>
                <span style={{ fontSize: '0.74rem', color: 'var(--muted-2)' }}>★★★★☆</span>
              </div>
              <p style={{ margin: '0.4rem 0 0.55rem', fontSize: '0.92rem', color: '#d6d9e0', lineHeight: 1.55 }}>{c.text}</p>
              <ReactionBar compact seed={parseInt(String(c.id).replace(/\D/g, ''), 10) || i + 1} />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
