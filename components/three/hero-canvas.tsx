"use client"

import { useCallback, useMemo, useRef } from "react"
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber"
import { Float, Environment, Lightformer, MeshDistortMaterial } from "@react-three/drei"
import { MathUtils, type Group, type Mesh } from "three"
import { useTheme } from "next-themes"
import { usePointer } from "./use-pointer"
import { brandHexes, type BrandHexes } from "@/lib/palette"

type DistortMaterial = { distort: number }

/* The hero centerpiece: a morphing metallic crystal that reflects a
   colored light environment, producing an iridescent aurora sheen.
   A counter-rotating wireframe halo adds depth.

   Grab-to-stretch: press on the crystal and drag to pull it like a gooey
   blob — it elongates toward the drag, squashes on the other axes, and its
   surface distortion swells. Releasing springs it elastically back to rest. */
function Crystal({ c }: { c: BrandHexes }) {
  const group = useRef<Group>(null)
  const stretch = useRef<Group>(null)
  const halo = useRef<Mesh>(null)
  const material = useRef<DistortMaterial>(null)
  const pointer = usePointer()

  // Live drag state, kept in refs so the render loop reads them cheaply.
  const dragging = useRef(false)
  const start = useRef({ x: 0, y: 0 })
  const pull = useRef({ x: 0, y: 0 }) // target pull, normalized (~[-1.5, 1.5])
  const scale = useRef({ x: 1, y: 1, z: 1 })

  const beginDrag = useCallback((e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    dragging.current = true
    start.current = { x: e.clientX, y: e.clientY }
    document.body.style.cursor = "grabbing"

    const onMove = (ev: PointerEvent) => {
      // Drag distance as a fraction of the viewport, amplified for reach.
      pull.current.x = ((ev.clientX - start.current.x) / window.innerWidth) * 4
      pull.current.y = -((ev.clientY - start.current.y) / window.innerHeight) * 4
    }
    const onUp = () => {
      dragging.current = false
      document.body.style.cursor = ""
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
    }
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
  }, [])

  useFrame((_, delta) => {
    if (group.current) {
      // Pointer-follow rotation, damped while the user is actively dragging.
      const follow = dragging.current ? 0.15 : 0.6
      group.current.rotation.y = MathUtils.lerp(
        group.current.rotation.y,
        pointer.current.x * follow,
        0.05,
      )
      group.current.rotation.x = MathUtils.lerp(
        group.current.rotation.x,
        -pointer.current.y * follow * 0.66,
        0.05,
      )
    }

    // Elastic release: pull decays back to zero when the grab ends.
    if (!dragging.current) {
      pull.current.x = MathUtils.lerp(pull.current.x, 0, 0.12)
      pull.current.y = MathUtils.lerp(pull.current.y, 0, 0.12)
    }

    // Turn the 2D pull into a gooey, roughly volume-preserving stretch:
    // the dragged axis elongates while the others squash inward.
    const px = MathUtils.clamp(pull.current.x, -1.5, 1.5)
    const py = MathUtils.clamp(pull.current.y, -1.5, 1.5)
    const mag = Math.min(Math.hypot(px, py), 1.5)
    const targetX = 1 + Math.abs(px) * 0.6 - Math.abs(py) * 0.18
    const targetY = 1 + Math.abs(py) * 0.6 - Math.abs(px) * 0.18
    const targetZ = 1 - mag * 0.18

    if (stretch.current) {
      scale.current.x = MathUtils.lerp(scale.current.x, targetX, 0.18)
      scale.current.y = MathUtils.lerp(scale.current.y, targetY, 0.18)
      scale.current.z = MathUtils.lerp(scale.current.z, targetZ, 0.18)
      stretch.current.scale.set(scale.current.x, scale.current.y, scale.current.z)
    }
    if (material.current) {
      material.current.distort = MathUtils.lerp(material.current.distort, 0.38 + mag * 0.32, 0.1)
    }
    if (halo.current) {
      halo.current.rotation.z -= delta * 0.15
      halo.current.rotation.x += delta * 0.1
    }
  })

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
        <group ref={stretch}>
          <mesh
            onPointerDown={beginDrag}
            onPointerOver={() => {
              if (!dragging.current) document.body.style.cursor = "grab"
            }}
            onPointerOut={() => {
              if (!dragging.current) document.body.style.cursor = ""
            }}
          >
            <icosahedronGeometry args={[1.15, 18]} />
            <MeshDistortMaterial
              ref={(m) => {
                material.current = m as unknown as DistortMaterial | null
              }}
              color={c.primaryDeep}
              envMapIntensity={1.6}
              metalness={1}
              roughness={0.08}
              distort={0.38}
              speed={1.8}
            />
          </mesh>
          <mesh ref={halo} scale={1.75}>
            <icosahedronGeometry args={[1, 1]} />
            <meshBasicMaterial color={c.accent} wireframe transparent opacity={0.18} />
          </mesh>
        </group>
      </Float>
    </group>
  )
}

export default function HeroCanvas() {
  const { resolvedTheme } = useTheme()
  // Brand colors derived from the live CSS hues (see lib/palette.ts).
  const c = useMemo(() => brandHexes(resolvedTheme === "light"), [resolvedTheme])

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 4.2], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={30} color={c.primary} />
      <pointLight position={[-5, -3, 2]} intensity={20} color={c.accent} />

      <Crystal c={c} />

      {/* Offline-safe colored environment built from light shapes — this is
          what gives the metal surface its iridescent multi-hue reflections. */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="circle" intensity={3} position={[3, 2, 2]} scale={4} color={c.primary} />
        <Lightformer
          form="circle"
          intensity={3}
          position={[-4, -1, 2]}
          scale={4}
          color={c.accent}
        />
        <Lightformer form="ring" intensity={2} position={[0, 3, -3]} scale={5} color={c.tertiary} />
        <Lightformer
          form="rect"
          intensity={1.5}
          position={[0, -4, 1]}
          scale={[8, 3, 1]}
          color={c.primaryDeep}
        />
      </Environment>
    </Canvas>
  )
}
