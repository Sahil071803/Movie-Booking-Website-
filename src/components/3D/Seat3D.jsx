
import { useState } from "react";
import { Text, RoundedBox } from "@react-three/drei";

function Seat3D({
  seatNumber,
  category = "Silver",
  status = "available",
  position = [0, 0, 0],
  onSelect,
}) {
  const [hovered, setHovered] = useState(false);

  // Seat category colours
  const categoryColors = {
    Silver: "#aeb8ca",
    Gold: "#d9a441",
    Premium: "#8064df",
  };

  // Seat status colours
  const seatColor =
    status === "booked"
      ? "#373943"
      : status === "selected"
      ? "#e51e46"
      : categoryColors[category] || "#aeb8ca";

  const isBooked = status === "booked";

  const handleClick = (event) => {
    event.stopPropagation();

    if (!isBooked && onSelect) {
      onSelect(seatNumber);
    }
  };

  const handlePointerOver = (event) => {
    event.stopPropagation();

    if (!isBooked) {
      setHovered(true);
      document.body.style.cursor = "pointer";
    }
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = "auto";
  };

  return (
    <group
      position={position}
      scale={hovered && !isBooked ? 1.05 : 1}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Metal Seat Base */}
      <mesh position={[0, 0.19, -0.05]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.28, 20]} />
        <meshStandardMaterial
          color="#85838f"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Main Seat Cushion */}
      <RoundedBox
        args={[0.84, 0.24, 0.78]}
        radius={0.1}
        smoothness={5}
        position={[0, 0.43, -0.08]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={seatColor}
          roughness={0.88}
        />
      </RoundedBox>

      {/* Soft Top Cushion - No Large Sphere */}
      <RoundedBox
        args={[0.76, 0.09, 0.67]}
        radius={0.06}
        smoothness={5}
        position={[0, 0.57, -0.08]}
        castShadow
      >
        <meshStandardMaterial
          color={seatColor}
          roughness={0.95}
        />
      </RoundedBox>

      {/* Main Backrest */}
      <RoundedBox
        args={[0.84, 1.02, 0.25]}
        radius={0.12}
        smoothness={5}
        position={[0, 0.98, 0.29]}
        rotation={[-0.1, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={seatColor}
          roughness={0.85}
        />
      </RoundedBox>

      {/* Backrest Padding */}
      <RoundedBox
        args={[0.68, 0.78, 0.08]}
        radius={0.06}
        smoothness={5}
        position={[0, 1.02, 0.44]}
        castShadow
      >
        <meshStandardMaterial
          color={seatColor}
          roughness={0.95}
        />
      </RoundedBox>

      {/* Headrest */}
      <RoundedBox
        args={[0.66, 0.29, 0.25]}
        radius={0.09}
        smoothness={5}
        position={[0, 1.55, 0.29]}
        castShadow
      >
        <meshStandardMaterial
          color={seatColor}
          roughness={0.85}
        />
      </RoundedBox>

      {/* Left Armrest */}
      <RoundedBox
        args={[0.17, 0.25, 0.76]}
        radius={0.06}
        smoothness={5}
        position={[-0.51, 0.59, -0.04]}
        castShadow
      >
        <meshStandardMaterial
          color="#464452"
          roughness={0.65}
        />
      </RoundedBox>

      {/* Right Armrest */}
      <RoundedBox
        args={[0.17, 0.25, 0.76]}
        radius={0.06}
        smoothness={5}
        position={[0.51, 0.59, -0.04]}
        castShadow
      >
        <meshStandardMaterial
          color="#464452"
          roughness={0.65}
        />
      </RoundedBox>

      {/* Left Armrest Metallic Detail */}
      <mesh position={[-0.51, 0.73, -0.04]}>
        <boxGeometry args={[0.12, 0.025, 0.58]} />
        <meshStandardMaterial
          color="#85838f"
          metalness={0.65}
          roughness={0.3}
        />
      </mesh>

      {/* Right Armrest Metallic Detail */}
      <mesh position={[0.51, 0.73, -0.04]}>
        <boxGeometry args={[0.12, 0.025, 0.58]} />
        <meshStandardMaterial
          color="#85838f"
          metalness={0.65}
          roughness={0.3}
        />
      </mesh>

      {/* Left Metal Support */}
      <mesh position={[-0.32, 0.13, 0.04]}>
        <cylinderGeometry args={[0.035, 0.045, 0.24, 16]} />
        <meshStandardMaterial
          color="#888895"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* Right Metal Support */}
      <mesh position={[0.32, 0.13, 0.04]}>
        <cylinderGeometry args={[0.035, 0.045, 0.24, 16]} />
        <meshStandardMaterial
          color="#888895"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* Seat Number */}
      <Text
        position={[0, 1.78, 0.43]}
        fontSize={0.17}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.012}
        outlineColor="#171622"
      >
        {seatNumber}
      </Text>

      {/* Selected Seat Indicator */}
      {status === "selected" && (
        <mesh position={[0, 1.94, 0.43]}>
          <sphereGeometry args={[0.065, 16, 16]} />
          <meshBasicMaterial
            color="#ff526e"
            toneMapped={false}
          />
        </mesh>
      )}
    </group>
  );
}

export default Seat3D;

