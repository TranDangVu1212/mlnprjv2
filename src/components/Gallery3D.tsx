'use client'

import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Html } from '@react-three/drei'
import { TextureLoader } from 'three'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Info, ZoomIn, ZoomOut } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { Artifact } from '@/types'

interface Gallery3DProps {
  artifacts: Artifact[]
  isOpen: boolean
  onClose: () => void
  onSelectArtifact: (artifact: Artifact) => void
}

interface ArtifactFrameProps {
  artifact: Artifact
  position: [number, number, number]
  rotation: [number, number, number]
  onClick: () => void
}

function ArtifactFrame({ artifact, position, rotation, onClick }: ArtifactFrameProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current && hovered) {
      meshRef.current.position.z = position[2] + Math.sin(state.clock.elapsedTime * 2) * 0.05
    }
  })

  // Try to load texture, fallback to color if fails
  let texture: THREE.Texture | null = null
  try {
    texture = useLoader(TextureLoader, artifact.images.thumbnail)
  } catch (error) {
    console.warn('Failed to load texture for', artifact.id)
  }

  return (
    <group position={position} rotation={rotation}>
      {/* Glass Case */}
      <mesh>
        <boxGeometry args={[2.2, 2.8, 0.3]} />
        <meshPhysicalMaterial
          color="#1a1a1a"
          transparent
          opacity={0.1}
          metalness={0.9}
          roughness={0.1}
          transmission={0.9}
          thickness={0.5}
        />
      </mesh>

      {/* Artifact Image Plane */}
      <mesh
        ref={meshRef}
        position={[0, 0, 0.05]}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <planeGeometry args={[1.8, 2.4]} />
        {texture ? (
          <meshStandardMaterial map={texture} />
        ) : (
          <meshStandardMaterial color="#b87333" />
        )}
      </mesh>

      {/* Frame Border */}
      <mesh position={[0, 0, 0.15]}>
        <boxGeometry args={[2, 2.6, 0.1]} />
        <meshStandardMaterial
          color="#b87333"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Label */}
      {hovered && (
        <Html position={[0, -1.5, 0.2]} center>
          <div className="glass-panel px-3 py-1.5 text-sm font-semibold text-text whitespace-nowrap">
            {artifact.titleVietnamese || artifact.title}
          </div>
        </Html>
      )}
    </group>
  )
}

function GalleryScene({
  artifacts,
  onSelectArtifact,
}: {
  artifacts: Artifact[]
  onSelectArtifact: (artifact: Artifact) => void
}) {
  // Arrange artifacts in a circular gallery
  const radius = 8
  const artifactPositions = artifacts.map((_, index) => {
    const angle = (index / artifacts.length) * Math.PI * 2
    const x = Math.cos(angle) * radius
    const z = Math.sin(angle) * radius
    const y = 0
    const rotY = -angle + Math.PI / 2
    return {
      position: [x, y, z] as [number, number, number],
      rotation: [0, rotY, 0] as [number, number, number],
    }
  })

  return (
    <>
      {/* Lights */}
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 5, 0]} intensity={1} />
      <spotLight position={[5, 5, 5]} angle={0.3} intensity={0.5} castShadow />
      <spotLight position={[-5, 5, -5]} angle={0.3} intensity={0.5} />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial
          color="#0a0a0a"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Artifacts */}
      {artifacts.map((artifact, index) => (
        <ArtifactFrame
          key={artifact.id}
          artifact={artifact}
          position={artifactPositions[index].position}
          rotation={artifactPositions[index].rotation}
          onClick={() => onSelectArtifact(artifact)}
        />
      ))}

      {/* Camera & Controls */}
      <PerspectiveCamera makeDefault position={[0, 2, 12]} fov={60} />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={5}
        maxDistance={20}
        maxPolarAngle={Math.PI / 2.2}
        target={[0, 0, 0]}
      />
    </>
  )
}

function LoadingFallback() {
  return (
    <Html center>
      <div className="glass-panel px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border-2 border-copper-gold border-t-transparent rounded-full animate-spin" />
          <span className="text-text font-semibold">Đang tải phòng trưng bày...</span>
        </div>
      </div>
    </Html>
  )
}

export default function Gallery3D({
  artifacts,
  isOpen,
  onClose,
  onSelectArtifact,
}: Gallery3DProps) {
  const { t } = useLanguage()
  const [zoom, setZoom] = useState(12)

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black"
      >
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-serif font-bold text-copper-gold">
                {t('Phòng Trưng Bày 3D', '3D Gallery')}
              </h2>
              <span className="px-3 py-1 bg-fintech-blue/20 text-fintech-blue rounded-full text-sm font-semibold">
                {artifacts.length} {t('hiện vật', 'artifacts')}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 bg-frame/60 hover:bg-frame/80 rounded-lg transition text-white"
              aria-label={t('Đóng', 'Close')}
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
          <div className="glass-panel px-4 py-3 flex items-center gap-4">
            <button
              onClick={() => setZoom(Math.max(5, zoom - 2))}
              className="p-2 hover:bg-frame/60 rounded-lg transition"
              aria-label={t('Phóng to', 'Zoom in')}
            >
              <ZoomIn size={20} />
            </button>
            <div className="text-sm text-muted">
              {t('Kéo để xoay • Cuộn để zoom', 'Drag to rotate • Scroll to zoom')}
            </div>
            <button
              onClick={() => setZoom(Math.min(20, zoom + 2))}
              className="p-2 hover:bg-frame/60 rounded-lg transition"
              aria-label={t('Thu nhỏ', 'Zoom out')}
            >
              <ZoomOut size={20} />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="absolute top-24 right-6 z-10">
          <div className="glass-panel px-4 py-3 max-w-xs">
            <div className="flex items-start gap-2">
              <Info className="text-fintech-blue flex-shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-muted">
                {t(
                  'Nhấp vào hiện vật để xem chi tiết. Sử dụng chuột để di chuyển xung quanh phòng trưng bày.',
                  'Click on artifacts to view details. Use mouse to navigate around the gallery.'
                )}
              </p>
            </div>
          </div>
        </div>

        {/* 3D Canvas */}
        <Canvas
          shadows
          gl={{ antialias: true, alpha: false }}
          dpr={[1, 2]}
        >
          <Suspense fallback={<LoadingFallback />}>
            <GalleryScene artifacts={artifacts} onSelectArtifact={onSelectArtifact} />
          </Suspense>
        </Canvas>
      </motion.div>
    </AnimatePresence>
  )
}
