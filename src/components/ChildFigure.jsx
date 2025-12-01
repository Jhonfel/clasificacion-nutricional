import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sphere } from '@react-three/drei';

function ChildFigure({ childData, results }) {
  const groupRef = useRef();

  // Obtener clasificación general basada en IMC
  const imcIndicator = results?.indicators?.IMC;
  const mainColor = imcIndicator?.classification?.color || '#22c55e';

  // Calcular escala basada en Z-Score
  const zScore = parseFloat(imcIndicator?.zScore || 0);
  const bodyScale = 1 + (zScore * 0.1);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={groupRef} position={[0, 0, 0]}>
        {/* Cabeza */}
        <Sphere args={[0.35, 32, 32]} position={[0, 1.5, 0]}>
          <meshStandardMaterial
            color="#fcd34d"
            emissive="#fcd34d"
            emissiveIntensity={0.1}
            metalness={0.3}
            roughness={0.7}
          />
        </Sphere>

        {/* Ojos */}
        <Sphere args={[0.06, 16, 16]} position={[-0.12, 1.55, 0.3]}>
          <meshStandardMaterial color="#1e293b" />
        </Sphere>
        <Sphere args={[0.06, 16, 16]} position={[0.12, 1.55, 0.3]}>
          <meshStandardMaterial color="#1e293b" />
        </Sphere>

        {/* Sonrisa */}
        <mesh position={[0, 1.4, 0.32]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.08, 0.02, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#dc2626" />
        </mesh>

        {/* Cuerpo */}
        <mesh position={[0, 0.7, 0]} scale={[1, 1, bodyScale]}>
          <capsuleGeometry args={[0.3, 0.6, 8, 16]} />
          <meshStandardMaterial
            color={mainColor}
            emissive={mainColor}
            emissiveIntensity={0.2}
            metalness={0.4}
            roughness={0.6}
          />
        </mesh>

        {/* Brazos */}
        <mesh position={[-0.5, 0.8, 0]} rotation={[0, 0, 0.5]}>
          <capsuleGeometry args={[0.08, 0.4, 8, 16]} />
          <meshStandardMaterial color="#fcd34d" />
        </mesh>
        <mesh position={[0.5, 0.8, 0]} rotation={[0, 0, -0.5]}>
          <capsuleGeometry args={[0.08, 0.4, 8, 16]} />
          <meshStandardMaterial color="#fcd34d" />
        </mesh>

        {/* Piernas */}
        <mesh position={[-0.15, 0, 0]}>
          <capsuleGeometry args={[0.1, 0.4, 8, 16]} />
          <meshStandardMaterial color="#3b82f6" />
        </mesh>
        <mesh position={[0.15, 0, 0]}>
          <capsuleGeometry args={[0.1, 0.4, 8, 16]} />
          <meshStandardMaterial color="#3b82f6" />
        </mesh>

        {/* Indicador de estado sobre la cabeza */}
        <group position={[0, 2.1, 0]}>
          <mesh>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial
              color={mainColor}
              emissive={mainColor}
              emissiveIntensity={0.5}
              transparent
              opacity={0.8}
            />
          </mesh>
        </group>

        {/* Datos del niño */}
        {childData && (
          <group position={[1.2, 1, 0]}>
            <mesh position={[0, 0, -0.05]}>
              <planeGeometry args={[1.2, 0.8]} />
              <meshStandardMaterial
                color="#1e293b"
                transparent
                opacity={0.9}
              />
            </mesh>
          </group>
        )}
      </group>
    </Float>
  );
}

export default ChildFigure;
