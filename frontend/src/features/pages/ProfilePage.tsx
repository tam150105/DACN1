import { Link } from 'react-router-dom'
import { IMG } from '../../shared/data/mock'
import { Btn, SectionHeader } from '../../shared/components/Ui'

export function ProfilePage() {
  return (
    <div className="page-padding content-shell">
      <div
        className="surface-card"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1.25rem',
          alignItems: 'center',
          padding: '1.5rem 1.65rem',
        }}
      >
        <div
          className="avatar-circle"
          style={{
            width: '88px',
            height: '88px',
            borderRadius: '20px',
            backgroundImage: `url(${IMG.player2})`,
            border: '2px solid var(--accent-line)',
          }}
        />
        <div style={{ flex: '1 1 240px', display: 'grid', gap: '0.4rem' }}>
          <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>@fan_esports</h1>
          <p style={{ margin: 0, color: 'var(--muted)' }}>Fan VCS · Tham gia 2026</p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
            <Link to="/profile/posts">
              <Btn variant="ghost">Bài viết</Btn>
            </Link>
            <Link to="/profile/comments">
              <Btn variant="ghost">Bình luận</Btn>
            </Link>
            <Link to="/profile/favorites">
              <Btn variant="ghost">Yêu thích</Btn>
            </Link>
            <Link to="/profile/orders">
              <Btn variant="ghost">Đơn hàng</Btn>
            </Link>
            <Link to="/profile/settings">
              <Btn variant="ghost">Cài đặt</Btn>
            </Link>
          </div>
        </div>
      </div>

      <div className="quick-grid">
        <div className="kpi">
          <p className="kpi-label">Bài viết</p>
          <p className="kpi-value">42</p>
          <p className="kpi-trend">+ 6 tuần này</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Bình luận</p>
          <p className="kpi-value">128</p>
          <p className="kpi-trend">+ 24 tuần này</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Uy tín</p>
          <p className="kpi-value" style={{ color: 'var(--accent-2)' }}>9.1k</p>
          <p className="kpi-trend">+ 320 tuần này</p>
        </div>
      </div>

      <section className="surface-card">
        <SectionHeader title="Hoạt động gần đây" />
        <ul style={{ margin: '0.65rem 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: '0.65rem' }}>
          <li style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
            <span>Bình luận tại trận SGB vs GAM</span>
            <span style={{ color: 'var(--muted-2)', fontSize: '0.78rem' }}>2 giờ trước</span>
          </li>
          <li style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
            <span>Tham gia thread dự đoán draft</span>
            <span style={{ color: 'var(--muted-2)', fontSize: '0.78rem' }}>5 giờ trước</span>
          </li>
          <li style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
            <span>Lưu sản phẩm Jersey vào yêu thích</span>
            <span style={{ color: 'var(--muted-2)', fontSize: '0.78rem' }}>1 ngày trước</span>
          </li>
        </ul>
      </section>
    </div>
  )
}
