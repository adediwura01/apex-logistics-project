import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Center, Edges } from '@react-three/drei';
import * as THREE from 'three';

function RealisticContainer({ isDelayed }) {
  const groupRef = useRef();

  // Floating rotation mechanics to show off light reflections
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
      groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.03;
    }
  });

  // Global industrial specifications
  const baseRed = '#c62828'; // Fire-engine red lacquer base finish
  const activeColor = isDelayed ? '#d32f2f' : baseRed;

  // Programmatic 2D Canvas Decal Engine to print crisp stencil text labels
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Fill base texture matching the container lacquer skin tint
    ctx.fillStyle = activeColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Render white stencil-style data serial tracking indices
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px "Courier New", monospace';
    ctx.fillText('ALLU 521653 5', 620, 180);
    ctx.font = 'bold 32px "Courier New", monospace';
    ctx.fillText('22G1', 620, 230);
    ctx.font = '24px sans-serif';
    ctx.fillText('IC 70', 620, 310);

    // Render safety-yellow warning dimensional footprint plate sticker
    ctx.fillStyle = '#fdd835'; // Safety Yellow Accent
    ctx.fillRect(620, 255, 140, 32);
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText("2.6m 8'6\"", 645, 278);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  }, [activeColor]);

  // High-density math grid array for compiling tightly grouped corrugation structural columns
  const ribPositions = useMemo(() => {
    const positions = [];
    for (let i = -1.12; i <= 1.12; i += 0.12) {
      positions.push(Number(i.toFixed(2)));
    }
    return positions;
  }, []);

  return (
    <group ref={groupRef}>
      
      {/* 1. Main Core Structural Wall Assemblies */}
      {/* Front panel with decals */}
      <mesh position={[0, 0, 0.6]} castShadow receiveShadow>
        <planeGeometry args={[2.4, 1.2]} />
        <meshStandardMaterial map={texture} roughness={0.35} metalness={0.7} />
      </mesh>
      
      {/* Rear plain wall block */}
      <mesh position={[0, 0, -0.6]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
        <planeGeometry args={[2.4, 1.2]} />
        <meshStandardMaterial color={activeColor} roughness={0.35} metalness={0.7} />
      </mesh>

      {/* Top and bottom utility panel structures */}
      <mesh position={[0, 0.6, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.4, 1.2]} />
        <meshStandardMaterial color={activeColor} roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0, -0.6, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.4, 1.2]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} metalness={0.2} /> {/* Industrial undercarriage */}
      </mesh>

      {/* Left/Right End Door Caps */}
      <mesh position={[1.2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.2, 1.2]} />
        <meshStandardMaterial color={activeColor} roughness={0.35} metalness={0.7} />
      </mesh>
      <mesh position={[-1.2, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.2, 1.2]} />
        <meshStandardMaterial color={activeColor} roughness={0.35} metalness={0.7} />
      </mesh>

      {/* 2. Heavy-Duty Top and Bottom Longitudinal Side Rails */}
      <mesh position={[0, 0.6, 0.6]} castShadow>
        <boxGeometry args={[2.44, 0.05, 0.05]} />
        <meshStandardMaterial color={activeColor} roughness={0.3} metalness={0.8} />
      </mesh>
      <mesh position={[0, -0.6, 0.6]} castShadow>
        <boxGeometry args={[2.44, 0.05, 0.05]} />
        <meshStandardMaterial color={activeColor} roughness={0.3} metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.6, -0.6]} castShadow>
        <boxGeometry args={[2.44, 0.05, 0.05]} />
        <meshStandardMaterial color={activeColor} roughness={0.3} metalness={0.8} />
      </mesh>
      <mesh position={[0, -0.6, -0.6]} castShadow>
        <boxGeometry args={[2.44, 0.05, 0.05]} />
        <meshStandardMaterial color={activeColor} roughness={0.3} metalness={0.8} />
      </mesh>

      {/* 3. Deep Corrugated Steel Ridges Loop (Front & Back Faces) */}
      {ribPositions.map((pos, index) => (
        <group key={index}>
          <mesh position={[pos, 0, 0.61]}>
            <boxGeometry args={[0.04, 1.15, 0.02]} />
            <meshStandardMaterial color={activeColor} roughness={0.35} metalness={0.75} />
          </mesh>
          <mesh position={[pos, 0, -0.61]}>
            <boxGeometry args={[0.04, 1.15, 0.02]} />
            <meshStandardMaterial color={activeColor} roughness={0.35} metalness={0.75} />
          </mesh>
        </group>
      ))}

      {/* 4. Eight High-Fidelity Corner Casting Blocks (ISO Twistlock pockets) */}
      {[
        [1.21, 0.6, 0.61], [1.21, 0.6, -0.61], [-1.21, 0.6, 0.61], [-1.21, 0.6, -0.61],
        [1.21, -0.6, 0.61], [1.21, -0.6, -0.61], [-1.21, -0.6, 0.61], [-1.21, -0.6, -0.61]
      ].map((coords, idx) => (
        <mesh key={idx} position={coords}>
          <boxGeometry args={[0.06, 0.06, 0.06]} />
          <meshStandardMaterial color="#475569" roughness={0.2} metalness={0.9} /> {/* Heavy iron locks */}
          <Edges color="#0f172a" thickness={1.5} />
        </mesh>
      ))}
    </group>
  );
}

export default function CargoModel({ isDelayed }) {
  return (
    <>
      {/* High-Resolution Cinematic Three-Point PBR Studio Lighting Elements */}
      <ambientLight intensity={1.2} />
      
      {/* Crisp overhead sky sun direction mapping out panel ridges */}
      <directionalLight position={[5, 10, 3]} intensity={2.2} castShadow />
      
      {/* Intense fill side profile mapping sharp metallic gradients */}
      <pointLight position={[5, 2, 4]} intensity={1.5} color="#ffffff" />
      
      {/* Soft color bounce from underneath */}
      <pointLight position={[-4, -3, -2]} intensity={0.8} color="#94a3b8" />
      
      <Center>
        <RealisticContainer isDelayed={isDelayed} />
      </Center>

      <OrbitControls 
        enableZoom={true} 
        maxDistance={5.0} 
        minDistance={2.4} 
        enablePan={false} 
      />
    </>
  );
}
