export const AnimatedBackground = () => {
  return (
    <div
      aria-hidden
      suppressHydrationWarning
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full overflow-hidden bg-background"
    >
      {/* Drafting grid that fades out towards the page edges */}
      <div className="blueprint-grid absolute inset-0" />

      {/* Two very low-opacity light sources: signal blue and amber */}
      <div className="blueprint-glow absolute inset-0" />

      {/* Hairline at the very top, like a ruler edge */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />
    </div>
  );
};
