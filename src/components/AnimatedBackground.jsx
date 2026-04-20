function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle at 10% 10%, rgba(45, 228, 210, 0.16) 0%, transparent 35%), radial-gradient(circle at 86% 14%, rgba(242, 191, 116, 0.14) 0%, transparent 33%), radial-gradient(circle at 50% 92%, rgba(91, 125, 194, 0.2) 0%, transparent 45%)',
        }}
      />

      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(121, 255, 224, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(121, 255, 224, 0.08) 1px, transparent 1px)',
          backgroundSize: '70px 70px',
          maskImage:
            'radial-gradient(circle at center, rgba(0, 0, 0, 0.65), transparent 72%)',
        }}
      />

      <div className="bg-blob-a absolute -left-20 top-24 h-72 w-72 rounded-full bg-accent-400/10 blur-3xl" />
      <div className="bg-blob-b absolute right-[-6rem] top-32 h-80 w-80 rounded-full bg-sun-500/14 blur-3xl" />
      <div className="bg-blob-c absolute bottom-[-6rem] left-1/3 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />
    </div>
  )
}

export default AnimatedBackground