import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { mockMatches, mockPlayers, mockTeams, mockTrendEntities } from '../../shared/data/mock'
import { AISparkline, AITag, Badge, SectionHeader, Tabs } from '../../shared/components/Ui'

export function MatchesPage() {
  const [scope, setScope] = useState<'all' | 'live' | 'upcoming' | 'finished'>('all')

  const list = useMemo(() => {
    if (scope === 'all') return mockMatches
    return mockMatches.filter((m) => m.status === scope)
  }, [scope])

  return (
    <div className="page-padding content-shell">
      <section className="hero-panel compact">
        <p className="eyebrow">Lịch thi đấu</p>
        <h1>Trận đấu</h1>
        <p>Theo dõi các trận đang diễn ra, sắp tới và đã kết thúc.</p>
      </section>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <Tabs
          tabs={[
            { id: 'all', label: 'Tất cả' },
            { id: 'live', label: 'Trực tiếp' },
            { id: 'upcoming', label: 'Sắp đấu' },
            { id: 'finished', label: 'Đã kết thúc' },
          ]}
          active={scope}
          onChange={(id) => setScope(id as typeof scope)}
        />
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <select className="tab" defaultValue="all-games">
            <option value="all-games">Tất cả game</option>
            <option>LoL</option>
            <option>Valorant</option>
            <option>CS2</option>
          </select>
          <select className="tab" defaultValue="all-regions">
            <option value="all-regions">Tất cả khu vực</option>
            <option>VN</option>
            <option>APAC</option>
            <option>EU</option>
          </select>
        </div>
      </div>

      <div className="two-col">
        <div className="section-stack">
          <SectionHeader title="Theo giải" subtitle={`${list.length} trận`} />
          <div style={{ display: 'grid', gap: '0.65rem' }}>
            {list.map((m) => (
              <Link key={m.id} to="/matches/detail" className="match-row" style={{ color: 'inherit' }}>
                <div className="match-team">
                  <span className="team-logo">{m.teamA.logo}</span>
                  {m.teamA.name}
                </div>
                <div className="match-mid">
                  {m.status === 'live' ? (
                    <Badge tone="live">LIVE</Badge>
                  ) : m.status === 'upcoming' ? (
                    <Badge tone="warn">Sắp đấu</Badge>
                  ) : (
                    <Badge tone="default">Kết thúc</Badge>
                  )}
                  <div>
                    {m.teamA.score} : {m.teamB.score}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted-2)' }}>{m.league}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted-2)' }}>{m.time}</div>
                </div>
                <div className="match-team">
                  {m.teamB.name}
                  <span className="team-logo">{m.teamB.logo}</span>
                </div>
              </Link>
            ))}
            {list.length === 0 ? (
              <div className="surface-card" style={{ textAlign: 'center', color: 'var(--muted)', padding: '2rem' }}>
                Chưa có trận nào trong nhóm này.
              </div>
            ) : null}
          </div>
        </div>

        <aside className="section-stack">
          <div className="ai-panel">
            <p className="ai-panel-title">AI nhắc bạn</p>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.5 }}>
              Đội & tuyển thủ đang được dự đoán nóng — đáng theo dõi trận hôm nay.
            </p>
            <ul style={{ margin: '0.4rem 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: '0.6rem' }}>
              {mockTrendEntities
                .filter((e) => e.kind === 'team' || e.kind === 'player')
                .slice(0, 3)
                .map((e) => (
                  <li key={e.id} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                    <strong style={{ flex: 1, fontSize: '0.86rem', fontWeight: 600 }}>{e.label}</strong>
                    <span className="ai-signal-delta" style={{ fontSize: '0.66rem' }}>{e.delta24h}</span>
                    <AISparkline values={e.spark} />
                  </li>
                ))}
            </ul>
          </div>

          <div className="surface-card">
            <SectionHeader title="Đội xếp hạng" action={<AITag>Đề xuất</AITag>} />
            <ol style={{ margin: 0, padding: 0, display: 'grid', gap: '0.6rem', listStyle: 'none' }}>
              {mockTeams.map((t) => (
                <li
                  key={t.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.86rem',
                  }}
                >
                  <span style={{ display: 'flex', gap: '0.6rem', alignItems: 'baseline' }}>
                    <span style={{ color: 'var(--muted-2)', fontWeight: 700, width: '20px', fontVariantNumeric: 'tabular-nums' }}>
                      #{t.rank}
                    </span>
                    <Link to="/teams/detail" className="link-inline" style={{ color: 'var(--text)' }}>
                      {t.name}
                    </Link>
                  </span>
                  <span style={{ fontSize: '0.76rem', color: 'var(--muted-2)' }}>{t.region}</span>
                </li>
              ))}
            </ol>
            <Link to="/teams" className="link-inline" style={{ marginTop: '0.85rem', display: 'inline-block', fontSize: '0.84rem' }}>
              Xem tất cả đội →
            </Link>
          </div>

          <div className="surface-card">
            <SectionHeader title="Tuyển thủ nổi bật" />
            <ol style={{ margin: 0, padding: 0, display: 'grid', gap: '0.6rem', listStyle: 'none' }}>
              {mockPlayers.map((p) => (
                <li key={p.id} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                  <div className="avatar-circle" style={{ width: '32px', height: '32px', backgroundImage: `url(${p.avatar})` }} />
                  <div style={{ display: 'grid', gap: '0.1rem' }}>
                    <Link to="/players/detail" className="link-inline" style={{ color: 'var(--text)', fontSize: '0.86rem', fontWeight: 600 }}>
                      {p.nick}
                    </Link>
                    <span style={{ fontSize: '0.74rem', color: 'var(--muted-2)' }}>
                      {p.team} · {p.role}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  )
}
