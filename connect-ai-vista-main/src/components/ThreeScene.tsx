import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Line } from "@react-three/drei";
import * as THREE from "three";

const ThreeScene = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.Group>(null);

  // Generate node positions
  const particles = useMemo(() => {
    const positions = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, []);

  // Generate connections between nearby nodes
  const connections = useMemo(() => {
    const nodePositions: THREE.Vector3[] = [];
    for (let i = 0; i < particles.length; i += 3) {
      nodePositions.push(
        new THREE.Vector3(particles[i], particles[i + 1], particles[i + 2])
      );
    }

    const lines: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        const distance = nodePositions[i].distanceTo(nodePositions[j]);
        if (distance < 2.5 && lines.length < 200) {
          lines.push([nodePositions[i], nodePositions[j]]);
        }
      }
    }
    return lines;
  }, [particles]);

  // Animate the scene
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.05;
      pointsRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
    }

    if (linesRef.current) {
      linesRef.current.rotation.y = time * 0.05;
      linesRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
    }
  });

  return (
    <>
      {/* Ambient and directional lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} />
      <pointLight position={[-5, -5, -5]} intensity={0.3} color="#10b981" />

      {/* Neural network nodes */}
      <Points ref={pointsRef} positions={particles} stride={3}>
        <PointMaterial
          transparent
          color="#10b981"
          size={0.08}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.8}
        />
      </Points>

      {/* Connection lines */}
      <group ref={linesRef}>
        {connections.map((connection, index) => (
          <Line
            key={index}
            points={connection}
            color="#10b981"
            lineWidth={0.5}
            transparent
            opacity={0.2}
          />
        ))}
      </group>

      {/* Floating metric panels (simplified as planes) */}
      <mesh position={[3, 2, 0]}>
        <planeGeometry args={[1.5, 0.6]} />
        <meshBasicMaterial color="#1a2332" transparent opacity={0.7} />
      </mesh>
      
      <mesh position={[-3, -1, 1]}>
        <planeGeometry args={[1.5, 0.6]} />
        <meshBasicMaterial color="#1a2332" transparent opacity={0.7} />
      </mesh>
    </>
  );
};

export default ThreeScene;
