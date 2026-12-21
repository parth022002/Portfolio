import React, { Component, Suspense, lazy, useEffect, useState } from 'react';

const LazyOrbitalSphere = lazy(() =>
  import('@designcodeio/threeui/components/OrbitalSphereBackground').then((m) => ({
    default: m.OrbitalSphereBackground,
  }))
);

const LazyRibbonField = lazy(() =>
  import('@designcodeio/threeui/components/RibbonFieldBackground').then((m) => ({
    default: m.RibbonFieldBackground,
  }))
);

const LazyStreamConvergence = lazy(() =>
  import('@designcodeio/threeui/components/StreamConvergenceBackground').then((m) => ({
    default: m.StreamConvergenceBackground,
  }))
);

const LazyEnergyOrb = lazy(() =>
  import('@designcodeio/threeui/components/GlobeCollection').then((m) => ({
    default: m.GlobeCollection,
  }))
);

class WebGLGuardBoundary extends Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback?: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

function useWebGLReady(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (gl) {
        setReady(true);
      }
    } catch {
      setReady(false);
    }
  }, []);

  return ready;
}

export const ThreeUIOrbitalBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ready = useWebGLReady();
  if (!ready) return null;

  return (
    <WebGLGuardBoundary>
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 75% at 68% 48%, rgba(0,0,0,0.95) 25%, rgba(0,0,0,0.45) 62%, transparent 92%)',
          maskImage:
            'radial-gradient(ellipse 75% 75% at 68% 48%, rgba(0,0,0,0.95) 25%, rgba(0,0,0,0.45) 62%, transparent 92%)',
        }}
      >
        <Suspense fallback={null}>
          <LazyOrbitalSphere
            speed={0.85}
            particleSize={0.017}
            particleOpacity={0.78}
            orbitOpacity={0.32}
            haloOpacity={0.28}
            scale={1.08}
            hue={-30}
            className="w-full h-full"
          />
        </Suspense>
      </div>
    </WebGLGuardBoundary>
  );
};

export const ThreeUIRibbonBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ready = useWebGLReady();
  if (!ready) return null;

  return (
    <WebGLGuardBoundary>
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(0,0,0,0.9) 20%, rgba(0,0,0,0.35) 65%, transparent 95%)',
          maskImage:
            'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(0,0,0,0.9) 20%, rgba(0,0,0,0.35) 65%, transparent 95%)',
        }}
      >
        <Suspense fallback={null}>
          <LazyRibbonField
            speed={0.7}
            pointerAmount={0.85}
            opacity={0.42}
            hue={-20}
            saturation={1.15}
            brightness={0.95}
            className="w-full h-full"
          />
        </Suspense>
      </div>
    </WebGLGuardBoundary>
  );
};

export const ThreeUIStreamBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ready = useWebGLReady();
  if (!ready) return null;

  return (
    <WebGLGuardBoundary>
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 72% 72% at 35% 50%, rgba(0,0,0,0.9) 20%, rgba(0,0,0,0.35) 65%, transparent 95%)',
          maskImage:
            'radial-gradient(ellipse 72% 72% at 35% 50%, rgba(0,0,0,0.9) 20%, rgba(0,0,0,0.35) 65%, transparent 95%)',
        }}
      >
        <Suspense fallback={null}>
          <LazyStreamConvergence
            speed={0.75}
            fidelity={0.55}
            opacity={0.35}
            hue={15}
            saturation={1.1}
            brightness={0.9}
            className="w-full h-full"
          />
        </Suspense>
      </div>
    </WebGLGuardBoundary>
  );
};

export const ThreeUIEnergyOrbCore: React.FC<{
  className?: string;
  hue?: number;
  speed?: number;
  scale?: number;
  opacity?: number;
}> = ({ className = '', hue = 195, speed = 1.05, scale = 1.15, opacity = 0.85 }) => {
  const ready = useWebGLReady();
  if (!ready) return null;

  return (
    <WebGLGuardBoundary>
      <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
        <Suspense fallback={null}>
          <LazyEnergyOrb
            speed={speed}
            scale={scale}
            hue={hue}
            saturation={1.15}
            glow={1.1}
            smokeStrength={0.85}
            starDensity={0.7}
            opacity={opacity}
            className="w-full h-full"
          />
        </Suspense>
      </div>
    </WebGLGuardBoundary>
  );
};
