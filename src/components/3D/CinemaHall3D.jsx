
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
} from "@react-three/drei";

import Seat3D from "./Seat3D";
import CinemaScreen3D from "./CinemaScreen3D";

const rows = [
  { row: "A", category: "Silver" },
  { row: "B", category: "Silver" },
  { row: "C", category: "Gold" },
  { row: "D", category: "Gold" },
  { row: "E", category: "Gold" },
  { row: "F", category: "Premium" },
  { row: "G", category: "Premium" },
];

function CinemaHallScene({
  selectedSeats,
  bookedSeats,
  onSeatSelect,
}) {
  return (
    <>
      <color attach="background" args={["#171622"]} />

      {/* Lighting */}
      <ambientLight intensity={1.2} />
      <hemisphereLight
        skyColor="#b9a9ff"
        groundColor="#171622"
        intensity={0.8}
      />

      <directionalLight
        position={[4, 12, 8]}
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      <pointLight
        position={[-7, 5, -5]}
        color="#7761e8"
        intensity={2.5}
        distance={18}
      />

      <pointLight
        position={[7, 5, -5]}
        color="#e51e46"
        intensity={2}
        distance={18}
      />

      <pointLight
        position={[0, 6, 10]}
        intensity={1.2}
        distance={20}
      />

      {/* Auditorium Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.2, 0]}
        receiveShadow
      >
        <planeGeometry args={[24, 26]} />
        <meshStandardMaterial
          color="#292638"
          roughness={0.95}
        />
      </mesh>

      {/* Side Walls */}
      {[-10.5, 10.5].map((x, index) => (
        <mesh
          key={index}
          position={[x, 3.5, 0]}
          rotation={[
            0,
            index === 0 ? Math.PI / 2 : -Math.PI / 2,
            0,
          ]}
        >
          <planeGeometry args={[26, 7]} />
          <meshStandardMaterial
            color="#242132"
            roughness={0.95}
            side={2}
          />
        </mesh>
      ))}

      {/* Decorative Wall Panels */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {Array.from({ length: 6 }, (_, index) => (
            <mesh
              key={index}
              position={[
                side * 10.43,
                3,
                -9 + index * 3.5,
              ]}
            >
              <boxGeometry args={[0.12, 5.2, 0.12]} />
              <meshStandardMaterial
                color="#51446f"
                roughness={0.6}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Wall Accent Lights */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {Array.from({ length: 5 }, (_, index) => (
            <group
              key={index}
              position={[
                side * 10.3,
                0.9,
                -7 + index * 3.5,
              ]}
            >
              <mesh>
                <boxGeometry args={[0.08, 0.14, 0.8]} />
                <meshBasicMaterial
                  color="#a18aff"
                  toneMapped={false}
                />
              </mesh>

              <pointLight
                color="#7761e8"
                intensity={0.45}
                distance={3}
              />
            </group>
          ))}
        </group>
      ))}

      {/* Cinema Screen */}
      <CinemaScreen3D />

      {/* Raised Seating Platforms */}
      {rows.map((rowData, rowIndex) => (
        <group
          key={rowData.row}
          position={[
            0,
            rowIndex * 0.22 - 0.08,
            rowIndex * 1.45 - 2,
          ]}
        >
          {/* Carpeted Platform */}
          <mesh
            position={[0, -0.02, 0]}
            receiveShadow
            castShadow
          >
            <boxGeometry args={[12.2, 0.18, 1.25]} />
            <meshStandardMaterial
              color="#403047"
              roughness={1}
            />
          </mesh>

          {/* Front Platform Edge */}
          <mesh position={[0, -0.02, 0.64]}>
            <boxGeometry args={[12.2, 0.16, 0.06]} />
            <meshStandardMaterial
              color="#7761e8"
              emissive="#7761e8"
              emissiveIntensity={0.25}
            />
          </mesh>

          {/* Aisle Step Lights */}
          {[-5.85, 5.85].map((x) => (
            <mesh
              key={x}
              position={[x, 0.02, 0.52]}
            >
              <sphereGeometry args={[0.065, 12, 12]} />
              <meshBasicMaterial
                color="#e51e46"
                toneMapped={false}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Cinema Seats */}
      {rows.map((rowData, rowIndex) =>
        Array.from({ length: 10 }, (_, seatIndex) => {
          const seatNumber = `${rowData.row}${seatIndex + 1}`;

          const status = bookedSeats.includes(seatNumber)
            ? "booked"
            : selectedSeats.includes(seatNumber)
            ? "selected"
            : "available";

          return (
            <Seat3D
              key={seatNumber}
              seatNumber={seatNumber}
              category={rowData.category}
              status={status}
              position={[
                (seatIndex - 4.5) * 1.15,
                rowIndex * 0.22,
                rowIndex * 1.45 - 2,
              ]}
              onSelect={onSeatSelect}
            />
          );
        })
      )}

      {/* Floor Shadows */}
      <ContactShadows
        position={[0, -0.18, 0]}
        opacity={0.4}
        scale={21}
        blur={2.5}
        far={6}
        resolution={1024}
      />
    </>
  );
}

function CinemaHall3D({
  selectedSeats = [],
  bookedSeats = [],
  onSeatSelect,
}) {
  return (
    <div className="cinema-3d-container">
      <Canvas
        camera={{
          position: [0, 10, 19],
          fov: 42,
        }}
        shadows
        dpr={[1, 2]}
      >
        <CinemaHallScene
          selectedSeats={selectedSeats}
          bookedSeats={bookedSeats}
          onSeatSelect={onSeatSelect}
        />

        <OrbitControls
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          minDistance={10}
          maxDistance={24}
          minPolarAngle={0.35}
          maxPolarAngle={Math.PI / 2.05}
          target={[0, 1, 0]}
        />
      </Canvas>
    </div>
  );
}

export default CinemaHall3D;
