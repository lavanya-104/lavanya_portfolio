import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const DEFAULT_EARTH_TEXTURE = '/textures/earth-blue-marble.jpg';
const DEFAULT_BUMP_TEXTURE = '/textures/earth-topology.png';

const TOTAL_INTRO_DURATION = 9.3;
const VADODARA_COORDS = { lat: 22.3072, lng: 73.1812 };
const Y_AXIS = new THREE.Vector3(0, 1, 0);

// Decorative global possibility markers across continents (inspired by Aceternity 3d-globe-demo-2)
const GLOBAL_MARKERS = [
  { lat: 40.7128, lng: -74.006, label: 'New York' },
  { lat: 51.5074, lng: -0.1278, label: 'London' },
  { lat: 48.8566, lng: 2.3522, label: 'Paris' },
  { lat: -22.9068, lng: -43.1729, label: 'Rio de Janeiro' },
  { lat: -1.2921, lng: 36.8219, label: 'Nairobi' },
  { lat: 25.2048, lng: 55.2708, label: 'Dubai' },
  { lat: 1.3521, lng: 103.8198, label: 'Singapore' },
  { lat: 35.6762, lng: 139.6503, label: 'Tokyo' },
  { lat: -33.8688, lng: 151.2093, label: 'Sydney' },
  { lat: 22.3072, lng: 73.1812, label: 'Vadodara', isDestination: true },
];

const ARC_PAIRS = [
  [0, 1],
  [1, 5],
  [3, 4],
  [4, 5],
  [5, 9],
  [6, 7],
  [6, 8],
  [6, 9],
];

const CAMERA_KEYFRAMES = [
  { t: 0.0, lat: 16, lng: -68, dist: 7.3, lookMix: 0.0 },
  { t: 1.8, lat: 14, lng: -18, dist: 6.3, lookMix: 0.02 },
  { t: 3.5, lat: 19, lng: 42, dist: 5.0, lookMix: 0.14 },
  { t: 5.0, lat: 21.85, lng: 73.1812, dist: 2.42, lookMix: 0.72 },
  { t: 8.2, lat: 22.0, lng: 73.1812, dist: 2.52, lookMix: 0.72 },
  { t: 9.3, lat: 22.2, lng: 73.1812, dist: 3.32, lookMix: 0.4 },
];

function latLngToVector3(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function smootherstep(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * x * (x * (x * 6 - 15) + 10);
}

function sampleKeyframes(elapsed) {
  if (elapsed <= CAMERA_KEYFRAMES[0].t) return CAMERA_KEYFRAMES[0];
  const last = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];
  if (elapsed >= last.t) return last;

  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i += 1) {
    const a = CAMERA_KEYFRAMES[i];
    const b = CAMERA_KEYFRAMES[i + 1];
    if (elapsed >= a.t && elapsed <= b.t) {
      const span = b.t - a.t || 1;
      const u = smootherstep((elapsed - a.t) / span);
      return {
        lat: THREE.MathUtils.lerp(a.lat, b.lat, u),
        lng: THREE.MathUtils.lerp(a.lng, b.lng, u),
        dist: THREE.MathUtils.lerp(a.dist, b.dist, u),
        lookMix: THREE.MathUtils.lerp(a.lookMix, b.lookMix, u),
      };
    }
  }
  return last;
}

function getSceneIndex(elapsed) {
  if (elapsed < 1.6) return 1;
  if (elapsed < 3.4) return 2;
  if (elapsed < 4.9) return 3;
  if (elapsed < 5.6) return 4;
  if (elapsed < 8.2) return 5;
  return 6;
}

function seededUnit(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function Starfield({ count = 850 }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const u = seededUnit(i * 3 + 1);
      const v = seededUnit(i * 3 + 2);
      const w = seededUnit(i * 3 + 3);
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const r = 24 + w * 26;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        color="#B7C6E3"
        size={0.075}
        sizeAttenuation
        transparent
        opacity={0.75}
        depthWrite={false}
      />
    </points>
  );
}

// Adapted from Aceternity UI GlobeMarker (glowing beacon pins instead of avatar images)
function GlobeMarker({ marker, radius, visibilityRef, pulseEnabled }) {
  const markerGroupRef = useRef(null);
  const headRef = useRef(null);
  const stemMatRef = useRef(null);
  const coneMatRef = useRef(null);
  const orbMatRef = useRef(null);
  const glowMatRef = useRef(null);
  const staticRingMatRef = useRef(null);
  const pulseRingRef = useRef(null);
  const { camera } = useThree();

  const surfacePosition = useMemo(
    () => latLngToVector3(marker.lat, marker.lng, radius * 1.003),
    [marker.lat, marker.lng, radius]
  );

  const topPosition = useMemo(
    () =>
      latLngToVector3(
        marker.lat,
        marker.lng,
        radius * (marker.isDestination ? 1.1 : 1.075)
      ),
    [marker.lat, marker.lng, radius, marker.isDestination]
  );

  const lineHeight = topPosition.distanceTo(surfacePosition);

  const { lineCenter, lineQuaternion, tangentQuaternion } = useMemo(() => {
    const center = surfacePosition.clone().lerp(topPosition, 0.5);
    const direction = topPosition.clone().sub(surfacePosition).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);
    return { lineCenter: center, lineQuaternion: quat, tangentQuaternion: quat };
  }, [surfacePosition, topPosition]);

  useFrame(() => {
    if (!markerGroupRef.current || !headRef.current) return;
    const alpha = visibilityRef.current;
    if (alpha <= 0.02) {
      markerGroupRef.current.visible = false;
      return;
    }

    const worldPos = new THREE.Vector3();
    headRef.current.getWorldPosition(worldPos);
    const dot = worldPos.clone().normalize().dot(camera.position.clone().normalize());
    const facing = dot > 0.06;
    markerGroupRef.current.visible = facing;
    if (!facing) return;

    if (stemMatRef.current) {
      stemMatRef.current.opacity = (marker.isDestination ? 0.9 : 0.68) * alpha;
    }
    if (coneMatRef.current) {
      coneMatRef.current.opacity = 0.94 * alpha;
    }
    if (orbMatRef.current) {
      orbMatRef.current.opacity = 0.96 * alpha;
    }
    if (glowMatRef.current) {
      glowMatRef.current.opacity = 0.36 * alpha;
    }
    if (staticRingMatRef.current) {
      staticRingMatRef.current.opacity = 0.6 * alpha;
    }

    if (marker.isDestination && pulseRingRef.current) {
      if (pulseEnabled) {
        const pulse = ((performance.now() / 1000) * 1.05) % 1;
        const s = 0.75 + pulse * 1.45;
        pulseRingRef.current.scale.set(s, s, s);
        pulseRingRef.current.material.opacity = (1 - pulse) * 0.85 * alpha;
      } else {
        pulseRingRef.current.scale.set(1, 1, 1);
        pulseRingRef.current.material.opacity = 0.55 * alpha;
      }
    }
  });

  return (
    <group ref={markerGroupRef} visible={false}>
      {/* Pin stem */}
      <mesh position={lineCenter} quaternion={lineQuaternion}>
        <cylinderGeometry args={[0.0025, 0.0025, lineHeight, 8]} />
        <meshBasicMaterial
          ref={stemMatRef}
          color={marker.isDestination ? '#EDE3C8' : '#8DA1B9'}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Surface pin cone */}
      <mesh position={surfacePosition} quaternion={lineQuaternion}>
        <coneGeometry args={[marker.isDestination ? 0.0085 : 0.009, 0.02, 12]} />
        <meshBasicMaterial
          ref={coneMatRef}
          color={marker.isDestination ? '#721010' : '#B7C6E3'}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Destination concentric ring */}
      {marker.isDestination && (
        <group position={surfacePosition} quaternion={tangentQuaternion}>
          <mesh ref={pulseRingRef} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.009, 0.014, 32]} />
            <meshBasicMaterial color="#EDE3C8" side={THREE.DoubleSide} transparent opacity={0} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.017, 0.022, 32]} />
            <meshBasicMaterial
              ref={staticRingMatRef}
              color="#B7C6E3"
              side={THREE.DoubleSide}
              transparent
              opacity={0}
            />
          </mesh>
        </group>
      )}

      {/* Glowing top orb */}
      <group ref={headRef} position={topPosition}>
        <mesh>
          <sphereGeometry args={[marker.isDestination ? 0.01 : 0.011, 14, 14]} />
          <meshBasicMaterial
            ref={orbMatRef}
            color={marker.isDestination ? '#EDE3C8' : '#B7C6E3'}
            transparent
            opacity={0}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[marker.isDestination ? 0.02 : 0.02, 12, 12]} />
          <meshBasicMaterial
            ref={glowMatRef}
            color={marker.isDestination ? '#721010' : '#8DA1B9'}
            transparent
            opacity={0}
          />
        </mesh>
      </group>
    </group>
  );
}

// Geodesic connection arcs across continents (Scene 02)
function GlobalArcs({ radius, opacityRef }) {
  const groupRef = useRef(null);

  const arcGeometries = useMemo(() => {
    const pts = GLOBAL_MARKERS.map((m) => latLngToVector3(m.lat, m.lng, radius * 1.005));
    return ARC_PAIRS.map(([aIdx, bIdx]) => {
      const start = pts[aIdx];
      const end = pts[bIdx];
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const chord = start.distanceTo(end);
      mid.normalize().multiplyScalar(radius + Math.min(0.45, chord * 0.16));
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      return new THREE.TubeGeometry(curve, 36, 0.0045, 6, false);
    });
  }, [radius]);

  useEffect(() => () => arcGeometries.forEach((g) => g.dispose()), [arcGeometries]);

  useFrame(() => {
    if (!groupRef.current) return;
    const alpha = opacityRef.current;
    groupRef.current.visible = alpha > 0.02;
    groupRef.current.traverse((obj) => {
      if (obj.material) {
        obj.material.opacity = 0.52 * alpha;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {arcGeometries.map((geo, idx) => (
        <mesh key={`arc-${idx}`} geometry={geo}>
          <meshBasicMaterial color="#B7C6E3" transparent opacity={0} />
        </mesh>
      ))}
    </group>
  );
}

// Aceternity RotatingGlobe foundation with local textures & markers
function RotatingGlobe({
  config,
  markers,
  globeGroupRef,
  globalVisibilityRef,
  vadodaraVisibilityRef,
  arcsOpacityRef,
  pulseEnabled,
}) {
  const internalGroupRef = useRef(null);
  const resolvedGroupRef = globeGroupRef || internalGroupRef;
  const { gl } = useThree();

  const [earthTexture, bumpTexture] = useTexture(
    [config.textureUrl, config.bumpMapUrl],
    (textures) => {
      const [colorTex, bumpTex] = textures;
      if (colorTex) {
        colorTex.colorSpace = THREE.SRGBColorSpace;
        colorTex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
        colorTex.needsUpdate = true;
      }
      if (bumpTex) {
        bumpTex.anisotropy = 4;
        bumpTex.needsUpdate = true;
      }
    }
  );

  const segments = config.isMobile ? 48 : 64;
  const geometry = useMemo(
    () => new THREE.SphereGeometry(config.radius, segments, segments),
    [config.radius, segments]
  );

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <group ref={resolvedGroupRef}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          map={earthTexture}
          bumpMap={bumpTexture}
          bumpScale={config.bumpScale * 0.011}
          roughness={0.76}
          metalness={0.04}
        />
      </mesh>

      <GlobalArcs radius={config.radius} opacityRef={arcsOpacityRef} />

      {markers.map((marker) => (
        <GlobeMarker
          key={marker.label}
          marker={marker}
          radius={config.radius}
          visibilityRef={marker.isDestination ? vadodaraVisibilityRef : globalVisibilityRef}
          pulseEnabled={pulseEnabled}
        />
      ))}
    </group>
  );
}

// Soft realistic orbital atmosphere shader (fades smoothly to 0 at outer silhouette)
function Atmosphere({ radius, color, intensity }) {
  const atmosphereMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        atmosphereColor: { value: new THREE.Color(color) },
        intensity: { value: intensity },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPosition.xyz);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 atmosphereColor;
        uniform float intensity;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          // On BackSide, -vNormal points toward camera; dot = 0 at outer silhouette -> zero hard edge
          float rim = clamp(dot(-vNormal, vViewDir), 0.0, 1.0);
          float glow = pow(rim, 2.8) * smoothstep(0.0, 0.35, rim);
          gl_FragColor = vec4(atmosphereColor, glow * intensity);
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
  }, [color, intensity]);

  useEffect(() => () => atmosphereMaterial.dispose(), [atmosphereMaterial]);

  return (
    <mesh scale={[1.14, 1.14, 1.14]}>
      <sphereGeometry args={[radius, 56, 32]} />
      <primitive object={atmosphereMaterial} attach="material" />
    </mesh>
  );
}

function GlobeScene({ markers, config, pulseEnabled, onTimelineUpdate, onComplete }) {
  const { camera } = useThree();
  const controlsRef = useRef(null);
  const globeGroupRef = useRef(null);
  const startTimeRef = useRef(null);
  const completedRef = useRef(false);
  const lastSceneRef = useRef(1);
  const lastNotifyRef = useRef(0);

  const globalVisibilityRef = useRef(0);
  const arcsOpacityRef = useRef(0);
  const vadodaraVisibilityRef = useRef(0);

  const vadodaraSurface = useMemo(
    () => latLngToVector3(VADODARA_COORDS.lat, VADODARA_COORDS.lng, config.radius),
    [config.radius]
  );

  useEffect(() => {
    const startPos = latLngToVector3(CAMERA_KEYFRAMES[0].lat, CAMERA_KEYFRAMES[0].lng, CAMERA_KEYFRAMES[0].dist);
    camera.position.copy(startPos);
    camera.lookAt(0, 0, 0);
    startTimeRef.current = performance.now();
  }, [camera]);

  useFrame(() => {
    if (completedRef.current) return;
    if (startTimeRef.current === null) {
      startTimeRef.current = performance.now();
    }

    // Real wall-clock elapsed time keeps the 9.3s storyboard synced across all frame rates
    const t = Math.min(TOTAL_INTRO_DURATION, (performance.now() - startTimeRef.current) / 1000);

    // Continuous Earth rotation (+35% faster autoRotateSpeed) synced with camera focus
    const rotY = t * (config.autoRotateSpeed * 0.24);
    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.y = rotY;
    }

    const kf = sampleKeyframes(t);
    const mobileScale = config.isMobile && kf.dist > 3.2 ? 1.18 : 1.0;
    const camPos = latLngToVector3(kf.lat, kf.lng, kf.dist * mobileScale).applyAxisAngle(Y_AXIS, rotY);
    camera.position.copy(camPos);

    const target = vadodaraSurface.clone().multiplyScalar(kf.lookMix).applyAxisAngle(Y_AXIS, rotY);
    if (controlsRef.current) {
      controlsRef.current.target.copy(target);
      controlsRef.current.update();
    } else {
      camera.lookAt(target);
    }

    // Global markers & arcs visibility (Scene 02 peak, fade briskly as zooming toward India)
    if (t < 0.6) {
      globalVisibilityRef.current = 0;
      arcsOpacityRef.current = 0;
    } else if (t < 1.5) {
      const v = smootherstep((t - 0.6) / 0.9);
      globalVisibilityRef.current = v;
      arcsOpacityRef.current = v;
    } else if (t < 3.3) {
      globalVisibilityRef.current = 1;
      arcsOpacityRef.current = 1;
    } else if (t < 4.5) {
      const v = 1 - smootherstep((t - 3.3) / 1.2);
      globalVisibilityRef.current = v;
      arcsOpacityRef.current = v;
    } else {
      globalVisibilityRef.current = 0;
      arcsOpacityRef.current = 0;
    }

    // Vadodara destination marker visibility (Scene 03–05)
    if (t < 3.3) {
      vadodaraVisibilityRef.current = 0;
    } else if (t < 4.4) {
      vadodaraVisibilityRef.current = smootherstep((t - 3.3) / 1.1);
    } else if (t < 8.2) {
      vadodaraVisibilityRef.current = 1;
    } else {
      vadodaraVisibilityRef.current = 1 - smootherstep((t - 8.2) / 1.1);
    }

    const scene = getSceneIndex(t);
    const progress = t / TOTAL_INTRO_DURATION;

    if (scene !== lastSceneRef.current || t - lastNotifyRef.current >= 0.08 || t >= TOTAL_INTRO_DURATION) {
      lastSceneRef.current = scene;
      lastNotifyRef.current = t;
      onTimelineUpdate(scene, progress, t);
    }

    if (t >= TOTAL_INTRO_DURATION && !completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  });

  return (
    <>
      <ambientLight intensity={0.95} color="#CBD9EB" />
      <hemisphereLight args={['#B7C6E3', '#1B2A3D', 0.7]} />
      <directionalLight
        position={[config.radius * 2.8, config.radius * 2.1, -config.radius * 4.2]}
        intensity={1.55}
        color="#FFF8EC"
      />
      <directionalLight
        position={[-config.radius * 4.0, config.radius * 2.0, config.radius * 3.5]}
        intensity={1.1}
        color="#DCE7F7"
      />

      <Starfield count={config.isMobile ? 420 : 880} />

      <RotatingGlobe
        config={config}
        markers={markers}
        globeGroupRef={globeGroupRef}
        globalVisibilityRef={globalVisibilityRef}
        vadodaraVisibilityRef={vadodaraVisibilityRef}
        arcsOpacityRef={arcsOpacityRef}
        pulseEnabled={pulseEnabled}
      />

      {config.showAtmosphere && (
        <Atmosphere
          radius={config.radius}
          color={config.atmosphereColor}
          intensity={config.atmosphereIntensity}
          blur={config.atmosphereBlur}
        />
      )}

      {/* OrbitControls foundation from Aceternity Globe3D, synchronized with CameraChoreographer */}
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableZoom={false}
        enableRotate={false}
        autoRotate={false}
        autoRotateSpeed={config.autoRotateSpeed}
        enableDamping={false}
      />
    </>
  );
}

function Globe3D({
  markers = GLOBAL_MARKERS,
  config = {},
  pulseEnabled = true,
  onTimelineUpdate,
  onComplete,
  onWebGLError,
}) {
  const isMountedRef = useRef(true);
  const cleanupLostRef = useRef(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      cleanupLostRef.current?.();
    };
  }, []);

  const mergedConfig = useMemo(
    () => ({
      radius: 2,
      textureUrl: DEFAULT_EARTH_TEXTURE,
      bumpMapUrl: DEFAULT_BUMP_TEXTURE,
      showAtmosphere: true,
      atmosphereColor: '#B7C6E3',
      atmosphereIntensity: 0.95,
      atmosphereBlur: 2.1,
      bumpScale: 5,
      autoRotateSpeed: 0.41,
      ambientIntensity: 0.72,
      pointLightIntensity: 1.75,
      isMobile: false,
      ...config,
    }),
    [config]
  );

  return (
    <Canvas
      className="earth-webgl-canvas"
      dpr={mergedConfig.isMobile ? [1, 1.5] : [1, 2]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      camera={{
        fov: mergedConfig.isMobile ? 48 : 42,
        near: 0.1,
        far: 120,
        position: [0, 0, mergedConfig.radius * 3.5],
      }}
      onCreated={({ gl }) => {
        const canvasEl = gl.domElement;
        let lostTimer = null;
        const handleLost = (e) => {
          e.preventDefault();
          lostTimer = window.setTimeout(() => {
            if (isMountedRef.current) {
              onWebGLError?.();
            }
          }, 120);
        };
        const handleRestored = () => {
          if (lostTimer) window.clearTimeout(lostTimer);
        };
        canvasEl.addEventListener('webglcontextlost', handleLost);
        canvasEl.addEventListener('webglcontextrestored', handleRestored);
        cleanupLostRef.current = () => {
          if (lostTimer) window.clearTimeout(lostTimer);
          canvasEl.removeEventListener('webglcontextlost', handleLost);
          canvasEl.removeEventListener('webglcontextrestored', handleRestored);
        };
      }}
    >
      <Suspense fallback={null}>
        <GlobeScene
          markers={markers}
          config={mergedConfig}
          pulseEnabled={pulseEnabled}
          onTimelineUpdate={onTimelineUpdate}
          onComplete={onComplete}
        />
      </Suspense>
    </Canvas>
  );
}

export default Globe3D;
