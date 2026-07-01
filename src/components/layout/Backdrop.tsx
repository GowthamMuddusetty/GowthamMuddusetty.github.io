export default function Backdrop() {
  return (
    <>
      <div
        className="fixed inset-0 -z-10 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(circle at 70% 15%, #000, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(circle at 70% 15%, #000, transparent 75%)',
        }}
      />
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute w-[560px] h-[560px] rounded-full blur-[110px] opacity-40 bg-indigo -top-40 -left-24 animate-drift1" style={{ mixBlendMode: 'screen' }} />
        <div className="absolute w-[460px] h-[460px] rounded-full blur-[110px] opacity-40 bg-cyan top-1/4 -right-28 animate-drift2" style={{ mixBlendMode: 'screen' }} />
        <div className="absolute w-[420px] h-[420px] rounded-full blur-[110px] opacity-30 -bottom-28 left-1/3 animate-drift3" style={{ background: '#4338ca', mixBlendMode: 'screen' }} />
      </div>
    </>
  )
}
