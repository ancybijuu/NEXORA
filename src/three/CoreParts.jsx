
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ARMOR_COUNT = 8;
const CONNECTOR_COUNT = 4;

const ARMOR_ANGLES = Array.from(
  { length: ARMOR_COUNT },
  (_, i) => (i / ARMOR_COUNT) * Math.PI * 2
);

const CONNECTOR_ANGLES = Array.from(
  { length: CONNECTOR_COUNT },
  (_, i) => (i / CONNECTOR_COUNT) * Math.PI * 2
);

const ARMOR_POSITIONS = ARMOR_ANGLES.map((angle) => [
  Math.sin(angle) * 1.45,
  Math.cos(angle) * 1.45,
  0,
]);

const CONNECTOR_POSITIONS = CONNECTOR_ANGLES.map((angle) => [
  Math.sin(angle) * 0.85,
  Math.cos(angle) * 0.85,
  0,
]);

export default function CoreParts({
  explosionRef,
  onSelectComponent,
  interactive = true,
}) {
  const cyanRingRef = useRef(null);
  const orangeRingRef = useRef(null);
  const innerRingRef = useRef(null);

  const upperRef = useRef(null);
  const lowerRef = useRef(null);

  const armorRefs = useRef([]);
  const connectorRefs = useRef([]);

  // GEOMETRIES
  const geometries = useMemo(
    () => ({
      armor: new THREE.BoxGeometry(0.48, 0.72, 0.14),

      armorDetail: new THREE.BoxGeometry(
        0.29,
        0.045,
        0.025
      ),

      bolt: new THREE.SphereGeometry(0.035, 10, 10),

      connector: new THREE.CylinderGeometry(
        0.035,
        0.035,
        0.55,
        10
      ),

      stabilizer: new THREE.CylinderGeometry(
        0.09,
        0.09,
        0.65,
        16
      ),

      cyanRing: new THREE.TorusGeometry(
        1.7,
        0.035,
        12,
        80
      ),

      orangeRing: new THREE.TorusGeometry(
        1.9,
        0.025,
        12,
        80
      ),

      innerRing: new THREE.TorusGeometry(
        1.35,
        0.012,
        8,
        80
      ),
    }),
    []
  );

  // ARMOR MATERIALS
  const armorMaterials = useMemo(
    () =>
      Array.from({ length: ARMOR_COUNT }, (_, index) =>
        new THREE.MeshStandardMaterial({
          color: index % 2 === 0 ? "#263746" : "#34495b",
          emissive: index % 2 === 0 ? "#087e99" : "#123e54",
          emissiveIntensity: 0.65,
          metalness: 0.9,
          roughness: 0.25,
        })
      ),
    []
  );

  // CYAN MATERIAL
  const cyanMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#67e8f9",
        emissive: "#06b6d4",
        emissiveIntensity: 2,
        metalness: 0.8,
        roughness: 0.18,
      }),
    []
  );

  // ORANGE MATERIAL
  const orangeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#fb795d",
        emissive: "#f97316",
        emissiveIntensity: 1.8,
        metalness: 0.8,
        roughness: 0.2,
      }),
    []
  );

  // METAL MATERIAL
  const metalMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#94a3b8",
        metalness: 0.9,
        roughness: 0.22,
      }),
    []
  );

  // CONNECTOR MATERIAL
  const connectorMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#64748b",
        emissive: "#67e8f9",
        emissiveIntensity: 0.9,
        metalness: 0.85,
        roughness: 0.2,
      }),
    []
  );

  // CONTINUOUS REACTOR ANIMATION
  useFrame((_, delta) => {
    const progress = THREE.MathUtils.clamp(
      explosionRef?.current?.value ?? 0,
      0,
      1
    );

    const explosion = THREE.MathUtils.smoothstep(
      progress,
      0.08,
      0.82
    );

    // CYAN ENERGY RING
    if (cyanRingRef.current) {
      const ring = cyanRingRef.current;

      ring.position.y = THREE.MathUtils.damp(
        ring.position.y,
        0.15 + explosion * 0.85,
        5,
        delta
      );

      ring.rotation.x = THREE.MathUtils.damp(
        ring.rotation.x,
        0.4 + explosion * 0.35,
        4,
        delta
      );

      ring.rotation.z += delta * 0.12;
    }

    // ORANGE ENERGY RING
    if (orangeRingRef.current) {
      const ring = orangeRingRef.current;

      ring.position.y = THREE.MathUtils.damp(
        ring.position.y,
        -0.15 - explosion * 0.85,
        5,
        delta
      );

      ring.rotation.x = THREE.MathUtils.damp(
        ring.rotation.x,
        -0.4 - explosion * 0.35,
        4,
        delta
      );

      ring.rotation.z -= delta * 0.1;
    }

    // INNER RING
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z += delta * 0.2;
    }

    // UPPER STABILIZER
    if (upperRef.current) {
      upperRef.current.position.y = THREE.MathUtils.damp(
        upperRef.current.position.y,
        1.05 + explosion * 1.3,
        5,
        delta
      );
    }

    // LOWER STABILIZER
    if (lowerRef.current) {
      lowerRef.current.position.y = THREE.MathUtils.damp(
        lowerRef.current.position.y,
        -1.05 - explosion * 1.3,
        5,
        delta
      );
    }

    // ARMOR PANELS
    for (let i = 0; i < ARMOR_COUNT; i++) {
      const panel = armorRefs.current[i];

      if (!panel) continue;

      const angle = ARMOR_ANGLES[i];
      const distance = 1.45 + explosion * 1.25;

      panel.position.x = THREE.MathUtils.damp(
        panel.position.x,
        Math.sin(angle) * distance,
        5,
        delta
      );

      panel.position.y = THREE.MathUtils.damp(
        panel.position.y,
        Math.cos(angle) * distance,
        5,
        delta
      );

      panel.rotation.z = THREE.MathUtils.damp(
        panel.rotation.z,
        -angle + explosion * 0.25,
        4,
        delta
      );
    }

    // INTERNAL CONNECTORS
    for (let i = 0; i < CONNECTOR_COUNT; i++) {
      const connector = connectorRefs.current[i];

      if (!connector) continue;

      const angle = CONNECTOR_ANGLES[i];
      const distance = 0.85 + explosion * 0.65;

      connector.position.x = THREE.MathUtils.damp(
        connector.position.x,
        Math.sin(angle) * distance,
        5,
        delta
      );

      connector.position.y = THREE.MathUtils.damp(
        connector.position.y,
        Math.cos(angle) * distance,
        5,
        delta
      );
    }
  });

  // ARMOR HOVER EFFECT
  function handleArmorHover(event, material) {
    if (!interactive) return;

    event.stopPropagation();

    material.emissiveIntensity = 1.8;
  }

  // ARMOR HOVER RESET
  function handleArmorLeave(material) {
    if (!interactive) return;

    material.emissiveIntensity = 0.65;
  }

  return (
    <group>
      {/* CYAN OUTER RING */}
      <group ref={cyanRingRef} rotation={[0.4, 0, 0]}>
        <mesh
          geometry={geometries.cyanRing}
          material={cyanMaterial}
          onClick={
            interactive
              ? (event) => {
                  event.stopPropagation();
                  onSelectComponent?.("cyanRing");
                }
              : undefined
          }
          raycast={interactive ? undefined : () => null}
        />
      </group>

      {/* ORANGE OUTER RING */}
      <group ref={orangeRingRef} rotation={[-0.4, 0, 0]}>
        <mesh
          geometry={geometries.orangeRing}
          material={orangeMaterial}
          onClick={
            interactive
              ? (event) => {
                  event.stopPropagation();
                  onSelectComponent?.("orangeRing");
                }
              : undefined
          }
          raycast={interactive ? undefined : () => null}
        />
      </group>

      {/* INNER STRUCTURAL RING */}
      <mesh
        ref={innerRingRef}
        geometry={geometries.innerRing}
        rotation={[Math.PI / 2, 0, 0]}
        material={metalMaterial}
        raycast={() => null}
      />

      {/* UPPER STABILIZER */}
      <mesh
        ref={upperRef}
        position={[0, 1.05, 0]}
        geometry={geometries.stabilizer}
        material={metalMaterial}
        onClick={
          interactive
            ? (event) => {
                event.stopPropagation();
                onSelectComponent?.("upper");
              }
            : undefined
        }
        raycast={interactive ? undefined : () => null}
      />

      {/* LOWER STABILIZER */}
      <mesh
        ref={lowerRef}
        position={[0, -1.05, 0]}
        geometry={geometries.stabilizer}
        rotation={[0, 0, Math.PI / 2]}
        material={orangeMaterial}
        onClick={
          interactive
            ? (event) => {
                event.stopPropagation();
                onSelectComponent?.("lower");
              }
            : undefined
        }
        raycast={interactive ? undefined : () => null}
      />

      {/* ARMOR PANELS */}
      {ARMOR_POSITIONS.map((position, index) => {
        const material = armorMaterials[index];

        return (
          <group
            key={`armor-${index}`}
            ref={(element) => {
              armorRefs.current[index] = element;
            }}
            position={position}
            rotation={[0, 0, -ARMOR_ANGLES[index]]}
          >
            {/* MAIN METALLIC ARMOR */}
            <mesh
              geometry={geometries.armor}
              material={material}
              onPointerOver={
                interactive
                  ? (event) => handleArmorHover(event, material)
                  : undefined
              }
              onPointerOut={
                interactive
                  ? () => handleArmorLeave(material)
                  : undefined
              }
              onClick={
                interactive
                  ? (event) => {
                      event.stopPropagation();
                      onSelectComponent?.("armor");
                    }
                  : undefined
              }
              raycast={interactive ? undefined : () => null}
            />

            {/* GLOWING FRONT DETAIL */}
            <mesh
              geometry={geometries.armorDetail}
              position={[0, 0, 0.085]}
              material={cyanMaterial}
              raycast={() => null}
            />

            {/* MECHANICAL BOLTS */}
            <mesh
              geometry={geometries.bolt}
              position={[-0.16, 0.27, 0.09]}
              material={metalMaterial}
              raycast={() => null}
            />

            <mesh
              geometry={geometries.bolt}
              position={[0.16, -0.27, 0.09]}
              material={metalMaterial}
              raycast={() => null}
            />
          </group>
        );
      })}

      {/* INTERNAL CONNECTORS */}
      {CONNECTOR_POSITIONS.map((position, index) => (
        <mesh
          key={`connector-${index}`}
          ref={(element) => {
            connectorRefs.current[index] = element;
          }}
          position={position}
          rotation={[0, 0, CONNECTOR_ANGLES[index]]}
          geometry={geometries.connector}
          material={connectorMaterial}
          onClick={
            interactive
              ? (event) => {
                  event.stopPropagation();
                  onSelectComponent?.("connector");
                }
              : undefined
          }
          raycast={interactive ? undefined : () => null}
        />
      ))}
    </group>
  );
}
