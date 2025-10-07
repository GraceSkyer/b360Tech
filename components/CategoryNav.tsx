'use client'

import { useState } from 'react'

const categories = [
  { id: 'all', name: '全部', icon: '📱' },
  { id: 'ai', name: '人工智能', icon: '🤖' },
  { id: 'mobile', name: '移动互联', icon: '📱' },
  { id: 'hardware', name: '硬件设备', icon: '💻' },
  { id: 'software', name: '软件应用', icon: '⚙️' },
  { id: 'internet', name: '互联网', icon: '🌐' },
  { id: 'security', name: '网络安全', icon: '🔒' },
]

export default function CategoryNav() {
  const [activeCategory, setActiveCategory] = useState('all')

  return (
    <div className="bg-white shadow-sm border-b sticky top-0 z-10">
      <div className="container mx-auto px-4">
        <div className="flex space-x-2 overflow-x-auto py-4 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span>{category.icon}</span>
              <span className="font-medium">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

