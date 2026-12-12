"use client";

import React, { useLayoutEffect, useMemo, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export interface SceneHtmlProps {
  children: React.ReactNode;
  position?: [number, number, number];
  center?: boolean;
  distanceFactor?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * A drop-in replacement for drei's <Html> that is safe with React 19.
 *
 * drei unmounts its nested react-dom root synchronously from a layout-effect
 * cleanup, which React 19 reports as "Attempted to synchronously unmount a
 * root while React was already rendering" (and can throw removeChild errors
 * when StrictMode double-mounts the effect). Here the root is created for a
 * fresh element on every mount and unmounted in a microtask, after the current
 * commit has finished.
 */
export function SceneHtml({
  children,
  position = [0, 0, 0],
  center = false,
  distanceFactor,
  className,
  style,
}: SceneHtmlProps) {
  const { camera, size, gl } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const elRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<Root | null>(null);
  const projected = useMemo(() => new THREE.Vector3(), []);
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const last = useRef({ x: NaN, y: NaN, scale: NaN, hidden: false });

  const target =
    typeof document !== "undefined"
      ? (gl.domElement.parentNode as HTMLElement | null)
      : null;

  useLayoutEffect(() => {
    if (!target) return;
    // A fresh element per mount: React refuses to create a second root on the
    // same container, which is exactly what StrictMode's double mount does.
    const el = document.createElement("div");
    el.style.cssText =
      "position:absolute;top:0;left:0;transform-origin:0 0;z-index:10;";
    target.appendChild(el);
    const root = createRoot(el);
    elRef.current = el;
    rootRef.current = root;
    return () => {
      elRef.current = null;
      rootRef.current = null;
      if (el.parentNode) el.parentNode.removeChild(el);
      // Defer unmount so React is never asked to unmount a root mid-commit.
      queueMicrotask(() => root.unmount());
    };
  }, [target]);

  useLayoutEffect(() => {
    rootRef.current?.render(
      <div
        className={className}
        style={{
          transform: center ? "translate(-50%, -50%)" : undefined,
          ...style,
        }}
      >
        {children}
      </div>
    );
  });

  useFrame(() => {
    const group = groupRef.current;
    const el = elRef.current;
    if (!group || !el) return;

    group.updateWorldMatrix(true, false);
    worldPos.setFromMatrixPosition(group.matrixWorld);
    projected.copy(worldPos).project(camera);

    const x = (projected.x * size.width) / 2 + size.width / 2;
    const y = -(projected.y * size.height) / 2 + size.height / 2;

    let scale = 1;
    if (distanceFactor !== undefined && camera instanceof THREE.PerspectiveCamera) {
      const fov = (camera.fov * Math.PI) / 180;
      const dist = camera.position.distanceTo(worldPos);
      scale = distanceFactor / (2 * Math.tan(fov / 2) * dist);
    }

    const hidden = projected.z > 1;
    const prev = last.current;
    if (
      hidden === prev.hidden &&
      Math.abs(prev.x - x) < 0.001 &&
      Math.abs(prev.y - y) < 0.001 &&
      Math.abs(prev.scale - scale) < 0.001
    ) {
      return;
    }
    last.current = { x, y, scale, hidden };

    el.style.display = hidden ? "none" : "block";
    el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  });

  return <group ref={groupRef} position={position} />;
}
