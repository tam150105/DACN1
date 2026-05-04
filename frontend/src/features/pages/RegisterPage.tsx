import { Link } from 'react-router-dom'
import { IMG } from '../../shared/data/mock'
import { Btn } from '../../shared/components/Ui'

export function RegisterPage() {
  return (
    <div className="page-padding content-shell">
      <div className="auth-split">
        <div className="auth-banner" style={{ backgroundImage: `url(${IMG.authSide})` }}>
          <div className="auth-banner-inner">
            <p className="eyebrow">Tham gia</p>
            <h2 style={{ margin: '0.5rem 0 0', fontSize: '1.45rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.25 }}>
              Tạo tài khoản để lưu hoạt động và tham gia thảo luận.
            </h2>
          </div>
        </div>
        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          <h1>Đăng ký</h1>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.88rem' }}>Mất chưa tới 1 phút.</p>
          <div className="field">
            <label htmlFor="name">Tên hiển thị</label>
            <input id="name" placeholder="Fan cứng VCS" />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="ban@email.com" />
          </div>
          <div className="field">
            <label htmlFor="pw">Mật khẩu</label>
            <input id="pw" type="password" placeholder="Tối thiểu 8 ký tự" />
          </div>
          <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.85rem', color: 'var(--muted)' }}>
            <input type="checkbox" style={{ marginTop: '0.2rem' }} />
            <span>
              Tôi đồng ý với <Link to="/" className="link-inline">điều khoản</Link> và{' '}
              <Link to="/" className="link-inline">nội quy cộng đồng</Link>.
            </span>
          </label>
          <Btn type="submit">Tạo tài khoản</Btn>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--muted)' }}>
            Đã có tài khoản?{' '}
            <Link className="link-inline" to="/auth/login">
              Đăng nhập
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
