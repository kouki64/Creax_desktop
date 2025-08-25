export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">利用規約</h1>
        
        <div className="bg-white rounded-lg shadow p-8 space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-3">第1条（適用）</h2>
            <p className="text-gray-700 leading-relaxed">
              本規約は、RINGAX Records（以下「当社」といいます。）が提供する音楽制作マッチングプラットフォーム「Creax」（以下「本サービス」といいます。）の利用条件を定めるものです。
              登録ユーザーの皆さま（以下「ユーザー」といいます。）には、本規約に従って、本サービスをご利用いただきます。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">第2条（利用登録）</h2>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>登録希望者が当社の定める方法によって利用登録を申請し、当社がこれを承認することによって、利用登録が完了するものとします。</li>
              <li>当社は、以下の場合には、利用登録の申請を承認しないことがあります。
                <ul className="list-disc list-inside ml-4 mt-2">
                  <li>虚偽の事項を届け出た場合</li>
                  <li>本規約に違反したことがある者からの申請である場合</li>
                  <li>その他、当社が利用登録を相当でないと判断した場合</li>
                </ul>
              </li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">第3条（ユーザーIDおよびパスワードの管理）</h2>
            <p className="text-gray-700 leading-relaxed">
              ユーザーは、自己の責任において、本サービスのユーザーIDおよびパスワードを適切に管理するものとします。
              ユーザーは、いかなる場合にも、ユーザーIDおよびパスワードを第三者に譲渡または貸与することはできません。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">第4条（手数料）</h2>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>本サービスにおける案件成立時、当社は以下の手数料を収受します。
                <ul className="list-disc list-inside ml-4 mt-2">
                  <li>クライアント：案件金額の10%</li>
                  <li>クリエーター：案件金額の10%</li>
                </ul>
              </li>
              <li>手数料率は、事前の通知により変更される場合があります。</li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">第5条（禁止事項）</h2>
            <p className="text-gray-700 leading-relaxed mb-2">
              ユーザーは、本サービスの利用にあたり、以下の行為をしてはなりません。
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li>法令または公序良俗に違反する行為</li>
              <li>犯罪行為に関連する行為</li>
              <li>当社、他のユーザー、その他第三者の知的財産権を侵害する行為</li>
              <li>サービス外での直接取引を誘引する行為</li>
              <li>不正アクセスをし、またはこれを試みる行為</li>
              <li>その他、当社が不適切と判断する行為</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">第6条（本サービスの提供の停止等）</h2>
            <p className="text-gray-700 leading-relaxed">
              当社は、以下のいずれかの事由があると判断した場合、ユーザーに事前に通知することなく本サービスの全部または一部の提供を停止または中断することができるものとします。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">第7条（著作権）</h2>
            <p className="text-gray-700 leading-relaxed">
              本サービスを通じて制作された音楽作品の著作権は、別途合意がない限り、作詞・作曲を行ったクリエーターに帰属します。
              原盤権については、制作費を負担したクライアントと制作に関わったクリエーター間で、当社所定の配分率に基づき共有されます。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">第8条（免責事項）</h2>
            <p className="text-gray-700 leading-relaxed">
              当社は、本サービスに関して、ユーザーと他のユーザーまたは第三者との間において生じた取引、連絡または紛争等について一切責任を負いません。
            </p>
          </section>

          <div className="border-t pt-6 mt-8">
            <p className="text-gray-600 text-sm">
              制定日：2025年4月1日<br />
              最終改定日：2025年4月1日
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}