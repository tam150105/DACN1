import { useState } from 'react'
import { Link } from 'react-router-dom'
import { mockNews, mockTrendEntities } from '../../shared/data/mock'
import { AISparkline, AITag, Badge, SectionHeader, Tabs } from '../../shared/components/Ui'

const games = ['Tất cả', 'LoL', 'Valorant', 'CS2', 'MLBB']

const cats = [
  { id: 'all', label: 'Tất cả' },
  { id: 'news', label: 'Tin tức' },
  { id: 'transfer', label: 'Chuyển nhượng' },
  { id: 'tournament', label: 'Giải đấu' },
  { id: 'guide', label: 'Bài phân tích' },
]

const tabToCategory: Record<string, string> = {
  news: 'Esport News',
  transfer: 'Transfers',
  tournament: 'Tournament',
  guide: 'Guides',
}

export function NewsPage() {
  const [game, setGame] = useState<string>('Tất cả')
  const [cat, setCat] = useState<string>('all')

  const filteredByGame = game === 'Tất cả' ? mockNews : mockNews.filter((n) => n.game === game)
  const filtered =
    cat === 'all' ? filteredByGame : filteredByGame.filter((n) => n.category === tabToCategory[cat])
  const pool = filtered.length > 0 ? filtered : filteredByGame
  const [featured, ...rest] = pool

  return (
    <div className="page-padding content-shell">
      <section className="hero-panel compact">
        <p className="eyebrow">Newsroom</p>
        <h1>Tin tức Esports</h1>
        <p>Cập nhật giải đấu, chuyển nhượng và phân tích chuyên môn từ các tựa game lớn.</p>
      </section>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <Tabs tabs={cats} active={cat} onChange={setCat} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          {games.map((g) => (
            <button
              key={g}
              type="button"
              className={`tab ${game === g ? 'tab-active' : ''}`}
              onClick={() => setGame(g)}
              style={{
                background: game === g ? 'var(--accent-soft)' : 'rgb(255 255 255 / 3%)',
                border: '1px solid var(--line)',
                borderRadius: '999px',
              }}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="two-col">
        <div className="section-stack">
          {featured ? (
            <Link to="/news/detail" className="news-feature" style={{ color: 'inherit' }}>
              <div className="news-feature-img" style={{ backgroundImage: `url(${featured.image})` }} />
              <div className="news-feature-body">
                <Badge tone="warn">{featured.game}</Badge>
                <h3>{featured.title}</h3>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                  {featured.excerpt}
                </p>
                <p className="news-meta">{featured.date} · {featured.category}</p>
              </div>
            </Link>
          ) : null}

          <div className="news-grid">
            {rest.map((n) => (
              <Link key={n.id} to="/news/detail" className="news-card">
                <div className="news-card-img" style={{ backgroundImage: `url(${n.image})` }} />
                <div className="news-card-body">
                  <Badge tone="default">{n.game}</Badge>
                  <h4>{n.title}</h4>
                  <span className="news-meta">{n.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <aside className="section-stack">
          <div className="surface-card">
            <SectionHeader title="Đọc nhiều" subtitle="24 giờ qua" />
            <ol style={{ margin: 0, padding: 0, display: 'grid', gap: '0.7rem', listStyle: 'none', counterReset: 'rank' }}>
              {mockNews.map((n, i) => (
                <li
                  key={n.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '24px 1fr',
                    gap: '0.65rem',
                    alignItems: 'baseline',
                  }}
                >
                  <span style={{ color: 'var(--muted-2)', fontWeight: 700, fontSize: '0.95rem', fontVariantNumeric: 'tabular-nums' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <Link to="/news/detail" style={{ color: 'var(--text)', fontSize: '0.86rem', lineHeight: 1.45, fontWeight: 500 }}>
                    {n.title}
                  </Link>
                </li>
              ))}
            </ol>
          </div>

          <div className="ai-panel">
            <p className="ai-panel-title">AI dự đoán nóng</p>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.5 }}>
              Chủ đề có khả năng được nhắc đến nhiều trong 24h tới.
            </p>
            <ul style={{ margin: '0.4rem 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: '0.7rem' }}>
              {mockTrendEntities.slice(0, 3).map((t, i) => (
                <li key={t.id} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                  <span
                    style={{
                      fontSize: '0.92rem',
                      fontWeight: 800,
                      color: 'var(--accent-2)',
                      fontVariantNumeric: 'tabular-nums',
                      width: 22,
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <Link to="/trending" style={{ flex: 1, color: 'var(--text)', fontWeight: 600, fontSize: '0.86rem' }}>
                    {t.label}
                  </Link>
                  <AISparkline values={t.spark} />
                </li>
              ))}
            </ul>
            <Link to="/trending" className="link-inline" style={{ fontSize: '0.78rem', marginTop: '0.5rem' }}>
              Xem tất cả →
            </Link>
          </div>

          <div className="surface-card">
            <SectionHeader title="Chủ đề" action={<AITag>AI</AITag>} />
            <div className="stat-pills">
              {['#VCS', '#ValorantMasters', '#Transfer', '#Patch', '#CS2'].map((t) => (
                <span key={t} className="stat-pill">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
