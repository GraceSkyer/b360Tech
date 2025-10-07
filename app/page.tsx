import Header from '@/components/Header'
import NewsGrid from '@/components/NewsGrid'
import CategoryNav from '@/components/CategoryNav'
import Footer from '@/components/Footer'
import { newsData } from '@/data/newsData'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <CategoryNav />
      <div className="container mx-auto px-4 py-8">
        <NewsGrid news={newsData} />
      </div>
      <Footer />
    </main>
  )
}

