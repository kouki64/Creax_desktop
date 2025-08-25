'use client';

import Link from 'next/link';
import { useState } from 'react';

// ダミーデータ（後でAPIから取得）
const mockProjects = [
  {
    id: '1',
    title: 'BGM制作依頼',
    status: 'open',
    budget: '50,000円 - 100,000円',
    proposals: 5,
    createdAt: '2025-04-01',
    deadline: '2025-05-01'
  },
  {
    id: '2',
    title: 'アイドル楽曲のアレンジ',
    status: 'in_progress',
    budget: '150,000円',
    proposals: 3,
    createdAt: '2025-03-20',
    deadline: '2025-04-20',
    assignedCreator: '田中太郎'
  },
  {
    id: '3',
    title: 'CM音楽制作',
    status: 'completed',
    budget: '200,000円',
    proposals: 8,
    createdAt: '2025-02-15',
    deadline: '2025-03-15',
    assignedCreator: '鈴木花子'
  }
];

const mockNotifications = [
  { id: '1', message: '新しい提案が届きました', time: '5分前', unread: true },
  { id: '2', message: '田中太郎さんがメッセージを送信しました', time: '1時間前', unread: true },
  { id: '3', message: '案件が完了しました', time: '昨日', unread: false }
];

export default function ClientDashboard() {
  const [projects] = useState(mockProjects);
  const [notifications] = useState(mockNotifications);

  const getStatusBadge = (status: string) => {
    const styles = {
      open: 'bg-green-100 text-green-800',
      in_progress: 'bg-blue-100 text-blue-800',
      completed: 'bg-gray-100 text-gray-800'
    };
    const labels = {
      open: '募集中',
      in_progress: '進行中',
      completed: '完了'
    };
    return (
      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* ヘッダー */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">ダッシュボード</h1>
          <p className="text-gray-600 mt-2">案件の管理と進捗確認</p>
        </div>

        {/* 統計カード */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 rounded-full">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">全案件</p>
                <p className="text-2xl font-semibold text-gray-900">3</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">募集中</p>
                <p className="text-2xl font-semibold text-gray-900">1</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">進行中</p>
                <p className="text-2xl font-semibold text-gray-900">1</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-full">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">新着提案</p>
                <p className="text-2xl font-semibold text-gray-900">5</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 案件一覧 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-900">最近の案件</h2>
                <Link href="/client/projects/new" className="text-sm bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600">
                  新規案件作成
                </Link>
              </div>
              <div className="divide-y">
                {projects.map((project) => (
                  <div key={project.id} className="p-6 hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Link href={`/client/projects/${project.id}`} className="text-lg font-medium text-gray-900 hover:text-orange-500">
                            {project.title}
                          </Link>
                          {getStatusBadge(project.status)}
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>予算: {project.budget}</p>
                          <p>納期: {project.deadline}</p>
                          {project.assignedCreator && (
                            <p>担当: {project.assignedCreator}</p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">提案数</p>
                        <p className="text-2xl font-semibold text-orange-500">{project.proposals}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Link href={`/client/projects/${project.id}`} className="text-sm text-orange-500 hover:text-orange-600">
                        詳細を見る →
                      </Link>
                      {project.status === 'open' && (
                        <Link href={`/client/projects/${project.id}/proposals`} className="text-sm text-blue-500 hover:text-blue-600">
                          提案を確認 →
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-6 py-4 border-t">
                <Link href="/client/projects" className="text-sm text-orange-500 hover:text-orange-600">
                  すべての案件を見る →
                </Link>
              </div>
            </div>
          </div>

          {/* 通知 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">通知</h2>
              </div>
              <div className="divide-y">
                {notifications.map((notification) => (
                  <div key={notification.id} className={`p-4 hover:bg-gray-50 ${notification.unread ? 'bg-orange-50' : ''}`}>
                    <div className="flex items-start">
                      {notification.unread && (
                        <span className="inline-block w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3"></span>
                      )}
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{notification.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-6 py-4 border-t">
                <button className="text-sm text-orange-500 hover:text-orange-600">
                  すべての通知を見る →
                </button>
              </div>
            </div>

            {/* クイックアクション */}
            <div className="bg-white rounded-lg shadow mt-6">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">クイックアクション</h2>
              </div>
              <div className="p-6 space-y-3">
                <Link href="/client/projects/new" className="block w-full text-center py-2 px-4 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                  新規案件を作成
                </Link>
                <Link href="/client/messages" className="block w-full text-center py-2 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  メッセージを確認
                </Link>
                <Link href="/client/settings" className="block w-full text-center py-2 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  プロフィール設定
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}