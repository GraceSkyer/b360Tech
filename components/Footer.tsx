export default function Footer() {
  const friendLinks = [
    { name: '36氪', url: '#' },
    { name: '虎嗅网', url: '#' },
    { name: 'IT之家', url: '#' },
    { name: '爱范儿', url: '#' },
    { name: '少数派', url: '#' },
    { name: '科技美学', url: '#' },
    { name: 'TechCrunch', url: '#' },
    { name: 'The Verge', url: '#' },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="container mx-auto px-4 py-12">
        {/* 友情链接 */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
              <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
            </svg>
            友情链接
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
            {friendLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                className="text-sm hover:text-blue-400 transition"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* 分隔线 */}
        <div className="border-t border-gray-800 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* 关于我们 */}
            <div>
              <h4 className="text-white font-semibold mb-3">关于360科技网</h4>
              <p className="text-sm text-gray-400">
                360科技网致力于为您提供最新、最全面的科技资讯，涵盖人工智能、互联网、硬件设备等多个领域。
              </p>
            </div>

            {/* 快速链接 */}
            <div>
              <h4 className="text-white font-semibold mb-3">快速导航</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition">首页</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">新闻资讯</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">产品评测</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">联系我们</a></li>
              </ul>
            </div>

            {/* 联系方式 */}
            <div>
              <h4 className="text-white font-semibold mb-3">联系我们</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  contact@360tech.com
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  北京市朝阳区科技园
                </li>
              </ul>
            </div>
          </div>

          {/* 版权信息 */}
          <div className="text-center text-sm text-gray-500 pt-8 border-t border-gray-800">
            <p>© 2024 360科技网. All rights reserved. | Demo 演示站点</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

