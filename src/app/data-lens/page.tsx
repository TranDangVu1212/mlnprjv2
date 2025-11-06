'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { csvParse } from 'd3-dsv'
import { useLanguage } from '@/contexts/LanguageContext'
import Navigation from '@/components/Navigation'
import { TrendingUp, BarChart3, PieChart as PieChartIcon, Network } from 'lucide-react'

export default function DataLensPage() {
  const { t, language } = useLanguage()
  const [csvData, setCSVData] = useState<any[]>([])
  const [periodData, setPeriodData] = useState<any[]>([])
  const [materialData, setMaterialData] = useState<any[]>([])
  const [timelineData, setTimelineData] = useState<any[]>([])

  useEffect(() => {
    // Load and parse CSV
    fetch('/data/vietnamese_currency_history.csv')
      .then((res) => res.text())
      .then((text) => {
        const parsed = csvParse(text)
        setCSVData(parsed)

        // Process data for different charts
        processPeriodData(parsed)
        processMaterialData(parsed)
        processTimelineData(parsed)
      })
      .catch((err) => console.error('Error loading CSV:', err))
  }, [])

  const processPeriodData = (data: any[]) => {
    const periodCounts: { [key: string]: number } = {}
    data.forEach((item) => {
      const period = item.period || 'Unknown'
      periodCounts[period] = (periodCounts[period] || 0) + 1
    })

    const result = Object.entries(periodCounts).map(([name, count]) => ({
      name: language === 'vi' ? getPeriodNameVI(name) : name,
      count,
      fill: getPeriodColor(name),
    }))

    setPeriodData(result)
  }

  const processMaterialData = (data: any[]) => {
    // Estimate materials based on period and description
    const materials: { [key: string]: number } = {
      'Đồng': 0,
      'Bạc': 0,
      'Vàng': 0,
      'Giấy': 0,
      'Polymer': 0,
    }

    data.forEach((item) => {
      const desc = (item.description || '').toLowerCase()
      const title = (item.title || '').toLowerCase()
      
      if (desc.includes('đồng') || title.includes('thông bảo')) materials['Đồng']++
      if (desc.includes('bạc') || desc.includes('piastre')) materials['Bạc']++
      if (desc.includes('vàng')) materials['Vàng']++
      if (desc.includes('giấy') || desc.includes('paper')) materials['Giấy']++
      if (desc.includes('polymer')) materials['Polymer']++
    })

    const result = Object.entries(materials)
      .filter(([_, count]) => count > 0)
      .map(([name, count]) => ({
        name,
        value: count,
        fill: getMaterialColor(name),
      }))

    setMaterialData(result)
  }

  const processTimelineData = (data: any[]) => {
    const yearCounts: { [key: string]: number } = {}
    
    data.forEach((item) => {
      const year = item.year ? item.year.split('-')[0] : '0'
      const decade = Math.floor(parseInt(year) / 100) * 100
      if (decade > 900) {
        yearCounts[decade] = (yearCounts[decade] || 0) + 1
      }
    })

    const result = Object.entries(yearCounts)
      .sort(([a], [b]) => parseInt(a) - parseInt(b))
      .map(([year, count]) => ({
        year: parseInt(year),
        count,
      }))

    setTimelineData(result)
  }

  const getPeriodNameVI = (period: string) => {
    const names: { [key: string]: string } = {
      'Thời phong kiến': 'Phong Kiến',
      'Thời Pháp thuộc': 'Pháp Thuộc',
      'Sau Cách mạng tháng Tám': 'Sau Cách Mạng',
      'Thống nhất và đổi mới': 'Hiện Đại',
    }
    return names[period] || period
  }

  const getPeriodColor = (period: string) => {
    const colors: { [key: string]: string } = {
      'Thời phong kiến': '#b87333',
      'Thời Pháp thuộc': '#bfc5cc',
      'Sau Cách mạng tháng Tám': '#dc2626',
      'Thống nhất và đổi mới': '#1f6feb',
    }
    return colors[period] || '#888888'
  }

  const getMaterialColor = (material: string) => {
    const colors: { [key: string]: string } = {
      'Đồng': '#b87333',
      'Bạc': '#bfc5cc',
      'Vàng': '#fbbf24',
      'Giấy': '#94a3b8',
      'Polymer': '#1f6feb',
    }
    return colors[material] || '#888888'
  }

  return (
    <main className="min-h-screen bg-bg">
      <Navigation />
      
      <div className="pt-24 pb-16 px-4 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 text-copper-gold">
            {t('Ống kính dữ liệu', 'Data Lens')}
          </h1>
          <p className="text-xl text-silver-gray max-w-3xl mx-auto">
            {t(
              'Phân tích thống kê và xu hướng tiền tệ Việt Nam qua các thời kỳ',
              'Statistical analysis and trends of Vietnamese currency through the ages'
            )}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { icon: BarChart3, label: t('Tổng hiện vật', 'Total Artifacts'), value: csvData.length, color: 'copper-gold' },
            { icon: TrendingUp, label: t('Thời kỳ', 'Periods'), value: periodData.length, color: 'fintech-blue' },
            { icon: PieChartIcon, label: t('Chất liệu', 'Materials'), value: materialData.length, color: 'silver-gray' },
            { icon: Network, label: t('Triều đại', 'Dynasties'), value: new Set(csvData.map(d => d.era)).size, color: 'copper-gold' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="glass-panel p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <stat.icon className={`text-${stat.color} mb-2`} size={32} />
              <div className={`text-3xl font-bold mb-1 text-${stat.color}`}>{stat.value}</div>
              <div className="text-sm text-muted">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="space-y-12">
          {/* Period Distribution */}
          <motion.div
            className="glass-panel p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-serif font-bold mb-6 text-copper-gold">
              {t('Phân bố theo thời kỳ', 'Distribution by Period')}
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={periodData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="name" stroke="#8e939a" />
                <YAxis stroke="#8e939a" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #2a2a2a',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="count" fill="#b87333" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Timeline Trend */}
          <motion.div
            className="glass-panel p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-serif font-bold mb-6 text-fintech-blue">
              {t('Xu hướng theo thời gian', 'Timeline Trend')}
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={timelineData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1f6feb" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#1f6feb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="year" stroke="#8e939a" />
                <YAxis stroke="#8e939a" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #2a2a2a',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="#1f6feb"
                  fillOpacity={1}
                  fill="url(#colorCount)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Material Distribution */}
          <motion.div
            className="glass-panel p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-serif font-bold mb-6 text-silver-gray">
              {t('Phân bố chất liệu', 'Material Distribution')}
            </h2>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={materialData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    dataKey="value"
                  >
                    {materialData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1a',
                      border: '1px solid #2a2a2a',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="space-y-3">
                {materialData.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: item.fill }}
                    />
                    <span className="text-text">{item.name}</span>
                    <span className="text-muted ml-auto">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Insights */}
        <motion.div
          className="mt-16 glass-panel p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-serif font-bold mb-6 text-copper-gold">
            {t('Nhận xét', 'Insights')}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-lg">{t('Phát hiện chính', 'Key Findings')}</h3>
              <ul className="space-y-2 text-muted">
                <li>• {t('Thời phong kiến chiếm đa số với tiền đồng', 'Feudal period dominates with copper coins')}</li>
                <li>• {t('Tiền giấy xuất hiện từ thế kỷ 14', 'Paper money appeared in 14th century')}</li>
                <li>• {t('Hiện đại hóa với polymer từ 1990', 'Modernization with polymer since 1990')}</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-lg">{t('Xu hướng', 'Trends')}</h3>
              <ul className="space-y-2 text-muted">
                <li>• {t('Chuyển dần từ kim loại sang giấy', 'Gradual shift from metal to paper')}</li>
                <li>• {t('Tăng đa dạng vào thế kỷ 20', 'Increased diversity in 20th century')}</li>
                <li>• {t('Công nghệ chống giả ngày càng tiên tiến', 'Advanced anti-counterfeit technology')}</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
