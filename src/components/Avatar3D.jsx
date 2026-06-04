import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function Model({ url, scale = 1 }) {
  const { scene } = useGLTF(url);
  const bounds = new THREE.Box3().setFromObject(scene);
  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());

  const maxDim = Math.max(size.x, size.y, size.z);
  const s = scale / maxDim;

  return (
    <primitive
      object={scene}
      position={[-center.x * s, -center.y * s, -center.z * s]}
      scale={s}
    />
  );
}

function Avatar3D({ modelPath, size = 200 }) {
  const fallbackAvatar = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjQwIDI0MCIgZmlsbD0iI0ZGRkZGRiI+PGNpcmNsZSBjeD0iMTAwIiBjeT0iNTAiIHI9IjM1IiBmaWxsPSIjMjI4MjNDIi8+PHBhdGggZD0iTTUwIDQ1SDg1VjEwMEg1MFY0NVoiIGZpbGw9IiM1QjVGNUYiLz48L3N2Zz4=';

  return (
    <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden' }}>
      <Canvas
        camera={{ position: [0, 1, 2], fov: 50 }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Suspense fallback={null}>
          <Model url={modelPath} />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={2}
        />
      </Canvas>
    </div>
  );
}

export default Avatar3D;
