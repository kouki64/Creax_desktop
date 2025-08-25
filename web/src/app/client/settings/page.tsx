'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ClientSettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    name: '山田商事株式会社',
    email: 'contact@yamada-corp.jp',
    phone: '03-1234-5678',
    website: 'https://yamada-corp.jp',
    description: 'Web制作会社として、様々なクライアント様のサイト制作を手がけています。',
    industry: 'web_production',
    avatar: null as File | null
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailProposal: true,
    emailMessage: true,
    emailDelivery: true,
    pushProposal: false,
    pushMessage: true,
    pushDelivery: true
  });

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleNotificationChange = (key: string) => {
    setNotificationSettings({
      ...notificationSettings,
      [key]: !notificationSettings[key as keyof typeof notificationSettings]
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: API送信
    console.log('保存:', profileData);
    alert('設定を保存しました');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* ヘッダー */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">アカウント設定</h1>
          <p className="text-gray-600 mt-2">プロフィールと通知設定を管理</p>
        </div>

        {/* タブナビゲーション */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('profile')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition ${
                  activeTab === 'profile'
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                プロフィール
              </button>
              <button
                onClick={() => setActiveTab('notification')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition ${
                  activeTab === 'notification'
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                通知設定
              </button>
              <button
                onClick={() => setActiveTab('billing')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition ${
                  activeTab === 'billing'
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                支払い情報
              </button>
              <button
                onClick={() => setActiveTab('security')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition ${
                  activeTab === 'security'
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                セキュリティ
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* プロフィールタブ */}
            {activeTab === 'profile' && (
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  {/* アバター */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      プロフィール画像
                    </label>
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-2xl font-semibold text-gray-600">山</span>
                      </div>
                      <div>
                        <button
                          type="button"
                          className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                        >
                          画像を変更
                        </button>
                        <p className="text-xs text-gray-500 mt-1">JPG、PNG、GIF（最大5MB）</p>
                      </div>
                    </div>
                  </div>

                  {/* 会社名/名前 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      会社名/お名前 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={profileData.name}
                      onChange={handleProfileChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>

                  {/* メールアドレス */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      メールアドレス <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleProfileChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>

                  {/* 電話番号 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      電話番号
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleProfileChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>

                  {/* ウェブサイト */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ウェブサイト
                    </label>
                    <input
                      type="url"
                      name="website"
                      value={profileData.website}
                      onChange={handleProfileChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>

                  {/* 業種 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      業種
                    </label>
                    <select
                      name="industry"
                      value={profileData.industry}
                      onChange={handleProfileChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    >
                      <option value="">選択してください</option>
                      <option value="web_production">Web制作</option>
                      <option value="advertising">広告代理店</option>
                      <option value="entertainment">エンターテイメント</option>
                      <option value="education">教育</option>
                      <option value="restaurant">飲食店</option>
                      <option value="other">その他</option>
                    </select>
                  </div>

                  {/* 自己紹介 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      自己紹介
                    </label>
                    <textarea
                      name="description"
                      value={profileData.description}
                      onChange={handleProfileChange}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                    >
                      変更を保存
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* 通知設定タブ */}
            {activeTab === 'notification' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">メール通知</h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">新しい提案を受信したとき</span>
                      <input
                        type="checkbox"
                        checked={notificationSettings.emailProposal}
                        onChange={() => handleNotificationChange('emailProposal')}
                        className="w-4 h-4 text-orange-500 rounded focus:ring-orange-500"
                      />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">メッセージを受信したとき</span>
                      <input
                        type="checkbox"
                        checked={notificationSettings.emailMessage}
                        onChange={() => handleNotificationChange('emailMessage')}
                        className="w-4 h-4 text-orange-500 rounded focus:ring-orange-500"
                      />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">納品が完了したとき</span>
                      <input
                        type="checkbox"
                        checked={notificationSettings.emailDelivery}
                        onChange={() => handleNotificationChange('emailDelivery')}
                        className="w-4 h-4 text-orange-500 rounded focus:ring-orange-500"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">プッシュ通知</h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">新しい提案を受信したとき</span>
                      <input
                        type="checkbox"
                        checked={notificationSettings.pushProposal}
                        onChange={() => handleNotificationChange('pushProposal')}
                        className="w-4 h-4 text-orange-500 rounded focus:ring-orange-500"
                      />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">メッセージを受信したとき</span>
                      <input
                        type="checkbox"
                        checked={notificationSettings.pushMessage}
                        onChange={() => handleNotificationChange('pushMessage')}
                        className="w-4 h-4 text-orange-500 rounded focus:ring-orange-500"
                      />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">納品が完了したとき</span>
                      <input
                        type="checkbox"
                        checked={notificationSettings.pushDelivery}
                        onChange={() => handleNotificationChange('pushDelivery')}
                        className="w-4 h-4 text-orange-500 rounded focus:ring-orange-500"
                      />
                    </label>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                    設定を保存
                  </button>
                </div>
              </div>
            )}

            {/* 支払い情報タブ */}
            {activeTab === 'billing' && (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">登録済みの支払い方法</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">
                          VISA
                        </div>
                        <div>
                          <p className="font-medium">•••• •••• •••• 4242</p>
                          <p className="text-sm text-gray-500">有効期限: 12/2025</p>
                        </div>
                      </div>
                      <button className="text-red-600 hover:text-red-700 text-sm">
                        削除
                      </button>
                    </div>
                  </div>
                  <button className="mt-4 text-orange-500 hover:text-orange-600 text-sm font-medium">
                    + 新しい支払い方法を追加
                  </button>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">請求先住所</h3>
                  <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          郵便番号
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                          placeholder="123-4567"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          都道府県
                        </label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500">
                          <option>東京都</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        住所
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                        住所を更新
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* セキュリティタブ */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">パスワード変更</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        現在のパスワード
                      </label>
                      <input
                        type="password"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        新しいパスワード
                      </label>
                      <input
                        type="password"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        新しいパスワード（確認）
                      </label>
                      <input
                        type="password"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                      />
                    </div>
                    <button className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                      パスワードを変更
                    </button>
                  </form>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">2段階認証</h3>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <p className="text-sm text-gray-700 mb-4">
                      2段階認証を有効にすると、アカウントのセキュリティが向上します。
                    </p>
                    <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                      2段階認証を有効にする
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">アカウント削除</h3>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <p className="text-sm text-red-700 mb-4">
                      アカウントを削除すると、すべてのデータが永久に失われます。この操作は取り消せません。
                    </p>
                    <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                      アカウントを削除
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}