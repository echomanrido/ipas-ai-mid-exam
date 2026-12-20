/**
 * 經濟部產業發展署 — 產業 AI 三日班公版教材
 * 單元一：AI 基礎理論 — 向量圖解 SVG 集合
 * 對應 ai_course_data/unit1.js 的 0-based slide index
 */
window.UNIT_1_SVG = {
  "0": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <linearGradient id="u1s0-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#eef2ff"/>
    </linearGradient>
    <linearGradient id="u1s0-banner" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#1e40af"/>
      <stop offset="100%" stop-color="#0d9488"/>
    </linearGradient>
    <marker id="u1s0-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
  </defs>

  <rect width="800" height="480" rx="16" fill="url(#u1s0-bg)" stroke="#cbd5e1" stroke-width="1.5"/>

  <text x="400" y="36" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">單元一：AI 基礎理論 — 課程導論與教學目標</text>
  <text x="400" y="58" text-anchor="middle" font-size="13" fill="#475569">經濟部產業發展署「產業 AI 三日班公版教材」先備知識、目標與學習路徑</text>

  <!-- 左欄：先備知識與經驗 -->
  <rect x="32" y="82" width="214" height="266" rx="14" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
  <rect x="32" y="82" width="214" height="36" rx="14" fill="#eff6ff"/>
  <rect x="32" y="104" width="214" height="14" fill="#eff6ff"/>
  <text x="139" y="106" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">1. 建議先備知識</text>

  <rect x="46" y="132" width="186" height="68" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="66" cy="154" r="10" fill="#dbeafe"/>
  <rect x="61" y="149" width="10" height="8" rx="1.5" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="59" y1="160" x2="73" y2="160" stroke="#2563eb" stroke-width="1.8"/>
  <text x="84" y="158" font-size="13" font-weight="700" fill="#1e293b">基礎數位素養</text>
  <text x="58" y="182" font-size="11" fill="#64748b">具備電腦與網路基本操作能力</text>

  <rect x="46" y="212" width="186" height="76" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="66" cy="234" r="10" fill="#dbeafe"/>
  <circle cx="66" cy="234" r="4" fill="#2563eb"/>
  <text x="84" y="238" font-size="13" font-weight="700" fill="#1e293b">日常 AI 應用經驗</text>
  <text x="58" y="260" font-size="11" fill="#64748b">曾使用語音助理、推薦系統、</text>
  <text x="58" y="276" font-size="11" fill="#64748b">聊天機器人或線上翻譯工具</text>

  <rect x="46" y="300" width="186" height="34" rx="8" fill="#eff6ff" stroke="#bfdbfe"/>
  <text x="139" y="321" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">無需深厚數學或程式背景即可入門</text>

  <!-- 箭頭 左 -> 中 -->
  <line x1="248" y1="215" x2="282" y2="215" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#u1s0-arr)"/>

  <!-- 中欄：三大教學目標 -->
  <rect x="290" y="82" width="224" height="266" rx="14" fill="#ffffff" stroke="#a5b4fc" stroke-width="1.5"/>
  <rect x="290" y="82" width="224" height="36" rx="14" fill="#eef2ff"/>
  <rect x="290" y="104" width="224" height="14" fill="#eef2ff"/>
  <text x="402" y="106" text-anchor="middle" font-size="14" font-weight="700" fill="#4338ca">2. 三大教學目標</text>

  <rect x="304" y="132" width="196" height="60" rx="10" fill="#f8fafc" stroke="#c7d2fe"/>
  <circle cx="324" cy="162" r="12" fill="#4f46e5"/>
  <text x="324" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">1</text>
  <text x="344" y="156" font-size="13" font-weight="700" fill="#1e293b">提供 AI 基礎知識</text>
  <text x="344" y="175" font-size="11" fill="#64748b">理解定義、演進與圖靈測試</text>

  <rect x="304" y="202" width="196" height="60" rx="10" fill="#f8fafc" stroke="#c7d2fe"/>
  <circle cx="324" cy="232" r="12" fill="#4f46e5"/>
  <text x="324" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">2</text>
  <text x="344" y="226" font-size="13" font-weight="700" fill="#1e293b">探索 AI 技術應用</text>
  <text x="344" y="245" font-size="11" fill="#64748b">認識機器學習、DL/NLP/CV</text>

  <rect x="304" y="272" width="196" height="60" rx="10" fill="#f8fafc" stroke="#c7d2fe"/>
  <circle cx="324" cy="302" r="12" fill="#4f46e5"/>
  <text x="324" y="306" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">3</text>
  <text x="344" y="296" font-size="13" font-weight="700" fill="#1e293b">理解技術發展趨勢</text>
  <text x="344" y="315" font-size="11" fill="#64748b">掌握大數據 5V 與商業落地</text>

  <!-- 箭頭 中 -> 右 -->
  <line x1="516" y1="215" x2="550" y2="215" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#u1s0-arr)"/>

  <!-- 右欄：單元目錄脈絡 -->
  <rect x="558" y="82" width="210" height="266" rx="14" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.5"/>
  <rect x="558" y="82" width="210" height="36" rx="14" fill="#ecfdf5"/>
  <rect x="558" y="104" width="210" height="14" fill="#ecfdf5"/>
  <text x="663" y="106" text-anchor="middle" font-size="14" font-weight="700" fill="#047857">3. 單元課程脈絡</text>

  <rect x="572" y="132" width="182" height="44" rx="8" fill="#f0fdf4" stroke="#a7f3d0"/>
  <text x="584" y="151" font-size="12" font-weight="700" fill="#065f46">1. 課程目標與先備知識</text>
  <text x="584" y="167" font-size="10.5" fill="#047857">建立學習起點與認知地圖</text>

  <rect x="572" y="186" width="182" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="584" y="205" font-size="12" font-weight="700" fill="#1e293b">2-1. AI 基礎概論與演進</text>
  <text x="584" y="221" font-size="10.5" fill="#64748b">五大價值、圖靈測試、三盤棋</text>

  <rect x="572" y="240" width="182" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="584" y="259" font-size="12" font-weight="700" fill="#1e293b">2-2. AI 應用概論</text>
  <text x="584" y="275" font-size="10.5" fill="#64748b">ML 四範式、核心領域、大數據</text>

  <rect x="572" y="294" width="182" height="40" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="584" y="312" font-size="12" font-weight="700" fill="#1e293b">3. 產業實務案例集</text>
  <text x="584" y="327" font-size="10.5" fill="#64748b">Amazon 推薦系統與 A/B 測試</text>

  <!-- 底部總結橫幅 -->
  <rect x="32" y="366" width="736" height="90" rx="12" fill="url(#u1s0-banner)"/>
  <text x="400" y="394" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">單元學習核心：從「日常 AI 體驗」出發，看懂「技術原理」並對接「企業現場需求」</text>

  <rect x="86" y="410" width="180" height="30" rx="15" fill="#ffffff" fill-opacity="0.18" stroke="#ffffff" stroke-opacity="0.5"/>
  <text x="176" y="429" text-anchor="middle" font-size="12" font-weight="700" fill="#f8fafc">通識入門友善</text>

  <rect x="310" y="410" width="180" height="30" rx="15" fill="#ffffff" fill-opacity="0.18" stroke="#ffffff" stroke-opacity="0.5"/>
  <text x="400" y="429" text-anchor="middle" font-size="12" font-weight="700" fill="#f8fafc">理論與案例並重</text>

  <rect x="534" y="410" width="180" height="30" rx="15" fill="#ffffff" fill-opacity="0.18" stroke="#ffffff" stroke-opacity="0.5"/>
  <text x="624" y="429" text-anchor="middle" font-size="12" font-weight="700" fill="#f8fafc">產業應用導向</text>
</svg>`,
  "1": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <linearGradient id="u1s1-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#eef2ff"/>
    </linearGradient>
    <linearGradient id="u1s1-core" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3b82f6"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
    <marker id="u1s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="u1s1-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>

  <rect width="800" height="480" rx="16" fill="url(#u1s1-bg)" stroke="#cbd5e1" stroke-width="1.5"/>

  <text x="400" y="38" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">什麼是人工智慧 (Artificial Intelligence, AI)</text>
  <text x="400" y="60" text-anchor="middle" font-size="13" fill="#475569">模擬人類智慧任務的電腦系統，透過數據分析持續參數校正與進化</text>

  <!-- 左側：人類智慧任務與外部輸入 -->
  <rect x="34" y="88" width="210" height="266" rx="14" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
  <rect x="34" y="88" width="210" height="36" rx="14" fill="#eff6ff"/>
  <rect x="34" y="110" width="210" height="14" fill="#eff6ff"/>
  <text x="139" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">人類智慧任務輸入</text>

  <rect x="50" y="138" width="178" height="42" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="72" cy="159" r="11" fill="#dbeafe"/>
  <circle cx="72" cy="159" r="4" fill="#2563eb"/>
  <text x="92" y="156" font-size="13" font-weight="700" fill="#1e293b">視覺感知</text>
  <text x="92" y="172" font-size="11" fill="#64748b">影像、物件與瑕疵辨識</text>

  <rect x="50" y="190" width="178" height="42" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="72" cy="211" r="11" fill="#dbeafe"/>
  <path d="M68 211 L72 205 L76 217 L80 211" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <text x="92" y="208" font-size="13" font-weight="700" fill="#1e293b">語音辨識</text>
  <text x="92" y="224" font-size="11" fill="#64748b">聲紋、語意與指令解析</text>

  <rect x="50" y="242" width="178" height="42" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="72" cy="263" r="11" fill="#dbeafe"/>
  <path d="M67 263 L71 267 L78 258" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="92" y="260" font-size="13" font-weight="700" fill="#1e293b">決策判斷</text>
  <text x="92" y="276" font-size="11" fill="#64748b">趨勢預測與風險評估</text>

  <rect x="50" y="294" width="178" height="42" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="72" cy="315" r="11" fill="#dbeafe"/>
  <text x="72" y="319" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">譯</text>
  <text x="92" y="312" font-size="13" font-weight="700" fill="#1e293b">語言翻譯</text>
  <text x="92" y="328" font-size="11" fill="#64748b">跨語系即時轉換與生成</text>

  <!-- 箭頭 左 -> 中 -->
  <line x1="244" y1="221" x2="296" y2="221" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#u1s1-arr)"/>

  <!-- 中央：AI 核心引擎 -->
  <rect x="304" y="122" width="192" height="198" rx="18" fill="url(#u1s1-core)" stroke="#1d4ed8" stroke-width="1.5"/>
  <circle cx="400" cy="176" r="28" fill="#ffffff" fill-opacity="0.18" stroke="#ffffff" stroke-width="1.5"/>
  <circle cx="400" cy="176" r="12" fill="#ffffff"/>
  <line x1="400" y1="142" x2="400" y2="154" stroke="#ffffff" stroke-width="2"/>
  <line x1="400" y1="198" x2="400" y2="210" stroke="#ffffff" stroke-width="2"/>
  <line x1="366" y1="176" x2="378" y2="176" stroke="#ffffff" stroke-width="2"/>
  <line x1="422" y1="176" x2="434" y2="176" stroke="#ffffff" stroke-width="2"/>
  <text x="400" y="232" text-anchor="middle" font-size="17" font-weight="700" fill="#ffffff">AI 系統核心</text>
  <text x="400" y="254" text-anchor="middle" font-size="12" fill="#e0e7ff">模擬人類思考邏輯與行為</text>
  <rect x="326" y="268" width="148" height="36" rx="8" fill="#1e3a8a" fill-opacity="0.45"/>
  <text x="400" y="284" text-anchor="middle" font-size="11" fill="#f8fafc">演算法模型 ＋ 海量數據</text>
  <text x="400" y="299" text-anchor="middle" font-size="11" fill="#bfdbfe">（非寫死規則，可動態調適）</text>

  <!-- 箭頭 中 -> 右 -->
  <line x1="496" y1="221" x2="548" y2="221" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#u1s1-arr)"/>

  <!-- 右側：智慧輸出與產業應用 -->
  <rect x="556" y="88" width="210" height="266" rx="14" fill="#ffffff" stroke="#86efac" stroke-width="1.5"/>
  <rect x="556" y="88" width="210" height="36" rx="14" fill="#f0fdf4"/>
  <rect x="556" y="110" width="210" height="14" fill="#f0fdf4"/>
  <text x="661" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#15803d">智慧任務輸出</text>

  <rect x="572" y="140" width="178" height="58" rx="10" fill="#f8fafc" stroke="#bbf7d0"/>
  <text x="586" y="162" font-size="13" font-weight="700" fill="#166534">智慧製造 AOI 檢測</text>
  <text x="586" y="182" font-size="11" fill="#475569">辨識反光零件刮痕與焊點瑕疵</text>

  <rect x="572" y="210" width="178" height="58" rx="10" fill="#f8fafc" stroke="#bbf7d0"/>
  <text x="586" y="232" font-size="13" font-weight="700" fill="#166534">人機協作與棋局決策</text>
  <text x="586" y="252" font-size="11" fill="#475569">即時計算最佳策略與動態回應</text>

  <rect x="572" y="280" width="178" height="58" rx="10" fill="#f8fafc" stroke="#bbf7d0"/>
  <text x="586" y="302" font-size="13" font-weight="700" fill="#166534">智慧客服與決策輔助</text>
  <text x="586" y="322" font-size="11" fill="#475569">自動理解提問並提供精準建議</text>

  <!-- 底部回饋閉環 -->
  <path d="M 661 354 L 661 404 Q 661 416 649 416 L 412 416 Q 400 416 400 404 L 400 328" fill="none" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#u1s1-arr-amber)"/>
  <rect x="424" y="396" width="220" height="38" rx="19" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="534" y="413" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">結果回饋與數據分析</text>
  <text x="534" y="428" text-anchor="middle" font-size="11" fill="#92400e">持續自我校正參數，越用越準</text>

  <rect x="34" y="396" width="320" height="38" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="194" y="419" text-anchor="middle" font-size="12" fill="#334155">牛津詞典定義：執行通常需人類智慧任務的電腦系統</text>
</svg>`,

  "2": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <linearGradient id="u1s2-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#f0f9ff"/>
    </linearGradient>
    <marker id="u1s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>

  <rect width="800" height="480" rx="16" fill="url(#u1s2-bg)" stroke="#cbd5e1" stroke-width="1.5"/>

  <text x="400" y="38" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">為什麼使用人工智慧？五大核心價值</text>
  <text x="400" y="60" text-anchor="middle" font-size="13" fill="#475569">從營運效率、管理決策、客戶體驗、產品創新到科學難題的全方位賦能</text>

  <!-- 連接線 -->
  <line x1="400" y1="255" x2="400" y2="152" stroke="#94a3b8" stroke-width="2" marker-end="url(#u1s2-arr)"/>
  <line x1="400" y1="255" x2="610" y2="195" stroke="#94a3b8" stroke-width="2" marker-end="url(#u1s2-arr)"/>
  <line x1="400" y1="255" x2="555" y2="365" stroke="#94a3b8" stroke-width="2" marker-end="url(#u1s2-arr)"/>
  <line x1="400" y1="255" x2="245" y2="365" stroke="#94a3b8" stroke-width="2" marker-end="url(#u1s2-arr)"/>
  <line x1="400" y1="255" x2="190" y2="195" stroke="#94a3b8" stroke-width="2" marker-end="url(#u1s2-arr)"/>

  <!-- 中心圓 -->
  <circle cx="400" cy="255" r="64" fill="#1e293b" stroke="#3b82f6" stroke-width="4"/>
  <text x="400" y="248" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">企業導入 AI</text>
  <text x="400" y="270" text-anchor="middle" font-size="13" fill="#93c5fd">五大核心動機</text>

  <!-- 1. 頂部：提高效率 -->
  <rect x="275" y="76" width="250" height="74" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
  <rect x="287" y="88" width="28" height="28" rx="6" fill="#2563eb"/>
  <text x="301" y="107" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">1</text>
  <text x="325" y="107" font-size="15" font-weight="700" fill="#1e3a8a">提高效率（營運面）</text>
  <text x="287" y="132" font-size="12" fill="#334155">自動化重複性任務，如客服聊天機器人</text>

  <!-- 2. 右上：增強決策 -->
  <rect x="536" y="142" width="234" height="84" rx="12" fill="#ecfeff" stroke="#06b6d4" stroke-width="1.8"/>
  <rect x="548" y="154" width="28" height="28" rx="6" fill="#0891b2"/>
  <text x="562" y="173" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">2</text>
  <text x="586" y="173" font-size="15" font-weight="700" fill="#164e63">增強決策（管理面）</text>
  <text x="548" y="198" font-size="12" fill="#334155">分析海量數據發掘潛在趨勢，</text>
  <text x="548" y="214" font-size="12" fill="#334155">如金融市場預測與良率分析</text>

  <!-- 3. 右下：個人化服務 -->
  <rect x="476" y="346" width="250" height="84" rx="12" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.8"/>
  <rect x="488" y="358" width="28" height="28" rx="6" fill="#16a34a"/>
  <text x="502" y="377" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">3</text>
  <text x="526" y="377" font-size="15" font-weight="700" fill="#14532d">個人化服務（客戶面）</text>
  <text x="488" y="402" font-size="12" fill="#334155">依據用戶行為與偏好提供推薦，</text>
  <text x="488" y="418" font-size="12" fill="#334155">如電商與影音個人化推薦系統</text>

  <!-- 4. 左下：提升創新 -->
  <rect x="74" y="346" width="250" height="84" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.8"/>
  <rect x="86" y="358" width="28" height="28" rx="6" fill="#d97706"/>
  <text x="100" y="377" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">4</text>
  <text x="124" y="377" font-size="15" font-weight="700" fill="#78350f">提升創新（研發面）</text>
  <text x="86" y="402" font-size="12" fill="#334155">縮短試錯週期、加速產品開發，</text>
  <text x="86" y="418" font-size="12" fill="#334155">如新藥分子篩選與材料設計</text>

  <!-- 5. 左上：解決複雜問題 -->
  <rect x="30" y="142" width="234" height="84" rx="12" fill="#faf5ff" stroke="#a855f7" stroke-width="1.8"/>
  <rect x="42" y="154" width="28" height="28" rx="6" fill="#9333ea"/>
  <text x="56" y="173" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">5</text>
  <text x="80" y="173" font-size="15" font-weight="700" fill="#581c87">解決複雜問題</text>
  <text x="42" y="198" font-size="12" fill="#334155">處理高維度變數運算與預測，</text>
  <text x="42" y="214" font-size="12" fill="#334155">如氣象預報與無塵室能耗調控</text>
</svg>`,

  "3": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u1s3-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="u1s3-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>

  <rect width="800" height="480" rx="16" fill="#fdf6f3" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="400" y="34" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">人工智慧發展簡史：三波浪潮與兩次低谷</text>

  <!-- 時期背景帶 (對應原圖) -->
  <rect x="172" y="54" width="142" height="366" fill="#bae6fd" fill-opacity="0.6"/>
  <rect x="372" y="54" width="90" height="366" fill="#bae6fd" fill-opacity="0.6"/>
  <rect x="526" y="54" width="76" height="366" fill="#e0f2fe" fill-opacity="0.8"/>
  <rect x="604" y="54" width="140" height="366" fill="#bae6fd" fill-opacity="0.7"/>

  <!-- 時期頂部標籤 -->
  <text x="243" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">推理期</text>
  <text x="417" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">知識期</text>
  <text x="564" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">復甦</text>
  <text x="674" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">學習期</text>
  <text x="674" y="93" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">爆發成長</text>

  <!-- 座標軸 -->
  <line x1="68" y1="420" x2="68" y2="54" stroke="#1e293b" stroke-width="2" marker-end="url(#u1s3-axis)"/>
  <line x1="68" y1="420" x2="764" y2="420" stroke="#1e293b" stroke-width="2" marker-end="url(#u1s3-axis)"/>
  <text x="38" y="210" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b" writing-mode="tb">發展趨勢</text>
  <text x="742" y="448" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">時間 (年)</text>

  <!-- X 軸年份 -->
  <text x="76" y="444" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">1942</text>
  <text x="172" y="444" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">1956</text>
  <text x="314" y="444" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">1974</text>
  <text x="372" y="444" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">1980</text>
  <text x="462" y="444" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">1987</text>
  <text x="526" y="444" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">1993</text>
  <text x="604" y="444" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">2010</text>
  <text x="688" y="444" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">2020+</text>

  <!-- 1942-1950 萌芽註記 -->
  <text x="116" y="384" text-anchor="middle" font-size="11" fill="#334155">神經元運作</text>
  <text x="116" y="399" text-anchor="middle" font-size="11" fill="#334155">數學模型</text>
  <text x="132" y="330" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">圖靈測試 (1950)</text>

  <!-- 紅色趨勢波浪曲線 -->
  <path d="M 172 414 C 225 360, 265 274, 314 274 C 345 274, 355 316, 372 316 C 405 316, 435 232, 462 232 C 492 232, 504 294, 526 294 C 555 294, 580 264, 604 240 C 640 205, 690 154, 738 100" fill="none" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round" marker-end="url(#u1s3-red)"/>

  <!-- AI 誕生 -->
  <text x="218" y="394" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">AI 誕生</text>
  <text x="218" y="410" text-anchor="middle" font-size="11" fill="#334155">達特茅斯會議</text>

  <!-- 第一波浪潮 -->
  <text x="243" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">第一波浪潮</text>
  <text x="243" y="188" text-anchor="middle" font-size="11" fill="#1e293b">機器定理證明 / NLP</text>
  <text x="243" y="204" text-anchor="middle" font-size="11" fill="#1e293b">聊天程式 ELIZA</text>
  <text x="243" y="220" text-anchor="middle" font-size="11" fill="#1e293b">西洋跳棋程式</text>
  <text x="243" y="236" text-anchor="middle" font-size="11" fill="#1e293b">感知器與學習規則</text>

  <!-- 第一次低谷 -->
  <text x="366" y="352" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">第一次低谷</text>
  <text x="366" y="370" text-anchor="middle" font-size="10.5" fill="#334155">研究者過於樂觀</text>
  <text x="366" y="384" text-anchor="middle" font-size="10.5" fill="#334155">計算能力限制</text>
  <text x="366" y="398" text-anchor="middle" font-size="10.5" fill="#334155">演算法不足</text>

  <!-- 第二波浪潮 -->
  <text x="417" y="132" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">第二波浪潮</text>
  <text x="417" y="152" text-anchor="middle" font-size="11" fill="#1e293b">專家系統 (MYCIN)</text>
  <text x="417" y="168" text-anchor="middle" font-size="11" fill="#1e293b">倒傳遞網路</text>
  <text x="417" y="184" text-anchor="middle" font-size="11" fill="#1e293b">字元與語音辨識</text>

  <!-- 第二次低谷 -->
  <text x="514" y="334" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">第二次低谷</text>
  <text x="514" y="352" text-anchor="middle" font-size="10.5" fill="#334155">專家系統發展乏力</text>
  <text x="514" y="366" text-anchor="middle" font-size="10.5" fill="#334155">神經網路研究受阻</text>

  <!-- 復甦：IBM 深藍 -->
  <rect x="528" y="198" width="72" height="54" rx="8" fill="#ffffff" fill-opacity="0.85" stroke="#64748b"/>
  <text x="564" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">IBM 深藍</text>
  <text x="564" y="232" text-anchor="middle" font-size="10" fill="#334155">戰勝西洋棋</text>
  <text x="564" y="245" text-anchor="middle" font-size="10" fill="#334155">世界冠軍</text>

  <!-- 第三波浪潮 -->
  <text x="660" y="118" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">第三波浪潮</text>
  <text x="660" y="138" text-anchor="middle" font-size="11" fill="#1e293b">機器學習 / 深度學習</text>
  <text x="660" y="154" text-anchor="middle" font-size="11" fill="#1e293b">大數據與雲端算力</text>
  <text x="660" y="170" text-anchor="middle" font-size="11" fill="#1e293b">生成式 AI 與 LLM</text>

  <rect x="636" y="266" width="102" height="44" rx="8" fill="#ffffff" fill-opacity="0.9" stroke="#0284c7"/>
  <text x="687" y="285" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">AlphaGo</text>
  <text x="687" y="301" text-anchor="middle" font-size="10" fill="#334155">戰勝圍棋冠軍</text>
</svg>`,

  "4": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u1s4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="u1s4-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>

  <rect width="800" height="480" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="400" y="38" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">圖靈測試 (Turing Test, 1950)：模仿遊戲架構</text>
  <text x="400" y="60" text-anchor="middle" font-size="13" fill="#475569">艾倫．圖靈提出：透過純文字盲測對話，驗證機器是否展現類人智慧</text>

  <!-- 左側：人類測試員 C -->
  <rect x="44" y="130" width="196" height="220" rx="14" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>
  <rect x="44" y="130" width="196" height="36" rx="14" fill="#eff6ff"/>
  <rect x="44" y="152" width="196" height="14" fill="#eff6ff"/>
  <text x="142" y="154" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">人類測試員 (裁判 C)</text>

  <circle cx="142" cy="210" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <circle cx="142" cy="202" r="9" fill="#2563eb"/>
  <path d="M124 228 Q142 214 160 228" fill="#2563eb"/>

  <rect x="64" y="252" width="156" height="78" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="142" y="274" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">純文字自由對話</text>
  <text x="142" y="294" text-anchor="middle" font-size="11" fill="#475569">同時向密室發問並</text>
  <text x="142" y="310" text-anchor="middle" font-size="11" fill="#475569">評估雙方回應真偽</text>

  <!-- 中央：隔離牆 -->
  <rect x="366" y="92" width="16" height="290" rx="6" fill="#334155"/>
  <line x1="374" y1="98" x2="374" y2="376" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 6"/>
  <rect x="322" y="218" width="104" height="38" rx="8" fill="#1e293b" stroke="#64748b"/>
  <text x="374" y="235" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">密室隔離牆</text>
  <text x="374" y="250" text-anchor="middle" font-size="10" fill="#cbd5e1">僅限文字介面</text>

  <!-- 對話連線：上 (對真人) -->
  <path d="M 240 194 L 316 154 L 516 154" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#u1s4-arr)"/>
  <path d="M 522 178 L 326 178 L 246 212" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#u1s4-arr-g)"/>
  <text x="456" y="146" text-anchor="middle" font-size="11" font-weight="600" fill="#1d4ed8">文字提問</text>
  <text x="456" y="194" text-anchor="middle" font-size="11" font-weight="600" fill="#047857">文字回應</text>

  <!-- 對話連線：下 (對電腦 AI) -->
  <path d="M 240 264 L 316 306 L 516 306" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#u1s4-arr)"/>
  <path d="M 522 330 L 326 330 L 246 286" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#u1s4-arr-g)"/>
  <text x="456" y="298" text-anchor="middle" font-size="11" font-weight="600" fill="#1d4ed8">文字提問</text>
  <text x="456" y="346" text-anchor="middle" font-size="11" font-weight="600" fill="#047857">文字回應</text>

  <!-- 右上：實體 A 真實人類 -->
  <rect x="524" y="96" width="230" height="122" rx="14" fill="#ffffff" stroke="#10b981" stroke-width="2"/>
  <circle cx="570" cy="157" r="24" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/>
  <circle cx="570" cy="149" r="8" fill="#059669"/>
  <path d="M554 173 Q570 160 586 173" fill="#059669"/>
  <text x="610" y="138" font-size="15" font-weight="700" fill="#065f46">實體 A：真實人類</text>
  <text x="610" y="160" font-size="12" fill="#334155">依據人類自然思維</text>
  <text x="610" y="178" font-size="12" fill="#334155">與常識自由回答</text>

  <!-- 右下：實體 B 電腦系統 (AI) -->
  <rect x="524" y="254" width="230" height="122" rx="14" fill="#ffffff" stroke="#8b5cf6" stroke-width="2"/>
  <rect x="546" y="292" width="48" height="40" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="556" y1="306" x2="584" y2="306" stroke="#7c3aed" stroke-width="2"/>
  <line x1="556" y1="318" x2="576" y2="318" stroke="#7c3aed" stroke-width="2"/>
  <text x="610" y="296" font-size="15" font-weight="700" fill="#5b21b6">實體 B：電腦系統 (AI)</text>
  <text x="610" y="318" font-size="12" fill="#334155">透過自然語言處理</text>
  <text x="610" y="336" font-size="12" fill="#334155">模擬人類應答表現</text>

  <!-- 底部判準 -->
  <rect x="44" y="402" width="710" height="54" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="400" y="425" text-anchor="middle" font-size="14" font-weight="700" fill="#065f46">通過標準：若測試員無法分辨兩者誰是人類、誰是機器 → 機器通過圖靈測試</text>
  <text x="400" y="445" text-anchor="middle" font-size="12" fill="#047857">歷史意義：將哲學問題「機器能否思考」轉化為可觀察、可驗證的行為測試</text>
</svg>`,

  "5": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u1s5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
    <marker id="u1s5-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>

  <rect width="800" height="480" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="400" y="36" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">三個時代，三盤棋 (一)：西洋跳棋與博弈樹剪枝 (1962)</text>
  <text x="400" y="58" text-anchor="middle" font-size="13" fill="#475569">IBM 亞瑟．塞謬爾 (Arthur Samuel) 研製，以自我對弈學習擊敗全美頂尖高手</text>

  <!-- 左半部：博弈樹與 Alpha-beta 剪枝示意 (還原 PDF p.9 博弈樹) -->
  <rect x="30" y="76" width="440" height="376" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="250" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">博弈樹展開與 Alpha-beta 剪枝示意</text>

  <!-- Root 棋盤 -->
  <g transform="translate(220,116)">
    <rect width="60" height="60" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
    <line x1="20" y1="0" x2="20" y2="60" stroke="#94a3b8"/>
    <line x1="40" y1="0" x2="40" y2="60" stroke="#94a3b8"/>
    <line x1="0" y1="20" x2="60" y2="20" stroke="#94a3b8"/>
    <line x1="0" y1="40" x2="60" y2="40" stroke="#94a3b8"/>
    <text x="10" y="15" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">X</text>
    <text x="30" y="15" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">O</text>
    <text x="50" y="15" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">X</text>
    <text x="10" y="35" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">X</text>
    <text x="10" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">O</text>
    <text x="50" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">O</text>
  </g>

  <!-- 分支箭頭 Level 1 -> Level 2 -->
  <line x1="225" y1="178" x2="120" y2="222" stroke="#475569" stroke-width="1.8" marker-end="url(#u1s5-arr)"/>
  <line x1="250" y1="178" x2="250" y2="222" stroke="#475569" stroke-width="1.8" marker-end="url(#u1s5-arr)"/>
  <line x1="275" y1="178" x2="380" y2="222" stroke="#475569" stroke-width="1.8" marker-end="url(#u1s5-arr)"/>

  <!-- Level 2 Left -->
  <g transform="translate(86,228)">
    <rect width="54" height="54" rx="6" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.5"/>
    <line x1="18" y1="0" x2="18" y2="54" stroke="#cbd5e1"/>
    <line x1="36" y1="0" x2="36" y2="54" stroke="#cbd5e1"/>
    <line x1="0" y1="18" x2="54" y2="18" stroke="#cbd5e1"/>
    <line x1="0" y1="36" x2="54" y2="36" stroke="#cbd5e1"/>
    <text x="27" y="49" text-anchor="middle" font-size="12" font-weight="700" fill="#e11d48">X</text>
    <text x="9" y="13" text-anchor="middle" font-size="10" fill="#64748b">X</text>
    <text x="27" y="13" text-anchor="middle" font-size="10" fill="#64748b">O</text>
    <text x="45" y="13" text-anchor="middle" font-size="10" fill="#64748b">X</text>
  </g>
  <!-- 剪枝標記 -->
  <line x1="80" y1="224" x2="146" y2="286" stroke="#dc2626" stroke-width="2.5"/>
  <rect x="64" y="290" width="98" height="22" rx="6" fill="#fee2e2"/>
  <text x="113" y="305" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">✕ 剪除不利分支</text>

  <!-- Level 2 Center -->
  <g transform="translate(223,228)">
    <rect width="54" height="54" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <line x1="18" y1="0" x2="18" y2="54" stroke="#cbd5e1"/>
    <line x1="36" y1="0" x2="36" y2="54" stroke="#cbd5e1"/>
    <line x1="0" y1="18" x2="54" y2="18" stroke="#cbd5e1"/>
    <line x1="0" y1="36" x2="54" y2="36" stroke="#cbd5e1"/>
    <text x="27" y="31" text-anchor="middle" font-size="12" font-weight="700" fill="#e11d48">X</text>
    <text x="9" y="49" text-anchor="middle" font-size="10" fill="#64748b">O</text>
    <text x="45" y="49" text-anchor="middle" font-size="10" fill="#64748b">O</text>
  </g>

  <!-- Level 2 Right -->
  <g transform="translate(356,228)">
    <rect width="54" height="54" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
    <line x1="18" y1="0" x2="18" y2="54" stroke="#cbd5e1"/>
    <line x1="36" y1="0" x2="36" y2="54" stroke="#cbd5e1"/>
    <line x1="0" y1="18" x2="54" y2="18" stroke="#cbd5e1"/>
    <line x1="0" y1="36" x2="54" y2="36" stroke="#cbd5e1"/>
    <text x="45" y="31" text-anchor="middle" font-size="12" font-weight="700" fill="#e11d48">X</text>
    <text x="9" y="49" text-anchor="middle" font-size="10" fill="#64748b">O</text>
    <text x="45" y="49" text-anchor="middle" font-size="10" fill="#64748b">O</text>
  </g>

  <!-- Level 2 -> Level 3 -->
  <line x1="238" y1="284" x2="206" y2="334" stroke="#475569" stroke-width="1.5" marker-end="url(#u1s5-arr)"/>
  <line x1="264" y1="284" x2="294" y2="334" stroke="#2563eb" stroke-width="1.8" marker-end="url(#u1s5-arr-b)"/>
  <line x1="383" y1="284" x2="383" y2="334" stroke="#475569" stroke-width="1.5" marker-end="url(#u1s5-arr)"/>

  <!-- Level 3 棋盤 -->
  <g transform="translate(174,340)">
    <rect width="54" height="54" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="27" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">O - O - O</text>
    <line x1="6" y1="42" x2="48" y2="42" stroke="#2563eb" stroke-width="2"/>
  </g>
  <g transform="translate(268,340)">
    <rect width="54" height="54" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
    <text x="27" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">最佳</text>
    <text x="27" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">評分高</text>
  </g>
  <g transform="translate(356,340)">
    <rect width="54" height="54" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="27" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">O - O - O</text>
    <line x1="6" y1="42" x2="48" y2="42" stroke="#2563eb" stroke-width="2"/>
  </g>
  <text x="250" y="428" text-anchor="middle" font-size="12" fill="#475569">不必窮舉所有死胡同，大幅減少計算量</text>

  <!-- 右半部：兩大核心技術卡片 -->
  <rect x="492" y="76" width="278" height="128" rx="14" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="512" y="104" font-size="15" font-weight="700" fill="#1d4ed8">技術一：Alpha-beta 剪枝搜索</text>
  <text x="512" y="128" font-size="12" fill="#334155">• 展開未來可能棋步（博弈樹）</text>
  <text x="512" y="150" font-size="12" fill="#334155">• 提前剔除必輸或無效的搜尋分支</text>
  <text x="512" y="172" font-size="12" fill="#334155">• 集中算力於高勝率路徑</text>

  <rect x="492" y="220" width="278" height="136" rx="14" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="512" y="248" font-size="15" font-weight="700" fill="#15803d">技術二：自我對弈評分函數</text>
  <text x="512" y="272" font-size="12" fill="#334155">• 評估指標：雙方棋子數、已成王數、</text>
  <text x="524" y="290" font-size="12" fill="#334155">與潛在成王潛力</text>
  <text x="512" y="314" font-size="12" fill="#334155">• 透過大量自我對弈不斷修正權重</text>
  <text x="512" y="336" font-size="12" fill="#334155">• 早期機器學習（ML）的經典雛形</text>

  <rect x="492" y="374" width="278" height="78" rx="14" fill="#1e293b"/>
  <text x="631" y="404" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">1962 年歷史里程碑</text>
  <text x="631" y="428" text-anchor="middle" font-size="12" fill="#93c5fd">擊敗全美頂尖西洋跳棋選手羅伯特．尼雷</text>
</svg>`,

  "6": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u1s6-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>

  <rect width="800" height="480" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="400" y="36" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">三個時代，三盤棋 (二)：西洋棋深藍 (Deep Blue, 1997)</text>
  <text x="400" y="58" text-anchor="middle" font-size="13" fill="#475569">1997 年 5 月 11 日，IBM 深藍以 3.5 : 2.5 擊敗世界棋王加里．卡斯帕羅夫</text>

  <!-- 左側：人類棋王 -->
  <rect x="36" y="82" width="330" height="222" rx="14" fill="#ffffff" stroke="#f59e0b" stroke-width="1.8"/>
  <rect x="36" y="82" width="330" height="38" rx="14" fill="#fffbeb"/>
  <rect x="36" y="106" width="330" height="14" fill="#fffbeb"/>
  <text x="201" y="107" text-anchor="middle" font-size="15" font-weight="700" fill="#b45309">世界棋王：卡斯帕羅夫</text>

  <text x="58" y="148" font-size="13" font-weight="700" fill="#1e293b">思考方式：直覺、棋感與經驗累積</text>
  <text x="58" y="176" font-size="12" fill="#475569">• 推理深度：約可向後估計 10 步棋</text>
  <text x="58" y="200" font-size="12" fill="#475569">• 限制因素：長時間高壓對弈會疲勞</text>
  <text x="58" y="224" font-size="12" fill="#475569">• 戰績：2.5 分（1 勝 2 負 3 和）</text>

  <rect x="58" y="246" width="286" height="40" rx="8" fill="#fef3c7"/>
  <text x="201" y="271" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">推演深度條：10 步棋</text>

  <!-- VS 徽章 -->
  <circle cx="400" cy="193" r="24" fill="#0f172a" stroke="#ffffff" stroke-width="3"/>
  <text x="400" y="199" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">VS</text>

  <!-- 右側：IBM 深藍 -->
  <rect x="434" y="82" width="330" height="222" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
  <rect x="434" y="82" width="330" height="38" rx="14" fill="#eff6ff"/>
  <rect x="434" y="106" width="330" height="14" fill="#eff6ff"/>
  <text x="599" y="107" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">IBM 超級電腦：深藍 (Deep Blue)</text>

  <text x="456" y="148" font-size="13" font-weight="700" fill="#1e293b">運算架構：專用硬體 ＋ 窮舉啟發式搜尋</text>
  <text x="456" y="176" font-size="12" fill="#475569">• 超級算力：11.38 GFLOPS（全球第 259 名）</text>
  <text x="456" y="200" font-size="12" fill="#475569">• 搜索速度：每秒評估高達 2 億步棋</text>
  <text x="456" y="224" font-size="12" fill="#475569">• 戰績：3.5 分（2 勝 1 負 3 和）獲勝</text>

  <rect x="456" y="246" width="286" height="40" rx="8" fill="#dbeafe"/>
  <text x="599" y="271" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">推演深度條：12 步棋（永不疲倦）</text>

  <!-- 下方：深藍運作流程 -->
  <rect x="36" y="328" width="728" height="124" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="400" y="354" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">深藍決策管線：硬體算力與搜尋演算法的極致勝利</text>

  <rect x="58" y="374" width="144" height="58" rx="10" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="130" y="399" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">當前西洋棋盤面</text>
  <text x="130" y="418" text-anchor="middle" font-size="11" fill="#475569">輸入即時棋局狀態</text>

  <line x1="202" y1="403" x2="234" y2="403" stroke="#2563eb" stroke-width="2" marker-end="url(#u1s6-arr)"/>

  <rect x="242" y="374" width="156" height="58" rx="10" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="320" y="399" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">平行搜尋晶片</text>
  <text x="320" y="418" text-anchor="middle" font-size="11" fill="#334155">每秒計算 2 億步變化</text>

  <line x1="398" y1="403" x2="430" y2="403" stroke="#2563eb" stroke-width="2" marker-end="url(#u1s6-arr)"/>

  <rect x="438" y="374" width="156" height="58" rx="10" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="516" y="399" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">專家權重評估</text>
  <text x="516" y="418" text-anchor="middle" font-size="11" fill="#334155">評估 12 步後盤面優劣</text>

  <line x1="594" y1="403" x2="626" y2="403" stroke="#2563eb" stroke-width="2" marker-end="url(#u1s6-arr)"/>

  <rect x="634" y="374" width="110" height="58" rx="10" fill="#1e3a8a"/>
  <text x="689" y="399" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">最優棋步</text>
  <text x="689" y="418" text-anchor="middle" font-size="11" fill="#bfdbfe">精準落子</text>
</svg>`,

  "7": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u1s7-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
    <marker id="u1s7-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>

  <rect width="800" height="480" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="400" y="36" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">三個時代，三盤棋 (三)：圍棋 AlphaGo (2016–2017)</text>
  <text x="400" y="58" text-anchor="middle" font-size="13" fill="#475569">DeepMind 結合深度神經網路與蒙特卡羅樹搜索，先後戰勝李世石 (2016) 與柯潔 (2017)</text>

  <!-- 左側：圍棋盤意象卡片 -->
  <rect x="30" y="80" width="248" height="368" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="154" y="106" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">19x19 圍棋盤面 (天文級變化)</text>

  <!-- 簡化木質棋盤 -->
  <g transform="translate(54,122)">
    <rect width="200" height="200" rx="6" fill="#e6c280" stroke="#92400e" stroke-width="2"/>
    <g stroke="#78350f" stroke-width="1">
      <line x1="20" y1="20" x2="180" y2="20"/><line x1="20" y1="40" x2="180" y2="40"/>
      <line x1="20" y1="60" x2="180" y2="60"/><line x1="20" y1="80" x2="180" y2="80"/>
      <line x1="20" y1="100" x2="180" y2="100"/><line x1="20" y1="120" x2="180" y2="120"/>
      <line x1="20" y1="140" x2="180" y2="140"/><line x1="20" y1="160" x2="180" y2="160"/>
      <line x1="20" y1="180" x2="180" y2="180"/>
      <line x1="20" y1="20" x2="20" y2="180"/><line x1="40" y1="20" x2="40" y2="180"/>
      <line x1="60" y1="20" x2="60" y2="180"/><line x1="80" y1="20" x2="80" y2="180"/>
      <line x1="100" y1="20" x2="100" y2="180"/><line x1="120" y1="20" x2="120" y2="180"/>
      <line x1="140" y1="20" x2="140" y2="180"/><line x1="160" y1="20" x2="160" y2="180"/>
      <line x1="180" y1="20" x2="180" y2="180"/>
    </g>
    <!-- 黑白棋子 -->
    <circle cx="40" cy="40" r="8" fill="#0f172a"/><circle cx="60" cy="40" r="8" fill="#ffffff" stroke="#334155"/>
    <circle cx="60" cy="60" r="8" fill="#0f172a"/><circle cx="80" cy="60" r="8" fill="#ffffff" stroke="#334155"/>
    <circle cx="140" cy="60" r="8" fill="#0f172a"/><circle cx="140" cy="80" r="8" fill="#ffffff" stroke="#334155"/>
    <circle cx="120" cy="100" r="8" fill="#0f172a"/><circle cx="100" cy="120" r="8" fill="#ffffff" stroke="#334155"/>
    <circle cx="80" cy="140" r="8" fill="#0f172a"/><circle cx="140" cy="140" r="8" fill="#ffffff" stroke="#334155"/>
    <circle cx="160" cy="120" r="8" fill="#0f172a"/><circle cx="40" cy="120" r="8" fill="#ffffff" stroke="#334155"/>
    <!-- 關鍵第37手標示 -->
    <circle cx="100" cy="80" r="9" fill="#0f172a" stroke="#ef4444" stroke-width="2.5"/>
  </g>

  <rect x="48" y="338" width="212" height="92" rx="10" fill="#f1f5f9"/>
  <text x="154" y="360" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">為何無法用深藍暴力窮舉？</text>
  <text x="154" y="380" text-anchor="middle" font-size="11" fill="#475569">圍棋可能盤面數超過宇宙原子總數</text>
  <text x="154" y="400" text-anchor="middle" font-size="11" fill="#0369a1" font-weight="700">2016/03 勝李世石 (4:1)</text>
  <text x="154" y="418" text-anchor="middle" font-size="11" fill="#0369a1" font-weight="700">2017/05 勝世界第一柯潔 (3:0)</text>

  <!-- 箭頭 左 -> 右核心 -->
  <line x1="278" y1="220" x2="318" y2="220" stroke="#0284c7" stroke-width="2.5" marker-end="url(#u1s7-arr)"/>

  <!-- 右側：AlphaGo 雙網路與 MCTS 架構 -->
  <rect x="326" y="80" width="444" height="368" rx="14" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.8"/>
  <text x="548" y="108" text-anchor="middle" font-size="15" font-weight="700" fill="#0369a1">AlphaGo 核心技術架構（類人棋感）</text>

  <!-- 策略網路 -->
  <rect x="348" y="128" width="188" height="96" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="442" y="152" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">策略網路 Policy Net</text>
  <text x="442" y="174" text-anchor="middle" font-size="11.5" fill="#334155">深度卷積神經網路</text>
  <text x="442" y="194" text-anchor="middle" font-size="11.5" fill="#334155">直覺選出候選好手，</text>
  <text x="442" y="210" text-anchor="middle" font-size="11.5" fill="#334155">大幅縮小搜尋寬度</text>

  <!-- 估值網路 -->
  <rect x="558" y="128" width="188" height="96" rx="12" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="652" y="152" text-anchor="middle" font-size="14" font-weight="700" fill="#15803d">估值網路 Value Net</text>
  <text x="652" y="174" text-anchor="middle" font-size="11.5" fill="#334155">深度卷積神經網路</text>
  <text x="652" y="194" text-anchor="middle" font-size="11.5" fill="#334155">評估當前盤面勝率，</text>
  <text x="652" y="210" text-anchor="middle" font-size="11.5" fill="#334155">取代深搜到底的計算</text>

  <!-- 匯聚到 MCTS -->
  <line x1="442" y1="224" x2="510" y2="262" stroke="#0284c7" stroke-width="2" marker-end="url(#u1s7-arr)"/>
  <line x1="652" y1="224" x2="584" y2="262" stroke="#0284c7" stroke-width="2" marker-end="url(#u1s7-arr)"/>

  <rect x="376" y="268" width="344" height="68" rx="12" fill="#0f172a"/>
  <text x="548" y="294" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">蒙特卡羅樹搜索 (MCTS)</text>
  <text x="548" y="316" text-anchor="middle" font-size="12" fill="#bae6fd">高效抽樣模擬推演未來變化 → 決定最佳落子</text>

  <!-- 增強式學習回饋 -->
  <path d="M 376 302 L 344 302 L 344 398 L 748 398 L 748 302 L 724 302" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#u1s7-arr-p)"/>
  <rect x="394" y="376" width="308" height="44" rx="22" fill="#faf5ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="548" y="396" text-anchor="middle" font-size="12.5" font-weight="700" fill="#6d28d9">增強式學習 (Reinforcement Learning)</text>
  <text x="548" y="412" text-anchor="middle" font-size="11" fill="#5b21b6">透過百萬局自我對弈，持續進化策略與估值準度</text>
</svg>`,

  "8": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <rect width="800" height="480" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="400" y="36" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">機器學習 (Machine Learning) 四大範式比較</text>
  <text x="400" y="58" text-anchor="middle" font-size="13" fill="#475569">依據訓練資料是否具備「標籤 (Label)」與學習機制，分為四大類型</text>

  <!-- 1. 監督式學習 (左上) -->
  <rect x="34" y="78" width="356" height="178" rx="14" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>
  <rect x="34" y="78" width="356" height="36" rx="14" fill="#eff6ff"/>
  <rect x="34" y="100" width="356" height="14" fill="#eff6ff"/>
  <text x="52" y="102" font-size="15" font-weight="700" fill="#1d4ed8">1. 監督式學習 (Supervised Learning)</text>

  <rect x="52" y="128" width="106" height="112" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="80" cy="154" r="9" fill="#3b82f6"/><text x="98" y="158" font-size="11" font-weight="700" fill="#1d4ed8">標籤 A</text>
  <circle cx="80" cy="182" r="9" fill="#ef4444"/><text x="98" y="186" font-size="11" font-weight="700" fill="#dc2626">標籤 B</text>
  <line x1="64" y1="204" x2="144" y2="204" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 2"/>
  <text x="105" y="226" text-anchor="middle" font-size="11" fill="#334155">分類邊界</text>

  <text x="172" y="144" font-size="12.5" font-weight="700" fill="#0f172a">資料特性：全部帶標籤</text>
  <text x="172" y="166" font-size="12" fill="#475569">• 透過輸入與標準答案學習</text>
  <text x="172" y="186" font-size="12" fill="#475569">• 任務：分類、數值預測</text>
  <text x="172" y="210" font-size="11.5" font-weight="700" fill="#1d4ed8">應用：垃圾郵件過濾、</text>
  <text x="172" y="228" font-size="11.5" font-weight="700" fill="#1d4ed8">　　　車型/瑕疵影像分類</text>

  <!-- 2. 非監督式學習 (右上) -->
  <rect x="410" y="78" width="356" height="178" rx="14" fill="#ffffff" stroke="#10b981" stroke-width="2"/>
  <rect x="410" y="78" width="356" height="36" rx="14" fill="#ecfdf5"/>
  <rect x="410" y="100" width="356" height="14" fill="#ecfdf5"/>
  <text x="428" y="102" font-size="15" font-weight="700" fill="#047857">2. 非監督式學習 (Unsupervised)</text>

  <rect x="428" y="128" width="106" height="112" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="458" cy="158" r="22" fill="#d1fae5" stroke="#10b981" stroke-dasharray="3 2"/>
  <circle cx="452" cy="154" r="4" fill="#059669"/><circle cx="464" cy="162" r="4" fill="#059669"/><circle cx="455" cy="166" r="4" fill="#059669"/>
  <circle cx="502" cy="204" r="22" fill="#fef3c7" stroke="#f59e0b" stroke-dasharray="3 2"/>
  <circle cx="496" cy="200" r="4" fill="#d97706"/><circle cx="508" cy="206" r="4" fill="#d97706"/><circle cx="498" cy="212" r="4" fill="#d97706"/>

  <text x="548" y="144" font-size="12.5" font-weight="700" fill="#0f172a">資料特性：無標籤數據</text>
  <text x="548" y="166" font-size="12" fill="#475569">• 自動發掘資料隱藏結構</text>
  <text x="548" y="186" font-size="12" fill="#475569">• 任務：分群、降維、異常偵測</text>
  <text x="548" y="210" font-size="11.5" font-weight="700" fill="#047857">應用：客群分群、數據壓縮、</text>
  <text x="548" y="228" font-size="11.5" font-weight="700" fill="#047857">　　　馬達異常振動偵測</text>

  <!-- 3. 半監督式學習 (左下) -->
  <rect x="34" y="276" width="356" height="178" rx="14" fill="#ffffff" stroke="#f59e0b" stroke-width="2"/>
  <rect x="34" y="276" width="356" height="36" rx="14" fill="#fffbeb"/>
  <rect x="34" y="298" width="356" height="14" fill="#fffbeb"/>
  <text x="52" y="300" font-size="15" font-weight="700" fill="#b45309">3. 半監督式學習 (Semi-supervised)</text>

  <rect x="52" y="326" width="106" height="112" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="76" cy="352" r="7" fill="#3b82f6"/>
  <circle cx="98" cy="348" r="5" fill="#94a3b8"/><circle cx="116" cy="360" r="5" fill="#94a3b8"/><circle cx="84" cy="370" r="5" fill="#94a3b8"/>
  <circle cx="132" cy="408" r="7" fill="#ef4444"/>
  <circle cx="110" cy="414" r="5" fill="#94a3b8"/><circle cx="96" cy="396" r="5" fill="#94a3b8"/><circle cx="128" cy="388" r="5" fill="#94a3b8"/>
  <text x="105" y="432" text-anchor="middle" font-size="10.5" fill="#475569">少數標籤帶動未標註</text>

  <text x="172" y="342" font-size="12.5" font-weight="700" fill="#0f172a">資料特性：少標籤 ＋ 多無標籤</text>
  <text x="172" y="364" font-size="12" fill="#475569">• 結合少量標註與海量未標註</text>
  <text x="172" y="384" font-size="12" fill="#475569">• 優勢：大幅降低人工標註成本</text>
  <text x="172" y="408" font-size="11.5" font-weight="700" fill="#b45309">應用：醫療影像分類、</text>
  <text x="172" y="426" font-size="11.5" font-weight="700" fill="#b45309">　　　產線 X 光焊點圖辨識</text>

  <!-- 4. 增強式學習 (右下) -->
  <rect x="410" y="276" width="356" height="178" rx="14" fill="#ffffff" stroke="#8b5cf6" stroke-width="2"/>
  <rect x="410" y="276" width="356" height="36" rx="14" fill="#faf5ff"/>
  <rect x="410" y="298" width="356" height="14" fill="#faf5ff"/>
  <text x="428" y="300" font-size="15" font-weight="700" fill="#6d28d9">4. 增強式學習 (Reinforcement)</text>

  <rect x="428" y="326" width="106" height="112" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <rect x="444" y="338" width="74" height="28" rx="6" fill="#7c3aed"/>
  <text x="481" y="356" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">代理人 Agent</text>
  <rect x="444" y="400" width="74" height="28" rx="6" fill="#e2e8f0" stroke="#64748b"/>
  <text x="481" y="418" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">環境 Env</text>
  <text x="454" y="386" font-size="10" font-weight="700" fill="#059669">↑獎懲</text>
  <text x="490" y="386" font-size="10" font-weight="700" fill="#2563eb">↓行動</text>

  <text x="548" y="342" font-size="12.5" font-weight="700" fill="#0f172a">學習機制：互動試錯 ＋ 獎懲</text>
  <text x="548" y="364" font-size="12" fill="#475569">• 根據環境回饋最大化長期獎勵</text>
  <text x="548" y="384" font-size="12" fill="#475569">• 任務：連續決策與動態控制</text>
  <text x="548" y="408" font-size="11.5" font-weight="700" fill="#6d28d9">應用：機器人控制、自動駕駛、</text>
  <text x="548" y="426" font-size="11.5" font-weight="700" fill="#6d28d9">　　　空調溫控節能優化</text>
</svg>`,

  "9": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u1s9-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>

  <rect width="800" height="480" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="400" y="36" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">AI 核心技術領域：深度學習、NLP 與電腦視覺</text>
  <text x="400" y="58" text-anchor="middle" font-size="13" fill="#475569">多層神經網路自動提取特徵，驅動語言理解 (NLP) 與視覺辨識 (CV) 兩大應用支柱</text>

  <!-- 左側：深度學習多層神經網路 -->
  <rect x="30" y="80" width="380" height="370" rx="14" fill="#ffffff" stroke="#6366f1" stroke-width="2"/>
  <rect x="30" y="80" width="380" height="40" rx="14" fill="#eef2ff"/>
  <rect x="30" y="106" width="380" height="14" fill="#eef2ff"/>
  <text x="220" y="106" text-anchor="middle" font-size="15" font-weight="700" fill="#4338ca">深度學習 (Deep Learning, DL)</text>

  <!-- 連線 (輸入 -> 隱藏1 -> 隱藏2 -> 輸出) -->
  <g stroke="#cbd5e1" stroke-width="1.2">
    <line x1="88" y1="184" x2="174" y2="162"/><line x1="88" y1="184" x2="174" y2="210"/><line x1="88" y1="184" x2="174" y2="258"/><line x1="88" y1="184" x2="174" y2="306"/>
    <line x1="88" y1="234" x2="174" y2="162"/><line x1="88" y1="234" x2="174" y2="210"/><line x1="88" y1="234" x2="174" y2="258"/><line x1="88" y1="234" x2="174" y2="306"/>
    <line x1="88" y1="284" x2="174" y2="162"/><line x1="88" y1="284" x2="174" y2="210"/><line x1="88" y1="284" x2="174" y2="258"/><line x1="88" y1="284" x2="174" y2="306"/>

    <line x1="174" y1="162" x2="262" y2="162"/><line x1="174" y1="162" x2="262" y2="210"/><line x1="174" y1="162" x2="262" y2="258"/>
    <line x1="174" y1="210" x2="262" y2="162"/><line x1="174" y1="210" x2="262" y2="210"/><line x1="174" y1="210" x2="262" y2="258"/><line x1="174" y1="210" x2="262" y2="306"/>
    <line x1="174" y1="258" x2="262" y2="210"/><line x1="174" y1="258" x2="262" y2="258"/><line x1="174" y1="258" x2="262" y2="306"/>
    <line x1="174" y1="306" x2="262" y2="258"/><line x1="174" y1="306" x2="262" y2="306"/>

    <line x1="262" y1="162" x2="348" y2="206"/><line x1="262" y1="210" x2="348" y2="206"/><line x1="262" y1="258" x2="348" y2="206"/>
    <line x1="262" y1="210" x2="348" y2="264"/><line x1="262" y1="258" x2="348" y2="264"/><line x1="262" y1="306" x2="348" y2="264"/>
  </g>

  <!-- 輸入層 -->
  <circle cx="88" cy="184" r="12" fill="#3b82f6"/><circle cx="88" cy="234" r="12" fill="#3b82f6"/><circle cx="88" cy="284" r="12" fill="#3b82f6"/>
  <text x="88" y="334" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">輸入層</text>

  <!-- 隱藏層 1 & 2 -->
  <circle cx="174" cy="162" r="11" fill="#8b5cf6"/><circle cx="174" cy="210" r="11" fill="#8b5cf6"/><circle cx="174" cy="258" r="11" fill="#8b5cf6"/><circle cx="174" cy="306" r="11" fill="#8b5cf6"/>
  <circle cx="262" cy="162" r="11" fill="#6366f1"/><circle cx="262" cy="210" r="11" fill="#6366f1"/><circle cx="262" cy="258" r="11" fill="#6366f1"/><circle cx="262" cy="306" r="11" fill="#6366f1"/>
  <text x="218" y="334" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4338ca">多層隱藏層</text>

  <!-- 輸出層 -->
  <circle cx="348" cy="206" r="12" fill="#10b981"/><circle cx="348" cy="264" r="12" fill="#10b981"/>
  <text x="348" y="334" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">輸出層</text>

  <rect x="48" y="356" width="344" height="78" rx="10" fill="#f1f5f9"/>
  <text x="220" y="378" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">核心突破：自動提取高階特徵</text>
  <text x="220" y="399" text-anchor="middle" font-size="11.5" fill="#475569">模仿人腦神經元運作，省去人工設計特徵</text>
  <text x="220" y="418" text-anchor="middle" font-size="11.5" fill="#4338ca" font-weight="700">應用：圖像分類、語音識別、自動駕駛</text>

  <!-- 連接箭頭 -->
  <path d="M 410 210 L 456 168" fill="none" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#u1s9-arr)"/>
  <path d="M 410 310 L 456 352" fill="none" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#u1s9-arr)"/>

  <!-- 右上：自然語言處理 NLP -->
  <rect x="464" y="80" width="306" height="174" rx="14" fill="#ffffff" stroke="#06b6d4" stroke-width="2"/>
  <rect x="464" y="80" width="306" height="36" rx="14" fill="#ecfeff"/>
  <rect x="464" y="102" width="306" height="14" fill="#ecfeff"/>
  <text x="617" y="104" text-anchor="middle" font-size="15" font-weight="700" fill="#0e7490">自然語言處理 (NLP)</text>

  <!-- 對話氣泡圖示 -->
  <rect x="484" y="134" width="66" height="44" rx="10" fill="#cffafe" stroke="#0891b2" stroke-width="1.5"/>
  <text x="517" y="161" text-anchor="middle" font-size="13" font-weight="700" fill="#0e7490">A ↔ 文</text>

  <text x="566" y="148" font-size="13" font-weight="700" fill="#0f172a">聽懂、理解與生成人類語言</text>
  <text x="566" y="170" font-size="12" fill="#475569">• 語音助理 (Siri / Google)</text>
  <text x="566" y="192" font-size="12" fill="#475569">• 多國語言即時翻譯</text>
  <text x="566" y="214" font-size="12" fill="#475569">• 客服情感分析與手冊摘要</text>
  <text x="566" y="236" font-size="11.5" font-weight="700" fill="#0891b2">賦予機器「耳朵與嘴巴」</text>

  <!-- 右下：電腦視覺 CV -->
  <rect x="464" y="276" width="306" height="174" rx="14" fill="#ffffff" stroke="#10b981" stroke-width="2"/>
  <rect x="464" y="276" width="306" height="36" rx="14" fill="#ecfdf5"/>
  <rect x="464" y="298" width="306" height="14" fill="#ecfdf5"/>
  <text x="617" y="300" text-anchor="middle" font-size="15" font-weight="700" fill="#047857">電腦視覺 (Computer Vision, CV)</text>

  <!-- 視覺掃描框圖示 -->
  <rect x="484" y="330" width="66" height="44" rx="8" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/>
  <circle cx="517" cy="352" r="11" fill="none" stroke="#047857" stroke-width="2"/>
  <circle cx="517" cy="352" r="4" fill="#047857"/>

  <text x="566" y="344" font-size="13" font-weight="700" fill="#0f172a">從圖像與影片萃取有用資訊</text>
  <text x="566" y="366" font-size="12" fill="#475569">• 人臉識別與門禁安全</text>
  <text x="566" y="388" font-size="12" fill="#475569">• 工業產線品質瑕疵檢測</text>
  <text x="566" y="410" font-size="12" fill="#475569">• 醫療影像輔助判讀</text>
  <text x="566" y="432" font-size="11.5" font-weight="700" fill="#059669">賦予機器「智慧之眼」</text>
</svg>`,

  "10": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <rect width="800" height="480" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="400" y="36" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">AI 與大數據的關係：大數據 5V 核心特性</text>
  <text x="400" y="58" text-anchor="middle" font-size="13" fill="#475569">大數據是驅動 AI 引擎的高品質燃料，5V 特性缺一不可</text>

  <!-- 環狀連接圓弧 (還原 PDF p.14 原圖) -->
  <circle cx="400" cy="264" r="168" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="6 4"/>

  <!-- 中心節點：大數據 5V -->
  <circle cx="400" cy="264" r="58" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>
  <text x="400" y="259" text-anchor="middle" font-size="17" font-weight="700" fill="#ffffff">大數據 5V</text>
  <text x="400" y="281" text-anchor="middle" font-size="12" fill="#fef3c7">AI 訓練基礎</text>

  <!-- 1. 正上方 (藍)：Volume -->
  <rect x="292" y="76" width="216" height="78" rx="14" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="400" y="106" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">Volume（數量）</text>
  <text x="400" y="132" text-anchor="middle" font-size="12.5" fill="#eff6ff">需要海量數據規模支撐訓練</text>

  <!-- 2. 右上 (青)：Velocity -->
  <rect x="528" y="176" width="226" height="84" rx="14" fill="#06b6d4" stroke="#0e7490" stroke-width="1.5"/>
  <text x="641" y="208" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">Velocity（速度）</text>
  <text x="641" y="234" text-anchor="middle" font-size="12.5" fill="#ecfeff">數據生成與即時處理的速度</text>

  <!-- 3. 右下 (翠綠)：Value -->
  <rect x="466" y="362" width="236" height="84" rx="14" fill="#10b981" stroke="#047857" stroke-width="1.5"/>
  <text x="584" y="394" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">Value（價值）</text>
  <text x="584" y="420" text-anchor="middle" font-size="12.5" fill="#ecfdf5">透過 AI 分析萃取實質商業價值</text>

  <!-- 4. 左下 (深綠)：Veracity -->
  <rect x="98" y="362" width="236" height="84" rx="14" fill="#16a34a" stroke="#15803d" stroke-width="1.5"/>
  <text x="216" y="394" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">Veracity（真實性）</text>
  <text x="216" y="420" text-anchor="middle" font-size="12.5" fill="#f0fdf4">數據的準確性、清洗與可靠性</text>

  <!-- 5. 左上 (草綠)：Variety -->
  <rect x="46" y="176" width="226" height="84" rx="14" fill="#65a30d" stroke="#4d7c0f" stroke-width="1.5"/>
  <text x="159" y="208" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">Variety（多樣性）</text>
  <text x="159" y="234" text-anchor="middle" font-size="12.5" fill="#f7fee7">結構化與非結構化多元資料</text>
</svg>`,

  "11": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u1s11-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="u1s11-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>

  <rect width="800" height="480" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="400" y="38" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">AI 與大數據的關係：資料處理五大流程</text>
  <text x="400" y="60" text-anchor="middle" font-size="13" fill="#475569">從原始資料收集到模型部署與持續回饋的標準化生命週期</text>

  <!-- 步驟 1：資料收集 -->
  <rect x="26" y="106" width="132" height="218" rx="12" fill="#ffffff" stroke="#3b82f6" stroke-width="1.8"/>
  <circle cx="92" cy="136" r="16" fill="#2563eb"/>
  <text x="92" y="142" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">1</text>
  <text x="92" y="174" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a8a">資料收集</text>
  <line x1="42" y1="188" x2="142" y2="188" stroke="#dbeafe" stroke-width="2"/>
  <text x="92" y="214" text-anchor="middle" font-size="11.5" fill="#334155">• 資料庫彙整</text>
  <text x="92" y="236" text-anchor="middle" font-size="11.5" fill="#334155">• 網路與 API</text>
  <text x="92" y="258" text-anchor="middle" font-size="11.5" fill="#334155">• 機台感測器</text>
  <text x="92" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">確保數據完整性</text>

  <line x1="158" y1="215" x2="178" y2="215" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#u1s11-arr)"/>

  <!-- 步驟 2：資料前處理 -->
  <rect x="180" y="106" width="132" height="218" rx="12" fill="#ffffff" stroke="#06b6d4" stroke-width="1.8"/>
  <circle cx="246" cy="136" r="16" fill="#0891b2"/>
  <text x="246" y="142" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">2</text>
  <text x="246" y="174" text-anchor="middle" font-size="14" font-weight="700" fill="#164e63">資料前處理</text>
  <line x1="196" y1="188" x2="296" y2="188" stroke="#cffafe" stroke-width="2"/>
  <text x="246" y="214" text-anchor="middle" font-size="11.5" fill="#334155">• 資料清洗</text>
  <text x="246" y="236" text-anchor="middle" font-size="11.5" fill="#334155">• 去除異常值</text>
  <text x="246" y="258" text-anchor="middle" font-size="11.5" fill="#334155">• 特徵選擇工程</text>
  <text x="246" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#0891b2">提升資料品質</text>

  <line x1="312" y1="215" x2="332" y2="215" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#u1s11-arr)"/>

  <!-- 步驟 3：資料分析 -->
  <rect x="334" y="106" width="132" height="218" rx="12" fill="#ffffff" stroke="#8b5cf6" stroke-width="1.8"/>
  <circle cx="400" cy="136" r="16" fill="#7c3aed"/>
  <text x="400" y="142" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">3</text>
  <text x="400" y="174" text-anchor="middle" font-size="14" font-weight="700" fill="#4c1d95">資料分析</text>
  <line x1="350" y1="188" x2="450" y2="188" stroke="#ede9fe" stroke-width="2"/>
  <text x="400" y="214" text-anchor="middle" font-size="11.5" fill="#334155">• 探索性分析 EDA</text>
  <text x="400" y="236" text-anchor="middle" font-size="11.5" fill="#334155">• 模型訓練建置</text>
  <text x="400" y="258" text-anchor="middle" font-size="11.5" fill="#334155">• 模型效能評估</text>
  <text x="400" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">找出關鍵規律</text>

  <line x1="466" y1="215" x2="486" y2="215" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#u1s11-arr)"/>

  <!-- 步驟 4：資料解釋 -->
  <rect x="488" y="106" width="132" height="218" rx="12" fill="#ffffff" stroke="#f59e0b" stroke-width="1.8"/>
  <circle cx="554" cy="136" r="16" fill="#d97706"/>
  <text x="554" y="142" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">4</text>
  <text x="554" y="174" text-anchor="middle" font-size="14" font-weight="700" fill="#78350f">資料解釋</text>
  <line x1="504" y1="188" x2="604" y2="188" stroke="#fef3c7" stroke-width="2"/>
  <text x="554" y="214" text-anchor="middle" font-size="11.5" fill="#334155">• 分析結果詮釋</text>
  <text x="554" y="236" text-anchor="middle" font-size="11.5" fill="#334155">• 數據可視化圖表</text>
  <text x="554" y="258" text-anchor="middle" font-size="11.5" fill="#334155">• 生成決策報告</text>
  <text x="554" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">轉化為管理洞見</text>

  <line x1="620" y1="215" x2="640" y2="215" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#u1s11-arr)"/>

  <!-- 步驟 5：決策應用 -->
  <rect x="642" y="106" width="132" height="218" rx="12" fill="#ffffff" stroke="#10b981" stroke-width="1.8"/>
  <circle cx="708" cy="136" r="16" fill="#059669"/>
  <text x="708" y="142" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">5</text>
  <text x="708" y="174" text-anchor="middle" font-size="14" font-weight="700" fill="#065f46">決策應用</text>
  <line x1="658" y1="188" x2="758" y2="188" stroke="#d1fae5" stroke-width="2"/>
  <text x="708" y="214" text-anchor="middle" font-size="11.5" fill="#334155">• 制定業務策略</text>
  <text x="708" y="236" text-anchor="middle" font-size="11.5" fill="#334155">• 系統實際落地</text>
  <text x="708" y="258" text-anchor="middle" font-size="11.5" fill="#334155">• 持續監控成效</text>
  <text x="708" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">創造商業價值</text>

  <!-- 底部回饋迴圈 -->
  <path d="M 708 324 L 708 392 Q 708 406 694 406 L 106 406 Q 92 406 92 392 L 92 330" fill="none" stroke="#059669" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#u1s11-arr-g)"/>
  <rect x="240" y="384" width="320" height="42" rx="21" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="400" y="403" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">持續優化回饋閉環 (Feedback Loop)</text>
  <text x="400" y="419" text-anchor="middle" font-size="11" fill="#047857">收集上線後新數據，反覆精進模型準確率</text>
</svg>`,

  "12": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u1s12-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="u1s12-arr-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>

  <rect width="800" height="480" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="400" y="36" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">案例集：亞馬遜 (Amazon) 個人化推薦系統架構</text>
  <text x="400" y="58" text-anchor="middle" font-size="13" fill="#475569">整合用戶行為與商品元數據，透過 Amazon Personalize 全託管訓練並以 A/B 測試驗證成效</text>

  <!-- 左側：三大資料輸入 -->
  <rect x="26" y="102" width="174" height="72" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
  <text x="113" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">用戶行為互動</text>
  <text x="113" y="148" text-anchor="middle" font-size="11" fill="#475569">瀏覽、點擊、註冊、</text>
  <text x="113" y="164" text-anchor="middle" font-size="11" fill="#475569">購買轉換紀錄</text>

  <rect x="26" y="196" width="174" height="72" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
  <text x="113" y="222" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">商品元數據 (Item)</text>
  <text x="113" y="242" text-anchor="middle" font-size="11" fill="#475569">商品類別、價格、</text>
  <text x="113" y="258" text-anchor="middle" font-size="11" fill="#475569">文章或影片細節</text>

  <rect x="26" y="290" width="174" height="72" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
  <text x="113" y="316" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">用戶元數據 (User)</text>
  <text x="113" y="336" text-anchor="middle" font-size="11" fill="#475569">年齡層、所在地區、</text>
  <text x="113" y="352" text-anchor="middle" font-size="11" fill="#475569">會員屬性與偏好</text>

  <!-- 匯入箭頭 -->
  <path d="M 200 138 L 222 138 L 222 214 L 236 214" fill="none" stroke="#1e293b" stroke-width="2" marker-end="url(#u1s12-arr-d)"/>
  <line x1="200" y1="232" x2="236" y2="232" stroke="#1e293b" stroke-width="2" marker-end="url(#u1s12-arr-d)"/>
  <path d="M 200 326 L 222 326 L 222 250 L 236 250" fill="none" stroke="#1e293b" stroke-width="2" marker-end="url(#u1s12-arr-d)"/>

  <!-- 中央虛線框：Amazon Personalize (還原 PDF p.17 原圖) -->
  <rect x="244" y="88" width="530" height="288" rx="16" fill="#ffffff" fill-opacity="0.7" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6 6"/>
  <rect x="238" y="206" width="12" height="52" rx="3" fill="#f59e0b"/>

  <!-- 頂部圖示與標題 -->
  <circle cx="442" cy="126" r="24" fill="#0f172a" stroke="#f59e0b" stroke-width="3"/>
  <circle cx="442" cy="121" r="6" fill="none" stroke="#ffffff" stroke-width="1.8"/>
  <path d="M432 136 Q442 128 452 136" fill="none" stroke="#ffffff" stroke-width="1.8"/>
  <text x="442" y="170" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Amazon Personalize 自動化管線</text>

  <!-- 橘色長箭頭管線 -->
  <line x1="250" y1="232" x2="612" y2="232" stroke="#f59e0b" stroke-width="4.5" marker-end="url(#u1s12-arr-o)"/>

  <!-- 7 個管線節點 -->
  <circle cx="282" cy="232" r="5" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
  <text x="282" y="256" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">1. 檢查</text>
  <text x="282" y="270" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">資料</text>

  <circle cx="336" cy="232" r="5" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
  <text x="336" y="256" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">2. 識別</text>
  <text x="336" y="270" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">特徵</text>

  <circle cx="390" cy="232" r="5" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
  <text x="390" y="256" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">3. 選擇</text>
  <text x="390" y="270" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">超參數</text>

  <circle cx="444" cy="232" r="5" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
  <text x="444" y="256" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">4. 訓練</text>
  <text x="444" y="270" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">模型</text>

  <circle cx="498" cy="232" r="5" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
  <text x="498" y="256" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">5. 優化</text>
  <text x="498" y="270" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">模型</text>

  <circle cx="552" cy="232" r="5" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
  <text x="552" y="256" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">6. 部署</text>
  <text x="552" y="270" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">託管</text>

  <circle cx="594" cy="232" r="5" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
  <text x="594" y="256" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">7. 即時</text>
  <text x="594" y="270" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">特徵庫</text>

  <!-- 右側輸出方框：客製化推薦 API -->
  <rect x="624" y="138" width="134" height="186" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
  <circle cx="691" cy="192" r="20" fill="none" stroke="#ffffff" stroke-width="1.8"/>
  <path d="M683 192 L689 198 L700 186" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
  <text x="691" y="242" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">客製化</text>
  <text x="691" y="260" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">個人化推薦 API</text>
  <text x="691" y="286" text-anchor="middle" font-size="11" fill="#94a3b8">即時回傳推薦清單</text>

  <text x="509" y="360" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">Fully managed by Amazon Personalize（全託管自動化服務）</text>

  <!-- 底部：A/B 測試驗證卡片 -->
  <rect x="26" y="394" width="748" height="62" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="400" y="418" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">成效驗證機制：A/B 測試 (A/B Testing) 科學化評估</text>
  <text x="400" y="440" text-anchor="middle" font-size="12" fill="#334155">將用戶隨機分流（A 組舊模型 vs B 組新模型），以真實點擊率與購買轉換率驗證商業價值並回饋優化</text>
</svg>`
};
