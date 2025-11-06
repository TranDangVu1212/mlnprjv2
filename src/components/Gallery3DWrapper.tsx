'use client'

import dynamic from 'next/dynamic'
import { Artifact } from '@/types'

const Gallery3D = dynamic(() => import('./Gallery3D'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
      <div className="glass-panel px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 border-3 border-copper-gold border-t-transparent rounded-full animate-spin" />
          <span className="text-text font-semibold text-lg">Đang khởi tạo phòng trưng bày 3D...</span>
        </div>
      </div>
    </div>
  ),
})

interface Gallery3DWrapperProps {
  artifacts: Artifact[]
  isOpen: boolean
  onClose: () => void
  onSelectArtifact: (artifact: Artifact) => void
}

export default function Gallery3DWrapper(props: Gallery3DWrapperProps) {
  return <Gallery3D {...props} />
}
