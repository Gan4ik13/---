import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex h-[60vh] flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold text-primary-600">404</h1>
      <h2 className="text-xl font-semibold text-gray-900">Page not found</h2>
      <p className="text-gray-600">The page you are looking for does not exist</p>
      <Link href="/">
        <Button>
          <Home size={18} className="mr-2" />
          Back to home
        </Button>
      </Link>
    </div>
  )
}
