import { mockTrendEntities } from '../../shared/data/mock'
import { AISparkline, AITag, ChartBars, SectionHeader } from '../../shared/components/Ui'

export function AdminAnalyticsPage() {
  return (
    <div className="page-padding content-shell">
      <section className="hero-panel compact">
        <p className="eyebrow">Admin · Analytics</p>
        <h1>Phân tích</h1>
        <p>Tổng hợp lưu lượng và các chủ đề được quan tâm.</p>
      </section>

      <div className="quick-grid">
        <div className="kpi">
          <p className="kpi-label">Lưu lượng 7 ngày</p>
          <p className="kpi-value">142k</p>
          <p className="kpi-trend">+ 8% so với tuần trước</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Người dùng mới</p>
          <p className="kpi-value">312</p>
          <p className="kpi-trend">+ 24 hôm nay</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Tốc độ phản hồi</p>
          <p className="kpi-value">1.8s</p>
          <p className="kpi-trend" style={{ color: 'var(--muted)' }}>p95 cho API</p>
        </div>
      </div>

      <div className="two-col">
        <ChartBars
          title="Lưu lượng 7 ngày"
          data={[
            { label: 'T2', value: 42 },
            { label: 'T3', value: 48 },
            { label: 'T4', value: 53 },
            { label: 'T5', value: 61 },
            { label: 'T6', value: 58 },
            { label: 'T7', value: 64 },
            { label: 'CN', value: 72 },
          ]}
        />
        <div className="ai-panel">
          <p className="ai-panel-title">AI dự đoán xu hướng</p>
          <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.5 }}>
            Bảng xếp hạng chủ đề / đội / tuyển thủ có khả năng tăng tương tác trong 24h.
          </p>
          <ol style={{ margin: '0.55rem 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: '0.65rem' }}>
            {mockTrendEntities.slice(0, 4).map((t, i) => (
              <li key={t.id} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <span
                  style={{
                    width: 22,
                    color: 'var(--accent-2)',
                    fontWeight: 800,
                    fontVariantNumeric: 'tabular-nums',
                    fontSize: '0.86rem',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <strong style={{ flex: 1, fontSize: '0.86rem', fontWeight: 600 }}>{t.label}</strong>
                <span className="ai-signal-delta" style={{ fontSize: '0.66rem' }}>
                  {t.delta24h}
                </span>
                <AISparkline values={t.spark} />
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="surface-card">
        <SectionHeader title="Cảnh báo lưu lượng" subtitle="Cần kiểm tra thủ công" action={<AITag>AI</AITag>} />
        <ul style={{ margin: '0.65rem 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: '0.5rem', fontSize: '0.88rem', color: '#d6d9e0' }}>
          <li>· Từ khoá <strong style={{ color: 'var(--accent-2)' }}>“trọng tài”</strong> — lưu lượng tăng đột biến trong 30 phút</li>
          <li>· Thread #4821 — tốc độ phản hồi gấp 4 lần trung bình</li>
        </ul>
      </div>
    </div>
  )
}
