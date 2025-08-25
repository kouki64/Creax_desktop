export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* ヒーローセクション */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            クリエーターとクライアントを
            <span className="text-orange-500">繋ぐ</span>
            音楽制作プラットフォーム
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            プロの音楽制作を、もっと身近に。
            作曲・編曲・レコーディングまで、あなたの音楽制作をサポートします。
          </p>
          
          <div className="flex gap-4 justify-center">
            <button className="bg-orange-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-orange-600 transition">
              クライアントとして始める
            </button>
            <button className="border-2 border-orange-500 text-orange-500 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-orange-50 transition">
              クリエーターとして始める
            </button>
          </div>
        </div>
      </section>

      {/* 特徴セクション */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Creaxの特徴</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🎵</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">安心の決済システム</h3>
            <p className="text-gray-600">
              エスクロー決済により、安全な取引を実現
            </p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">👥</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">豊富な人材</h3>
            <p className="text-gray-600">
              作曲家、アレンジャー、エンジニアなど多彩なクリエーター
            </p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">💰</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">公平な分配</h3>
            <p className="text-gray-600">
              制作に関わった全員が適切な報酬を得られる仕組み
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}