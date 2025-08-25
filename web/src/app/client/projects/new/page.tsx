'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewProjectPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    budgetType: 'range',
    budgetMin: '',
    budgetMax: '',
    budgetFixed: '',
    deadline: '',
    requirements: '',
    reference_url: '',
    attachments: [] as File[]
  });

  const categories = [
    { value: 'composition', label: '作曲' },
    { value: 'arrangement', label: 'アレンジ' },
    { value: 'mixing', label: 'ミキシング' },
    { value: 'mastering', label: 'マスタリング' },
    { value: 'recording', label: 'レコーディング' },
    { value: 'bgm', label: 'BGM制作' },
    { value: 'jingle', label: 'ジングル制作' }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: API送信処理
    console.log('案件作成:', formData);
    router.push('/client/projects');
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* プログレスバー */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex-1 flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep >= step ? 'bg-orange-500 text-white' : 'bg-gray-300 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`flex-1 h-1 mx-2 ${
                    currentStep > step ? 'bg-orange-500' : 'bg-gray-300'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-sm">基本情報</span>
            <span className="text-sm">詳細設定</span>
            <span className="text-sm">確認</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-8">
          <form onSubmit={handleSubmit}>
            {/* Step 1: 基本情報 */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">案件の基本情報</h2>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    案件タイトル <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    placeholder="例: BGM制作依頼"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    カテゴリー <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="category"
                    required
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                  >
                    <option value="">選択してください</option>
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    案件の詳細 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="description"
                    required
                    value={formData.description}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    placeholder="制作してほしい音楽の詳細を記入してください。ジャンル、雰囲気、用途などを具体的に書くと、クリエーターからより良い提案を受けられます。"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={nextStep}
                    className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                  >
                    次へ
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: 詳細設定 */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">詳細設定</h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    予算 <span className="text-red-500">*</span>
                  </label>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="budgetType"
                          value="range"
                          checked={formData.budgetType === 'range'}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        予算範囲
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="budgetType"
                          value="fixed"
                          checked={formData.budgetType === 'fixed'}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        固定予算
                      </label>
                    </div>
                    
                    {formData.budgetType === 'range' ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          name="budgetMin"
                          value={formData.budgetMin}
                          onChange={handleChange}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                          placeholder="最小"
                        />
                        <span>〜</span>
                        <input
                          type="number"
                          name="budgetMax"
                          value={formData.budgetMax}
                          onChange={handleChange}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                          placeholder="最大"
                        />
                        <span>円</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          name="budgetFixed"
                          value={formData.budgetFixed}
                          onChange={handleChange}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                          placeholder="金額"
                        />
                        <span>円</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    納期 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="deadline"
                    required
                    value={formData.deadline}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    その他の要件
                  </label>
                  <textarea
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    placeholder="ファイル形式、修正回数、著作権についてなど"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    参考URL
                  </label>
                  <input
                    type="url"
                    name="reference_url"
                    value={formData.reference_url}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    placeholder="https://example.com"
                  />
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    戻る
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                  >
                    次へ
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: 確認 */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">入力内容の確認</h2>
                
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h3 className="font-semibold text-gray-700 mb-2">基本情報</h3>
                    <dl className="space-y-2">
                      <div className="flex">
                        <dt className="w-32 text-gray-600">タイトル:</dt>
                        <dd className="flex-1 text-gray-900">{formData.title}</dd>
                      </div>
                      <div className="flex">
                        <dt className="w-32 text-gray-600">カテゴリー:</dt>
                        <dd className="flex-1 text-gray-900">
                          {categories.find(c => c.value === formData.category)?.label}
                        </dd>
                      </div>
                      <div className="flex">
                        <dt className="w-32 text-gray-600">詳細:</dt>
                        <dd className="flex-1 text-gray-900">{formData.description}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="border-b pb-4">
                    <h3 className="font-semibold text-gray-700 mb-2">詳細設定</h3>
                    <dl className="space-y-2">
                      <div className="flex">
                        <dt className="w-32 text-gray-600">予算:</dt>
                        <dd className="flex-1 text-gray-900">
                          {formData.budgetType === 'range' 
                            ? `${formData.budgetMin}円 〜 ${formData.budgetMax}円`
                            : `${formData.budgetFixed}円`
                          }
                        </dd>
                      </div>
                      <div className="flex">
                        <dt className="w-32 text-gray-600">納期:</dt>
                        <dd className="flex-1 text-gray-900">{formData.deadline}</dd>
                      </div>
                      {formData.requirements && (
                        <div className="flex">
                          <dt className="w-32 text-gray-600">その他:</dt>
                          <dd className="flex-1 text-gray-900">{formData.requirements}</dd>
                        </div>
                      )}
                    </dl>
                  </div>
                </div>

                <div className="bg-orange-50 border-l-4 border-orange-400 p-4">
                  <p className="text-sm text-orange-700">
                    案件を投稿すると、クリエーターから提案が届きます。<br />
                    提案内容を確認して、最適なクリエーターを選択してください。
                  </p>
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    戻る
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                  >
                    案件を投稿する
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}