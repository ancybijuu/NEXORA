
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";

function ComponentModel({ type }) {
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.35;
      groupRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
    }
  });

  const cyan = "#67e8f9";
  const orange = "#fb795d";

  return (
    <group ref={groupRef}>

      {type === "nexus" && (
        <>
          <mesh>
            <icosahedronGeometry args={[0.85, 2]} />
            <meshPhysicalMaterial
              color={cyan}
              metalness={0.35}
              roughness={0.12}
              emissive={cyan}
              emissiveIntensity={0.7}
              wireframe
            />
          </mesh>

          <mesh>
            <octahedronGeometry args={[0.48, 2]} />
            <meshStandardMaterial
              color={orange}
              emissive={orange}
              emissiveIntensity={1.5}
              metalness={0.5}
              roughness={0.2}
            />
          </mesh>

          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.15, 0.035, 12, 100]} />
            <meshStandardMaterial
              color={cyan}
              emissive={cyan}
              emissiveIntensity={2}
            />
          </mesh>
        </>
      )}

      {type === "shell" && (
        <>
          <mesh>
            <icosahedronGeometry args={[1, 1]} />
            <meshStandardMaterial
              color="#183c50"
              metalness={0.9}
              roughness={0.25}
              wireframe
            />
          </mesh>

          <mesh>
            <sphereGeometry args={[0.78, 32, 32]} />
            <meshPhysicalMaterial
              color={cyan}
              transparent
              opacity={0.22}
              metalness={0.5}
              roughness={0.2}
              wireframe
            />
          </mesh>

          {Array.from({ length: 3 }).map((_, i) => (
            <mesh
              key={i}
              rotation={[
                i * 0.7,
                i * 0.8,
                i * 0.5,
              ]}
            >
              <torusGeometry args={[1.12 + i * 0.08, 0.025, 8, 80]} />
              <meshStandardMaterial
                color={i === 1 ? orange : cyan}
                emissive={i === 1 ? orange : cyan}
                emissiveIntensity={1.3}
              />
            </mesh>
          ))}
        </>
      )}

      {type === "plasma" && (
        <>
          <mesh>
            <sphereGeometry args={[0.68, 32, 32]} />
            <meshStandardMaterial
              color={orange}
              emissive={orange}
              emissiveIntensity={2.5}
              roughness={0.2}
            />
          </mesh>

          <mesh>
            <sphereGeometry args={[0.85, 24, 24]} />
            <meshBasicMaterial
              color={orange}
              wireframe
              transparent
              opacity={0.4}
            />
          </mesh>

          <mesh rotation={[Math.PI / 2, 0.4, 0]}>
            <torusGeometry args={[1.1, 0.045, 12, 100]} />
            <meshStandardMaterial
              color={cyan}
              emissive={cyan}
              emissiveIntensity={2}
            />
          </mesh>
        </>
      )}

      {type === "crystal" && (
        <>
          <mesh>
            <octahedronGeometry args={[1, 1]} />
            <meshPhysicalMaterial
              color={cyan}
              metalness={0.3}
              roughness={0.08}
              transmission={0.25}
              transparent
              opacity={0.9}
              emissive={cyan}
              emissiveIntensity={0.5}
            />
          </mesh>

          <mesh scale={0.48}>
            <octahedronGeometry args={[1, 1]} />
            <meshStandardMaterial
              color={orange}
              emissive={orange}
              emissiveIntensity={1.5}
              wireframe
            />
          </mesh>
        </>
      )}

      {type === "conductor" && (
        <>
          {Array.from({ length: 4 }).map((_, i) => (
            <group
              key={i}
              rotation={[0, 0, i * Math.PI / 4]}
            >
              <mesh>
                <cylinderGeometry args={[0.055, 0.055, 2.1, 16]} />
                <meshStandardMaterial
                  color={cyan}
                  emissive={cyan}
                  emissiveIntensity={1.8}
                  metalness={0.8}
                />
              </mesh>

              <mesh position={[0, 1.05, 0]}>
                <sphereGeometry args={[0.13, 16, 16]} />
                <meshStandardMaterial
                  color={orange}
                  emissive={orange}
                  emissiveIntensity={1.5}
                />
              </mesh>
            </group>
          ))}
        </>
      )}

      {type === "stabilizer" && (
        <>
          {[0, 1, 2].map((i) => (
            <mesh
              key={i}
              rotation={[i * 0.65, i * 0.8, i * 0.5]}
            >
              <torusGeometry
                args={[0.8 + i * 0.22, 0.055, 12, 100]}
              />
              <meshStandardMaterial
                color={i === 1 ? orange : cyan}
                metalness={0.85}
                roughness={0.2}
                emissive={i === 1 ? orange : cyan}
                emissiveIntensity={1.1}
              />
            </mesh>
          ))}

          <mesh>
            <sphereGeometry args={[0.25, 24, 24]} />
            <meshStandardMaterial
              color={cyan}
              emissive={cyan}
              emissiveIntensity={2}
            />
          </mesh>
        </>
      )}

      {type === "armor" && (
        <>
          {Array.from({ length: 8 }).map((_, i) => (
            <mesh
              key={i}
              rotation={[0, (i / 8) * Math.PI * 2, 0]}
              position={[
                Math.sin((i / 8) * Math.PI * 2) * 0.65,
                0,
                Math.cos((i / 8) * Math.PI * 2) * 0.65,
              ]}
            >
              <boxGeometry args={[0.42, 1.35, 0.18]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#31576a" : "#183748"}
                metalness={0.9}
                roughness={0.25}
                emissive={i % 2 === 0 ? cyan : orange}
                emissiveIntensity={0.18}
              />
            </mesh>
          ))}
        </>
      )}

      {type === "antenna" && (
        <>
          <mesh position={[0, -0.25, 0]}>
            <cylinderGeometry args={[0.12, 0.2, 1.2, 16]} />
            <meshStandardMaterial
              color="#31576a"
              metalness={0.9}
              roughness={0.25}
            />
          </mesh>

          <mesh position={[0, 0.5, 0]}>
            <sphereGeometry args={[0.2, 24, 24]} />
            <meshStandardMaterial
              color={orange}
              emissive={orange}
              emissiveIntensity={2}
            />
          </mesh>

          {[0.45, 0.75, 1.05].map((radius, i) => (
            <mesh key={i} position={[0, 0.5, 0]}>
              <torusGeometry args={[radius, 0.018, 8, 80]} />
              <meshStandardMaterial
                color={cyan}
                emissive={cyan}
                emissiveIntensity={1.5}
              />
            </mesh>
          ))}
        </>
      )}

    </group>
  );
}

function ComponentPreview({ type }) {
  return (
    <div className="component-preview-canvas">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />

        <pointLight
          position={[3, 3, 3]}
          color="#67e8f9"
          intensity={35}
        />

        <pointLight
          position={[-3, -2, 2]}
          color="#fb795d"
          intensity={18}
        />

        <ComponentModel type={type} />

        <Sparkles
          count={35}
          scale={3.5}
          size={2}
          speed={0.25}
          color="#67e8f9"
        />
      </Canvas>
    </div>
  );
}

export default ComponentPreview;
