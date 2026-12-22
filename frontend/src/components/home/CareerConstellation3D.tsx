'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface SceneProps {
  convergenceRef: React.MutableRefObject<number>;
  isMobile: boolean;
  reducedMotion: boolean;
}

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const ConstellationMesh: React.FC<SceneProps> = ({
  convergenceRef,
  isMobile,
  reducedMotion,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const linesGeoRef = useRef<THREE.BufferGeometry>(null);
  const beamMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const nodeCount = isMobile ? 54 : 112;

  const { scattered, converged, colors, edges, radii, phases } = useMemo(() => {
    const rand = seededRandom(4207);
    const sc: THREE.Vector3[] = [];
    const cv: THREE.Vector3[] = [];
    const cols: THREE.Color[] = [];
    const rads: number[] = [];
    const phs: number[] = [];

    const gold = new THREE.Color('#F4B942');
    const teal = new THREE.Color('#2EC4B6');
    const pearl = new THREE.Color('#F7F5F0');

    for (let i = 0; i < nodeCount; i++) {
      const t = i / (nodeCount - 1);

      // Scattered cloud of branching possibilities ("Confusion")
      const spreadX = (rand() - 0.5) * (isMobile ? 9.5 : 13.5);
      const spreadY = (rand() - 0.5) * (isMobile ? 6.5 : 7.8);
      const spreadZ = (rand() - 0.5) * 6.5;
      sc.push(new THREE.Vector3(spreadX, spreadY, spreadZ));

      // Converged singular ascending golden trajectory ("Clear Vision")
      const cx = (t - 0.5) * (isMobile ? 7.5 : 11.2);
      const cy = Math.sin(t * Math.PI * 1.15 - 0.4) * 1.45 + (t - 0.5) * 2.1;
      const cz = Math.cos(t * Math.PI) * 0.55 + (rand() - 0.5) * 0.14;
      cv.push(new THREE.Vector3(cx, cy, cz));

      const roll = rand();
      cols.push(roll < 0.46 ? gold : roll < 0.78 ? teal : pearl);
      rads.push(0.045 + rand() * 0.055);
      phs.push(rand() * Math.PI * 2);
    }

    // Build sparse nearest-neighbor connections + sequential golden spine edges
    const edgePairs: [number, number][] = [];
    const maxDist = isMobile ? 2.5 : 2.35;
    for (let i = 0; i < nodeCount; i++) {
      if (i < nodeCount - 1) {
        edgePairs.push([i, i + 1]);
      }
      let added = 0;
      for (let j = i + 2; j < nodeCount && added < 2; j++) {
        if (sc[i].distanceTo(sc[j]) < maxDist) {
          edgePairs.push([i, j]);
          added++;
        }
      }
    }

    return {
      scattered: sc,
      converged: cv,
      colors: cols,
      edges: edgePairs,
      radii: rads,
      phases: phs,
    };
  }, [isMobile, nodeCount]);

  // Pre-allocated buffers to avoid GC spikes during 60fps frames
  const linePositions = useMemo(() => new Float32Array(edges.length * 6), [edges.length]);
  const currentPos = useMemo(
    () => Array.from({ length: nodeCount }, () => new THREE.Vector3()),
    [nodeCount],
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const goldColor = useMemo(() => new THREE.Color('#F4B942'), []);
  const tempColor = useMemo(() => new THREE.Color(), []);

  // Luminous converged spine tube geometry
  const spineGeometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const steps = 32;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = (t - 0.5) * (isMobile ? 7.5 : 11.2);
      const y = Math.sin(t * Math.PI * 1.15 - 0.4) * 1.45 + (t - 0.5) * 2.1;
      const z = Math.cos(t * Math.PI) * 0.55;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 64, 0.032, 8, false);
  }, [isMobile]);

  const smoothConv = useRef(0);

  const updateGeometry = (elapsed: number, conv: number) => {
    const mesh = instancedRef.current;
    const lineGeo = linesGeoRef.current;
    if (!mesh || !lineGeo) return;

    const eased = conv * conv * (3 - 2 * conv);

    for (let i = 0; i < nodeCount; i++) {
      const p = currentPos[i];
      p.lerpVectors(scattered[i], converged[i], eased);

      if (!reducedMotion) {
        const driftAmp = (1 - eased * 0.85) * 0.14;
        p.y += Math.sin(elapsed * 0.65 + phases[i]) * driftAmp;
        p.x += Math.cos(elapsed * 0.45 + phases[i]) * driftAmp * 0.6;
      }

      dummy.position.copy(p);
      const scale = radii[i] * (1 + eased * 0.32);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      // Blend node color toward warm gold as paths unify
      tempColor.copy(colors[i]).lerp(goldColor, eased * 0.72);
      mesh.setColorAt(i, tempColor);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    for (let e = 0; e < edges.length; e++) {
      const [a, b] = edges[e];
      const pa = currentPos[a];
      const pb = currentPos[b];
      const offset = e * 6;
      linePositions[offset] = pa.x;
      linePositions[offset + 1] = pa.y;
      linePositions[offset + 2] = pa.z;
      linePositions[offset + 3] = pb.x;
      linePositions[offset + 4] = pb.y;
      linePositions[offset + 5] = pb.z;
    }

    const posAttr = lineGeo.getAttribute('position') as THREE.BufferAttribute;
    posAttr.needsUpdate = true;

    if (beamMatRef.current) {
      beamMatRef.current.opacity = Math.max(0.06, eased * 0.85);
    }
  };

  useEffect(() => {
    updateGeometry(0, reducedMotion ? 0.45 : 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, nodeCount]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const targetConv = Math.min(1, Math.max(0, convergenceRef.current));
    smoothConv.current += (targetConv - smoothConv.current) * Math.min(1, delta * 5.5);

    updateGeometry(state.clock.elapsedTime, smoothConv.current);

    if (groupRef.current) {
      const targetRotY = state.pointer.x * 0.24 + Math.sin(state.clock.elapsedTime * 0.14) * 0.08;
      const targetRotX = -state.pointer.y * 0.16;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * Math.min(1, delta * 3.5);
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * Math.min(1, delta * 3.5);
    }
  });

  return (
    <group ref={groupRef}>
      <instancedMesh ref={instancedRef} args={[undefined, undefined, nodeCount]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>

      <lineSegments>
        <bufferGeometry ref={linesGeoRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#2EC4B6" transparent opacity={0.28} />
      </lineSegments>

      {/* Bright Golden Converged Path Spine */}
      <mesh geometry={spineGeometry}>
        <meshBasicMaterial
          ref={beamMatRef}
          color="#F4B942"
          transparent
          opacity={0.08}
          toneMapped={false}
        />
      </mesh>

      {!reducedMotion && (
        <Sparkles
          count={isMobile ? 28 : 65}
          scale={[13, 7, 6]}
          size={isMobile ? 1.8 : 2.4}
          speed={0.25}
          opacity={0.45}
          color="#F4B942"
        />
      )}
    </group>
  );
};

export const CareerConstellation3D: React.FC<{
  convergenceRef: React.MutableRefObject<number>;
}> = ({ convergenceRef }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsMobile(mqMobile.matches);
    setReducedMotion(mqReduced.matches);

    const onMobile = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const onReduced = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mqMobile.addEventListener('change', onMobile);
    mqReduced.addEventListener('change', onReduced);
    return () => {
      mqMobile.removeEventListener('change', onMobile);
      mqReduced.removeEventListener('change', onReduced);
    };
  }, []);

  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 1.5]}
      camera={{ position: [0, 0, isMobile ? 9.5 : 8.2], fov: 48 }}
      frameloop={reducedMotion ? 'demand' : 'always'}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full"
    >
      <ConstellationMesh
        convergenceRef={convergenceRef}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
};

export default CareerConstellation3D;
