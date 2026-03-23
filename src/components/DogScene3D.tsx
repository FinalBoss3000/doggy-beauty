import { useRef, useMemo } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import * as THREE from "three";

function DogModel({ scrollY, mouseX }: { scrollY: number; mouseX: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const obj = useLoader(OBJLoader, "/models/dog.obj");
  const texture = useLoader(THREE.TextureLoader, "/models/dog_texture.png");

  useMemo(() => {
    texture.flipY = true;
    texture.colorSpace = THREE.SRGBColorSpace;
    obj.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = new THREE.MeshStandardMaterial({
          map: texture,
          roughness: 0.5,
          metalness: 0.1,
        });
      }
    });
  }, [obj, texture]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      const targetRotationY = scrollY * 0.003 + mouseX * 0.5;
      groupRef.current.rotation.y += (targetRotationY - groupRef.current.rotation.y) * delta * 2;
      groupRef.current.rotation.x = Math.sin(Date.now() * 0.001) * 0.05;
    }
  });

  // Center and scale the model
  const centered = useMemo(() => {
    const box = new THREE.Box3().setFromObject(obj);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = 1.6 / maxDim;
    obj.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    return { scale };
  }, [obj]);

  return (
    <group ref={groupRef} scale={centered.scale}>
      <primitive object={obj} />
    </group>
  );
}

function GlassCube() {
  return (
    <mesh scale={2.2}>
      <boxGeometry args={[1, 1, 1]} />
      <MeshTransmissionMaterial
        backside
        samples={8}
        thickness={0.3}
        chromaticAberration={0.05}
        anisotropy={0.3}
        distortion={0.1}
        distortionScale={0.2}
        temporalDistortion={0.1}
        iridescence={0.5}
        iridescenceIOR={1.5}
        color="#fdf0ed"
        transmission={0.97}
        roughness={0.02}
      />
    </mesh>
  );
}

function Sparkles() {
  const count = 30;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.002;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#d4a853"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

interface DogScene3DProps {
  scrollY: number;
  mouseX: number;
}

export default function DogScene3D({ scrollY, mouseX }: DogScene3DProps) {
  return (
    <div className="w-full h-[400px] md:h-[500px] lg:h-[550px]">
      <Canvas
        camera={{ position: [0, 0.5, 4.5], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#fff5ee" />
        <directionalLight position={[-3, 3, -3]} intensity={0.4} color="#f5d0c5" />
        <pointLight position={[0, 3, 0]} intensity={0.5} color="#d4a853" />

        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
          <GlassCube />
          <DogModel scrollY={scrollY} mouseX={mouseX} />
        </Float>
        <Sparkles />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
