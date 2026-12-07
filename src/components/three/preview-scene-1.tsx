"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { ContactShadows } from "@react-three/drei"
import { useRef } from "react"
import * as THREE from "three"

/**
 * Preview scene per Opzione 1 — "Orbit light + materiali".
 * Un oggetto grosso (toro clay terracotta) al centro, 5 "material chips"
 * sparsi che rappresentano i materiali dei 5 servizi. Sfondo chiaro, luci
 * da studio fotografico calde.
 */
export function PreviewScene1() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.0, 5.6], fov: 36 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.15
      }}
    >
      <hemisphereLight args={[0xfff5e6, 0xd9ccb8, 0.9]} />
      <directionalLight position={[4, 6, 3]} intensity={2.4} color="#fff0d8" />
      <directionalLight position={[-5, 3, -2]} intensity={0.55} color="#dceaff" />

      <CentralRing />

      <MaterialChip
        pos={[-2.5, 0.5, 0.8]}
        rot={[0.3, 0.4, 0]}
        color="#e8dcc4"
        shape="cube"
        roughness={0.3}
        clearcoat={0.5}
      />
      <MaterialChip
        pos={[2.4, 0.85, -0.3]}
        rot={[0.5, 0.2, 0.3]}
        color="#1a1f2a"
        shape="rock"
        roughness={0.9}
        clearcoat={0.08}
      />
      <MaterialChip
        pos={[-2.0, -1.05, 0.9]}
        rot={[0, 0.5, 0]}
        color="#e8b749"
        shape="disc"
        roughness={0.45}
        clearcoat={0.6}
      />
      <MaterialChip
        pos={[2.5, -0.95, 0.3]}
        rot={[0.2, 0.8, 0.1]}
        color="#6e7a52"
        shape="bar"
        roughness={0.75}
        clearcoat={0.1}
      />
      <MaterialChip
        pos={[-0.3, 1.8, -0.4]}
        rot={[0.4, 0.2, 0]}
        color="#9db8d6"
        shape="drop"
        roughness={0.3}
        clearcoat={0.7}
      />

      <ContactShadows
        position={[0, -1.7, 0]}
        opacity={0.42}
        scale={9}
        blur={2.8}
        far={3.5}
        color="#2a1810"
        resolution={512}
      />
    </Canvas>
  )
}

function CentralRing() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime()
    ref.current.rotation.y = Math.sin(t * 0.3) * 0.25 + 0.35
    ref.current.rotation.x = -0.3 + Math.sin(t * 0.25) * 0.08
  })
  return (
    <mesh ref={ref}>
      <torusGeometry args={[1.35, 0.3, 48, 96]} />
      <meshPhysicalMaterial
        color="#c76a44"
        roughness={0.72}
        clearcoat={0.18}
        clearcoatRoughness={0.6}
        sheen={0.45}
        sheenRoughness={0.85}
        sheenColor="#e8a780"
      />
    </mesh>
  )
}

type ChipProps = {
  pos: [number, number, number]
  rot: [number, number, number]
  color: string
  shape: "cube" | "rock" | "disc" | "bar" | "drop"
  roughness?: number
  clearcoat?: number
}

function MaterialChip({ pos, rot, color, shape, roughness = 0.6, clearcoat = 0.2 }: ChipProps) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime()
    const bob = Math.sin(t * 0.7 + pos[0] * 1.5) * 0.05
    ref.current.position.y = pos[1] + bob
    ref.current.rotation.y = rot[1] + t * 0.1
  })
  return (
    <mesh ref={ref} position={pos} rotation={rot}>
      {shape === "cube" && <boxGeometry args={[0.38, 0.38, 0.38]} />}
      {shape === "rock" && <dodecahedronGeometry args={[0.3, 0]} />}
      {shape === "disc" && <cylinderGeometry args={[0.32, 0.32, 0.14, 32]} />}
      {shape === "bar" && <boxGeometry args={[0.55, 0.16, 0.16]} />}
      {shape === "drop" && <sphereGeometry args={[0.28, 32, 32]} />}
      <meshPhysicalMaterial
        color={color}
        roughness={roughness}
        clearcoat={clearcoat}
        clearcoatRoughness={0.3}
      />
    </mesh>
  )
}
