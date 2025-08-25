'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function ProposalsPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id;

  // ダミーデータ
  const [project] = useState({
    id: projectId,
    title: 'BGM制作依頼',
    budget: '50,000円 - 100,000円',
    deadline: '2025-05-01',
    status: 'open'
  });

  const [proposals] = useState([
    {
      id: '1',
      creatorId: 'creator1',
      creatorName: '田中太郎',
      creatorAvatar: null,
      creatorRating: 4.8,
      completedProjects: 45,
      specialties: ['作曲', 'アレンジ', 'BGM制作'],
      amount: 75000,
      duration: 14,
      message: `ご依頼内容を拝見しました。料理チャンネル向けのBGM制作経験が豊富です。

過去に20本以上の料理・グルメ系YouTubeチャンネルのBGMを制作しており、
明るく親しみやすい楽曲を得意としています。

ご要望の3分程度のBGMを、アコースティックギターとピアノを中心に、
軽快なリズムセクションを加えた構成で制作いたします。

納期は14日以内で対応可能です。
修正も3回まで無料で承ります。`,
      portfolio: [
        { title: '料理チャンネル用BGM', url: 'https://soundcloud.com/sample1' },
        { title: 'カフェ風BGM', url: 'https://soundcloud.com/sample2' }
      ],
      createdAt: '2日前',
      responseTime: '通常1時間以内'
    },
    {
      id: '2',
      creatorId: 'creator2',
      creatorName: '鈴木花子',
      creatorAvatar: null,
      creatorRating: 4.9,
      completedProjects: 67,
      specialties: ['作曲', 'ポップス', '商用音楽'],
      amount: 85000,
      duration: 10,
      message: `明るく楽しい雰囲気の楽曲制作が得意です。

YouTubeコンテンツ向けの音楽制作を専門に行っており、
視聴者の印象に残る親しみやすいメロディーを心がけています。

ご希望のポップス調のBGMを10日以内に制作可能です。
事前にラフスケッチをお送りして、方向性を確認してから本制作に入ります。`,
      portfolio: [
        { title: 'ポップスBGMサンプル', url: 'https://soundcloud.com/sample3' }
      ],
      createdAt: '1日前',
      responseTime: '通常2時間以内'
    },
    {
      id: '3',
      creatorId: 'creator3',
      creatorName: '佐藤次郎',
      creatorAvatar: null,
      creatorRating: 4.5,
      completedProjects: 23,
      specialties: ['DTM', 'アレンジ'],
      amount: 60000,
      duration: 20,
      message: `料理系コンテンツのBGM制作、承ります。

予算内で高品質な楽曲を提供いたします。
アコースティック楽器の打ち込みが得意で、
生演奏のような温かみのあるサウンドを実現します。`,
      portfolio: [],
      createdAt: '3時間前',
      responseTime: '通常3時間以内'
    }
  ]);

  const [selectedProposal, setSelectedProposal] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('newest');
  const [showCompare, setShowCompare] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const handleAcceptProposal = (proposalId: string) => {
    // TODO: API呼び出し
    console.log('提案を承認:', proposalId);
    router.push(`/client/payment/${projectId}?proposal=${proposalId}`);
  };

  const toggleCompare = (proposalId: string) => {
    if (compareIds.includes(proposalId)) {
      setCompareIds(compareIds.filter(id => id !== proposalId));
    } else if (compareIds.length < 3) {
      setCompareIds([...compareIds, proposalId]);
    }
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
            <li><Link href={`/client/projects/${projectId}`} className="text-gray-500 hover:text-gray-700">{project.title}</Link></li>
            <li className="text-gray-500">/</li>
            <li className="text-gray-900">提案一覧</li>
          </ol>
        </nav>

        {/* ヘッダー */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">提案一覧</h1>
              <p className="text-gray-600">案件: {project.title}</p>
              <div className="mt-3 flex gap-4 text-sm">
                <span>予算: <strong>{project.budget}</strong></span>
                <span>納期: <strong>{project.deadline}</strong></span>
                <span>提案数: <strong className="text-orange-500">{proposals.length}件</strong></span>
              </div>
            </div>
            <Link href={`/client/projects/${projectId}`} className="text-gray-600 hover:text-gray-900">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </Link>
          </div>
        </div>

        {/* フィルター */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="newest">新しい順</option>
                <option value="price_low">価格が安い順</option>
                <option value="price_high">価格が高い順</option>
                <option value="rating">評価が高い順</option>
                <option value="delivery">納期が短い順</option>
              </select>
              <button
                onClick={() => setShowCompare(!showCompare)}
                className={`text-sm px-4 py-1.5 rounded-lg border ${
                  showCompare 
                    ? 'bg-orange-50 border-orange-500 text-orange-600' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                比較モード {compareIds.length > 0 && `(${compareIds.length})`}
              </button>
            </div>
            {compareIds.length >= 2 && (
              <button className="bg-orange-500 text-white px-4 py-1.5 rounded-lg hover:bg-orange-600 text-sm">
                選択した提案を比較
              </button>
            )}
          </div>
        </div>

        {/* 提案リスト */}
        <div className="space-y-6">
          {proposals.map((proposal) => (
            <div 
              key={proposal.id} 
              className={`bg-white rounded-lg shadow overflow-hidden ${
                selectedProposal === proposal.id ? 'ring-2 ring-orange-500' : ''
              }`}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-start gap-4">
                    {showCompare && (
                      <div className="pt-1">
                        <input
                          type="checkbox"
                          checked={compareIds.includes(proposal.id)}
                          onChange={() => toggleCompare(proposal.id)}
                          className="w-4 h-4 text-orange-500 rounded focus:ring-orange-500"
                        />
                      </div>
                    )}
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-xl font-semibold text-gray-600">
                        {proposal.creatorName[0]}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {proposal.creatorName}
                        </h3>
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-500">★</span>
                          <span className="font-medium">{proposal.creatorRating}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-2">
                        <span>実績: {proposal.completedProjects}件</span>
                        <span>応答: {proposal.responseTime}</span>
                        <span className="text-gray-500">{proposal.createdAt}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {proposal.specialties.map((specialty, index) => (
                          <span 
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-orange-500">
                      ¥{proposal.amount.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-600">納期: {proposal.duration}日</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-gray-700 whitespace-pre-wrap">{proposal.message}</p>
                </div>

                {proposal.portfolio.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">ポートフォリオ:</p>
                    <div className="flex flex-wrap gap-2">
                      {proposal.portfolio.map((item, index) => (
                        <a 
                          key={index}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-orange-500 hover:text-orange-600 flex items-center gap-1"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          {item.title}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center pt-4 border-t">
                  <div className="flex gap-2">
                    <button className="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                      プロフィールを見る
                    </button>
                    <Link 
                      href={`/client/messages/${projectId}?creator=${proposal.creatorId}`}
                      className="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                      メッセージを送る
                    </Link>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setSelectedProposal(proposal.id)}
                      className="px-4 py-2 text-sm border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50"
                    >
                      詳細を確認
                    </button>
                    <button 
                      onClick={() => handleAcceptProposal(proposal.id)}
                      className="px-6 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                    >
                      この提案を承認
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 提案がない場合 */}
        {proposals.length === 0 && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <p className="text-gray-500 mb-4">まだ提案が届いていません</p>
            <Link href={`/client/projects/${projectId}`} className="text-orange-500 hover:text-orange-600">
              案件詳細に戻る →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}