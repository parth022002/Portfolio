/**
 * Animated Round Browser Tab Favicon Engine
 * Renders a circular portrait with a continuously orbiting iridescent aura arc
 * and pulsing emerald live status dot into <link rel="icon">.
 */
export function startAnimatedFavicon(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const portrait = new Image();
  portrait.crossOrigin = 'anonymous';
  portrait.src = '/parth-profile.jpg';

  let angle = 0;
  let pulsePhase = 0;
  let intervalId: number | null = null;
  let imageReady = false;

  portrait.onload = () => {
    imageReady = true;
  };

  const getIconLink = (): HTMLLinkElement => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/png"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/png';
      document.head.appendChild(link);
    }
    return link;
  };

  const renderFrame = () => {
    if (document.hidden || !imageReady) return;

    angle = (angle + 0.16) % (Math.PI * 2);
    pulsePhase = (pulsePhase + 0.22) % (Math.PI * 2);

    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;
    const imgRadius = size / 2 - 5;

    // 1. Dark circular base
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, imgRadius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // Crop top-center square portrait
    const s = Math.min(portrait.width, portrait.height);
    const sx = (portrait.width - s) / 2;
    const sy = Math.max(0, (portrait.height - s) * 0.12);
    ctx.drawImage(portrait, sx, sy, s, s, 5, 5, imgRadius * 2, imgRadius * 2);
    ctx.restore();

    // 2. Subtle dark ring separator
    ctx.beginPath();
    ctx.arc(cx, cy, imgRadius + 0.5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(7, 9, 14, 0.9)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 3. Rotating chromatic gradient arc
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#38BDF8');
    grad.addColorStop(0.5, '#818CF8');
    grad.addColorStop(1, '#34D399');

    ctx.beginPath();
    ctx.arc(cx, cy, size / 2 - 2.5, angle, angle + Math.PI * 1.45);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.stroke();

    // 4. Secondary opposite glowing comet highlight
    ctx.beginPath();
    ctx.arc(cx, cy, size / 2 - 2.5, angle + Math.PI * 1.65, angle + Math.PI * 1.88);
    ctx.strokeStyle = 'rgba(244, 114, 182, 0.9)';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.stroke();

    // 5. Pulsing emerald live dot on bottom-right rim
    const dotScale = 0.85 + Math.sin(pulsePhase) * 0.2;
    const dotX = size - 10;
    const dotY = size - 10;

    ctx.beginPath();
    ctx.arc(dotX, dotY, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = '#07090E';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(dotX, dotY, 4.5 * dotScale, 0, Math.PI * 2);
    ctx.fillStyle = '#34D399';
    ctx.fill();

    try {
      const iconLink = getIconLink();
      iconLink.href = canvas.toDataURL('image/png');
    } catch {
      // Ignore rare CSP/tab focus limits
    }
  };

  intervalId = window.setInterval(renderFrame, 90);

  const onVisibilityChange = () => {
    if (!document.hidden) renderFrame();
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  return () => {
    if (intervalId !== null) window.clearInterval(intervalId);
    document.removeEventListener('visibilitychange', onVisibilityChange);
  };
}
