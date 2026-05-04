import { Badge, Btn, SectionHeader } from '../../shared/components/Ui'

export function AdminModerationPage() {
  const queue = [
    { id: 1, risk: 'Cao', text: '"Ref tệ, match-fix vibes???"', reporter: '@StatsNerd' },
    { id: 2, risk: 'Trung bình', text: '"Trash draft honestly…"', reporter: '@FanZone_VN' },
    { id: 3, risk: 'Thấp', text: '"Game này nhàm quá rồi"', reporter: '@RiverMain' },
  ] as const

  return (
    <div className="page-padding content-shell">
      <section className="hero-panel compact">
        <p className="eyebrow">Admin · Moderation</p>
        <h1>Hàng chờ kiểm duyệt</h1>
        <p>Báo cáo từ cộng đồng — sắp xếp theo mức rủi ro.</p>
      </section>

      <SectionHeader title={`Cần xử lý (${queue.length})`} />
      <div className="surface-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Rủi ro</th>
              <th>Nội dung</th>
              <th>Người báo cáo</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {queue.map((q) => (
              <tr key={q.id}>
                <td>
                  <Badge tone={q.risk === 'Cao' ? 'live' : q.risk === 'Trung bình' ? 'warn' : 'default'}>
                    {q.risk}
                  </Badge>
                </td>
                <td style={{ color: '#d6d9e0' }}>{q.text}</td>
                <td style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>{q.reporter}</td>
                <td style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
                  <Btn variant="danger">Ẩn</Btn>
                  <Btn variant="ghost">Bỏ qua</Btn>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
