export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-xl">360</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold">360科技网</h1>
              <p className="text-blue-100 text-sm">探索科技前沿 · 发现未来趋势</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#" className="hover:text-blue-200 transition">首页</a>
            <a href="#" className="hover:text-blue-200 transition">新闻</a>
            <a href="#" className="hover:text-blue-200 transition">评测</a>
            <a href="#" className="hover:text-blue-200 transition">关于</a>
          </nav>
        </div>
      </div>
    </header>
  )
}

