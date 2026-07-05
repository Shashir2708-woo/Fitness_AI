export function NeuralBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.15 }}
      >
        <source
          src="https://videos.pexels.com/video-files/29184317/12601884_1920_1080_30fps.mp4"
          type="video/mp4"
        />
      </video>
      {/* Dark red overlay for theme cohesion */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(127, 29, 29, 0.25), transparent 60%), linear-gradient(180deg, rgba(10, 10, 15, 0.7) 0%, rgba(10, 10, 15, 0.85) 100%)',
        }}
      />
    </div>
  );
}
