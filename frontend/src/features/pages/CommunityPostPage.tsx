import { Link } from 'react-router-dom'
import { mockComments } from '../../shared/data/mock'
import { Btn, ReactionBar, SectionHeader } from '../../shared/components/Ui'

export function CommunityPostPage() {
  return (
    <div className="page-padding">
      <div className="page-narrow content-shell">
        {/* Header */}
        <header style={{ display: 'grid', gap: '0.75rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center', fontSize: '0.82rem' }}>
            <Link to="/community" className="link-inline">
              ← Cộng đồng
            </Link>
            <span style={{ color: 'var(--muted-2)' }}>·</span>
            <span className="stat-pill">#LoL</span>
            <span className="stat-pill">#VCS</span>
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: 'clamp(1.45rem, 2.6vw, 1.95rem)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
            }}
          >
            Bo5 SGB vs GAM — Ashe support có khả thi ở meta hiện tại?
          </h1>
          <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', fontSize: '0.82rem', color: 'var(--muted)' }}>
            <strong style={{ color: 'var(--text)', fontWeight: 600 }}>@FanZone_VN</strong>
            <span>·</span>
            <span>2 giờ trước</span>
          </div>
        </header>

        {/* Body */}
        <div
          style={{
            display: 'grid',
            gap: '1rem',
            color: '#d6d9e0',
            lineHeight: 1.75,
            fontSize: '1rem',
          }}
        >
          <p style={{ margin: 0 }}>
            Mình thấy Ashe support kết hợp với hyper-carry đang được thử nghiệm nhiều hơn trong scrim của các đội khu
            vực. Câu hỏi đặt ra là cấu hình này có sống được trong stage Bo5 với khả năng đối thủ ban-pick mạnh tay
            không?
          </p>
          <p style={{ margin: 0 }}>
            Một vài quan sát: tốc độ wave clear vẫn ổn, tầm late-game lớn, và Hawkshot cho lợi thế thị giác. Tuy nhiên,
            early-game khá yếu nếu enemy có engage support.
          </p>
        </div>

        {/* Reactions */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
            paddingTop: '1rem',
            borderTop: '1px solid var(--line)',
          }}
        >
          <ReactionBar seed={5} />
          <button
            type="button"
            style={{
              border: 'none',
              background: 'transparent',
              color: 'var(--muted)',
              fontSize: '0.78rem',
              cursor: 'pointer',
            }}
          >
            Báo cáo vi phạm
          </button>
        </div>

        {/* Comments */}
        <section>
          <SectionHeader title={`Bình luận (${mockComments.length})`} />
          <div className="surface-card" style={{ marginTop: '0.85rem' }}>
            <div className="field">
              <label htmlFor="reply">Trả lời</label>
              <textarea id="reply" placeholder="Viết phản hồi…" rows={3} />
            </div>
            <div style={{ marginTop: '0.7rem', display: 'flex', justifyContent: 'flex-end' }}>
              <Btn>Gửi</Btn>
            </div>
          </div>

          <div className="comment-thread" style={{ marginTop: '1rem' }}>
            {mockComments.map((c, idx) => (
              <div key={c.id} className="comment-item">
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline', justifyContent: 'space-between' }}>
                  <strong>@{c.user}</strong>
                  <span style={{ fontSize: '0.74rem', color: 'var(--muted-2)' }}>{idx + 1} giờ trước</span>
                </div>
                <p style={{ margin: '0.35rem 0 0.65rem', color: '#d6d9e0', fontSize: '0.92rem', lineHeight: 1.55 }}>
                  {c.text}
                </p>
                <ReactionBar compact seed={idx + 6} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
