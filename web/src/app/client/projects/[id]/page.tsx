'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useParams } from 'next/navigation';

export default function ProjectDetailPage() {
  const params = useParams();
  const projectId = params.id;

  // ダミーデータ（実際はAPIから取得）
  const [project] = useState({
    id: projectId,
    title: 'BGM制作依頼',
    category: 'BGM制作',
    status: 'open',
    budget: '50,000円 - 100,000円',
    deadline: '2025-05-01',
    createdAt: '2025-04-01',
    views: 234,
    proposals: 5,
    description: `YouTubeチャンネル用のBGMを制作していただきたいです。

チャンネルは料理系の内容で、明るく楽しい雰囲気の曲を希望しています。
具体的には以下の要件でお願いします：

・長さ：3分程度
・ジャンル：ポップス、アコースティック
・雰囲気：明るい、楽しい、親しみやすい
・楽器：ギター、ピアノ、軽いドラムなど

参考として、以下のような曲調をイメージしています。
著作権フリーで商用利用可能な形での納品をお願いします。`,
    requirements: `・ファイル形式：WAV（48kHz/24bit）およびMP3（320kbps）
・修正回数：3回まで
・著作権：買い取り（著作権譲渡）
・納品物：マスタリング済み音源、パラデータ`,
    reference_url: 'https://youtube.com/sample',
    attachments: [
      { name: '参考音源1.mp3', size: '3.2MB' },
      { name: 'イメージ画像.jpg', size: '1.5MB' }
    ]
  });

  const proposals = [
    {
      id: '1',
      creatorName: '田中太郎',
      creatorRating: 4.8,
      completedProjects: 45,
      amount: '75,000円',
      duration: '14日',
      message: 'ご依頼内容を拝見しました。料理チャンネル向けのBGM制作経験が豊富です。',
      createdAt: '2日前'
    },
    {
      id: '2',
      creatorName: '鈴木花子',
      creatorRating: 4.9,
      completedProjects: 67,
      amount: '85,000円',
      duration: '10日',
      message: '明るく楽しい雰囲気の楽曲制作が得意です。サンプルをお送りします。',
      createdAt: '1日前'
    }
  ];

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
      <span className={`px-3 py-1 text-sm font-semibold rounded-full ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* パンくずリスト */}
        <nav className="mb-6 text-sm">
          <ol className="flex items-center space-x-2">
            <li><Link href="/client/dashboard" className="text-gray-500 hover:text-gray-700">ダッシュボード</Link></li>
            <li className="text-gray-500">/</li>
            <li><Link href="/client/projects" className="text-gray-500 hover:text-gray-700">案件一覧</Link></li>
            <li className="text-gray-500">/</li>
            <li className="text-gray-900">{project.title}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* メインコンテンツ */}
          <div className="lg:col-span-2 space-y-6">
            {/* タイトルセクション */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h1>
                  <div className="flex items-center gap-3">
                    {getStatusBadge(project.status)}
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">予算</span>
                  <p className="font-semibold text-gray-900">{project.budget}</p>
                </div>
                <div>
                  <span className="text-gray-500">納期</span>
                  <p className="font-semibold text-gray-900">{project.deadline}</p>
                </div>
                <div>
                  <span className="text-gray-500">提案数</span>
                  <p className="font-semibold text-orange-500">{project.proposals}</p>
                </div>
                <div>
                  <span className="text-gray-500">閲覧数</span>
                  <p className="font-semibold text-gray-900">{project.views}</p>
                </div>
              </div>
            </div>

            {/* 詳細説明 */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">案件の詳細</h2>
              <div className="prose max-w-none text-gray-700 whitespace-pre-wrap">
                {project.description}
              </div>
            </div>

            {/* 要件 */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">その他の要件</h2>
              <div className="prose max-w-none text-gray-700 whitespace-pre-wrap">
                {project.requirements}
              </div>
            </div>

            {/* 添付ファイル */}
            {project.attachments.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">添付ファイル</h2>
                <div className="space-y-2">
                  {project.attachments.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{file.name}</p>
                          <p className="text-xs text-gray-500">{file.size}</p>
                        </div>
                      </div>
                      <button className="text-orange-500 hover:text-orange-600 text-sm">
                        ダウンロード
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* サイドバー */}
          <div className="lg:col-span-1 space-y-6">
            {/* アクション */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 mb-4">アクション</h3>
              <div className="space-y-3">
                {project.status === 'open' && (
                  <>
                    <Link 
                      href={`/client/projects/${project.id}/proposals`}
                      className="block w-full text-center py-2 px-4 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                    >
                      提案を確認 ({project.proposals})
                    </Link>
                    <button className="w-full py-2 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                      募集を停止
                    </button>
                  </>
                )}
                <button className="w-full py-2 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  案件を編集
                </button>
                <button className="w-full py-2 px-4 border border-red-300 text-red-600 rounded-lg hover:bg-red-50">
                  案件を削除
                </button>
              </div>
            </div>

            {/* 最新の提案 */}
            {proposals.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-gray-900">最新の提案</h3>
                  <Link href={`/client/projects/${project.id}/proposals`} className="text-sm text-orange-500 hover:text-orange-600">
                    すべて見る →
                  </Link>
                </div>
                <div className="space-y-4">
                  {proposals.slice(0, 2).map((proposal) => (
                    <div key={proposal.id} className="border-b last:border-0 pb-4 last:pb-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium text-gray-900">{proposal.creatorName}</p>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <span className="flex items-center">
                              ⭐ {proposal.creatorRating}
                            </span>
                            <span>案件実績 {proposal.completedProjects}件</span>
                          </div>
                        </div>
                        <p className="font-semibold text-orange-500">{proposal.amount}</p>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2">{proposal.message}</p>
                      <p className="text-xs text-gray-500 mt-2">{proposal.createdAt}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 参考URL */}
            {project.reference_url && (
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="font-semibold text-gray-900 mb-4">参考URL</h3>
                <a href={project.reference_url} target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-600 break-all">
                  {project.reference_url}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}