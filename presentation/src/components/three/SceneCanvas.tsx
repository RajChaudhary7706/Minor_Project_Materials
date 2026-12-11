"use client";

import React, { Component, ReactNode, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface SceneCanvasProps {
  children: ReactNode;
  fallback: ReactNode;
  liteMode?: boolean;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
  alwaysActive?: boolean;
}

export function SceneCanvas({
  children,
  fallback,
  liteMode = false,
  cameraPosition = [0, 0, 7],
  fov = 45,
  className = "w-full h-full",
  alwaysActive = false,
}: SceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(alwaysActive);
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) setWebglAvailable(false);
    } catch {
      setWebglAvailable(false);
    }
  }, []);

  useEffect(() => {
    if (alwaysActive) {
      setInView(true);
      return;
    }
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setInView(entries[0].isIntersecting);
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [alwaysActive]);

  if (liteMode || !webglAvailable) {
    return <div className={className}>{fallback}</div>;
  }

  return (
    <div ref={containerRef} className={className}>
      {inView ? (
        <CanvasErrorBoundary fallback={fallback}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: cameraPosition, fov }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            {children}
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-lab-bg2/40 text-xs font-mono text-lab-muted">
          Initializing 3D Viewport...
        </div>
      )}
    </div>
  );
}
