"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { gearPoints, planetCentre, pose, PLANET, PLANETS, RING, SUN, type Pt } from "@/lib/gear";

const trace = <T extends THREE.Path>(path: T, pts: Pt[]) => {
  pts.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
  path.closePath();
  return path;
};

const circle = (r: number, x = 0, y = 0) => new THREE.Path().absarc(x, y, r, 0, Math.PI * 2, true);

const extrude = (shape: THREE.Shape, depth: number) => {
  const bevel = 0.16;
  const g = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 40,
  });
  g.translate(0, 0, -depth / 2);
  return g;
};

function buildGeometry() {
  const sun = trace(new THREE.Shape(), gearPoints(SUN));
  sun.holes.push(circle(2.6));
  for (let i = 0; i < 6; i++) sun.holes.push(circle(1.15, Math.cos((i * Math.PI) / 3) * 5.1, Math.sin((i * Math.PI) / 3) * 5.1));

  const planet = trace(new THREE.Shape(), gearPoints(PLANET));
  planet.holes.push(circle(2.1));

  const ring = new THREE.Shape().absarc(0, 0, 25.6, 0, Math.PI * 2, false);
  ring.holes.push(trace(new THREE.Path(), gearPoints(RING, true).reverse()));

  return {
    sun: extrude(sun, 4.2),
    planet: extrude(planet, 3.4),
    ring: extrude(ring as THREE.Shape, 4.6),
    hub: new THREE.CylinderGeometry(1.75, 1.75, 4.6, 40).rotateX(Math.PI / 2),
    cap: new THREE.CylinderGeometry(0.75, 0.75, 5.1, 6).rotateX(Math.PI / 2),
    plate: new THREE.CylinderGeometry(20, 20, 0.8, 96).rotateX(Math.PI / 2),
    bolt: new THREE.CylinderGeometry(0.62, 0.62, 5.4, 6).rotateX(Math.PI / 2),
  };
}

const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4);

function Gearbox({ still, onSlow, onReady }: { still: boolean; onSlow: () => void; onReady: () => void }) {
  const geo = useMemo(buildGeometry, []);
  const mat = useMemo(
    // One material type on purpose: every part then shares a single shader.
    () => ({
      rani: new THREE.MeshStandardMaterial({ color: "#cc0a61", metalness: 0.12, roughness: 0.3 }),
      steel: new THREE.MeshStandardMaterial({ color: "#d3d5e0", metalness: 1, roughness: 0.3 }),
      ring: new THREE.MeshStandardMaterial({ color: "#8587a0", metalness: 1, roughness: 0.36 }),
      sun: new THREE.MeshStandardMaterial({ color: "#ff9d0a", metalness: 0.25, roughness: 0.3 }),
      dark: new THREE.MeshStandardMaterial({ color: "#4a1236", metalness: 0.5, roughness: 0.55 }),
    }),
    [],
  );

  const root = useRef<THREE.Group>(null!);
  const sun = useRef<THREE.Mesh>(null!);
  const ring = useRef<THREE.Group>(null!);
  const planets = useRef<(THREE.Group | null)[]>([]);
  const state = useRef({ angle: 0.2, speed: 0, y: 0, start: 0, last: 0, frames: 0, slow: 0 });
  const { gl, scene, camera, size, viewport } = useThree();
  const ready = useRef(onReady);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.62;
    state.current.y = window.scrollY;
    // Compile in the background, then start drawing.
    let live = true;
    gl.compileAsync(scene, camera).then(() => live && ready.current());
    return () => {
      live = false;
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
      Object.values(geo).forEach((g) => g.dispose());
      Object.values(mat).forEach((m) => m.dispose());
    };
  }, [gl, scene, camera, geo, mat]);

  // Wide screens: large, bleeding off the right edge. Narrow: rising from the bottom.
  const wide = size.width >= 900;
  const scale = (wide ? Math.min(viewport.height * 1.08, viewport.width * 0.56) : viewport.width * 1.16) / 51;
  const x = wide ? viewport.width / 2 - 25.6 * scale * 0.7 : viewport.width * 0.16;
  const y = wide ? -viewport.height * 0.03 : -viewport.height / 2 + 25.6 * scale * 0.5;

  useFrame(({ pointer }, rawDt) => {
    const s = state.current;
    const dt = Math.min(rawDt, 0.05);
    // The entrance follows the clock, so a slow frame can't stretch it out.
    const now = performance.now();
    s.start ||= now;
    // If the device can't draw this smoothly, settle on a still picture.
    // The first frames compile shaders and long gaps are pauses, so skip both.
    if (!still && ++s.frames > 6) {
      const gap = now - s.last;
      if (gap < 1000) s.slow = s.slow * 0.9 + gap * 0.1;
      if (s.frames > 24 && s.slow > 45) onSlow();
    }
    s.last = now;

    if (!still) {
      const scrolled = window.scrollY - s.y;
      s.y = window.scrollY;
      const target = 0.16 + THREE.MathUtils.clamp(scrolled / Math.max(dt, 0.008), -4000, 4000) * 0.0016;
      s.speed += (target - s.speed) * (1 - Math.exp(-dt * 5));
      s.angle += s.speed * dt;
    }

    const p = pose(s.angle);
    sun.current.rotation.z = p.sun;
    ring.current.rotation.z = p.ring;

    const intro = still ? 9 : (now - s.start) / 1000;
    planets.current.forEach((g, k) => {
      if (!g) return;
      const e = ease((intro - 0.15 - k * 0.11) / 0.95);
      g.rotation.z = p.planet(k);
      g.position.z = (1 - e) * 9;
      g.scale.setScalar(0.001 + 0.999 * e);
    });
    const e = ease(intro / 1.3);
    const es = ease((intro - 0.7) / 0.9);
    sun.current.position.z = (1 - es) * 9;
    sun.current.scale.setScalar(0.001 + 0.999 * es);
    ring.current.scale.setScalar(0.86 + 0.14 * e);

    const px = still ? 0 : pointer.x;
    const py = still ? 0 : pointer.y;
    const k = 1 - Math.exp(-dt * 3);
    root.current.rotation.x += (-0.62 - py * 0.07 - root.current.rotation.x) * k;
    root.current.rotation.y += (-0.36 + px * 0.1 - root.current.rotation.y) * k;
  });

  return (
    <group ref={root} position={[x, y, 0]} scale={scale} rotation={[-0.62, -0.36, 0.08]}>
      <mesh geometry={geo.plate} material={mat.dark} position={[0, 0, -3]} receiveShadow />
      <group ref={ring}>
        <mesh geometry={geo.ring} material={mat.ring} castShadow receiveShadow />
        {Array.from({ length: 12 }, (_, i) => {
          const a = ((i + 0.5) * Math.PI) / 6;
          return <mesh key={i} geometry={geo.bolt} material={mat.dark} position={[Math.cos(a) * 23.9, Math.sin(a) * 23.9, 0]} />;
        })}
      </group>
      <mesh ref={sun} geometry={geo.sun} material={mat.sun} castShadow receiveShadow />
      {Array.from({ length: PLANETS }, (_, k) => {
        const [cx, cy] = planetCentre(k);
        return (
          <group key={k} position={[cx, cy, 0]}>
            <group ref={(g) => void (planets.current[k] = g)}>
              <mesh geometry={geo.planet} material={k % 2 ? mat.steel : mat.rani} castShadow receiveShadow />
              <mesh geometry={geo.hub} material={k % 2 ? mat.rani : mat.steel} castShadow />
              <mesh geometry={geo.cap} material={mat.dark} />
            </group>
          </group>
        );
      })}
    </group>
  );
}

export default function MachineScene({ onFail }: { onFail: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [still, setStill] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [small] = useState(() => window.innerWidth < 900);

  // Stop drawing once the hero has scrolled away.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="hero-canvas">
      <Canvas
        shadows="percentage"
        flat
        dpr={[1, small ? 1.5 : 1.75]}
        frameloop={!ready ? "never" : still ? "demand" : visible ? "always" : "never"}
        camera={{ position: [0, 0, 60], fov: 28, near: 1, far: 200 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        eventSource={document.documentElement}
        eventPrefix="client"
        style={{ pointerEvents: "none" }}
        onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onFail, { once: true })}
      >
        <directionalLight position={[-18, 26, 40]} intensity={1.5} castShadow shadow-mapSize={small ? [1024, 1024] : [2048, 2048]} shadow-bias={-0.0006} shadow-normalBias={0.04}>
          <orthographicCamera attach="shadow-camera" args={[-34, 34, 34, -34, 1, 120]} />
        </directionalLight>
        <directionalLight position={[30, -10, 14]} intensity={0.7} color="#ff5fa8" />
        <pointLight position={[-4, 13, 20]} intensity={520} decay={2} color="#fff1e0" />
        <Gearbox still={still} onReady={() => setReady(true)} onSlow={() => setStill(true)} />
      </Canvas>
    </div>
  );
}
