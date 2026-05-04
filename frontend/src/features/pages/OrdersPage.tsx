import { Link } from 'react-router-dom'
import { Badge, SectionHeader } from '../../shared/components/Ui'

const orders = [
  {
    id: 'EN-20260428',
    date: '28/04/2026',
    items: 'Jersey Team Edition × 1, Wireless Mouse × 1',
    total: '2.180.000 ₫',
    status: 'Đang giao',
    statusTone: 'warn' as const,
  },
  {
    id: 'EN-20260415',
    date: '15/04/2026',
    items: 'Pro Mechanical Keyboard × 1',
    total: '2.490.000 ₫',
    status: 'Hoàn thành',
    statusTone: 'default' as const,
  },
  {
    id: 'EN-20260301',
    date: '01/03/2026',
    items: 'Jersey Team Edition × 2',
    total: '1.780.000 ₫',
    status: 'Đã huỷ',
    statusTone: 'live' as const,
  },
]

export function OrdersPage() {
  return (
    <div className="page-padding content-shell">
      <section className="hero-panel compact">
        <p className="eyebrow">Tài khoản</p>
        <h1>Đơn hàng của tôi</h1>
        <p>Theo dõi trạng thái đơn và lịch sử mua hàng.</p>
      </section>

      <SectionHeader title={`Lịch sử (${orders.length})`} />
      <div className="surface-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Mã đơn</th>
              <th>Ngày</th>
              <th>Sản phẩm</th>
              <th>Tổng</th>
              <th>Trạng thái</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>#{o.id}</td>
                <td style={{ color: 'var(--muted)' }}>{o.date}</td>
                <td style={{ color: '#d6d9e0' }}>{o.items}</td>
                <td style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--accent-2)', fontWeight: 700 }}>
                  {o.total}
                </td>
                <td>
                  <Badge tone={o.statusTone}>{o.status}</Badge>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <Link to="/profile/orders" className="link-inline">
                    Chi tiết →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
