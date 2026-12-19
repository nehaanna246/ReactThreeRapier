import { createRoot } from "react-dom/client";
import { Canvas } from "@react-three/fiber";
import { Physics, RigidBody, CuboidCollider } from "@react-three/rapier";
import { Suspense } from "react";

const colors = ["#ff4d6d", "#4dabf7", "#ffd43b", "#69db7c", "#b197fc"];
function Scene() {
  return (
    <Physics gravity={[0, -9.81, 0]}>
      {Array.from({ length: 15 }, (_, i) => (
        <RigidBody key={i} position={[(i % 5) - 2, 3 + Math.floor(i / 5) * 1.3, (i % 3) * 0.3]} rotation={[i, i * 0.5, 0]} colliders="cuboid">
          <mesh castShadow><boxGeometry args={[0.8, 0.8, 0.8]} /><meshStandardMaterial color={colors[i % 5]} /></mesh>
        </RigidBody>
      ))}
      <RigidBody type="fixed">
        <CuboidCollider args={[10, 0.5, 10]} position={[0, -0.5, 0]} />
        <mesh receiveShadow position={[0, -0.5, 0]}><boxGeometry args={[20, 1, 20]} /><meshStandardMaterial color="#2b2d42" /></mesh>
      </RigidBody>
    </Physics>
  );
}
createRoot(document.getElementById("root")!).render(
  <Canvas shadows camera={{ position: [0, 4, 9], fov: 45 }}>
    <color attach="background" args={["#edf2f4"]} />
    <ambientLight intensity={0.6} />
    <directionalLight castShadow position={[5, 10, 5]} intensity={1.6} />
    <Suspense fallback={null}><Scene /></Suspense>
  </Canvas>
);
