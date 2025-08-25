import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* ロゴ */}
          <Link href="/" className="flex items-center">
            <Image 
              src="/logo.png" 
              alt="Creax" 
              width={120} 
              height={40}
              className="h-10 w-auto"
              priority
            />
          </Link>
          
          {/* ナビゲーション */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/projects" className="text-gray-600 hover:text-orange-500">
              案件を探す
            </Link>
            <Link href="/creators" className="text-gray-600 hover:text-orange-500">
              クリエーター
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-orange-500">
              使い方
            </Link>
          </nav>
          
          {/* ログインボタン */}
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-gray-600 hover:text-orange-500">
              ログイン
            </Link>
            <Link href="/register" className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600">
              新規登録
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}