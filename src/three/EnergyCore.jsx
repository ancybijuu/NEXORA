
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function EnergyCore({
  onSelectComponent,
  interactive = true,
}) {
  const coreRef = useRef(null);
  const plasmaRef = useRef(null);
  const innerRingRef = useRef(null);
  const outerRingRef = useRef(null);
  const orbitRef = useRef(null);
  const crystalMaterialRef = useRef(null);
  const plasmaMaterialRef = useRef(null);

  const crystalGeometry = useMemo(
    () => new THREE.IcosahedronGeometry(0.82, 2),
    []
  );

  const plasmaGeometry = useMemo(
    () => new THREE.IcosahedronGeometry(0.34, 2),
    []
  );

  const wireGeometry = useMemo(
    () => new THREE.IcosahedronGeometry(0.84, 1),
    []
  );

  const ringGeometry = useMemo(
    () => new THREE.TorusGeometry(0.95, 0.018, 12, 96),
    []
  );

  const innerRingGeometry = useMemo(
    () => new THREE.TorusGeometry(0.57, 0.025, 12, 64),
    []
  );

  const orbitGeometry = useMemo(
    () => new THREE.TorusGeometry(1.12, 0.008, 8, 96),
    []
  );

  const handleHover = (event) => {
    if (!interactive) return;

    event.stopPropagation();
    document.body.style.cursor = "pointer";

    if (crystalMaterialRef.current) {
      crystalMaterialRef.current.emissiveIntensity = 2.8;
    }
  };

  const handleLeave = (event) => {
    if (!interactive) return;

    event.stopPropagation();
    document.body.style.cursor = "default";

    if (crystalMaterialRef.current) {
      crystalMaterialRef.current.emissiveIntensity = 1.7;
    }
  };

  const handlePlasmaHover = (event) => {
    if (!interactive) return;

    event.stopPropagation();
    document.body.style.cursor = "pointer";

    if (plasmaMaterialRef.current) {
      plasmaMaterialRef.current.emissiveIntensity = 5;
    }
  };

  const handlePlasmaLeave = (event) => {
    if (!interactive) return;

    event.stopPropagation();
    document.body.style.cursor = "default";

    if (plasmaMaterialRef.current) {
      plasmaMaterialRef.current.emissiveIntensity = 3.5;
    }
  };

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.16;
      coreRef.current.rotation.x += delta * 0.07;
    }

    if (plasmaRef.current) {
      const pulse = 1 + Math.sin(time * 2.4) * 0.07;
      plasmaRef.current.scale.setScalar(pulse);
      plasmaRef.current.rotation.y -= delta * 0.3;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z += delta * 0.55;
      innerRingRef.current.rotation.x =
        Math.sin(time * 0.5) * 0.15;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.2;
      outerRingRef.current.rotation.x =
        0.9 + Math.sin(time * 0.3) * 0.08;
    }

    if (orbitRef.current) {
      orbitRef.current.rotation.y += delta * 0.24;
      orbitRef.current.rotation.x += delta * 0.12;
    }
  });

  return (
    <group>

      {/* CENTRAL ROTATING CRYSTAL */}
      <group ref={coreRef}>

        <mesh
          geometry={crystalGeometry}
          onClick={
            interactive
              ? (event) => {
                  event.stopPropagation();
                  onSelectComponent?.("crystal");
                }
              : undefined
          }
          onPointerOver={interactive ? handleHover : undefined}
          onPointerOut={interactive ? handleLeave : undefined}
          raycast={interactive ? undefined : () => null}
        >
          <meshPhysicalMaterial
            ref={crystalMaterialRef}
            color="#67e8f9"
            emissive="#087e99"
            emissiveIntensity={1.7}
            metalness={0.65}
            roughness={0.12}
            transparent
            opacity={0.78}
            clearcoat={1}
            clearcoatRoughness={0.08}
            transmission={0.12}
            thickness={0.5}
          />
        </mesh>

        {/* CRYSTAL WIREFRAME */}
        <mesh
          geometry={wireGeometry}
          raycast={() => null}
        >
          <meshBasicMaterial
            color="#a5f3fc"
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        {/* INNER CRYSTAL DETAIL */}
        <mesh scale={0.64} raycast={() => null}>
          <icosahedronGeometry args={[0.82, 1]} />
          <meshBasicMaterial
            color="#67e8f9"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

      </group>

      {/* CENTRAL PLASMA */}
      <mesh
        ref={plasmaRef}
        geometry={plasmaGeometry}
        onClick={
          interactive
            ? (event) => {
                event.stopPropagation();
                onSelectComponent?.("plasma");
              }
            : undefined
        }
        onPointerOver={
          interactive ? handlePlasmaHover : undefined
        }
        onPointerOut={
          interactive ? handlePlasmaLeave : undefined
        }
        raycast={interactive ? undefined : () => null}
      >
        <meshStandardMaterial
          ref={plasmaMaterialRef}
          color="#fb795d"
          emissive="#ff451c"
          emissiveIntensity={3.5}
          metalness={0.35}
          roughness={0.15}
        />
      </mesh>

      {/* INNER CYAN RING */}
      <mesh
        ref={innerRingRef}
        geometry={innerRingGeometry}
        rotation={[Math.PI / 2, 0, 0]}
        raycast={() => null}
      >
        <meshStandardMaterial
          color="#67e8f9"
          emissive="#06b6d4"
          emissiveIntensity={2}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* OUTER ORANGE RING */}
      <mesh
        ref={outerRingRef}
        geometry={ringGeometry}
        rotation={[0.9, 0.3, 0]}
        raycast={() => null}
      >
        <meshStandardMaterial
          color="#fb795d"
          emissive="#fb795d"
          emissiveIntensity={1.7}
          metalness={0.75}
          roughness={0.2}
        />
      </mesh>

      {/* ORBITAL ENERGY RING */}
      <mesh
        ref={orbitRef}
        geometry={orbitGeometry}
        rotation={[0.6, 0.5, 0]}
        raycast={() => null}
      >
        <meshBasicMaterial
          color="#a5f3fc"
          transparent
          opacity={0.38}
        />
      </mesh>

      {/* ENERGY LIGHTING */}
      <pointLight
        color="#67e8f9"
        intensity={9}
        distance={5}
        decay={2}
      />

      <pointLight
        color="#fb795d"
        intensity={5}
        distance={4}
        decay={2}
      />

    </group>
  );
}

export default EnergyCore;
