import { Link } from 'react-router-dom'
import { IMG } from '../../shared/data/mock'
import { Btn } from '../../shared/components/Ui'

export function LoginPage() {
  return (
    <div className="page-padding content-shell">
      <div className="auth-split">
        <div className="auth-banner" style={{ backgroundImage: `url(${IMG.authSide})` }}>
          <div className="auth-banner-inner">
            <p className="eyebrow">Esport Nexus</p>
            <h2 style={{ margin: '0.5rem 0 0', fontSize: '1.45rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.25 }}>
              Đăng nhập để đồng bộ hoạt động và theo dõi đội yêu thích.
            </h2>
          </div>
        </div>
        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          <h1>Đăng nhập</h1>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.88rem' }}>
            Chào mừng trở lại — nhập email và mật khẩu của bạn.
          </p>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="ban@email.com" autoComplete="username" />
          </div>
          <div className="field">
            <label htmlFor="pw">Mật khẩu</label>
            <input id="pw" type="password" placeholder="••••••••" autoComplete="current-password" />
          </div>
          <label style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', fontSize: '0.85rem', color: 'var(--muted)' }}>
            <input type="checkbox" /> Ghi nhớ đăng nhập
          </label>
          <Btn type="submit">Đăng nhập</Btn>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.85rem' }}>
            <Link className="link-inline" to="/auth/forgot-password">
              Quên mật khẩu?
            </Link>
            <Link className="link-inline" to="/auth/register">
              Tạo tài khoản
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
