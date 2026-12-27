
import { Text } from "@react-three/drei";

function CinemaScreen3D() {
  return (
    <group position={[0, 3.8, -7]}>

      {/* Outer Screen Frame */}
      <mesh position={[0, 0, -0.18]}>
        <boxGeometry args={[13, 5.8, 0.35]} />
        <meshStandardMaterial
          color="#171622"
          metalness={0.5}
          roughness={0.35}
        />
      </mesh>

      {/* Screen Border */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[12.65, 5.45]} />
        <meshBasicMaterial color="#7761e8" />
      </mesh>

      {/* Main Projection Screen */}
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[12.35, 5.15]} />
        <meshBasicMaterial color="#25243b" />
      </mesh>

      {/* Screen Glow */}
      <pointLight
        position={[0, 0, 1.2]}
        intensity={2.5}
        distance={13}
        color="#7761e8"
      />

      {/* Branding */}
      <Text
        position={[0, 0.45, 0.08]}
        fontSize={0.95}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        CINEBOOK
      </Text>

      <Text
        position={[0, -0.45, 0.08]}
        fontSize={0.3}
        color="#c5c1e8"
        anchorX="center"
        anchorY="middle"
      >
        YOUR MOVIE EXPERIENCE
      </Text>

      {/* Bottom Red Accent */}
      <mesh position={[0, -2.95, 0.05]}>
        <boxGeometry args={[12.7, 0.1, 0.12]} />
        <meshStandardMaterial
          color="#e51e46"
          emissive="#e51e46"
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* Side Accent Lights */}
      {[-6.25, 6.25].map((x) => (
        <mesh key={x} position={[x, 0, 0.06]}>
          <boxGeometry args={[0.07, 5.3, 0.08]} />
          <meshBasicMaterial color="#e51e46" />
        </mesh>
      ))}

    </group>
  );
}

export default CinemaScreen3D;
