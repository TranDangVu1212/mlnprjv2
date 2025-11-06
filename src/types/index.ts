export interface Artifact {
  id: string
  period: 'feudal' | 'french-colonial' | 'post-revolution' | 'modern'
  era: string
  year: string
  yearStart: number
  yearEnd: number
  images: {
    thumbnail: string
    gallery: string[]
  }
  title: string
  titleVietnamese: string
  description: string
  tags: string[]
}

export interface CurrencyData {
  metadata: {
    totalArtifacts: number
    periods: string[]
    eras: string[]
    yearRange: {
      start: number
      end: number
    }
    lastUpdated: string
  }
  artifacts: Artifact[]
  groupedByPeriod: {
    [key: string]: Artifact[]
  }
}

export interface HistoryData {
  period: string
  era: string
  year: string
  image: string
  title: string
  description: string
}

export type Language = 'vi' | 'en'

export type ViewMode = 'timeline' | 'grid' | 'map'

export interface FilterState {
  periods: string[]
  eras: string[]
  yearRange: [number, number]
  searchTerm: string
  materials: string[]
}

export interface ChapterContent {
  period: string
  era: string
  title: {
    vi: string
    en: string
  }
  summary: {
    vi: string
    en: string
  }
  heroImage: string
  palette: {
    primary: string
    secondary: string
    accent: string
  }
  backgroundLayers: {
    front: string
    mid: string
    back: string
  }
  educationalBlocks: EducationalBlock[]
}

export interface EducationalBlock {
  type: 'why-matters' | 'design-analysis' | 'debates' | 'comparison'
  title: {
    vi: string
    en: string
  }
  content: {
    vi: string
    en: string
  }
  relatedArtifacts?: string[]
}

export interface QuizQuestion {
  id: string
  chapterId: string
  question: {
    vi: string
    en: string
  }
  options: {
    vi: string[]
    en: string[]
  }
  correctAnswer: number
  explanation: {
    vi: string
    en: string
  }
  learnMoreLink?: string
}

export interface ComparisonItem {
  artifactId: string
  artifact: Artifact
  highlightAreas: {
    symbols: string[]
    inscriptions: string[]
    materials: string[]
  }
}
