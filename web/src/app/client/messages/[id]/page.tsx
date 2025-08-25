'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function MessagesPage() {
  const params = useParams();
  const projectId = params.id;
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ダミーデータ
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'creator',
      senderName: '田中太郎',
      message: 'ご依頼ありがとうございます。BGM制作の件、承りました。',
      timestamp: '2025-04-01 10:00',
      read: true
    },
    {
      id: '2',
      sender: 'client',
      senderName: '自分',
      message: 'よろしくお願いします。参考音源を送りますので、確認してください。',
      timestamp: '2025-04-01 10:30',
      read: true
    },
    {
      id: '3',
      sender: 'creator',
      senderName: '田中太郎',
      message: '参考音源を確認しました。同じような雰囲気で、より明るい感じに仕上げていきますね。',
      timestamp: '2025-04-01 11:00',
      read: true
    },
    {
      id: '4',
      sender: 'creator',
      senderName: '田中太郎',
      message: 'ラフ版が完成しました。一度お聞きいただき、ご意見をお聞かせください。',
      timestamp: '2025-04-02 15:00',
      read: true,
      attachment: {
        name: 'BGM_ラフ版.mp3',
        size: '3.5MB',
        type: 'audio'
      }
    }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const project = {
    id: projectId,
    title: 'BGM制作依頼',
    creator: '田中太郎',
    status: 'in_progress'
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now().toString(),
      sender: 'client',
      senderName: '自分',
      message: newMessage,
      timestamp: new Date().toLocaleString('ja-JP'),
      read: false
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('ファイルアップロード:', file.name);
      // TODO: ファイルアップロード処理
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* ヘッダー */}
        <div className="bg-white rounded-t-lg shadow-sm border-b px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Link href={`/client/projects/${projectId}`} className="text-gray-600 hover:text-gray-900">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{project.title}</h1>
                <p className="text-sm text-gray-600">クリエーター: {project.creator}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-sm" style={{ height: 'calc(100vh - 250px)' }}>
          {/* メッセージエリア */}
          <div className="h-full flex flex-col">
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'client' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-2xl ${msg.sender === 'client' ? 'order-2' : ''}`}>
                      <div className="flex items-end gap-2">
                        {msg.sender === 'creator' && (
                          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-sm font-semibold text-white">
                            T
                          </div>
                        )}
                        <div>
                          <div className={`rounded-lg px-4 py-2 ${
                            msg.sender === 'client' 
                              ? 'bg-orange-500 text-white' 
                              : 'bg-gray-100 text-gray-900'
                          }`}>
                            <p className="text-sm">{msg.message}</p>
                          </div>
                          
                          {msg.attachment && (
                            <div className="mt-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-white rounded">
                                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                                  </svg>
                                </div>
                                <div className="flex-1">
                                  <p className="text-sm font-medium text-gray-900">{msg.attachment.name}</p>
                                  <p className="text-xs text-gray-500">{msg.attachment.size}</p>
                                </div>
                                <button className="text-orange-500 hover:text-orange-600 text-sm">
                                  ダウンロード
                                </button>
                              </div>
                            </div>
                          )}
                          
                          <p className={`text-xs mt-1 ${
                            msg.sender === 'client' ? 'text-right' : ''
                          } text-gray-500`}>
                            {msg.timestamp}
                            {msg.sender === 'client' && (
                              <span className="ml-2">
                                {msg.read ? '既読' : '未読'}
                              </span>
                            )}
                          </p>
                        </div>
                        {msg.sender === 'client' && (
                          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-sm font-semibold text-white">
                            自
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-sm font-semibold text-white">
                        T
                      </div>
                      <div className="bg-gray-100 rounded-lg px-4 py-2">
                        <div className="flex gap-1">
                          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* メッセージ入力エリア */}
            <div className="border-t px-6 py-4">
              <form onSubmit={handleSendMessage} className="flex gap-3">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  className="hidden"
                  accept="audio/*,image/*,.pdf,.doc,.docx"
                />
                
                <button
                  type="button"
                  onClick={handleFileSelect}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                  </svg>
                </button>
                
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="メッセージを入力..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className={`px-6 py-2 rounded-lg font-medium transition ${
                    newMessage.trim() 
                      ? 'bg-orange-500 text-white hover:bg-orange-600' 
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  送信
                </button>
              </form>
              
              <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                <span>Enterで送信、Shift+Enterで改行</span>
                <span>ファイルは50MBまで添付可能</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}