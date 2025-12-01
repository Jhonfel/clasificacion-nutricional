import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text, Line, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// Componente para la cuadrícula base
function BaseGrid() {
  return (
    <group position={[0, -2, 0]}>
      <gridHelper args={[10, 10, '#4f46e5', '#334155']} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial
          color="#1e293b"
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
}

// Indicador Z-Score flotante
function ZScoreIndicator({ position, zScore, label, color }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group ref={meshRef} position={position}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
        {/* Esfera del indicador */}
        <Sphere args={[0.3, 32, 32]}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
          />
        </Sphere>
        {/* Etiqueta */}
        <Text
          position={[0, 0.6, 0]}
          fontSize={0.2}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {label}
        </Text>
        <Text
          position={[0, 0.35, 0]}
          fontSize={0.15}
          color={color}
          anchorX="center"
          anchorY="middle"
        >
          Z: {zScore}
        </Text>
      </Float>
    </group>
  );
}

// Curva de crecimiento 3D
function GrowthCurve3D({ color, yOffset }) {
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 50; i++) {
      const x = (i / 50) * 6 - 3;
      const y = Math.sin(i * 0.15) * 0.5 + yOffset;
      const z = 0;
      pts.push(new THREE.Vector3(x, y, z));
    }
    return pts;
  }, [yOffset]);

  return (
    <Line
      points={points}
      color={color}
      lineWidth={2}
      dashed={false}
    />
  );
}

// Barras de clasificación
function ClassificationBars({ results }) {
  const indicators = results?.indicators || {};

  const bars = [
    { key: 'PT', label: 'P/T', position: [-2.5, 0, 0] },
    { key: 'TE', label: 'T/E', position: [-0.8, 0, 0] },
    { key: 'IMC', label: 'IMC/E', position: [0.8, 0, 0] },
    { key: 'PE', label: 'P/E', position: [2.5, 0, 0] },
  ];

  return (
    <group position={[0, -1, 2]}>
      {bars.map((bar) => {
        const indicator = indicators[bar.key];
        if (!indicator) return null;

        const zScore = parseFloat(indicator.zScore);
        const height = Math.abs(zScore) * 0.5 + 0.2;
        const yPos = zScore >= 0 ? height / 2 : -height / 2;
        const color = indicator.classification.color;

        return (
          <group key={bar.key} position={bar.position}>
            {/* Barra */}
            <mesh position={[0, yPos, 0]} castShadow>
              <boxGeometry args={[0.6, height, 0.4]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.2}
                metalness={0.5}
                roughness={0.3}
              />
            </mesh>
            {/* Etiqueta */}
            <Text
              position={[0, -0.8, 0]}
              fontSize={0.2}
              color="white"
              anchorX="center"
              anchorY="middle"
            >
              {bar.label}
            </Text>
            {/* Valor Z-Score */}
            <Text
              position={[0, zScore >= 0 ? height + 0.3 : -height - 0.3, 0]}
              fontSize={0.15}
              color={color}
              anchorX="center"
              anchorY="middle"
            >
              {indicator.zScore}
            </Text>
          </group>
        );
      })}

      {/* Línea de referencia (Z = 0) */}
      <Line
        points={[[-4, 0, 0], [4, 0, 0]]}
        color="#64748b"
        lineWidth={1}
        dashed
      />
    </group>
  );
}

// Anillos decorativos animados
function AnimatedRings() {
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.3;
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.2;
    if (ring3Ref.current) ring3Ref.current.rotation.y = t * 0.4;
  });

  return (
    <group position={[0, 1, -3]}>
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2, 0.02, 16, 100]} />
        <meshStandardMaterial color="#4f46e5" emissive="#4f46e5" emissiveIntensity={0.5} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.5, 0.02, 16, 100]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.5} />
      </mesh>
      <mesh ref={ring3Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.2, 0.02, 16, 100]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

// Componente principal de visualización
function GrowthVisualization({ childData, results }) {
  return (
    <group>
      {/* Cuadrícula base */}
      <BaseGrid />

      {/* Anillos decorativos */}
      <AnimatedRings />

      {/* Curvas de referencia */}
      <group position={[0, 0, -2]}>
        <GrowthCurve3D color="#22c55e" yOffset={0} />
        <GrowthCurve3D color="#f59e0b" yOffset={0.5} />
        <GrowthCurve3D color="#f59e0b" yOffset={-0.5} />
        <GrowthCurve3D color="#dc2626" yOffset={1} />
        <GrowthCurve3D color="#dc2626" yOffset={-1} />
      </group>

      {/* Barras de clasificación cuando hay resultados */}
      {results && <ClassificationBars results={results} />}

      {/* Indicadores cuando hay datos */}
      {results && (
        <group>
          {Object.entries(results.indicators).map(([key, indicator], index) => (
            <ZScoreIndicator
              key={key}
              position={[-3 + index * 2, 2, 1]}
              zScore={indicator.zScore}
              label={indicator.shortName}
              color={indicator.classification.color}
            />
          ))}
        </group>
      )}

      {/* Título flotante cuando no hay datos */}
      {!results && (
        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.5}>
          <Text
            position={[0, 2, 0]}
            fontSize={0.5}
            color="#e2e8f0"
            anchorX="center"
            anchorY="middle"
          >
            Clasificacion Nutricional
          </Text>
          <Text
            position={[0, 1.3, 0]}
            fontSize={0.25}
            color="#94a3b8"
            anchorX="center"
            anchorY="middle"
          >
            Ingrese los datos del nino para comenzar
          </Text>
        </Float>
      )}
    </group>
  );
}

export default GrowthVisualization;
