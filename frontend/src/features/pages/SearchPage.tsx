import { useMemo } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { mockMatches, mockNews, mockPlayers, mockProducts, mockTeams } from '../../shared/data/mock'
import { Btn, SectionHeader, Tabs } from '../../shared/components/Ui'

export function SearchPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const scope = (params.get('scope') ?? 'all') as 'all' | 'news' | 'matches' | 'teams' | 'players' | 'products'

  const results = useMemo(() => {
    const needle = q.toLowerCase()
    const hit = (s: string) => !needle || s.toLowerCase().includes(needle)
    return {
      news: mockNews.filter((n) => hit(n.title)),
      matches: mockMatches.filter((m) => hit(m.league) || hit(m.teamA.name) || hit(m.teamB.name)),
      teams: mockTeams.filter((t) => hit(t.name)),
      players: mockPlayers.filter((p) => hit(p.nick) || hit(p.team)),
      products: mockProducts.filter((p) => hit(p.name)),
    }
  }, [q])

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const nextQ = String(fd.get('q') ?? '')
    setParams({ q: nextQ, scope })
  }

  const show = (key: keyof typeof results) => scope === 'all' || scope === key
  const totalHits =
    results.news.length +
    results.matches.length +
    results.teams.length +
    results.players.length +
    results.products.length

  return (
    <div className="page-padding content-shell">
      <section className="hero-panel compact">
        <p className="eyebrow">Tìm kiếm</p>
        <h1>{q ? `Kết quả cho "${q}"` : 'Tìm kiếm'}</h1>
        {q ? (
          <p>{totalHits} kết quả</p>
        ) : (
          <p>Tìm tin tức, trận đấu, đội tuyển, tuyển thủ và sản phẩm.</p>
        )}
        <form
          onSubmit={onSubmit}
          style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}
        >
          <input
            name="q"
            defaultValue={q}
            placeholder="Nhập từ khoá…"
            className="tab"
            style={{ flex: '1 1 280px', padding: '0.7rem 0.95rem', fontSize: '0.95rem' }}
          />
          <Btn type="submit">Tìm</Btn>
        </form>
      </section>

      <Tabs
        tabs={[
          { id: 'all', label: 'Tất cả' },
          { id: 'news', label: 'Tin' },
          { id: 'matches', label: 'Trận' },
          { id: 'teams', label: 'Đội' },
          { id: 'players', label: 'Tuyển thủ' },
          { id: 'products', label: 'Sản phẩm' },
        ]}
        active={scope}
        onChange={(id) => setParams({ q: params.get('q') ?? '', scope: id })}
      />

      {show('news') && results.news.length > 0 ? (
        <section>
          <SectionHeader title="Tin" subtitle={`${results.news.length} kết quả`} />
          <div className="news-grid" style={{ marginTop: '0.85rem' }}>
            {results.news.map((n) => (
              <Link key={n.id} to="/news/detail" className="news-card">
                <div className="news-card-img" style={{ backgroundImage: `url(${n.image})` }} />
                <div className="news-card-body">
                  <h4>{n.title}</h4>
                  <span className="news-meta">{n.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {show('matches') && results.matches.length > 0 ? (
        <section>
          <SectionHeader title="Trận" subtitle={`${results.matches.length} kết quả`} />
          <div style={{ display: 'grid', gap: '0.65rem', marginTop: '0.85rem' }}>
            {results.matches.map((m) => (
              <Link key={m.id} to="/matches/detail" className="match-row" style={{ color: 'inherit' }}>
                <span className="match-team">
                  <span className="team-logo">{m.teamA.logo}</span>
                  {m.teamA.name}
                </span>
                <span className="match-mid">
                  <span style={{ fontSize: '0.78rem', color: 'var(--muted-2)' }}>{m.league}</span>
                  <span>
                    {m.teamA.score} : {m.teamB.score}
                  </span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--muted-2)' }}>{m.time}</span>
                </span>
                <span className="match-team">
                  {m.teamB.name}
                  <span className="team-logo">{m.teamB.logo}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {show('teams') && results.teams.length > 0 ? (
        <section>
          <SectionHeader title="Đội" subtitle={`${results.teams.length} kết quả`} />
          <div className="stat-pills" style={{ marginTop: '0.85rem' }}>
            {results.teams.map((t) => (
              <Link key={t.id} to="/teams/detail" className="stat-pill" style={{ color: 'var(--text)' }}>
                {t.name}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {show('players') && results.players.length > 0 ? (
        <section>
          <SectionHeader title="Tuyển thủ" subtitle={`${results.players.length} kết quả`} />
          <ul style={{ margin: '0.85rem 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: '0.6rem' }}>
            {results.players.map((p) => (
              <li key={p.id} style={{ fontSize: '0.92rem' }}>
                <Link className="link-inline" to="/players/detail" style={{ color: 'var(--text)', fontWeight: 600 }}>
                  {p.nick}
                </Link>
                <span style={{ color: 'var(--muted)' }}> · {p.team} · {p.role}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {show('products') && results.products.length > 0 ? (
        <section>
          <SectionHeader title="Sản phẩm" subtitle={`${results.products.length} kết quả`} />
          <div className="product-grid" style={{ marginTop: '0.85rem' }}>
            {results.products.map((p) => (
              <Link key={p.id} to="/store/detail" className="product-card" style={{ color: 'inherit' }}>
                <div className="product-card-img" style={{ backgroundImage: `url(${p.image})` }} />
                <div className="product-card-body">
                  <strong>{p.name}</strong>
                  <span style={{ color: 'var(--accent-2)', fontWeight: 700 }}>{p.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {q && totalHits === 0 ? (
        <div className="surface-card" style={{ textAlign: 'center', padding: '2rem', color: 'var(--muted)' }}>
          Không tìm thấy kết quả nào cho “{q}”.
        </div>
      ) : null}
    </div>
  )
}
