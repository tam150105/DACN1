import { Link } from 'react-router-dom'
import { IMG, mockPlayers } from '../../shared/data/mock'
import { Badge, Btn, ReactionBar, SectionHeader } from '../../shared/components/Ui'

export function MatchDetailPage() {
  const sgbRoster = mockPlayers.map((p) => p.nick)
  const gamRoster = ['Stunt', 'Palette', 'Neo', 'Ace', 'Knight']

  return (
    <div className="page-padding content-shell">
      {/* Header — score-first */}
      <section
        style={{
          position: 'relative',
          borderRadius: 'var(--r-lg)',
          overflow: 'hidden',
          border: '1px solid var(--line)',
          backgroundImage: `url(${IMG.arena})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '220px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgb(7 9 14 / 50%) 0%, rgb(7 9 14 / 92%) 100%)',
          }}
        />
        <div style={{ position: 'relative', padding: '1.5rem 1.75rem', display: 'grid', gap: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <Link to="/matches" className="link-inline" style={{ fontSize: '0.82rem' }}>
              ← Lịch trận
            </Link>
            <span style={{ color: 'var(--muted-2)' }}>·</span>
            <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>VCS Spring 2026 · Bo5</span>
            <Badge tone="live">LIVE · Game 4</Badge>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center',
              gap: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <span style={{ fontSize: '2.4rem' }}>🐃</span>
              <div>
                <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>VN · LoL</p>
                <h2 style={{ margin: '0.2rem 0 0', fontSize: '1.25rem', fontWeight: 700 }}>Saigon Buffalo</h2>
              </div>
            </div>

            <div style={{ textAlign: 'center', fontVariantNumeric: 'tabular-nums' }}>
              <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Tỉ số</p>
              <div style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1 }}>
                2 <span style={{ color: 'var(--muted-2)' }}>:</span> 1
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', justifyContent: 'flex-end', textAlign: 'right' }}>
              <div>
                <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>VN · LoL</p>
                <h2 style={{ margin: '0.2rem 0 0', fontSize: '1.25rem', fontWeight: 700 }}>GAM Esports</h2>
              </div>
              <span style={{ fontSize: '2.4rem' }}>🎮</span>
            </div>
          </div>
        </div>
      </section>

      <div className="two-col">
        <div className="section-stack">
          {/* Roster */}
          <div className="surface-card">
            <SectionHeader title="Đội hình" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginTop: '0.5rem' }}>
              <div>
                <p style={{ margin: '0 0 0.5rem', fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  SGB
                </p>
                <div className="stat-pills">
                  {sgbRoster.map((n) => (
                    <span key={n} className="stat-pill">
                      {n}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p style={{ margin: '0 0 0.5rem', fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  GAM
                </p>
                <div className="stat-pills">
                  {gamRoster.map((n) => (
                    <span key={n} className="stat-pill">
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Map stats */}
          <div className="surface-card">
            <SectionHeader title="Thống kê theo map" />
            <table className="data-table">
              <thead>
                <tr>
                  <th>Map</th>
                  <th>SGB</th>
                  <th>GAM</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Summoner's Rift</td>
                  <td>58%</td>
                  <td>42%</td>
                </tr>
                <tr>
                  <td>Side lane priority</td>
                  <td>62%</td>
                  <td>38%</td>
                </tr>
                <tr>
                  <td>Objective control</td>
                  <td>71%</td>
                  <td>29%</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Discussion */}
          <div className="surface-card">
            <SectionHeader title="Thảo luận trận" />
            <div className="field">
              <textarea placeholder="Bình luận nhanh trong trận…" rows={2} />
            </div>
            <div style={{ marginTop: '0.65rem', display: 'flex', justifyContent: 'flex-end' }}>
              <Btn>Gửi</Btn>
            </div>
            <div className="comment-thread" style={{ marginTop: '1rem' }}>
              <div className="comment-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <strong>@Viewer01</strong>
                  <span style={{ fontSize: '0.74rem', color: 'var(--muted-2)' }}>2 phút</span>
                </div>
                <p style={{ margin: '0.35rem 0 0.55rem', fontSize: '0.9rem', color: '#d6d9e0' }}>
                  Macro Baron của SGB ổn hơn game trước.
                </p>
                <ReactionBar compact seed={1} />
              </div>
            </div>
          </div>
        </div>

        <aside className="section-stack">
          <div className="surface-card">
            <SectionHeader title="Stream trực tiếp" />
            <div className="video-placeholder" style={{ backgroundImage: `url(${IMG.stream})`, marginTop: '0.5rem' }}>
              <span className="video-play">▶</span>
            </div>
            <p style={{ marginTop: '0.65rem', fontSize: '0.78rem', color: 'var(--muted)' }}>
              Mở trên Twitch / YouTube khi có sẵn.
            </p>
          </div>

          <div className="surface-card">
            <SectionHeader title="Lịch tiếp theo" />
            <p style={{ margin: '0.35rem 0 0', fontSize: '0.86rem', color: 'var(--muted)' }}>
              SGB vs GAM · Tuần sau · Bo3
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
