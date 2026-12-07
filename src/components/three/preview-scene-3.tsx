"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { ContactShadows, RoundedBox } from "@react-three/drei"
import { useRef } from "react"
import * as THREE from "three"

/**
 * Preview scene per Opzione 3 — "Banco artigiano".
 * Piano circolare in legno chiaro, 5 oggetti riconoscibili (libro, moduli di
 * codice, nodo neurale, penna, megafono). Luci da studio fotografico warm.
 */
export function PreviewScene3() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 3.2, 5.6], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.1
      }}
    >
      <hemisphereLight args={[0xfff3dc, 0xc9b998, 0.6]} />
      <directionalLight position={[3, 7, 4]} intensity={2.4} color="#fff2d6" />
      <directionalLight position={[-6, 3, -3]} intensity={0.5} color="#d3e2ff" />

      {/* Desk surface */}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[5.5, 64]} />
        <meshPhysicalMaterial color="#d6c6a5" roughness={0.88} clearcoat={0.05} />
      </mesh>

      <Book />
      <CodeStack />
      <NeuralNode />
      <Pen />
      <Megaphone />

      <ContactShadows
        position={[0, 0.005, 0]}
        opacity={0.38}
        scale={8}
        blur={2.2}
        far={2}
        color="#2a1810"
        resolution={512}
      />
    </Canvas>
  )
}

/* ─── STRATEGIA · Libro aperto ─────────────────────────────── */
function Book() {
  return (
    <group position={[-2.1, 0.09, 0.6]} rotation={[0, 0.3, 0]}>
      <RoundedBox args={[1.25, 0.18, 0.95]} radius={0.03} smoothness={3}>
        <meshPhysicalMaterial color="#1a4a8e" roughness={0.6} clearcoat={0.15} />
      </RoundedBox>
      <mesh position={[0, 0.095, 0]}>
        <boxGeometry args={[1.2, 0.025, 0.9]} />
        <meshPhysicalMaterial color="#f4ecd7" roughness={0.9} />
      </mesh>
      {/* spine ribbon */}
      <mesh position={[0.1, 0.12, 0]}>
        <boxGeometry args={[0.04, 0.012, 0.95]} />
        <meshPhysicalMaterial color="#c76a44" roughness={0.6} />
      </mesh>
    </group>
  )
}

/* ─── SVILUPPO · Pila di moduli di codice ──────────────────── */
function CodeStack() {
  const g = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (!g.current) return
    g.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.3) * 0.08
  })
  return (
    <group ref={g} position={[-0.5, 0, 1.6]}>
      <mesh position={[0, 0.18, 0]} rotation={[0, 0.3, 0]}>
        <boxGeometry args={[0.62, 0.36, 0.62]} />
        <meshPhysicalMaterial color="#14a68b" roughness={0.55} clearcoat={0.2} />
      </mesh>
      <mesh position={[0.17, 0.55, 0.09]} rotation={[0, -0.2, 0]}>
        <boxGeometry args={[0.4, 0.3, 0.4]} />
        <meshPhysicalMaterial color="#1fb89b" roughness={0.55} clearcoat={0.2} />
      </mesh>
      <mesh position={[-0.05, 0.85, -0.05]} rotation={[0, 0.5, 0]}>
        <boxGeometry args={[0.25, 0.25, 0.25]} />
        <meshPhysicalMaterial color="#14d6b4" roughness={0.55} clearcoat={0.25} />
      </mesh>
    </group>
  )
}

/* ─── INTELLIGENZA · Nodo neurale (3 sfere + connettori) ───── */
function NeuralNode() {
  const g = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (!g.current) return
    g.current.rotation.y = clock.getElapsedTime() * 0.15
  })
  return (
    <group ref={g} position={[1.2, 0.3, 0.9]}>
      <mesh>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshPhysicalMaterial
          color="#9b6dff"
          roughness={0.5}
          clearcoat={0.3}
          sheen={0.4}
          sheenColor="#c5aaff"
        />
      </mesh>
      <mesh position={[0.48, 0.38, -0.15]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshPhysicalMaterial color="#b58dff" roughness={0.5} clearcoat={0.3} />
      </mesh>
      <mesh position={[-0.32, 0.4, 0.3]}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshPhysicalMaterial color="#8a5fe8" roughness={0.5} clearcoat={0.3} />
      </mesh>
      {/* connectors */}
      <mesh position={[0.24, 0.19, -0.075]} rotation={[0, 0, -0.9]}>
        <cylinderGeometry args={[0.022, 0.022, 0.6, 12]} />
        <meshPhysicalMaterial color="#6e4ec4" roughness={0.6} />
      </mesh>
      <mesh position={[-0.16, 0.2, 0.15]} rotation={[0, 0, 0.9]}>
        <cylinderGeometry args={[0.022, 0.022, 0.52, 12]} />
        <meshPhysicalMaterial color="#6e4ec4" roughness={0.6} />
      </mesh>
    </group>
  )
}

/* ─── BRAND · Penna da designer ────────────────────────────── */
function Pen() {
  return (
    <group position={[2.5, 0.1, -0.2]} rotation={[0, 0.4, Math.PI / 2 - 0.35]}>
      <mesh>
        <cylinderGeometry args={[0.07, 0.07, 1.5, 24]} />
        <meshPhysicalMaterial color="#d85f73" roughness={0.45} clearcoat={0.3} />
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <coneGeometry args={[0.07, 0.3, 24]} />
        <meshPhysicalMaterial color="#1a1510" roughness={0.6} />
      </mesh>
      <mesh position={[0, -0.82, 0]}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshPhysicalMaterial color="#8a2836" roughness={0.4} metalness={0.3} />
      </mesh>
    </group>
  )
}

/* ─── MARKETING · Megafono ─────────────────────────────────── */
function Megaphone() {
  return (
    <group position={[1.7, 0.1, 1.6]} rotation={[0, -0.7, 0]}>
      {/* horn */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.55, 1.1, 32, 1, true]} />
        <meshPhysicalMaterial
          color="#fbbf24"
          roughness={0.5}
          clearcoat={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* body */}
      <mesh position={[-0.6, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.17, 0.17, 0.35, 24]} />
        <meshPhysicalMaterial color="#1a1510" roughness={0.6} />
      </mesh>
      {/* handle */}
      <mesh position={[-0.78, -0.18, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.4, 16]} />
        <meshPhysicalMaterial color="#1a1510" roughness={0.6} />
      </mesh>
    </group>
  )
}
