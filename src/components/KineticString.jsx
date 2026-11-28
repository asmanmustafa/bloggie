import { useEffect, useRef } from "react";

/**
 * A single elastic string that bends toward the pointer.
 * The SVG uses CSS-pixel coordinates (no viewBox) so the anchor
 * circles stay circular at every viewport size.
 */
function KineticString() {
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const gripRef = useRef(null);
  const anchorLeftRef = useRef(null);
  const anchorRightRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    const grip = gripRef.current;
    const anchorLeft = anchorLeftRef.current;
    const anchorRight = anchorRightRef.current;
    const host = svg?.parentElement;

    if (!svg || !path || !grip || !anchorLeft || !anchorRight || !host) {
      return undefined;
    }

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const requestFrame =
      window.requestAnimationFrame?.bind(window) ??
      ((callback) => window.setTimeout(callback, 16));
    const cancelFrame =
      window.cancelAnimationFrame?.bind(window) ?? window.clearTimeout;

    let width = 0;
    let height = 0;
    let current = { x: 0, y: 0 };
    let target = { x: 0, y: 0 };
    let frame = 0;

    const draw = () => {
      const middle = height / 2;
      path.setAttribute(
        "d",
        `M 0 ${middle} Q ${current.x * 0.5} ${current.y} ${current.x} ${current.y} Q ${
          current.x + (width - current.x) * 0.5
        } ${current.y} ${width} ${middle}`
      );
      grip.setAttribute("cx", current.x);
      grip.setAttribute("cy", current.y);
    };

    const tick = () => {
      const ease = reducedMotion ? 1 : 0.16;
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      draw();

      const settled =
        Math.abs(target.x - current.x) < 0.2 &&
        Math.abs(target.y - current.y) < 0.2;

      if (settled) {
        current = { ...target };
        draw();
        frame = 0;
        return;
      }

      frame = requestFrame(tick);
    };

    const start = () => {
      if (!frame) frame = requestFrame(tick);
    };

    const measure = () => {
      const rect = host.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      current = { x: width / 2, y: height / 2 };
      target = { ...current };
      anchorLeft.setAttribute("cx", 0);
      anchorLeft.setAttribute("cy", height / 2);
      anchorRight.setAttribute("cx", width);
      anchorRight.setAttribute("cy", height / 2);
      draw();
    };

    const handlePointer = (event) => {
      const rect = host.getBoundingClientRect();
      target = {
        x: Math.min(Math.max(event.clientX - rect.left, 0), width),
        y: Math.min(Math.max(event.clientY - rect.top, 0), height)
      };
      start();
    };

    const handleLeave = () => {
      target = { x: width / 2, y: height / 2 };
      start();
    };

    measure();

    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(measure);
    observer?.observe(host);

    host.addEventListener("pointermove", handlePointer);
    host.addEventListener("pointerdown", handlePointer);
    host.addEventListener("pointerleave", handleLeave);

    return () => {
      observer?.disconnect();
      host.removeEventListener("pointermove", handlePointer);
      host.removeEventListener("pointerdown", handlePointer);
      host.removeEventListener("pointerleave", handleLeave);
      cancelFrame(frame);
    };
  }, []);

  return (
    <svg ref={svgRef} className="string-svg" aria-hidden="true">
      <path ref={pathRef} className="string-path" />
      <circle ref={anchorLeftRef} className="string-anchor" r="4" />
      <circle ref={anchorRightRef} className="string-anchor" r="4" />
      <circle ref={gripRef} className="string-grip" r="7" />
    </svg>
  );
}

export default KineticString;
