export default function Profile() {
  return (
    <section
      style={{
        padding: 'var(--space-3xl)',
        backgroundColor: 'var(--color-canvas)',
        borderTop: '1px solid var(--color-hairline)',
      }}
    >
      <div
        style={{
          maxWidth: '480px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-xl)',
          border: '1px solid var(--color-hairline)',
          borderRadius: 'var(--radius-md)',
          padding: 'var(--space-2xl)',
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'var(--accent-blue)',
            color: 'var(--color-on-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            fontWeight: 500,
            flexShrink: 0,
          }}
        >
          홍
        </div>
        <div>
          <p
            style={{
              fontSize: '20px',
              fontWeight: 500,
              lineHeight: '28px',
              margin: '0 0 var(--space-xs)',
              color: 'var(--color-ink)',
            }}
          >
            홍길동
          </p>
          <p
            style={{
              fontSize: '14px',
              lineHeight: '22.4px',
              margin: '0 0 var(--space-xxs)',
              color: 'var(--color-body-mid)',
            }}
          >
            010-1234-5678
          </p>
          <p
            style={{
              fontSize: '14px',
              lineHeight: '22.4px',
              margin: 0,
              color: 'var(--color-body-mid)',
            }}
          >
            abcd@abcd.com
          </p>
        </div>
      </div>
    </section>
  )
}
