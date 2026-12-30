import Image from 'next/image'

export function Founder() {
  return (
    <section>
      <div data-s="0.9" style={{ height: 'clamp(340px, 46vw, 640px)' }}>
        <div className="lente" style={{ height: '100%', overflow: 'hidden' }}>
          <Image
            className="foto"
            src="/media/img/patricia-leal-rfn.jpg"
            alt="Patricia Leal en una reunión de trabajo frente a una tableta"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 35%', display: 'block' }}
            width={1500}
            height={1000}
            sizes="100vw"
          />
        </div>
      </div>
      <div
        style={{
          maxWidth: 1296,
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: 'clamp(44px, 5vw, 72px) clamp(20px, 4vw, 40px) clamp(72px, 9vw, 130px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '28px 72px',
          alignItems: 'flex-end',
        }}
      >
        <blockquote
          data-in="1"
          style={{
            margin: 0,
            flex: '2 1 520px',
            fontWeight: 500,
            fontSize: 'clamp(30px, 3.8vw, 52px)',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            textWrap: 'balance',
          }}
        >
          “Trabajamos incansablemente para brindarte la tranquilidad que buscas.”
        </blockquote>
        <p data-in="1" style={{ margin: 0, flex: '1 1 260px', fontSize: 19 }}>
          <strong style={{ fontWeight: 600 }}>Patricia Leal</strong>
          <br />
          Directora Fundadora
          <br />
          <span style={{ color: 'var(--color-text-muted)' }}>Más de 30 años de experiencia</span>
        </p>
      </div>
    </section>
  )
}
