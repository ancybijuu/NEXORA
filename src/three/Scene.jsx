
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";

import {
  OrbitControls,
  Sparkles,
} from "@react-three/drei";

import EnergyCore from "./EnergyCore";
import CoreParts from "./CoreParts";

function ReactorScene({
  explosionRef,
  onSelectComponent,
  interactive,
}) {
  return (
    <>
      {/* MAIN LIGHTING */}
      <ambientLight intensity={0.65} />

      <directionalLight
        position={[5, 6, 5]}
        intensity={1.5}
      />

      {/* CYAN ENERGY LIGHT */}
      <pointLight
        position={[-3, 2, 3]}
        color="#67e8f9"
        intensity={7}
        distance={6}
      />

      {/* ORANGE ENERGY LIGHT */}
      <pointLight
        position={[3, -2, -3]}
        color="#fb795d"
        intensity={5}
        distance={5}
      />

      {/* CENTRAL ENERGY CORE */}
      <EnergyCore
        interactive={interactive}
        onSelectComponent={onSelectComponent}
      />

      {/* MECHANICAL COMPONENTS */}
      <CoreParts
        explosionRef={explosionRef}
        interactive={interactive}
        onSelectComponent={onSelectComponent}
      />

      {/* CYAN PARTICLES */}
      <Sparkles
        count={30}
        scale={4.5}
        size={1.5}
        speed={0.2}
        opacity={0.6}
        color="#67e8f9"
      />

      {/* ORANGE PARTICLES */}
      <Sparkles
        count={10}
        scale={3}
        size={1.5}
        speed={0.12}
        opacity={0.5}
        color="#fb795d"
      />

      {/* MOUSE ROTATION */}
      {interactive && (
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.55}
          makeDefault
        />
      )}
    </>
  );
}

function Scene({
  explosionRef,
  onSelectComponent,
  interactive = true,
}) {
  return (
    <div
      className={
        interactive
          ? "scene-container"
          : "scene-container scene-background"
      }
    >
      <Canvas
        camera={{
          position: [0, 0, 5.8],
          fov: 45,
        }}
        dpr={1}
        shadows={false}
        frameloop="always"
        performance={{
          min: 0.6,
          max: 1,
          debounce: 200,
        }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <ReactorScene
            explosionRef={explosionRef}
            onSelectComponent={onSelectComponent}
            interactive={interactive}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Scene;
