import { Link } from 'react-router-dom'
import { mockTrendEntities, mockTrendSeries } from '../../shared/data/mock'
import { AISparkline, AITag, ChartBars, SectionHeader } from '../../shared/components/Ui'

const kindLabel: Record<string, string> = {
  topic: 'Chủ đề',
  team: 'Đội',
  player: 'Tuyển thủ',
  keyword: 'Từ khoá',
}

const kindLink: Record<string, string> = {
  topic: '/news',
  team: '/teams',
  player: '/players',
  keyword: '/search',
}

export function TrendingPage() {
  const [top, ...rest] = mockTrendEntities

  return (
    <div className="page-padding content-shell">
      {/* AI Hero */}
      <section className="ai-hero">
        <div className="ai-hero-grid">
          <div>
            <AITag>AI Predict</AITag>
            <h2>Xu hướng dự đoán bởi AI</h2>
            <p>
              Mô hình tổng hợp tín hiệu tìm kiếm, bình luận và lượt tương tác để dự đoán những chủ đề, đội tuyển và
              tuyển thủ sắp được nhắc đến nhiều nhất.
            </p>
            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', marginTop: '1.1rem' }}>
              <div>
                <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Đang theo dõi
                </p>
                <p
                  style={{
                    margin: '0.25rem 0 0',
                    fontSize: '1.6rem',
                    fontWeight: 800,
                    fontVariantNumeric: 'tabular-nums',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {mockTrendEntities.length}
                </p>
              </div>
              <div>
                <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Cập nhật mỗi
                </p>
                <p
                  style={{
                    margin: '0.25rem 0 0',
                    fontSize: '1.6rem',
                    fontWeight: 800,
                    fontVariantNumeric: 'tabular-nums',
                    letterSpacing: '-0.02em',
                  }}
                >
                  15p
                </p>
              </div>
              <div>
                <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Độ chính xác trung bình
                </p>
                <p
                  style={{
                    margin: '0.25rem 0 0',
                    fontSize: '1.6rem',
                    fontWeight: 800,
                    fontVariantNumeric: 'tabular-nums',
                    letterSpacing: '-0.02em',
                    background: 'linear-gradient(135deg, var(--accent), #8b5cf6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  82%
                </p>
              </div>
            </div>
          </div>

          {/* Featured #1 */}
          <Link
            to={kindLink[top.kind]}
            className="ai-signal-card is-top"
            style={{ color: 'inherit', position: 'relative', zIndex: 1 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
              <div>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.7rem',
                    color: 'var(--muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    fontWeight: 600,
                  }}
                >
                  #1 dự đoán hôm nay
                </p>
                <h3 style={{ margin: '0.4rem 0 0.3rem', fontSize: '1.35rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                  {top.label}
                </h3>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.82rem' }}>
                  {kindLabel[top.kind]} · {top.delta24h}
                </p>
              </div>
              <span className="ai-signal-rank">01</span>
            </div>
            <p style={{ margin: 0, color: '#d6d9e0', fontSize: '0.88rem', lineHeight: 1.55 }}>{top.reason}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.85rem' }}>
              <span className="ai-signal-delta">{top.delta24h}</span>
              <AISparkline values={top.spark} />
            </div>
            <div className="ai-confidence">
              <span style={{ color: 'var(--muted)' }}>AI confidence</span>
              <div className="ai-confidence-bar">
                <div className="ai-confidence-fill" style={{ width: `${top.confidence}%` }} />
              </div>
              <strong style={{ color: 'var(--text)', fontVariantNumeric: 'tabular-nums' }}>{top.confidence}%</strong>
            </div>
          </Link>
        </div>
      </section>

      <div className="two-col">
        <div className="section-stack">
          <SectionHeader
            title="Bảng xếp hạng AI"
            subtitle="Sắp xếp theo điểm tổng hợp"
            action={<AITag>AI</AITag>}
          />
          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {rest.map((e, i) => (
              <Link
                key={e.id}
                to={kindLink[e.kind]}
                className="ai-signal-card"
                style={{ color: 'inherit' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'baseline', minWidth: 0 }}>
                    <span className="ai-signal-rank">{String(i + 2).padStart(2, '0')}</span>
                    <div style={{ minWidth: 0 }}>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, letterSpacing: '-0.01em' }}>{e.label}</h3>
                      <p style={{ margin: '0.25rem 0 0', color: 'var(--muted)', fontSize: '0.8rem' }}>
                        {kindLabel[e.kind]} · {e.commentsPerHour} bình luận/giờ
                      </p>
                      <p
                        style={{
                          margin: '0.45rem 0 0',
                          color: '#cdd1da',
                          fontSize: '0.84rem',
                          lineHeight: 1.5,
                        }}
                      >
                        {e.reason}
                      </p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                    <span className="ai-signal-delta">{e.delta24h}</span>
                    <AISparkline values={e.spark} />
                  </div>
                </div>
                <div className="ai-confidence">
                  <span style={{ color: 'var(--muted)' }}>Confidence</span>
                  <div className="ai-confidence-bar">
                    <div className="ai-confidence-fill" style={{ width: `${e.confidence}%` }} />
                  </div>
                  <strong style={{ color: 'var(--text)', fontVariantNumeric: 'tabular-nums', fontSize: '0.82rem' }}>
                    {e.confidence}%
                  </strong>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <aside className="section-stack">
          <ChartBars title="Tín hiệu 7 ngày" data={mockTrendSeries.map((d) => ({ label: d.day, value: d.score }))} />
          <div className="ai-panel">
            <p className="ai-panel-title">AI gợi ý</p>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: '0.6rem', fontSize: '0.88rem', color: 'var(--text)', lineHeight: 1.5 }}>
              <li>Ưu tiên đăng tin về <strong style={{ color: 'var(--accent-2)' }}>VCS playoff</strong> — đỉnh tương tác trong 6h tới.</li>
              <li>Mời chuyên gia phân tích <strong style={{ color: 'var(--accent-2)' }}>Ashe support</strong> — tốc độ tăng nhanh nhất.</li>
              <li>Theo dõi sát phong độ <strong style={{ color: 'var(--accent-2)' }}>ZeusSlayer</strong> — khả năng MVP cao.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
