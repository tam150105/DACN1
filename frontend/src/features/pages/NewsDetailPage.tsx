import { Link } from 'react-router-dom'
import { mockComments, mockNews } from '../../shared/data/mock'
import { Badge, Btn, ReactionBar, SectionHeader } from '../../shared/components/Ui'

export function NewsDetailPage() {
  const article = mockNews[0]
  const related = mockNews.slice(1, 3)

  return (
    <div className="page-padding">
      <article className="page-narrow content-shell">
        {/* Header */}
        <header style={{ display: 'grid', gap: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <Link to="/news" className="link-inline" style={{ fontSize: '0.82rem' }}>
              ← Tin tức
            </Link>
            <span style={{ color: 'var(--muted-2)' }}>·</span>
            <Badge tone="warn">{article.game}</Badge>
            <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{article.category}</span>
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
              fontWeight: 800,
              letterSpacing: '-0.025em',
              lineHeight: 1.15,
            }}
          >
            {article.title}
          </h1>
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--muted)' }}>
            <strong style={{ color: 'var(--text)', fontWeight: 600 }}>Esport Desk</strong> · {article.date} · 4 phút đọc
          </p>
        </header>

        {/* Cover */}
        <div
          style={{
            borderRadius: 'var(--r-lg)',
            overflow: 'hidden',
            border: '1px solid var(--line)',
            aspectRatio: '16 / 9',
            backgroundImage: `url(${article.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Body */}
        <div style={{ display: 'grid', gap: '1rem', fontSize: '1rem', lineHeight: 1.75, color: '#d6d9e0' }}>
          <p style={{ margin: 0 }}>{article.excerpt}</p>
          <p style={{ margin: 0 }}>
            Trong tuần thi đấu vừa qua, các đội ưu tiên giao tranh sớm tiếp tục cho thấy hiệu quả khi giành quyền kiểm
            soát mục tiêu mạnh và đặt áp lực lên nửa map đối phương. Chỉ số sát thương trong 10 phút đầu của những đội
            top 4 đều cao hơn mặt bằng chung khoảng 12%.
          </p>
          <blockquote
            style={{
              margin: '0.5rem 0',
              padding: '1rem 1.25rem',
              borderLeft: '3px solid var(--accent)',
              background: 'var(--accent-soft)',
              borderRadius: '0 12px 12px 0',
              fontStyle: 'italic',
              color: 'var(--text)',
              fontSize: '1.02rem',
            }}
          >
            “Đội nào kiểm soát được nhịp giao tranh ở phút thứ 8 đến 14 thường lấy được lợi thế snowball.”
          </blockquote>
          <p style={{ margin: 0 }}>
            Tuy nhiên, không phải mọi đội đều phù hợp với phong cách này. Một vài đội vẫn duy trì lối chơi macro và
            cho thấy hiệu quả ở các trận dài hơi.
          </p>
        </div>

        {/* Reactions */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
            paddingTop: '1rem',
            borderTop: '1px solid var(--line)',
          }}
        >
          <ReactionBar seed={2} />
          <Link to="/news" className="link-inline" style={{ fontSize: '0.85rem' }}>
            Xem thêm tin tức →
          </Link>
        </div>

        {/* Related */}
        <section>
          <SectionHeader title="Bài liên quan" />
          <div style={{ display: 'grid', gap: '0.8rem', marginTop: '0.85rem' }}>
            {related.map((n) => (
              <Link
                key={n.id}
                to="/news/detail"
                style={{
                  display: 'flex',
                  gap: '0.85rem',
                  alignItems: 'center',
                  padding: '0.65rem',
                  borderRadius: 'var(--r)',
                  border: '1px solid var(--line)',
                  background: 'var(--surface)',
                  transition: 'border-color 0.15s ease',
                  color: 'inherit',
                }}
              >
                <div
                  style={{
                    width: '88px',
                    height: '64px',
                    borderRadius: '8px',
                    backgroundImage: `url(${n.image})`,
                    backgroundSize: 'cover',
                    flexShrink: 0,
                  }}
                />
                <div style={{ display: 'grid', gap: '0.25rem' }}>
                  <strong style={{ fontSize: '0.92rem', fontWeight: 600, lineHeight: 1.4 }}>{n.title}</strong>
                  <span className="news-meta">{n.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Comments */}
        <section>
          <SectionHeader title={`Bình luận (${mockComments.length})`} />
          <div className="surface-card" style={{ marginTop: '0.85rem' }}>
            <div className="field">
              <label htmlFor="c-main">Để lại bình luận</label>
              <textarea id="c-main" placeholder="Chia sẻ ý kiến của bạn…" rows={3} />
            </div>
            <div style={{ marginTop: '0.7rem', display: 'flex', justifyContent: 'flex-end' }}>
              <Btn>Đăng</Btn>
            </div>
          </div>

          <div className="comment-thread" style={{ marginTop: '1rem' }}>
            {mockComments.map((c, idx) => (
              <div key={c.id} className="comment-item">
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline', justifyContent: 'space-between' }}>
                  <strong>@{c.user}</strong>
                  <span style={{ fontSize: '0.74rem', color: 'var(--muted-2)' }}>2 giờ trước</span>
                </div>
                <p style={{ margin: '0.35rem 0 0.65rem', color: '#d6d9e0', fontSize: '0.92rem', lineHeight: 1.55 }}>
                  {c.text}
                </p>
                <ReactionBar compact seed={idx + 3} />

                {c.id === 'c1' ? (
                  <div className="comment-item-nested" style={{ marginTop: '0.65rem' }}>
                    <div className="comment-item">
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline', justifyContent: 'space-between' }}>
                        <strong>@Analyst_VN</strong>
                        <span style={{ fontSize: '0.74rem', color: 'var(--muted-2)' }}>1 giờ trước</span>
                      </div>
                      <p style={{ margin: '0.35rem 0 0.65rem', fontSize: '0.9rem', color: '#d6d9e0', lineHeight: 1.5 }}>
                        Đồng ý — jungle path rõ ràng giúp lane an toàn hơn rất nhiều.
                      </p>
                      <ReactionBar compact seed={9} />
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  )
}
