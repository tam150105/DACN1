import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Btn, SectionHeader, Tabs } from '../../shared/components/Ui'

type NotifType = 'all' | 'match' | 'community' | 'order' | 'system'

const items: {
  id: string
  type: Exclude<NotifType, 'all'>
  title: string
  body: string
  when: string
  link: string
  unread?: boolean
}[] = [
  {
    id: 'n1',
    type: 'match',
    title: 'SGB vs GAM bắt đầu trong 30 phút',
    body: 'Trận playoff Bo5 đáng chú ý — bạn đã đặt nhắc.',
    when: '5 phút trước',
    link: '/matches/detail',
    unread: true,
  },
  {
    id: 'n2',
    type: 'community',
    title: '@Analyst_VN trả lời bài của bạn',
    body: '"Đồng ý — jungle path rõ ràng giúp lane an toàn hơn."',
    when: '1 giờ trước',
    link: '/community/post',
    unread: true,
  },
  {
    id: 'n3',
    type: 'order',
    title: 'Đơn EN-20260428 đang được giao',
    body: 'Dự kiến giao trong 2 ngày tới.',
    when: '3 giờ trước',
    link: '/profile/orders',
  },
  {
    id: 'n4',
    type: 'system',
    title: 'Cập nhật chính sách cộng đồng',
    body: 'Vui lòng đọc lại nội quy mới được ban hành.',
    when: '1 ngày trước',
    link: '/',
  },
]

const typeLabel: Record<Exclude<NotifType, 'all'>, string> = {
  match: 'Trận đấu',
  community: 'Cộng đồng',
  order: 'Đơn hàng',
  system: 'Hệ thống',
}

export function NotificationsPage() {
  const [tab, setTab] = useState<NotifType>('all')
  const filtered = tab === 'all' ? items : items.filter((i) => i.type === tab)
  const unreadCount = items.filter((i) => i.unread).length

  return (
    <div className="page-padding content-shell">
      <section className="hero-panel compact">
        <p className="eyebrow">Thông báo</p>
        <h1>Trung tâm thông báo</h1>
        <p>{unreadCount > 0 ? `${unreadCount} chưa đọc` : 'Không có thông báo mới.'}</p>
      </section>

      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
        <Tabs
          tabs={[
            { id: 'all', label: 'Tất cả' },
            { id: 'match', label: 'Trận' },
            { id: 'community', label: 'Cộng đồng' },
            { id: 'order', label: 'Đơn hàng' },
            { id: 'system', label: 'Hệ thống' },
          ]}
          active={tab}
          onChange={(id) => setTab(id as NotifType)}
        />
        <Btn variant="ghost">Đánh dấu đã đọc</Btn>
      </div>

      <SectionHeader title="Gần đây" />
      <div style={{ display: 'grid', gap: '0.65rem' }}>
        {filtered.map((it) => (
          <Link
            key={it.id}
            to={it.link}
            className="surface-card"
            style={{
              color: 'inherit',
              display: 'grid',
              gap: '0.4rem',
              borderColor: it.unread ? 'var(--accent-line)' : 'var(--line)',
              background: it.unread
                ? 'linear-gradient(180deg, var(--accent-soft), transparent 90%), var(--surface)'
                : 'var(--surface)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.6rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                {it.unread ? (
                  <span
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      background: 'var(--accent-2)',
                      boxShadow: '0 0 8px var(--accent)',
                    }}
                  />
                ) : null}
                <strong style={{ fontWeight: 600, fontSize: '0.94rem' }}>{it.title}</strong>
              </div>
              <span style={{ color: 'var(--muted-2)', fontSize: '0.74rem' }}>
                {typeLabel[it.type]} · {it.when}
              </span>
            </div>
            <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.86rem', lineHeight: 1.5 }}>{it.body}</p>
          </Link>
        ))}
        {filtered.length === 0 ? (
          <div className="surface-card" style={{ textAlign: 'center', color: 'var(--muted)', padding: '2rem' }}>
            Chưa có thông báo trong nhóm này.
          </div>
        ) : null}
      </div>
    </div>
  )
}
