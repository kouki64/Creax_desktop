'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';

export default function PaymentPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id;

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // ダミーデータ
  const project = {
    id: projectId,
    title: 'BGM制作依頼',
    creator: '田中太郎',
    amount: 75000,
    platformFee: 7500, // 10%
    totalAmount: 82500
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeToTerms) {
      alert('利用規約に同意してください');
      return;
    }
    
    setIsProcessing(true);
    // TODO: Stripe決済処理
    console.log('決済処理:', paymentMethod);
    
    setTimeout(() => {
      setIsProcessing(false);
      router.push(`/client/projects/${projectId}?payment=success`);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* パンくずリスト */}
        <nav className="mb-6 text-sm">
          <ol className="flex items-center space-x-2">
            <li><Link href="/client/dashboard" className="text-gray-500 hover:text-gray-700">ダッシュボード</Link></li>
            <li className="text-gray-500">/</li>
            <li><Link href={`/client/projects/${projectId}`} className="text-gray-500 hover:text-gray-700">案件詳細</Link></li>
            <li className="text-gray-500">/</li>
            <li className="text-gray-900">決済</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 決済フォーム */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">決済情報の入力</h1>

              <form onSubmit={handlePayment}>
                {/* 支払い方法選択 */}
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">支払い方法</h2>
                  <div className="space-y-3">
                    <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${
                      paymentMethod === 'card' ? 'border-orange-500 bg-orange-50' : 'border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-3"
                      />
                      <div className="flex-1">
                        <p className="font-medium">クレジットカード</p>
                        <p className="text-sm text-gray-600">Visa, Mastercard, American Express, JCB</p>
                      </div>
                    </label>

                    <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${
                      paymentMethod === 'bank' ? 'border-orange-500 bg-orange-50' : 'border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank"
                        checked={paymentMethod === 'bank'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-3"
                      />
                      <div className="flex-1">
                        <p className="font-medium">銀行振込</p>
                        <p className="text-sm text-gray-600">振込手数料はお客様負担となります</p>
                      </div>
                    </label>

                    <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${
                      paymentMethod === 'convenience' ? 'border-orange-500 bg-orange-50' : 'border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="convenience"
                        checked={paymentMethod === 'convenience'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-3"
                      />
                      <div className="flex-1">
                        <p className="font-medium">コンビニ払い</p>
                        <p className="text-sm text-gray-600">セブンイレブン、ローソン、ファミリーマート他</p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* カード情報入力（カード選択時のみ） */}
                {paymentMethod === 'card' && (
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">カード情報</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          カード番号
                        </label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            有効期限
                          </label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            セキュリティコード
                          </label>
                          <input
                            type="text"
                            placeholder="123"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          カード名義人
                        </label>
                        <input
                          type="text"
                          placeholder="TARO YAMADA"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* エスクロー説明 */}
                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-blue-900">安心のエスクロー決済</p>
                      <p className="text-sm text-blue-700 mt-1">
                        お支払い金額は、納品が完了するまでCreaxが安全にお預かりします。
                        納品物を確認後、クリエーターへの支払いが実行されます。
                      </p>
                    </div>
                  </div>
                </div>

                {/* 利用規約同意 */}
                <div className="mb-6">
                  <label className="flex items-start">
                    <input
                      type="checkbox"
                      checked={agreeToTerms}
                      onChange={(e) => setAgreeToTerms(e.target.checked)}
                      className="mt-1 mr-3"
                    />
                    <span className="text-sm text-gray-700">
                      <Link href="/terms" className="text-orange-500 hover:text-orange-600">利用規約</Link>
                      および
                      <Link href="/privacy" className="text-orange-500 hover:text-orange-600">プライバシーポリシー</Link>
                      に同意します
                    </span>
                  </label>
                </div>

                {/* 決済ボタン */}
                <button
                  type="submit"
                  disabled={!agreeToTerms || isProcessing}
                  className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition ${
                    agreeToTerms && !isProcessing
                      ? 'bg-orange-500 hover:bg-orange-600' 
                      : 'bg-gray-300 cursor-not-allowed'
                  }`}
                >
                  {isProcessing ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      処理中...
                    </span>
                  ) : (
                    `¥${project.totalAmount.toLocaleString()}を支払う`
                  )}
                </button>

                {/* セキュリティ表示 */}
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-500">
                    <span className="inline-flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                      </svg>
                      SSL暗号化通信で安全に決済
                    </span>
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* 注文サマリー */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">注文内容</h2>
              
              <div className="space-y-3 mb-4">
                <div>
                  <p className="text-sm text-gray-600">案件</p>
                  <p className="font-medium">{project.title}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">クリエーター</p>
                  <p className="font-medium">{project.creator}</p>
                </div>
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>制作費</span>
                  <span>¥{project.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>システム利用料（10%）</span>
                  <span>¥{project.platformFee.toLocaleString()}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-semibold text-lg">
                    <span>合計</span>
                    <span className="text-orange-500">¥{project.totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600">
                  決済後のキャンセルについては、
                  <Link href="/terms" className="text-orange-500 hover:text-orange-600">利用規約</Link>
                  をご確認ください。
                </p>
              </div>
            </div>

            {/* サポート */}
            <div className="bg-white rounded-lg shadow p-6 mt-6">
              <h3 className="font-semibold text-gray-900 mb-3">お困りですか？</h3>
              <div className="space-y-2">
                <Link href="/help" className="text-sm text-orange-500 hover:text-orange-600 block">
                  ヘルプセンター →
                </Link>
                <Link href="/contact" className="text-sm text-orange-500 hover:text-orange-600 block">
                  お問い合わせ →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}