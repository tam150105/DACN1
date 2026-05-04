import { ChartBars, SectionHeader, SignalMeter } from '../../shared/components/Ui'

export function AdminDashboardPage() {
  return (
    <div className="page-padding content-shell">
      <section className="hero-panel compact">
        <p className="eyebrow">Admin</p>
        <h1>Tổng quan</h1>
        <p>Số liệu hoạt động chính trong 24 giờ.</p>
      </section>

      <div className="quick-grid">
        <div className="kpi">
          <p className="kpi-label">Người dùng</p>
          <p className="kpi-value">12.4k</p>
          <p className="kpi-trend">+ 124 hôm nay</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Bài viết</p>
          <p className="kpi-value">3.1k</p>
          <p className="kpi-trend">+ 38 hôm nay</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Bình luận</p>
          <p className="kpi-value">48k</p>
          <p className="kpi-trend">+ 612 hôm nay</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Báo cáo chờ</p>
          <p className="kpi-value" style={{ color: '#fca5a5' }}>124</p>
          <p className="kpi-trend" style={{ color: 'var(--muted)' }}>cần xử lý</p>
        </div>
      </div>

      <div className="two-col">
        <ChartBars
          title="Hoạt động 7 ngày"
          data={[
            { label: 'Tin', value: 54 },
            { label: 'Thread', value: 31 },
            { label: 'Live chat', value: 42 },
            { label: 'Cửa hàng', value: 18 },
          ]}
        />
        <div className="surface-card">
          <SectionHeader title="Hệ thống" />
          <div style={{ marginTop: '0.5rem' }}>
            <SignalMeter label="Hàng chờ kiểm duyệt" value={38} />
            <SignalMeter label="Tải pipeline" value={24} />
            <SignalMeter label="Tỷ lệ phản hồi" value={92} hint="thời gian < 2s" />
          </div>
        </div>
      </div>
    </div>
  )
}
