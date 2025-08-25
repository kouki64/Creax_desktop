'use client';

import Link from 'next/link';
import { useState } from 'react';

const mockProjects = [
  {
    id: '1',
    title: 'BGM制作依頼',
    category: 'BGM制作',
    status: 'open',
    budget: '50,000円 - 100,000円',
    proposals: 5,
    createdAt: '2025-04-01',
    deadline: '2025-05-01',
    views: 234
  },
  {
    id: '2',
    title: 'アイドル楽曲のアレンジ',
    category: 'アレンジ',
    status: 'in_progress',
    budget: '150,000円',
    proposals: 3,
    createdAt: '2025-03-20',
    deadline: '2025-04-20',
    assignedCreator: '田中太郎',
    views: 156
  },
  {
    id: '3',
    title: 'CM音楽制作',
    category: '作曲',
    status: 'completed',
    budget: '200,000円',
    proposals: 8,
    createdAt: '2025-02-15',
    deadline: '2025-03-15',
    assignedCreator: '鈴木花子',
    views: 512
  },
  {
    id: '4',
    title: 'ポッドキャスト用ジングル',
    category: 'ジングル制作',
    status: 'draft',
    budget: '30,000円',
    proposals: 0,
    createdAt: '2025-04-02',
    deadline: '2025-04-30',
    views: 0
  }
];

export default function ClientProjectsPage() {
  const [projects] = useState(mockProjects);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created_desc');

  const getStatusBadge = (status: string) => {
    const styles = {
      draft: 'bg-gray-100 text-gray-600',
      open: 'bg-green-100 text-green-800',
      in_progress: 'bg-blue-100 text-blue-800',
      completed: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    const labels = {
      draft: '下書き',
      open: '募集中',
      in_progress: '進行中',
      completed: '完了',
      cancelled: 'キャンセル'
    };
    return (
      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true;
    return project.status === filter;
  });

  const statusCounts = {
    all: projects.length,
    draft: projects.filter(p => p.status === 'draft').length,
    open: projects.filter(p => p.status === 'open').length,
    in_progress: projects.filter(p => p.status === 'in_progress').length,
    completed: projects.filter(p => p.status === 'completed').length
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* ヘッダー */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">案件管理</h1>
            <p className="text-gray-600 mt-2">投稿した案件の一覧と管理</p>
          </div>
          <Link 
            href="/client/projects/new" 
            className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            新規案件作成
          </Link>
        </div>

        {/* フィルターとソート */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="p-6 border-b">
            <div className="flex flex-wrap gap-2">
              {Object.entries(statusCounts).map(([key, count]) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    filter === key 
                      ? 'bg-orange-500 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {key === 'all' && 'すべて'}
                  {key === 'draft' && '下書き'}
                  {key === 'open' && '募集中'}
                  {key === 'in_progress' && '進行中'}
                  {key === 'completed' && '完了'}
                  <span className="ml-2 bg-white bg-opacity-20 px-2 py-0.5 rounded-full text-sm">
                    {count}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-4 flex justify-between items-center">
              <p className="text-sm text-gray-600">
                {filteredProjects.length}件の案件
              </p>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="created_desc">新しい順</option>
                <option value="created_asc">古い順</option>
                <option value="deadline_asc">納期が近い順</option>
                <option value="proposals_desc">提案が多い順</option>
              </select>
            </div>
          </div>

          {/* 案件リスト */}
          {filteredProjects.length > 0 ? (
            <div className="divide-y">
              {filteredProjects.map((project) => (
                <div key={project.id} className="p-6 hover:bg-gray-50 transition">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Link 
                          href={`/client/projects/${project.id}`} 
                          className="text-xl font-semibold text-gray-900 hover:text-orange-500"
                        >
                          {project.title}
                        </Link>
                        {getStatusBadge(project.status)}
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {project.category}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3 text-sm">
                        <div>
                          <span className="text-gray-500">予算:</span>
                          <span className="ml-2 font-medium">{project.budget}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">納期:</span>
                          <span className="ml-2 font-medium">{project.deadline}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">作成日:</span>
                          <span className="ml-2 font-medium">{project.createdAt}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">閲覧数:</span>
                          <span className="ml-2 font-medium">{project.views}</span>
                        </div>
                      </div>

                      {project.assignedCreator && (
                        <div className="mt-2 text-sm">
                          <span className="text-gray-500">担当クリエーター:</span>
                          <span className="ml-2 font-medium text-orange-500">{project.assignedCreator}</span>
                        </div>
                      )}
                    </div>

                    <div className="ml-4 text-center">
                      <p className="text-sm text-gray-500">提案数</p>
                      <p className="text-3xl font-bold text-orange-500">{project.proposals}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-3">
                    <Link 
                      href={`/client/projects/${project.id}`}
                      className="text-sm text-orange-500 hover:text-orange-600 font-medium"
                    >
                      詳細を見る →
                    </Link>
                    {project.status === 'open' && project.proposals > 0 && (
                      <Link 
                        href={`/client/projects/${project.id}/proposals`}
                        className="text-sm text-blue-500 hover:text-blue-600 font-medium"
                      >
                        提案を確認 ({project.proposals}) →
                      </Link>
                    )}
                    {project.status === 'draft' && (
                      <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                        公開する →
                      </button>
                    )}
                    {project.status === 'in_progress' && (
                      <Link 
                        href={`/client/messages/${project.id}`}
                        className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                      >
                        メッセージ →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p className="text-gray-500">該当する案件がありません</p>
              <Link 
                href="/client/projects/new"
                className="inline-block mt-4 text-orange-500 hover:text-orange-600 font-medium"
              >
                新規案件を作成する →
              </Link>
            </div>
          )}
        </div>

        {/* ページネーション */}
        {filteredProjects.length > 0 && (
          <div className="mt-6 flex justify-center">
            <nav className="flex items-center gap-2">
              <button className="px-3 py-1 border border-gray-300 rounded-lg text-gray-500 hover:bg-gray-50">
                前へ
              </button>
              <button className="px-3 py-1 bg-orange-500 text-white rounded-lg">1</button>
              <button className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50">2</button>
              <button className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50">3</button>
              <button className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50">
                次へ
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}