import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Environment, Float, Text3D, Center } from '@react-three/drei';
import { Suspense } from 'react';
import GrowthVisualization from './GrowthVisualization';
import ChildFigure from './ChildFigure';

function LoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshStandardMaterial color="#4f46e5" wireframe />
    </mesh>
  );
}

function Scene3D({ childData, results }) {
  return (
    <div className="scene-container">
      <Canvas
        camera={{ position: [0, 2, 8], fov: 50 }}
        style={{ background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)' }}
      >
        <Suspense fallback={<LoadingFallback />}>
          {/* Iluminación */}
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, 5, -10]} intensity={0.5} color="#60a5fa" />
          <spotLight
            position={[0, 10, 0]}
            angle={0.3}
            penumbra={1}
            intensity={0.8}
            castShadow
          />

          {/* Fondo con estrellas */}
          <Stars radius={100} depth={50} count={2000} factor={4} fade speed={1} />

          {/* Visualización principal */}
          <GrowthVisualization childData={childData} results={results} />

          {/* Figura del niño */}
          {childData && results && (
            <ChildFigure childData={childData} results={results} />
          )}

          {/* Controles de órbita */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={3}
            maxDistance={20}
            autoRotate={!results}
            autoRotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Scene3D;
