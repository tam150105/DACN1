import { useState } from 'react'
import { Link } from 'react-router-dom'
import { mockCommunityPosts } from '../../shared/data/mock'
import { Btn, ReactionBar, SectionHeader, Tabs } from '../../shared/components/Ui'

export function CommunityPage() {
  const [feed, setFeed] = useState<'hot' | 'new' | 'top'>('hot')

  return (
    <div className="page-padding content-shell">
      <section className="hero-panel compact">
        <p className="eyebrow">Diễn đàn</p>
        <h1>Cộng đồng</h1>
        <p>Thảo luận, dự đoán, phân tích — chia sẻ với người chơi cùng tựa game.</p>
      </section>

      <div className="two-col">
        <div className="section-stack">
          {/* Composer — minimal */}
          <div className="surface-card">
            <SectionHeader title="Tạo bài viết" />
            <div className="field" style={{ marginTop: '0.6rem' }}>
              <input id="title" placeholder="Tiêu đề chủ đề…" />
            </div>
            <div className="field" style={{ marginTop: '0.6rem' }}>
              <textarea id="body" placeholder="Nội dung — mô tả ngắn gọn quan điểm, thêm số liệu nếu có." rows={3} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.7rem' }}>
              <Btn>Đăng bài</Btn>
            </div>
          </div>

          {/* Feed */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
            <Tabs
              tabs={[
                { id: 'hot', label: 'Nổi bật' },
                { id: 'new', label: 'Mới nhất' },
                { id: 'top', label: 'Hàng đầu' },
              ]}
              active={feed}
              onChange={(id) => setFeed(id as typeof feed)}
            />
            <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{mockCommunityPosts.length} bài</span>
          </div>

          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {mockCommunityPosts.map((p) => (
              <article key={p.id} className="surface-card" style={{ padding: '1rem 1.15rem' }}>
                <Link to="/community/post" style={{ color: 'inherit', display: 'block' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '-0.01em' }}>{p.title}</strong>
                    <span style={{ fontSize: '0.76rem', color: 'var(--muted-2)', flexShrink: 0 }}>@{p.author}</span>
                  </div>
                  <p style={{ margin: '0.5rem 0 0.75rem', color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {p.excerpt}
                  </p>
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                    {p.tags.map((t) => (
                      <span key={t} className="stat-pill">
                        #{t}
                      </span>
                    ))}
                  </div>
                </Link>
                <div
                  style={{
                    marginTop: '0.85rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--line)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <ReactionBar compact seed={parseInt(p.id.replace(/\D/g, ''), 10) || 1} />
                  <span style={{ fontSize: '0.78rem', color: 'var(--muted-2)' }}>
                    {p.replies} bình luận · {p.votes} vote
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="section-stack">
          <div className="ai-panel">
            <p className="ai-panel-title">Đang được nhắc</p>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: '0.5rem' }}>
              {['VCS playoff meta', 'Ashe support pocket', 'Paper Rex draft', 'CS2 transfer window'].map((t) => (
                <li key={t} style={{ fontSize: '0.85rem', color: 'var(--text)', fontWeight: 500 }}>
                  · {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card">
            <SectionHeader title="Top thành viên" subtitle="Tuần này" />
            <ol style={{ margin: '0.5rem 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: '0.6rem' }}>
              {[
                { name: 'FanZone_VN', score: '12.4k' },
                { name: 'StatsNerd', score: '9.1k' },
                { name: 'RiverMain', score: '8.6k' },
                { name: 'Analyst_VN', score: '6.2k' },
              ].map((m, i) => (
                <li
                  key={m.name}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.86rem',
                  }}
                >
                  <span style={{ display: 'flex', gap: '0.6rem', alignItems: 'baseline' }}>
                    <span style={{ color: 'var(--muted-2)', fontWeight: 700, width: '20px', fontVariantNumeric: 'tabular-nums' }}>
                      #{i + 1}
                    </span>
                    <strong style={{ fontWeight: 600 }}>@{m.name}</strong>
                  </span>
                  <span style={{ color: 'var(--muted)', fontVariantNumeric: 'tabular-nums', fontSize: '0.82rem' }}>{m.score}</span>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  )
}
