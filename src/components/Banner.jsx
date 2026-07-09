export default function Banner() {
  return (
    <section
      style={{
        backgroundColor: 'var(--color-primary)',
        color: 'var(--color-on-primary)',
        padding: 'var(--space-3xl)',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontSize: '15px',
          fontWeight: 500,
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          margin: '0 0 var(--space-md)',
          color: 'var(--color-mute-soft)',
        }}
      >
        Welcome
      </p>
      <h1
        style={{
          fontSize: '56px',
          fontWeight: 600,
          lineHeight: '58.24px',
          margin: 0,
        }}
      >
        hello, claude!
      </h1>
    </section>
  )
}
