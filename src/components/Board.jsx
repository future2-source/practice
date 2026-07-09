const POSTS = [
  { id: 4, title: '공지사항: 게시판 오픈 안내', author: '관리자', date: '2026-07-09' },
  { id: 3, title: 'React + Vite 프로젝트 셋업 후기', author: '홍길동', date: '2026-07-08' },
  { id: 2, title: '디자인 시스템 적용 관련 질문', author: '김철수', date: '2026-07-07' },
  { id: 1, title: '첫 게시글입니다', author: '이영희', date: '2026-07-05' },
]

export default function Board() {
  return (
    <section
      style={{
        flex: 1,
        padding: 'var(--space-3xl)',
        backgroundColor: 'var(--color-canvas)',
      }}
    >
      <div
        style={{
          maxWidth: '960px',
          margin: '0 auto',
          border: '1px solid var(--color-hairline)',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 'var(--space-lg) var(--space-2xl)',
            borderBottom: '1px solid var(--color-hairline)',
          }}
        >
          <h2
            style={{
              fontSize: '24px',
              fontWeight: 500,
              lineHeight: '31.2px',
              margin: 0,
              color: 'var(--color-ink)',
            }}
          >
            게시판
          </h2>
          <button
            style={{
              backgroundColor: 'var(--color-primary)',
              color: 'var(--color-on-primary)',
              fontSize: '16px',
              fontWeight: 500,
              letterSpacing: '-0.16px',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              padding: 'var(--space-md) var(--space-xl)',
              cursor: 'pointer',
            }}
          >
            글쓰기
          </button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--color-canvas)' }}>
              {['번호', '제목', '작성자', '작성일'].map((label) => (
                <th
                  key={label}
                  style={{
                    textAlign: 'left',
                    fontSize: '12.8px',
                    fontWeight: 550,
                    letterSpacing: '0.6px',
                    textTransform: 'uppercase',
                    color: 'var(--color-body-mid)',
                    padding: 'var(--space-md) var(--space-lg)',
                    borderBottom: '1px solid var(--color-hairline)',
                  }}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {POSTS.map((post) => (
              <tr key={post.id}>
                <td
                  style={{
                    fontSize: '14px',
                    color: 'var(--color-mute)',
                    padding: 'var(--space-md) var(--space-lg)',
                    borderBottom: '1px solid var(--color-hairline)',
                  }}
                >
                  {post.id}
                </td>
                <td
                  style={{
                    fontSize: '14px',
                    color: 'var(--color-ink)',
                    padding: 'var(--space-md) var(--space-lg)',
                    borderBottom: '1px solid var(--color-hairline)',
                  }}
                >
                  {post.title}
                </td>
                <td
                  style={{
                    fontSize: '14px',
                    color: 'var(--color-body)',
                    padding: 'var(--space-md) var(--space-lg)',
                    borderBottom: '1px solid var(--color-hairline)',
                  }}
                >
                  {post.author}
                </td>
                <td
                  style={{
                    fontSize: '14px',
                    color: 'var(--color-mute)',
                    padding: 'var(--space-md) var(--space-lg)',
                    borderBottom: '1px solid var(--color-hairline)',
                  }}
                >
                  {post.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
