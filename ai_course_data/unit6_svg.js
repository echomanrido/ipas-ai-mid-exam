// 單元六：生成式 AI 的原理與應用 — 向量 SVG 圖解集
// 參考《06.單元六 生成式AI的原理與應用.pdf》原圖與投影片結構重繪 (共 14 張)

window.UNIT_6_SVG = {
  "3": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u6s3-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="u6s3-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="34" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">普通使用者操作 vs 程式設計師 REST API 互動對比</text>
  <text x="400" y="56" text-anchor="middle" font-size="13" fill="#475569">HTTP + CRUD 標準化介面，實現無狀態、高擴展之雲端與車聯網整合</text>

  <!-- 左側：網頁介面輸入 -->
  <rect x="30" y="76" width="350" height="280" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <rect x="30" y="76" width="350" height="36" rx="12" fill="#e2e8f0"/>
  <rect x="30" y="100" width="350" height="12" fill="#e2e8f0"/>
  <circle cx="50" cy="94" r="5" fill="#ef4444"/>
  <circle cx="66" cy="94" r="5" fill="#f59e0b"/>
  <circle cx="82" cy="94" r="5" fill="#10b981"/>
  <text x="205" y="99" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">普通使用者：網頁表單介面 (Web UI)</text>

  <text x="48" y="138" font-size="12" font-weight="700" fill="#334155">訂單資料查詢系統</text>
  <text x="48" y="166" font-size="12" fill="#64748b">訂單號碼</text>
  <rect x="115" y="149" width="245" height="26" rx="5" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="125" y="167" font-size="12" fill="#1e293b">123456789</text>

  <text x="48" y="204" font-size="12" fill="#64748b">收貨人</text>
  <rect x="115" y="187" width="245" height="26" rx="5" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="125" y="205" font-size="12" fill="#1e293b">王小明</text>

  <text x="48" y="242" font-size="12" fill="#64748b">付款狀態</text>
  <rect x="115" y="225" width="245" height="26" rx="5" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="125" y="243" font-size="12" fill="#1e293b">待付款 / 出貨準備中 ▼</text>

  <rect x="275" y="308" width="85" height="30" rx="6" fill="#ea580c"/>
  <text x="317" y="328" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">手動送出</text>
  <text x="48" y="328" font-size="12" fill="#64748b">需人工登入瀏覽器逐欄點擊查詢</text>

  <!-- 右側：REST API -->
  <rect x="420" y="76" width="350" height="280" rx="12" fill="#0f172a" stroke="#1e293b" stroke-width="1.5"/>
  <rect x="420" y="76" width="350" height="36" rx="12" fill="#1e293b"/>
  <rect x="420" y="100" width="350" height="12" fill="#1e293b"/>
  <text x="595" y="99" text-anchor="middle" font-size="13" font-weight="700" fill="#38bdf8">程式設計師：REST API 直接呼叫</text>

  <rect x="438" y="126" width="314" height="44" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
  <text x="450" y="144" font-size="11" font-weight="700" fill="#38bdf8">HTTP Request (無須登入 Web 介面)</text>
  <text x="450" y="162" font-size="12" font-family="monospace" fill="#f8fafc">GET https://api.example.com/users/123</text>

  <!-- CRUD 標籤 -->
  <rect x="438" y="184" width="72" height="42" rx="6" fill="#065f46"/>
  <text x="474" y="203" text-anchor="middle" font-size="12" font-weight="700" fill="#6ee7b7">POST</text>
  <text x="474" y="219" text-anchor="middle" font-size="10" fill="#d1fae5">Create 建立</text>

  <rect x="518" y="184" width="72" height="42" rx="6" fill="#1e40af"/>
  <text x="554" y="203" text-anchor="middle" font-size="12" font-weight="700" fill="#93c5fd">GET</text>
  <text x="554" y="219" text-anchor="middle" font-size="10" fill="#dbeafe">Read 讀取</text>

  <rect x="598" y="184" width="72" height="42" rx="6" fill="#92400e"/>
  <text x="634" y="203" text-anchor="middle" font-size="12" font-weight="700" fill="#fcd34d">PUT</text>
  <text x="634" y="219" text-anchor="middle" font-size="10" fill="#fef3c7">Update 更新</text>

  <rect x="678" y="184" width="74" height="42" rx="6" fill="#991b1b"/>
  <text x="715" y="203" text-anchor="middle" font-size="12" font-weight="700" fill="#fca5a5">DELETE</text>
  <text x="715" y="219" text-anchor="middle" font-size="10" fill="#fee2e2">Delete 刪除</text>

  <!-- JSON 回應 -->
  <rect x="438" y="240" width="314" height="100" rx="8" fill="#1e293b" stroke="#10b981" stroke-width="1"/>
  <text x="450" y="258" font-size="11" font-weight="700" fill="#34d399">JSON 輕量結構化回應 (對比繁重 SOAP XML)</text>
  <text x="450" y="278" font-size="12" font-family="monospace" fill="#e2e8f0">{ "orderId": "123456789",</text>
  <text x="450" y="296" font-size="12" font-family="monospace" fill="#e2e8f0">  "customer": "王小明",</text>
  <text x="450" y="314" font-size="12" font-family="monospace" fill="#34d399">  "status": "出貨準備中" }</text>

  <!-- 底部應用場景 -->
  <rect x="30" y="374" width="740" height="86" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <text x="50" y="398" font-size="14" font-weight="700" fill="#1e3a8a">產業標準化 API 整合範例：汽車製造與智慧車聯網</text>
  <rect x="50" y="412" width="170" height="34" rx="8" fill="#ffffff" stroke="#3b82f6"/>
  <text x="135" y="434" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">車輛遙測數據 API</text>
  <rect x="240" y="412" width="150" height="34" rx="8" fill="#ffffff" stroke="#3b82f6"/>
  <text x="315" y="434" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">即時導航 API</text>
  <line x1="395" y1="429" x2="438" y2="429" stroke="#2563eb" stroke-width="2" marker-end="url(#u6s3-arr-b)"/>
  <rect x="444" y="412" width="150" height="34" rx="8" fill="#2563eb"/>
  <text x="519" y="434" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">REST API 統一閘道</text>
  <line x1="599" y1="429" x2="634" y2="429" stroke="#059669" stroke-width="2" marker-end="url(#u6s3-arr-g)"/>
  <rect x="640" y="412" width="114" height="34" rx="8" fill="#059669"/>
  <text x="697" y="434" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">車載智慧系統</text>
</svg>`,

  "5": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u6s5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="34" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">結構化文字 vs 非結構化文字與關鍵片語擷取</text>
  <text x="400" y="56" text-anchor="middle" font-size="13" fill="#475569">Azure AI 語言「預先設定功能」：將無固定格式的敘述文字轉換為核心概念清單</text>

  <!-- 左側：結構化文字 -->
  <rect x="30" y="78" width="355" height="250" rx="12" fill="#ffffff" stroke="#0ea5e9" stroke-width="2"/>
  <rect x="30" y="78" width="355" height="38" rx="12" fill="#0284c7"/>
  <rect x="30" y="104" width="355" height="12" fill="#0284c7"/>
  <text x="207" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">結構化文字 (固定格式與欄位)</text>

  <text x="48" y="138" font-size="12" font-weight="700" fill="#0369a1">2024 年銷售會議議程（資料庫/表格型態）</text>
  <rect x="48" y="150" width="318" height="28" fill="#e0f2fe" stroke="#bae6fd"/>
  <text x="58" y="169" font-size="12" font-weight="700" fill="#0c4a6e">欄位項目</text>
  <text x="165" y="169" font-size="12" font-weight="700" fill="#0c4a6e">明確數值 / 內容</text>

  <rect x="48" y="178" width="318" height="30" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="58" y="198" font-size="12" fill="#475569">會議日期 / 主持人</text>
  <text x="165" y="198" font-size="12" fill="#0f172a">2024/08/02 ｜ 張經理</text>

  <rect x="48" y="208" width="318" height="30" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="58" y="228" font-size="12" fill="#475569">總銷售額</text>
  <text x="165" y="228" font-size="12" font-weight="700" fill="#059669">100 萬美元</text>

  <rect x="48" y="238" width="318" height="30" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="58" y="258" font-size="12" fill="#475569">預算分配</text>
  <text x="165" y="258" font-size="12" fill="#0f172a">行銷 40% ｜ 研發 35% ｜ 營運 25%</text>

  <rect x="48" y="280" width="318" height="34" rx="6" fill="#f0f9ff"/>
  <text x="207" y="302" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">特點：易於電腦直接檢索、統計與 BI 分析</text>

  <!-- 右側：非結構化文字 -->
  <rect x="415" y="78" width="355" height="250" rx="12" fill="#ffffff" stroke="#f97316" stroke-width="2"/>
  <rect x="415" y="78" width="355" height="38" rx="12" fill="#ea580c"/>
  <rect x="415" y="104" width="355" height="12" fill="#ea580c"/>
  <text x="592" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">非結構化文字 (無固定敘述文本)</text>

  <text x="433" y="138" font-size="12" font-weight="700" fill="#c2410c">會議紀要原文（郵件 / 貼文 / 手寫日誌）</text>
  <rect x="433" y="148" width="318" height="118" rx="8" fill="#fff7ed" stroke="#fed7aa"/>
  <text x="445" y="170" font-size="12" fill="#334155">「在今天的</text>
  <text x="515" y="170" font-size="12" font-weight="700" fill="#c2410c" text-decoration="underline">2024年銷售會議</text>
  <text x="615" y="170" font-size="12" fill="#334155">中，張經理回顧了</text>
  <text x="445" y="192" font-size="12" fill="#334155">過去一季的表現，達成</text>
  <text x="577" y="192" font-size="12" font-weight="700" fill="#c2410c" text-decoration="underline">100萬美元銷售額</text>
  <text x="688" y="192" font-size="12" fill="#334155">目標，</text>
  <text x="445" y="214" font-size="12" fill="#334155">並決議推動</text>
  <text x="515" y="214" font-size="12" font-weight="700" fill="#c2410c" text-decoration="underline">數位行銷策略</text>
  <text x="600" y="214" font-size="12" fill="#334155">與</text>
  <text x="616" y="214" font-size="12" font-weight="700" fill="#c2410c" text-decoration="underline">內部流程優化</text>
  <text x="702" y="214" font-size="12" fill="#334155">，</text>
  <text x="445" y="236" font-size="12" fill="#334155">同時進行跨部門</text>
  <text x="540" y="236" font-size="12" font-weight="700" fill="#c2410c" text-decoration="underline">預算分配評估</text>
  <text x="625" y="236" font-size="12" fill="#334155">...」</text>

  <rect x="433" y="280" width="318" height="34" rx="6" fill="#fff7ed"/>
  <text x="592" y="302" text-anchor="middle" font-size="12" font-weight="700" fill="#c2410c">特點：佔企業資料 80% 以上，需 NLP 模型萃取</text>

  <!-- 箭頭往下匯入預先設定 NLP 模型 -->
  <line x1="592" y1="332" x2="592" y2="364" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#u6s5-arr)"/>

  <!-- 底部轉換區 -->
  <rect x="30" y="370" width="740" height="90" rx="12" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <rect x="50" y="388" width="210" height="54" rx="8" fill="#4f46e5"/>
  <text x="155" y="411" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">預先設定功能 (Pre-configured)</text>
  <text x="155" y="430" text-anchor="middle" font-size="11" fill="#e0e7ff">開箱即用，無需從頭訓練</text>

  <line x1="265" y1="415" x2="305" y2="415" stroke="#4f46e5" stroke-width="2" marker-end="url(#u6s5-arr)"/>

  <text x="318" y="398" font-size="13" font-weight="700" fill="#312e81">自動回傳關鍵片語清單 (Key Phrases)：</text>
  <rect x="318" y="410" width="106" height="30" rx="15" fill="#ffffff" stroke="#6366f1"/>
  <text x="371" y="430" text-anchor="middle" font-size="12" font-weight="700" fill="#4338ca">2024銷售會議</text>
  <rect x="434" y="410" width="106" height="30" rx="15" fill="#ffffff" stroke="#6366f1"/>
  <text x="487" y="430" text-anchor="middle" font-size="12" font-weight="700" fill="#4338ca">數位行銷策略</text>
  <rect x="550" y="410" width="106" height="30" rx="15" fill="#ffffff" stroke="#6366f1"/>
  <text x="603" y="430" text-anchor="middle" font-size="12" font-weight="700" fill="#4338ca">內部流程優化</text>
  <rect x="666" y="410" width="88" height="30" rx="15" fill="#ffffff" stroke="#6366f1"/>
  <text x="710" y="430" text-anchor="middle" font-size="12" font-weight="700" fill="#4338ca">預算分配</text>
</svg>`,

  "7": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u6s7-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="34" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">健康情況文字分析 (Text Analytics for Health) 四大核心架構</text>
  <text x="400" y="56" text-anchor="middle" font-size="13" fill="#475569">提取非結構化病歷語意、對齊 UMLS 標準詞庫，並以四維修飾詞保留臨床脈絡</text>

  <!-- 輸入端 -->
  <rect x="30" y="76" width="740" height="62" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="48" y="98" font-size="12" font-weight="700" fill="#0f766e">輸入：非結構化醫療文件 (醫師筆記 / 出院摘要 / 電子病歷)</text>
  <text x="48" y="122" font-size="13" fill="#1e293b">「病患三年前曾確診 <tspan font-weight="700" fill="#dc2626">第二型糖尿病</tspan>，目前每日服用 <tspan font-weight="700" fill="#2563eb">Metformin 500mg</tspan>，疑似併發 <tspan font-weight="700" fill="#d97706">輕微視網膜病變</tspan>。」</text>

  <!-- 四大功能卡片 -->
  <rect x="30" y="158" width="175" height="190" rx="12" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/>
  <rect x="30" y="158" width="175" height="34" rx="12" fill="#0d9488"/>
  <rect x="30" y="180" width="175" height="12" fill="#0d9488"/>
  <text x="117" y="180" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">1. 具名實體辨識</text>
  <text x="44" y="214" font-size="12" fill="#334155">萃取醫療專有詞彙：</text>
  <rect x="44" y="226" width="146" height="26" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="117" y="244" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">診斷：第二型糖尿病</text>
  <rect x="44" y="260" width="146" height="26" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="117" y="278" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">藥物：Metformin</text>
  <rect x="44" y="294" width="146" height="26" rx="5" fill="#fffbeb" stroke="#fcd34d"/>
  <text x="117" y="312" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">症狀：視網膜病變</text>

  <rect x="218" y="158" width="175" height="190" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="218" y="158" width="175" height="34" rx="12" fill="#2563eb"/>
  <rect x="218" y="180" width="175" height="12" fill="#2563eb"/>
  <text x="305" y="180" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">2. 關聯擷取</text>
  <text x="232" y="214" font-size="12" fill="#334155">識別概念間有意義關聯：</text>
  <rect x="232" y="232" width="146" height="44" rx="6" fill="#eff6ff" stroke="#bfdbfe"/>
  <text x="305" y="250" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">病症 ↔ 時間關聯</text>
  <text x="305" y="267" text-anchor="middle" font-size="11" fill="#334155">糖尿病 ↔ 三年前</text>
  <rect x="232" y="286" width="146" height="44" rx="6" fill="#eff6ff" stroke="#bfdbfe"/>
  <text x="305" y="304" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">藥物 ↔ 劑量關聯</text>
  <text x="305" y="321" text-anchor="middle" font-size="11" fill="#334155">Metformin ↔ 500mg</text>

  <rect x="406" y="158" width="175" height="190" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
  <rect x="406" y="158" width="175" height="34" rx="12" fill="#7c3aed"/>
  <rect x="406" y="180" width="175" height="12" fill="#7c3aed"/>
  <text x="493" y="180" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">3. UMLS 實體連結</text>
  <text x="420" y="214" font-size="12" fill="#334155">消除醫學縮寫與歧義，</text>
  <text x="420" y="232" font-size="12" fill="#334155">對齊標準醫學詞庫：</text>
  <rect x="420" y="248" width="146" height="82" rx="8" fill="#f5f3ff" stroke="#c4b5fd"/>
  <text x="493" y="268" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">UMLS Metathesaurus</text>
  <text x="493" y="288" text-anchor="middle" font-size="11" fill="#334155">標準代碼: C0011860</text>
  <text x="493" y="306" text-anchor="middle" font-size="11" fill="#334155">Diabetes Mellitus</text>
  <text x="493" y="322" text-anchor="middle" font-size="11" fill="#334155">Non-Insulin-Dep.</text>

  <rect x="594" y="158" width="176" height="190" rx="12" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
  <rect x="594" y="158" width="176" height="34" rx="12" fill="#d97706"/>
  <rect x="594" y="180" width="176" height="12" fill="#d97706"/>
  <text x="682" y="180" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">4. 判斷提示偵測</text>
  <text x="608" y="212" font-size="11" font-weight="700" fill="#92400e">四維語義修飾詞：</text>
  <rect x="608" y="222" width="148" height="24" rx="4" fill="#fef3c7"/>
  <text x="682" y="238" text-anchor="middle" font-size="11" fill="#78350f">確定性：確定 / 疑似</text>
  <rect x="608" y="252" width="148" height="24" rx="4" fill="#fef3c7"/>
  <text x="682" y="268" text-anchor="middle" font-size="11" fill="#78350f">時態性：過去 / 現在 / 未來</text>
  <rect x="608" y="282" width="148" height="24" rx="4" fill="#fef3c7"/>
  <text x="682" y="298" text-anchor="middle" font-size="11" fill="#78350f">制約：受限 / 不受限</text>
  <rect x="608" y="312" width="148" height="24" rx="4" fill="#fef3c7"/>
  <text x="682" y="328" text-anchor="middle" font-size="11" fill="#78350f">關聯：主體 (病患/家族)</text>

  <!-- 底部合規提醒 -->
  <rect x="30" y="370" width="740" height="88" rx="12" fill="#fef2f2" stroke="#f87171" stroke-width="1.5"/>
  <text x="50" y="396" font-size="14" font-weight="700" fill="#991b1b">醫療 AI 合規與部署聲明 (Container / AS-IS)</text>
  <text x="50" y="420" font-size="12" fill="#7f1d1d">• 採容器化部署與「AS IS (依現狀)」提供，不可直接作為獨立醫療診斷器械取代臨床醫師。</text>
  <text x="50" y="442" font-size="12" fill="#7f1d1d">• 必須在「人類臨床監督」下輔助決策，確保病患安全與資料隱私法規遵循。</text>
</svg>`,

  "9": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u6s9-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">具名實體辨識 (NER) 與自訂 NER 設備維護報告實作</text>
  <text x="400" y="53" text-anchor="middle" font-size="12.5" fill="#475569">參考 Language Studio 實體擷取視覺化介面：卡片式信心度呈現與原文標註</text>

  <!-- 上方 3x2 實體卡片 (仿 PDF P.42 原圖風格) -->
  <!-- Card 1 -->
  <rect x="30" y="68" width="236" height="84" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="44" y="88" font-size="12" font-weight="700" fill="#0f172a">DateTime (日期時間)</text>
  <line x1="44" y1="96" x2="252" y2="96" stroke="#0284c7" stroke-width="2.5"/>
  <text x="44" y="118" font-size="12" fill="#334155">Entity value: <tspan font-weight="700">2024年7月28日</tspan></text>
  <text x="44" y="138" font-size="11" fill="#64748b">Confidence: 100.00%</text>

  <!-- Card 2 -->
  <rect x="282" y="68" width="236" height="84" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="296" y="88" font-size="12" font-weight="700" fill="#0f172a">Person (維護人員)</text>
  <line x1="296" y1="96" x2="504" y2="96" stroke="#16a34a" stroke-width="2.5"/>
  <text x="296" y="118" font-size="12" fill="#334155">Entity value: <tspan font-weight="700">Alice</tspan></text>
  <text x="296" y="138" font-size="11" fill="#64748b">Confidence: 96.00%</text>

  <!-- Card 3 -->
  <rect x="534" y="68" width="236" height="84" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="548" y="88" font-size="12" font-weight="700" fill="#0f172a">Equipment (自訂設備編號)</text>
  <line x1="548" y1="96" x2="756" y2="96" stroke="#ea580c" stroke-width="2.5"/>
  <text x="548" y="118" font-size="12" fill="#334155">Entity value: <tspan font-weight="700">設備 E123</tspan></text>
  <text x="548" y="138" font-size="11" fill="#64748b">Confidence: 94.00%</text>

  <!-- Card 4 -->
  <rect x="30" y="164" width="236" height="84" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="44" y="184" font-size="12" font-weight="700" fill="#0f172a">Issue (自訂故障問題)</text>
  <line x1="44" y1="192" x2="252" y2="192" stroke="#dc2626" stroke-width="2.5"/>
  <text x="44" y="214" font-size="12" fill="#334155">Entity value: <tspan font-weight="700">軸承磨損</tspan></text>
  <text x="44" y="234" font-size="11" fill="#64748b">Confidence: 91.00%</text>

  <!-- Card 5 -->
  <rect x="282" y="164" width="236" height="84" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="296" y="184" font-size="12" font-weight="700" fill="#0f172a">Action (維護操作)</text>
  <line x1="296" y1="192" x2="504" y2="192" stroke="#7c3aed" stroke-width="2.5"/>
  <text x="296" y="214" font-size="12" fill="#334155">Entity value: <tspan font-weight="700">更換軸承並潤滑</tspan></text>
  <text x="296" y="234" font-size="11" fill="#64748b">Confidence: 89.00%</text>

  <!-- Card 6 -->
  <rect x="534" y="164" width="236" height="84" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="548" y="184" font-size="12" font-weight="700" fill="#0f172a">Status (設備狀態)</text>
  <line x1="548" y1="192" x2="756" y2="192" stroke="#0d9488" stroke-width="2.5"/>
  <text x="548" y="214" font-size="12" fill="#334155">Entity value: <tspan font-weight="700">恢復正常運行</tspan></text>
  <text x="548" y="234" font-size="11" fill="#64748b">Confidence: 95.00%</text>

  <!-- Original text 標註區 -->
  <rect x="30" y="264" width="740" height="94" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="48" y="286" font-size="12" font-weight="700" fill="#334155">Original text（現場維修日誌原文標註）：</text>
  <text x="48" y="314" font-size="13" fill="#0f172a">2024年7月28日 ，維護員 Alice 對 設備 E123 進行了檢查。發現問題： 軸承磨損 ，</text>
  <!-- 彩色底線與標籤 -->
  <line x1="48" y1="319" x2="146" y2="319" stroke="#0284c7" stroke-width="3"/>
  <text x="48" y="335" font-size="10" font-weight="700" fill="#0284c7">DateTime</text>

  <line x1="196" y1="319" x2="232" y2="319" stroke="#16a34a" stroke-width="3"/>
  <text x="196" y="335" font-size="10" font-weight="700" fill="#16a34a">Person</text>

  <line x1="252" y1="319" x2="322" y2="319" stroke="#ea580c" stroke-width="3"/>
  <text x="252" y="335" font-size="10" font-weight="700" fill="#ea580c">Equipment</text>

  <line x1="468" y1="319" x2="528" y2="319" stroke="#dc2626" stroke-width="3"/>
  <text x="468" y="335" font-size="10" font-weight="700" fill="#dc2626">Issue</text>

  <text x="48" y="352" font-size="12" fill="#475569">隨即執行 更換軸承並潤滑 (Action)，目前機台已 恢復正常運行 (Status)。</text>

  <!-- 底部四步驟與 JSON 輸出 -->
  <rect x="30" y="372" width="740" height="90" rx="10" fill="#0f172a"/>
  <text x="48" y="394" font-size="12" font-weight="700" fill="#38bdf8">自訂 NER 建置四步驟：標記數據 → 訓練模型 → 評估效能 → 持續改進並輸出結構化 JSON</text>
  <text x="48" y="418" font-size="12" font-family="monospace" fill="#e2e8f0">{"date":"2024-07-28", "technician":"Alice", "equipment":"E123",</text>
  <text x="48" y="438" font-size="12" font-family="monospace" fill="#34d399"> "issue":"軸承磨損", "action":"更換軸承並潤滑", "status":"恢復正常運行"}</text>
</svg>`,

  "10": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u6s10-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">個人識別資訊 (PII) 與健康資訊 (PHI) 混合偵測架構</text>
  <text x="400" y="54" text-anchor="middle" font-size="12.5" fill="#475569">參考 Azure AI 語言 PII 偵測面板與大型製造企業「機器學習 + 規則法」雙軌防護</text>

  <!-- 上排 5 張卡片 (仿 PDF P.47 原圖) -->
  <rect x="26" y="70" width="140" height="92" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="38" y="90" font-size="12" font-weight="700" fill="#0f172a">Person</text>
  <line x1="38" y1="98" x2="154" y2="98" stroke="#16a34a" stroke-width="2.5"/>
  <text x="38" y="118" font-size="11" fill="#334155">Wang Xiaoming</text>
  <text x="38" y="142" font-size="10" fill="#64748b">Confidence: 100%</text>

  <rect x="178" y="70" width="140" height="92" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="190" y="90" font-size="12" font-weight="700" fill="#0f172a">PhoneNumber</text>
  <line x1="190" y1="98" x2="306" y2="98" stroke="#db2777" stroke-width="2.5"/>
  <text x="190" y="118" font-size="11" fill="#334155">0999999999</text>
  <text x="190" y="142" font-size="10" fill="#64748b">Confidence: 80%</text>

  <rect x="330" y="70" width="140" height="92" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="342" y="90" font-size="12" font-weight="700" fill="#0f172a">Email</text>
  <line x1="342" y1="98" x2="458" y2="98" stroke="#84cc16" stroke-width="2.5"/>
  <text x="342" y="118" font-size="10.5" fill="#334155">wang@example.com</text>
  <text x="342" y="142" font-size="10" fill="#64748b">Confidence: 80%</text>

  <rect x="482" y="70" width="140" height="92" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="494" y="90" font-size="12" font-weight="700" fill="#0f172a">Organization</text>
  <line x1="494" y1="98" x2="610" y2="98" stroke="#2563eb" stroke-width="2.5"/>
  <text x="494" y="118" font-size="10.5" fill="#334155">Taipei Health Corp.</text>
  <text x="494" y="142" font-size="10" fill="#64748b">Confidence: 100%</text>

  <rect x="634" y="70" width="140" height="92" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="646" y="90" font-size="12" font-weight="700" fill="#0f172a">Address / ID</text>
  <line x1="646" y1="98" x2="762" y2="98" stroke="#eab308" stroke-width="2.5"/>
  <text x="646" y="118" font-size="10.5" fill="#334155">Zhongzheng Rd...</text>
  <text x="646" y="142" font-size="10" fill="#64748b">Confidence: 92%</text>

  <!-- 原文遮罩示範 -->
  <rect x="26" y="178" width="748" height="84" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="42" y="200" font-size="12" font-weight="700" fill="#334155">原文敏感資訊自動標記與遮罩 (Redaction)：</text>
  <text x="42" y="224" font-size="12.5" fill="#0f172a">My name is <tspan font-weight="700" fill="#16a34a">Wang Xiaoming</tspan> [Person], ID <tspan font-weight="700" fill="#dc2626">A00000000</tspan> [ID], DOB <tspan font-weight="700" fill="#0284c7">May 19, 1979</tspan> [DateTime],</text>
  <text x="42" y="246" font-size="12.5" fill="#0f172a">address is <tspan font-weight="700" fill="#ca8a04">No. 9876, Zhongzheng Road, Taipei City</tspan> [Address] → 遮罩輸出為 <tspan font-weight="700" fill="#475569">************</tspan></text>

  <!-- 下半部：製造業雙軌防護流程 -->
  <rect x="26" y="278" width="748" height="182" rx="12" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="400" y="302" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">製造業混合防護架構：依資料特性分流處理</text>

  <!-- 左軌：ML -->
  <rect x="46" y="318" width="335" height="124" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="213" y="342" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">軌道一：機器學習方法 (LSTM / Transformer)</text>
  <text x="64" y="366" font-size="12" fill="#1e293b">• 適用對象：複雜且非結構化的製程與設備日誌</text>
  <text x="64" y="388" font-size="12" fill="#1e293b">• 防護內容：生產製造參數、設備機密配方、PHI</text>
  <rect x="64" y="402" width="298" height="28" rx="6" fill="#2563eb"/>
  <text x="213" y="421" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">上下文語義識別 → 敏感製程參數加密保護</text>

  <!-- 右軌：規則法 -->
  <rect x="418" y="318" width="335" height="124" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="585" y="342" text-anchor="middle" font-size="13" font-weight="700" fill="#047857">軌道二：基於規則的方法 (正規表達式 Regex)</text>
  <text x="436" y="366" font-size="12" fill="#1e293b">• 適用對象：格式固定且結構化的交易與聯絡資訊</text>
  <text x="436" y="388" font-size="12" fill="#1e293b">• 防護內容：供應商銀行帳號、身分證號、合約編號</text>
  <rect x="436" y="402" width="298" height="28" rx="6" fill="#059669"/>
  <text x="585" y="421" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">高速精準樣式匹配 → 自動遮罩個資 PII</text>
</svg>`,

  "15": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u6s15-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
    <marker id="u6s15-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">Transformer 核心架構組件與 RNN / LSTM 比較</text>
  <text x="400" y="54" text-anchor="middle" font-size="13" fill="#475569">突破循序計算瓶頸：自注意力機制 + 並行處理 + 殘差連接與層歸一化</text>

  <!-- 左側：RNN / LSTM 循序瓶頸 -->
  <rect x="28" y="76" width="235" height="378" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="28" y="76" width="235" height="36" rx="12" fill="#64748b"/>
  <rect x="28" y="100" width="235" height="12" fill="#64748b"/>
  <text x="145" y="99" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">傳統 RNN / LSTM (循序處理)</text>

  <rect x="52" y="132" width="186" height="34" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="145" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">t=1 輸入詞 1 → 隱藏狀態 h1</text>
  <line x1="145" y1="168" x2="145" y2="188" stroke="#64748b" stroke-width="2" marker-end="url(#u6s15-arr-g)"/>

  <rect x="52" y="192" width="186" height="34" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="145" y="214" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">t=2 輸入詞 2 → 隱藏狀態 h2</text>
  <line x1="145" y1="228" x2="145" y2="248" stroke="#64748b" stroke-width="2" marker-end="url(#u6s15-arr-g)"/>

  <rect x="52" y="252" width="186" height="34" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="145" y="274" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">t=3 輸入詞 3 → 隱藏狀態 h3</text>

  <rect x="44" y="308" width="202" height="126" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="145" y="330" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">循序架構限制</text>
  <text x="56" y="352" font-size="11.5" fill="#7f1d1d">• 必須等前一時刻算完才能算下一刻</text>
  <text x="56" y="372" font-size="11.5" fill="#7f1d1d">• 無法利用 GPU 大規模並行訓練</text>
  <text x="56" y="392" font-size="11.5" fill="#7f1d1d">• 序列過長時易遺忘遠距離依賴</text>
  <text x="56" y="414" font-size="11.5" font-weight="700" fill="#1e293b">✓ 優勢：適合短序列時間感測數據</text>

  <!-- 右側：Transformer 六大組件 -->
  <rect x="282" y="76" width="490" height="378" rx="12" fill="#ffffff" stroke="#4f46e5" stroke-width="2"/>
  <rect x="282" y="76" width="490" height="36" rx="12" fill="#4f46e5"/>
  <rect x="282" y="100" width="490" height="12" fill="#4f46e5"/>
  <text x="527" y="99" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">Transformer 架構 (六大核心組件・高度並行處理)</text>

  <!-- Encoder 區塊 -->
  <rect x="302" y="128" width="210" height="248" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <text x="407" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#312e81">1. 編碼器 (Encoder)</text>

  <rect x="318" y="164" width="178" height="44" rx="6" fill="#ffffff" stroke="#4f46e5"/>
  <text x="407" y="183" text-anchor="middle" font-size="12" font-weight="700" fill="#4338ca">3. 自注意力機制</text>
  <text x="407" y="200" text-anchor="middle" font-size="10.5" fill="#475569">同時計算全句所有詞彙關聯</text>

  <rect x="318" y="220" width="178" height="32" rx="6" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="407" y="241" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">5. 殘差連接 + 6. 層歸一化</text>

  <rect x="318" y="264" width="178" height="44" rx="6" fill="#ffffff" stroke="#4f46e5"/>
  <text x="407" y="283" text-anchor="middle" font-size="12" font-weight="700" fill="#4338ca">4. 前饋神經網路 (FFN)</text>
  <text x="407" y="300" text-anchor="middle" font-size="10.5" fill="#475569">雙層線性變換 + ReLU 激活</text>

  <rect x="318" y="320" width="178" height="32" rx="6" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="407" y="341" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">殘差連接 + 層歸一化</text>

  <!-- 箭頭連接 Encoder -> Decoder -->
  <line x1="514" y1="252" x2="542" y2="252" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#u6s15-arr)"/>

  <!-- Decoder 區塊 -->
  <rect x="546" y="128" width="210" height="248" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="651" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">2. 解碼器 (Decoder)</text>

  <rect x="562" y="164" width="178" height="44" rx="6" fill="#ffffff" stroke="#059669"/>
  <text x="651" y="183" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">遮罩自注意力層</text>
  <text x="651" y="200" text-anchor="middle" font-size="10.5" fill="#475569">防止偷看未來詞彙</text>

  <rect x="562" y="220" width="178" height="44" rx="6" fill="#ffffff" stroke="#059669"/>
  <text x="651" y="239" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">交叉注意力 + 殘差/歸一化</text>
  <text x="651" y="256" text-anchor="middle" font-size="10.5" fill="#475569">對齊編碼器輸出語義</text>

  <rect x="562" y="276" width="178" height="36" rx="6" fill="#ffffff" stroke="#059669"/>
  <text x="651" y="299" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">前饋神經網路 (ReLU)</text>

  <rect x="562" y="324" width="178" height="32" rx="6" fill="#059669"/>
  <text x="651" y="345" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">線性層 + Softmax 輸出</text>

  <!-- 底部總結 -->
  <rect x="302" y="390" width="454" height="48" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="529" y="411" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">殘差連接 (防深層梯度消失) ＋ 層歸一化 (加速收斂穩定)</text>
  <text x="529" y="429" text-anchor="middle" font-size="11.5" fill="#475569">應用：語音識別、文本生成、機器翻譯、多輪對話系統</text>
</svg>`,

  "16": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u6s16-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
  </defs>
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">情感分析與意見挖掘 (Opinion Mining) 視覺化對比</text>
  <text x="400" y="54" text-anchor="middle" font-size="12.5" fill="#475569">參考 Azure AI 語言介面：句子整體情緒信賴度 ＋ 特定屬性 (Target) 與評價 (Assessment) 關聯線</text>

  <!-- 左上：Sentence sentiment 卡片 (仿 PDF P.81 原圖) -->
  <rect x="30" y="70" width="270" height="128" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="46" y="92" font-size="13" font-weight="700" fill="#0f172a">Sentence sentiment (整體情感)</text>
  <line x1="46" y1="99" x2="282" y2="99" stroke="#0284c7" stroke-width="2.5"/>
  <text x="46" y="120" font-size="14" font-weight="700" fill="#15803d">Positive (正面)</text>
  <text x="46" y="138" font-size="11.5" fill="#475569">Confidence: 99.00%</text>

  <!-- 指標方塊 -->
  <rect x="46" y="150" width="10" height="10" fill="#84cc16"/>
  <text x="62" y="159" font-size="11" font-weight="700" fill="#0f172a">99.00%</text>
  <text x="46" y="176" font-size="10" fill="#64748b">POSITIVE</text>

  <rect x="128" y="150" width="10" height="10" fill="#0284c7"/>
  <text x="144" y="159" font-size="11" font-weight="700" fill="#0f172a">1.00%</text>
  <text x="128" y="176" font-size="10" fill="#64748b">NEUTRAL</text>

  <rect x="205" y="150" width="10" height="10" fill="#b91c1c"/>
  <text x="221" y="159" font-size="11" font-weight="700" fill="#0f172a">0.00%</text>
  <text x="205" y="176" font-size="10" fill="#64748b">NEGATIVE</text>

  <!-- 右上：兩者差異說明卡片 -->
  <rect x="318" y="70" width="452" height="128" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <text x="336" y="94" font-size="13" font-weight="700" fill="#1e3a8a">情感分析 vs 意見挖掘 (以層面為基礎)</text>
  <text x="336" y="118" font-size="12" fill="#1e293b">1. <tspan font-weight="700" fill="#1d4ed8">情感分析</tspan>：判斷句子或文件整體是正面、負面或中性，回傳 0~1 信賴分數。</text>
  <text x="336" y="142" font-size="12" fill="#1e293b">2. <tspan font-weight="700" fill="#047857">意見挖掘</tspan>：精準找出評論中的「評價對象 (Target)」與「評價詞 (Assessment)」。</text>
  <text x="336" y="166" font-size="12" fill="#475569">→ 協助企業區分客戶究竟滿意「食物美味」還是抱怨「裝潢老舊」。</text>

  <!-- 下方：Original text 意見挖掘連線圖 (仿 PDF P.81 原圖箭頭結構) -->
  <rect x="30" y="214" width="740" height="246" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="48" y="238" font-size="13" font-weight="700" fill="#0f172a">Original text — 意見挖掘關聯剖析 (餐廳評論範例)</text>

  <!-- 第一行連線: decor -> terrible (負面) -->
  <path d="M 332 284 L 332 260 L 130 260 L 130 280" fill="none" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#u6s16-arr)"/>
  <text x="231" y="255" text-anchor="middle" font-size="11" fill="#3b82f6">assessment (負面評價)</text>

  <path d="M 650 284 L 650 260 L 495 260 L 495 280" fill="none" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#u6s16-arr)"/>
  <text x="572" y="255" text-anchor="middle" font-size="11" fill="#3b82f6">assessment (負面評價)</text>

  <text x="48" y="298" font-size="13" fill="#1e293b">This <tspan font-weight="700">place</tspan> looks very <tspan font-weight="700" fill="#dc2626">ordinary</tspan> ...  The <tspan font-weight="700">decor</tspan> is really <tspan font-weight="700" fill="#dc2626">terrible</tspan> .</text>
  <line x1="80" y1="304" x2="122" y2="304" stroke="#0284c7" stroke-width="2.5"/>
  <text x="80" y="318" font-size="10.5" font-weight="700" fill="#0284c7">target (地點)</text>
  <line x1="205" y1="304" x2="270" y2="304" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="3,2"/>
  <text x="205" y="318" font-size="10.5" font-weight="700" fill="#dc2626">assessment</text>

  <line x1="472" y1="304" x2="514" y2="304" stroke="#0284c7" stroke-width="2.5"/>
  <text x="472" y="318" font-size="10.5" font-weight="700" fill="#0284c7">target (裝潢)</text>
  <line x1="582" y1="304" x2="642" y2="304" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="3,2"/>
  <text x="582" y="318" font-size="10.5" font-weight="700" fill="#dc2626">assessment</text>

  <!-- 第二行連線: food -> delicious, dish -> tasty (正面) -->
  <path d="M 332 380 L 332 356 L 145 356 L 145 376" fill="none" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#u6s16-arr)"/>
  <text x="238" y="351" text-anchor="middle" font-size="11" fill="#16a34a">assessment (正面評價)</text>

  <path d="M 655 380 L 655 356 L 510 356 L 510 376" fill="none" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#u6s16-arr)"/>
  <text x="582" y="351" text-anchor="middle" font-size="11" fill="#16a34a">assessment (正面評價)</text>

  <text x="48" y="394" font-size="13" fill="#1e293b">However, the <tspan font-weight="700">food</tspan> was <tspan font-weight="700" fill="#16a34a">delicious</tspan> !  Every <tspan font-weight="700">dish</tspan> was very <tspan font-weight="700" fill="#16a34a">tasty</tspan> .</text>
  <line x1="128" y1="400" x2="162" y2="400" stroke="#0284c7" stroke-width="2.5"/>
  <text x="128" y="414" font-size="10.5" font-weight="700" fill="#0284c7">target (食物)</text>
  <line x1="196" y1="400" x2="265" y2="400" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="3,2"/>
  <text x="196" y="414" font-size="10.5" font-weight="700" fill="#16a34a">assessment</text>

  <line x1="490" y1="400" x2="525" y2="400" stroke="#0284c7" stroke-width="2.5"/>
  <text x="490" y="414" font-size="10.5" font-weight="700" fill="#0284c7">target (菜色)</text>
  <line x1="598" y1="400" x2="642" y2="400" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="3,2"/>
  <text x="598" y="414" font-size="10.5" font-weight="700" fill="#16a34a">assessment</text>

  <rect x="48" y="426" width="704" height="24" rx="5" fill="#f1f5f9"/>
  <text x="400" y="442" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">應用場景：電商評論剖析、社群品牌聲譽監測、台灣醫院與醫師評價分析</text>
</svg>`,

  "17": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">自動文本摘要：擷取式摘要 vs 抽象式摘要</text>
  <text x="400" y="54" text-anchor="middle" font-size="12.5" fill="#475569">參考 Azure AI 語言摘要介面：支援純文字、交談紀錄與原生文件 (Word / PDF)</text>

  <!-- 左側：擷取式摘要 (仿 PDF P.83 原圖藍線卡片) -->
  <rect x="30" y="72" width="358" height="252" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="48" y="96" font-size="14" font-weight="700" fill="#0f172a">Extractive Summary (擷取式摘要)</text>
  <line x1="48" y1="104" x2="370" y2="104" stroke="#0284c7" stroke-width="3"/>

  <text x="48" y="128" font-size="12" font-weight="700" fill="#0369a1">原理：計算句子排名分數，直接挑選原文關鍵句</text>
  <text x="48" y="154" font-size="12" fill="#1e293b">• 「今天公司召開了全體會議，CEO 總結了過去</text>
  <text x="58" y="172" font-size="12" fill="#1e293b">一年的成績。」</text>
  <text x="48" y="198" font-size="12" fill="#1e293b">• 「市場部門強調了加強數位行銷的重要性。」</text>
  <text x="48" y="224" font-size="12" fill="#1e293b">• 「研發部門則展示了最新研發的人工智慧產品。」</text>

  <rect x="48" y="252" width="322" height="56" rx="6" fill="#f0f9ff" stroke="#bae6fd"/>
  <text x="60" y="274" font-size="11.5" font-weight="700" fill="#0369a1">優點：100% 保留原文事實字句、不扭曲原意</text>
  <text x="60" y="294" font-size="11.5" fill="#475569">適用：新聞編輯室新聞稿快篩、法規條文摘錄</text>

  <!-- 右側：抽象式摘要 (仿 PDF P.83 原圖橘線卡片) -->
  <rect x="412" y="72" width="358" height="252" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="430" y="96" font-size="14" font-weight="700" fill="#0f172a">Abstractive Summary (抽象式摘要)</text>
  <line x1="430" y1="104" x2="752" y2="104" stroke="#ea580c" stroke-width="3"/>

  <text x="430" y="128" font-size="12" font-weight="700" fill="#c2410c">原理：語言模型理解語意後，重新撰寫流暢新句</text>
  <rect x="430" y="144" width="322" height="92" rx="8" fill="#fff7ed" stroke="#fed7aa"/>
  <text x="444" y="168" font-size="12" fill="#1e293b">• 公司在全體會議上回顧過去一年的成就，</text>
  <text x="454" y="188" font-size="12" fill="#1e293b">CEO 提出新策略與目標；市場與研發部門</text>
  <text x="454" y="208" font-size="12" fill="#1e293b">分別聚焦於數位行銷與 AI 新產品展示。</text>

  <rect x="430" y="252" width="322" height="56" rx="6" fill="#fff7ed" stroke="#fed7aa"/>
  <text x="442" y="274" font-size="11.5" font-weight="700" fill="#c2410c">優點：極度精煉、上下文連貫自然、可讀性高</text>
  <text x="442" y="294" font-size="11.5" fill="#475569">適用：企業主管快速掌握線上會議核心決議</text>

  <!-- 底部 Original text 與 Rank Score 標示 (仿 PDF P.83 下半部) -->
  <rect x="30" y="340" width="740" height="120" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="48" y="366" font-size="13" font-weight="700" fill="#0f172a">Original text（句子重要性評分機制）：</text>
  <text x="48" y="394" font-size="12.5" fill="#0f172a">今天公司召開了全體會議，CEO 總結了過去一年的成績，並提出了未來的發展戰略。</text>
  <line x1="48" y1="400" x2="540" y2="400" stroke="#0284c7" stroke-width="3"/>
  <text x="48" y="418" font-size="12" font-weight="700" fill="#0284c7">Rank Score: 83.00% （系統自動選取高分句子組成擷取式摘要）</text>
  <text x="48" y="442" font-size="12" fill="#64748b">其餘寒暄與過渡語句分數較低（如 Rank Score: 18.00%），在摘要時將自動過濾。</text>
</svg>`,

  "19": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">令牌 (Token) 概念與 OpenAI Tokenizer 切分機制</text>
  <text x="400" y="54" text-anchor="middle" font-size="12.5" fill="#475569">參考 OpenAI Platform Tokenizer：LLM 以「標記」而非完整單字或單一字母處理文本</text>

  <!-- 模擬瀏覽器視窗 (仿 PDF P.102 原圖) -->
  <rect x="36" y="72" width="728" height="296" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <rect x="36" y="72" width="728" height="36" rx="12" fill="#f1f5f9"/>
  <rect x="36" y="96" width="728" height="12" fill="#f1f5f9"/>
  <circle cx="58" cy="90" r="5" fill="#94a3b8"/>
  <circle cx="74" cy="90" r="5" fill="#94a3b8"/>
  <circle cx="90" cy="90" r="5" fill="#94a3b8"/>
  <rect x="115" y="79" width="320" height="22" rx="11" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="132" y="94" font-size="11" fill="#475569">https://platform.openai.com/tokenizer</text>

  <!-- 模型切換 Tabs -->
  <rect x="56" y="122" width="160" height="28" rx="6" fill="#f1f5f9"/>
  <text x="136" y="140" text-anchor="middle" font-size="11.5" fill="#64748b">GPT-4o &amp; GPT-4o mini</text>
  <rect x="226" y="122" width="145" height="28" rx="6" fill="#d1fae5" stroke="#10b981"/>
  <text x="298" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">GPT-3.5 &amp; GPT-4</text>
  <rect x="382" y="122" width="115" height="28" rx="6" fill="#f1f5f9"/>
  <text x="439" y="140" text-anchor="middle" font-size="11.5" fill="#64748b">GPT-3 (Legacy)</text>

  <!-- 切分範例 1：常見單字 vs 罕見/長詞 -->
  <text x="56" y="176" font-size="12.5" font-weight="700" fill="#0f172a">英文常見詞 vs 較長/罕見詞切分對比：</text>

  <rect x="56" y="188" width="688" height="48" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="72" y="217" font-size="12" fill="#475569">常見單字 (1 Token)：</text>
  <rect x="200" y="198" width="64" height="26" rx="4" fill="#ddd6fe"/>
  <text x="232" y="216" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#4c1d95">peach</text>

  <text x="295" y="217" font-size="12" fill="#475569">較長單字 (拆分為 2 Tokens)：</text>
  <rect x="475" y="198" width="52" height="26" rx="4" fill="#bbf7d0"/>
  <text x="501" y="216" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#14532d">rasp</text>
  <rect x="529" y="198" width="76" height="26" rx="4" fill="#fed7aa"/>
  <text x="567" y="216" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#7c2d12">berries</text>

  <!-- 切分範例 2：句子與前導空白 -->
  <text x="56" y="260" font-size="12.5" font-weight="700" fill="#0f172a">句子標記化 (包含前導空白與標點符號)：</text>
  <rect x="56" y="272" width="688" height="48" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <rect x="72" y="282" width="48" height="26" rx="4" fill="#ddd6fe"/>
  <text x="96" y="300" text-anchor="middle" font-size="13" font-family="monospace" fill="#4c1d95">This</text>
  <rect x="122" y="282" width="32" height="26" rx="4" fill="#bbf7d0"/>
  <text x="138" y="300" text-anchor="middle" font-size="13" font-family="monospace" fill="#14532d">·is</text>
  <rect x="156" y="282" width="24" height="26" rx="4" fill="#fef08a"/>
  <text x="168" y="300" text-anchor="middle" font-size="13" font-family="monospace" fill="#713f12">·a</text>
  <rect x="182" y="282" width="76" height="26" rx="4" fill="#fbcfe8"/>
  <text x="220" y="300" text-anchor="middle" font-size="13" font-family="monospace" fill="#831843">·sample</text>
  <rect x="260" y="282" width="18" height="26" rx="4" fill="#bae6fd"/>
  <text x="269" y="300" text-anchor="middle" font-size="13" font-family="monospace" fill="#0c4a6e">.</text>

  <text x="310" y="300" font-size="12" fill="#334155">→ Tokens: <tspan font-weight="700" fill="#0f172a">5</tspan> ｜ Characters: <tspan font-weight="700" fill="#0f172a">17</tspan></text>
  <text x="530" y="300" font-size="11.5" fill="#64748b">(不同模型 Tokenizer 切分規則不同)</text>

  <text x="56" y="346" font-size="12" fill="#475569">Token ID 序列範例：[2028, 374, 264, 6205, 13] — 詞彙表中每個基元皆對應唯一整數編號</text>

  <!-- 底部 Prompt 三關鍵 -->
  <rect x="36" y="382" width="728" height="80" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <text x="56" y="406" font-size="13.5" font-weight="700" fill="#1e3a8a">設計有效提示 (Prompt) 與控制 Token 成本三大關鍵：</text>
  <rect x="56" y="418" width="210" height="30" rx="6" fill="#ffffff" stroke="#3b82f6"/>
  <text x="161" y="438" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">1. 明確性 (消除模糊指令)</text>
  <rect x="284" y="418" width="220" height="30" rx="6" fill="#ffffff" stroke="#3b82f6"/>
  <text x="394" y="438" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">2. 具體性 (指定格式與限制)</text>
  <rect x="522" y="418" width="222" height="30" rx="6" fill="#ffffff" stroke="#3b82f6"/>
  <text x="633" y="438" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">3. 充分上下文 (控制視窗上限)</text>
</svg>`,

  "20": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u6s20-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="u6s20-arr-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
    </marker>
  </defs>
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">LLM 自迴歸生成機制：逐步生成與權重取樣</text>
  <text x="400" y="54" text-anchor="middle" font-size="13" fill="#475569">N tokens in, 1 token out — 以「不具決定性」的方式一次預測並附加一個令牌</text>

  <!-- 步驟 1：輸入序列 -->
  <rect x="30" y="84" width="210" height="190" rx="12" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="30" y="84" width="210" height="34" rx="12" fill="#2563eb"/>
  <rect x="30" y="106" width="210" height="12" fill="#2563eb"/>
  <text x="135" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">1. 輸入序列 (N tokens in)</text>
  <text x="46" y="142" font-size="12" font-weight="700" fill="#334155">目前上下文令牌：</text>
  <rect x="46" y="154" width="52" height="28" rx="5" fill="#dbeafe"/>
  <text x="72" y="173" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">今天</text>
  <rect x="106" y="154" width="52" height="28" rx="5" fill="#dbeafe"/>
  <text x="132" y="173" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">天氣</text>
  <rect x="166" y="154" width="56" height="28" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-dasharray="3,2"/>
  <text x="194" y="173" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">[ ? ]</text>
  <text x="46" y="210" font-size="11.5" fill="#475569">每次僅預測下一個位置的</text>
  <text x="46" y="228" font-size="11.5" fill="#475569">候選令牌機率分佈</text>

  <line x1="244" y1="178" x2="274" y2="178" stroke="#2563eb" stroke-width="2.5" marker-end="url(#u6s20-arr)"/>

  <!-- 步驟 2：機率權重清單 -->
  <rect x="280" y="84" width="245" height="190" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
  <rect x="280" y="84" width="245" height="34" rx="12" fill="#7c3aed"/>
  <rect x="280" y="106" width="245" height="12" fill="#7c3aed"/>
  <text x="402" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">2. 計算候選令牌權重清單</text>

  <text x="296" y="146" font-size="12" font-weight="700" fill="#0f172a">真好</text>
  <rect x="342" y="134" width="128" height="14" rx="4" fill="#10b981"/>
  <text x="478" y="146" font-size="11" font-weight="700" fill="#047857">0.62</text>

  <text x="296" y="176" font-size="12" font-weight="700" fill="#0f172a">晴朗</text>
  <rect x="342" y="164" width="66" height="14" rx="4" fill="#3b82f6"/>
  <text x="416" y="176" font-size="11" font-weight="700" fill="#1d4ed8">0.24</text>

  <text x="296" y="206" font-size="12" font-weight="700" fill="#0f172a">很熱</text>
  <rect x="342" y="194" width="32" height="14" rx="4" fill="#f59e0b"/>
  <text x="382" y="206" font-size="11" font-weight="700" fill="#b45309">0.09</text>

  <text x="296" y="236" font-size="12" font-weight="700" fill="#0f172a">下雨</text>
  <rect x="342" y="224" width="16" height="14" rx="4" fill="#94a3b8"/>
  <text x="366" y="236" font-size="11" fill="#475569">0.05</text>

  <text x="296" y="262" font-size="11" fill="#64748b">API 依權重進行機率取樣 (非決定性)</text>

  <line x1="529" y1="178" x2="559" y2="178" stroke="#2563eb" stroke-width="2.5" marker-end="url(#u6s20-arr)"/>

  <!-- 步驟 3：選取 1 Token 與停止判斷 -->
  <rect x="565" y="84" width="205" height="190" rx="12" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
  <rect x="565" y="84" width="205" height="34" rx="12" fill="#059669"/>
  <rect x="565" y="106" width="205" height="12" fill="#059669"/>
  <text x="667" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">3. 輸出 1 token out</text>

  <rect x="618" y="136" width="98" height="34" rx="8" fill="#d1fae5" stroke="#10b981" stroke-width="1.5"/>
  <text x="667" y="158" text-anchor="middle" font-size="14" font-weight="700" fill="#065f46">「真好」</text>

  <text x="667" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">是否為停止令牌？</text>
  <text x="667" y="216" text-anchor="middle" font-size="11" fill="#475569">(Stop Token 或達上限)</text>
  <rect x="582" y="228" width="80" height="28" rx="6" fill="#fff7ed" stroke="#ea580c"/>
  <text x="622" y="247" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">否 → 迴圈</text>
  <rect x="672" y="228" width="82" height="28" rx="6" fill="#ecfdf5" stroke="#059669"/>
  <text x="713" y="247" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">是 → 結束</text>

  <!-- 回授迴圈箭頭 -->
  <path d="M 622 278 L 622 320 L 135 320 L 135 280" fill="none" stroke="#ea580c" stroke-width="2.5" stroke-dasharray="6,3" marker-end="url(#u6s20-arr-o)"/>
  <rect x="260" y="304" width="280" height="28" rx="14" fill="#fff7ed" stroke="#ea580c"/>
  <text x="400" y="322" text-anchor="middle" font-size="12" font-weight="700" fill="#c2410c">將「真好」附加至輸入尾端 → 下一輪預測</text>

  <!-- 底部實務重點 -->
  <rect x="30" y="356" width="740" height="104" rx="12" fill="#0f172a"/>
  <text x="50" y="384" font-size="14" font-weight="700" fill="#38bdf8">實務運作特性：為什麼相同提示可能產生不同結果？</text>
  <text x="50" y="410" font-size="12.5" fill="#e2e8f0">1. 取樣具備機率性 (不具決定性)：調整 Temperature 參數可控制創意隨機度或穩定度。</text>
  <text x="50" y="434" font-size="12.5" fill="#e2e8f0">2. 停止令牌 (Stop Token)：如設定 JSON 結尾符號或換行符，精準控制工業自動化輸出邊界。</text>
</svg>`,

  "25": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">生成式 AI 主流廠商與模型功能比較矩陣</text>
  <text x="400" y="54" text-anchor="middle" font-size="12.5" fill="#475569">參考 PDF P.136-P.137 功能比較表：涵蓋雲端閉源 API、開源社群與台灣在地繁中模型</text>

  <!-- 表頭 -->
  <rect x="26" y="72" width="748" height="36" rx="8" fill="#1e293b"/>
  <text x="95" y="95" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">廠商 / 機構</text>
  <text x="225" y="95" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">代表模型</text>
  <text x="335" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="#93c5fd">程式生成</text>
  <text x="425" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="#93c5fd">NLP 理解</text>
  <text x="515" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="#93c5fd">生成對話</text>
  <text x="605" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fcd34d">圖像生成</text>
  <text x="705" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fcd34d">圖片理解</text>

  <!-- Row 1: OpenAI -->
  <rect x="26" y="112" width="748" height="44" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="95" y="139" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">OpenAI</text>
  <text x="225" y="139" text-anchor="middle" font-size="12" fill="#334155">ChatGPT / DALL-E / Codex</text>
  <text x="335" y="139" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="425" y="139" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="515" y="139" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="605" y="139" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="705" y="139" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>

  <!-- Row 2: Google -->
  <rect x="26" y="156" width="748" height="44" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="95" y="183" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">Google</text>
  <text x="225" y="183" text-anchor="middle" font-size="12" fill="#334155">Gemini / Bard</text>
  <text x="335" y="183" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="425" y="183" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="515" y="183" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="605" y="183" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="705" y="183" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>

  <!-- Row 3: Microsoft -->
  <rect x="26" y="200" width="748" height="44" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="95" y="227" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0284c7">Microsoft</text>
  <text x="225" y="227" text-anchor="middle" font-size="12" fill="#334155">Copilot (Azure OpenAI)</text>
  <text x="335" y="227" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="425" y="227" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="515" y="227" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="605" y="227" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="705" y="227" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>

  <!-- Row 4: Anthropic -->
  <rect x="26" y="244" width="748" height="44" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="95" y="271" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b45309">Anthropic</text>
  <text x="225" y="271" text-anchor="middle" font-size="12" fill="#334155">Claude</text>
  <text x="335" y="271" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="425" y="271" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="515" y="271" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="605" y="271" text-anchor="middle" font-size="13" fill="#cbd5e1">—</text>
  <text x="705" y="271" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>

  <!-- Row 5: Meta -->
  <rect x="26" y="288" width="748" height="44" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="95" y="315" text-anchor="middle" font-size="12.5" font-weight="700" fill="#4f46e5">Meta (開源)</text>
  <text x="225" y="315" text-anchor="middle" font-size="12" fill="#334155">Llama / Galactica</text>
  <text x="335" y="315" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="425" y="315" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="515" y="315" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="605" y="315" text-anchor="middle" font-size="13" fill="#cbd5e1">—</text>
  <text x="705" y="315" text-anchor="middle" font-size="13" fill="#cbd5e1">—</text>

  <!-- Row 6: 國家實驗研究院 TAIDE -->
  <rect x="26" y="332" width="748" height="44" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="95" y="359" text-anchor="middle" font-size="12.5" font-weight="700" fill="#047857">台灣國研院</text>
  <text x="225" y="359" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">TAIDE (繁中在地化)</text>
  <text x="335" y="359" text-anchor="middle" font-size="13" fill="#94a3b8">—</text>
  <text x="425" y="359" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="515" y="359" text-anchor="middle" font-size="14" font-weight="700" fill="#16a34a">✔</text>
  <text x="605" y="359" text-anchor="middle" font-size="13" fill="#94a3b8">—</text>
  <text x="705" y="359" text-anchor="middle" font-size="13" fill="#94a3b8">—</text>

  <!-- 底部選型指南 -->
  <rect x="26" y="392" width="366" height="68" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="44" y="416" font-size="12.5" font-weight="700" fill="#1e3a8a">雲端閉源 API (GPT / Gemini / Claude)</text>
  <text x="44" y="438" font-size="11.5" fill="#1e293b">適合多模態任務、複雜推理與快速上線驗證</text>

  <rect x="408" y="392" width="366" height="68" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="426" y="416" font-size="12.5" font-weight="700" fill="#065f46">開源與在地模型 (Llama / TAIDE)</text>
  <text x="426" y="438" font-size="11.5" fill="#1e293b">適合廠區私有雲地端部署，保障製程機密不外流</text>
</svg>`,

  "32": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u6s32-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">詞嵌入 (Embeddings)：多維語義向量空間與相似度</text>
  <text x="400" y="54" text-anchor="middle" font-size="12.5" fill="#475569">參考 PDF P.176-P.178 向量空間概念：距離與方向反映詞彙間的語義相似度</text>

  <!-- 左側：3D 語義空間圖 (仿 PDF P.176 立體座標風格) -->
  <rect x="30" y="72" width="440" height="384" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="250" y="98" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">三維簡化語義向量空間示意</text>

  <!-- 3D 座標軸 -->
  <line x1="160" y1="340" x2="160" y2="125" stroke="#64748b" stroke-width="1.8" marker-end="url(#u6s32-arr)"/>
  <text x="160" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">Y 軸 (自然生態屬性)</text>
  <line x1="160" y1="340" x2="430" y2="340" stroke="#64748b" stroke-width="1.8" marker-end="url(#u6s32-arr)"/>
  <text x="415" y="360" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">X 軸</text>
  <line x1="160" y1="340" x2="72" y2="418" stroke="#64748b" stroke-width="1.8" marker-end="url(#u6s32-arr)"/>
  <text x="68" y="436" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">Z 軸</text>

  <!-- 自然生物群聚圈 -->
  <ellipse cx="305" cy="195" rx="115" ry="72" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="305" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">語義相近群聚 (距離近)</text>

  <!-- 群聚點 -->
  <circle cx="245" cy="195" r="8" fill="#16a34a"/>
  <text x="245" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">tree [3,4,3]</text>

  <circle cx="290" cy="222" r="8" fill="#0d9488"/>
  <text x="290" y="244" text-anchor="middle" font-size="12" font-weight="700" fill="#134e4a">leaf [3,4,4]</text>

  <circle cx="355" cy="175" r="8" fill="#0284c7"/>
  <text x="355" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#0c4a6e">bird [4,5,4]</text>

  <circle cx="368" cy="215" r="8" fill="#65a30d"/>
  <text x="368" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#365314">bug [4,4,3]</text>

  <!-- 遠處交通工具點 -->
  <circle cx="195" cy="378" r="9" fill="#dc2626"/>
  <text x="248" y="383" font-size="12.5" font-weight="700" fill="#991b1b">plane [2,1,1] (交通工具)</text>
  <line x1="202" y1="370" x2="242" y2="205" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="4,4"/>
  <text x="155" y="295" font-size="11" font-weight="700" fill="#dc2626">語義距離遠</text>

  <!-- 右側：轉換流程與 RAG 應用 -->
  <rect x="488" y="72" width="282" height="176" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="629" y="98" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e3a8a">為什麼需要詞嵌入？</text>
  <text x="504" y="124" font-size="12" fill="#1e293b">• Token ID 只是整數編號 (1, 2, 3)，</text>
  <text x="514" y="142" font-size="12" fill="#1e293b">無法表達詞彙間的關聯性。</text>
  <text x="504" y="168" font-size="12" fill="#1e293b">• 嵌入層透過訓練將每個基元映射為</text>
  <text x="514" y="186" font-size="12" fill="#1e293b">高維度數值向量，每個維度隱含</text>
  <text x="514" y="204" font-size="12" fill="#1e293b">特定語義屬性。</text>
  <text x="504" y="230" font-size="12" font-weight="700" fill="#1d4ed8">→ 讓模型真正計算「語義距離」</text>

  <rect x="488" y="264" width="282" height="192" rx="12" fill="#0f172a"/>
  <text x="629" y="292" text-anchor="middle" font-size="13.5" font-weight="700" fill="#38bdf8">產業實務應用：RAG 向量檢索</text>
  <rect x="506" y="308" width="246" height="44" rx="6" fill="#1e293b" stroke="#38bdf8"/>
  <text x="629" y="326" text-anchor="middle" font-size="11.5" fill="#e2e8f0">工程師提問：「馬達過熱怎麼辦？」</text>
  <text x="629" y="344" text-anchor="middle" font-size="11" fill="#38bdf8">向量空間距離相近 ↓</text>
  <rect x="506" y="366" width="246" height="44" rx="6" fill="#065f46" stroke="#10b981"/>
  <text x="629" y="384" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">精準召回：「伺服驅動器溫升異常」</text>
  <text x="629" y="402" text-anchor="middle" font-size="11" fill="#a7f3d0">即使字面關鍵字不同也能正確檢索</text>
  <text x="629" y="438" text-anchor="middle" font-size="11" fill="#94a3b8">同時支援文本異常偵測與文件聚類</text>
</svg>`,

  "33": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <marker id="u6s33-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">自注意力機制 (Self-Attention)、位置編碼與多頭注意力</text>
  <text x="400" y="54" text-anchor="middle" font-size="12.5" fill="#475569">參考 PDF P.180-P.185：依上下文動態調整詞彙權重，同一單字在不同語境有不同向量表示</text>

  <!-- 上半部：語境動態權重對比 -->
  <rect x="30" y="72" width="740" height="170" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="48" y="96" font-size="13.5" font-weight="700" fill="#0f172a">1. 自注意力機制：上下文決定詞彙向量含義 (教材範例)</text>

  <!-- 句子 A -->
  <rect x="48" y="110" width="335" height="114" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="64" y="132" font-size="12" font-weight="700" fill="#1e40af">語境 A：動作與球類互動</text>
  <rect x="64" y="146" width="46" height="28" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="87" y="165" text-anchor="middle" font-size="12" fill="#334155">The</text>
  <rect x="116" y="146" width="46" height="28" rx="5" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="139" y="165" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">boy</text>
  <rect x="168" y="146" width="60" height="28" rx="5" fill="#2563eb"/>
  <text x="198" y="165" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">kicked</text>
  <rect x="234" y="146" width="46" height="28" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="257" y="165" text-anchor="middle" font-size="12" fill="#334155">the</text>
  <rect x="286" y="146" width="52" height="28" rx="5" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="312" y="165" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">ball</text>
  <path d="M 198 176 Q 255 198 312 176" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="215" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">高注意力權重：boy ↔ kicked ↔ ball</text>

  <!-- 句子 B -->
  <rect x="415" y="110" width="335" height="114" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="431" y="132" font-size="12" font-weight="700" fill="#065f46">語境 B：飲食對象判斷</text>
  <rect x="431" y="146" width="52" height="28" rx="5" fill="#059669"/>
  <text x="457" y="165" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Eat</text>
  <rect x="491" y="146" width="46" height="28" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="514" y="165" text-anchor="middle" font-size="12" fill="#334155">the</text>
  <rect x="545" y="146" width="64" height="28" rx="5" fill="#d1fae5" stroke="#10b981"/>
  <text x="577" y="165" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">apple</text>
  <path d="M 457 176 Q 517 198 577 176" fill="none" stroke="#059669" stroke-width="2"/>
  <text x="582" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">Eat 賦予 apple「水果」語義而非科技公司</text>

  <!-- 下半部：位置編碼 + 多頭注意力 + 遮罩訓練 -->
  <rect x="30" y="258" width="234" height="202" rx="12" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="30" y="258" width="234" height="34" rx="12" fill="#d97706"/>
  <rect x="30" y="280" width="234" height="12" fill="#d97706"/>
  <text x="147" y="280" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">2. 位置編碼 (Positional)</text>
  <text x="46" y="316" font-size="12" fill="#1e293b">解決並行輸入無順序問題：</text>
  <rect x="46" y="330" width="202" height="32" rx="6" fill="#fffbeb" stroke="#fcd34d"/>
  <text x="147" y="351" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">詞嵌入向量 ＋ 位置編碼向量</text>
  <text x="46" y="384" font-size="11.5" fill="#475569">確保模型分辨「進氣閥開啟後」</text>
  <text x="46" y="404" font-size="11.5" fill="#475569">與「洩壓閥關閉前」的先後順序</text>
  <text x="46" y="434" font-size="11.5" font-weight="700" fill="#b45309">→ 保留語序與時序因果關係</text>

  <rect x="282" y="258" width="234" height="202" rx="12" fill="#ffffff" stroke="#6366f1" stroke-width="1.5"/>
  <rect x="282" y="258" width="234" height="34" rx="12" fill="#4f46e5"/>
  <rect x="282" y="280" width="234" height="12" fill="#4f46e5"/>
  <text x="399" y="280" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">3. 多頭注意力 (Multi-Head)</text>
  <text x="298" y="316" font-size="12" fill="#1e293b">同時從多個語義維度平行關注：</text>
  <rect x="298" y="330" width="60" height="38" rx="6" fill="#eef2ff" stroke="#6366f1"/>
  <text x="328" y="354" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">Head 1</text>
  <rect x="369" y="330" width="60" height="38" rx="6" fill="#eef2ff" stroke="#6366f1"/>
  <text x="399" y="354" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">Head 2</text>
  <rect x="440" y="330" width="60" height="38" rx="6" fill="#eef2ff" stroke="#6366f1"/>
  <text x="470" y="354" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">Head N</text>
  <text x="298" y="394" font-size="11.5" fill="#475569">• 有的頭關注主詞與動詞關係</text>
  <text x="298" y="414" font-size="11.5" fill="#475569">• 有的頭關注修飾語與時間點</text>
  <text x="298" y="438" font-size="11.5" font-weight="700" fill="#4338ca">→ 捕捉多層次複雜語義結構</text>

  <rect x="534" y="258" width="236" height="202" rx="12" fill="#0f172a"/>
  <rect x="534" y="258" width="236" height="34" rx="12" fill="#1e293b"/>
  <rect x="534" y="280" width="236" height="12" fill="#1e293b"/>
  <text x="652" y="280" text-anchor="middle" font-size="13" font-weight="700" fill="#38bdf8">4. 遮罩訓練與損失優化</text>
  <text x="550" y="316" font-size="12" fill="#e2e8f0">隱藏後方標記進行預測：</text>
  <rect x="550" y="330" width="204" height="34" rx="6" fill="#1e293b" stroke="#38bdf8"/>
  <text x="652" y="352" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">The boy kicked [遮罩]</text>
  <text x="550" y="388" font-size="11.5" fill="#cbd5e1">比對「預測詞」與「真實詞」</text>
  <text x="550" y="408" font-size="11.5" fill="#34d399">計算 Loss 並反向傳播更新權重</text>
  <text x="550" y="436" font-size="11" fill="#94a3b8">本質為高維統計模式識別，非人類意識</text>
</svg>`,

  "39": `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <rect width="800" height="480" rx="16" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">負責任的生成式 AI：四層縱深防禦緩解架構</text>
  <text x="400" y="54" text-anchor="middle" font-size="12.5" fill="#475569">參考 PDF P.220 分層緩解模型圖：建立基準後，從外而內實施多層次風險降低</text>

  <!-- 左側：四層同心圓角架構 (仿 PDF P.220 原圖同心橢圓層級) -->
  <!-- 第4層：用戶體驗層 (最外層) -->
  <rect x="30" y="74" width="410" height="384" rx="28" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <text x="235" y="100" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0369a1">第 4 層：用戶體驗層 (User Experience)</text>

  <!-- 第3層：元提示與接地層 -->
  <rect x="60" y="116" width="350" height="314" rx="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <text x="235" y="142" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1d4ed8">第 3 層：元提示與接地層 (Meta-Prompt &amp; RAG)</text>

  <!-- 第2層：安全系統層 -->
  <rect x="90" y="158" width="290" height="244" rx="20" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
  <text x="235" y="184" text-anchor="middle" font-size="13.5" font-weight="700" fill="#4338ca">第 2 層：安全系統層 (Safety System)</text>

  <!-- 第1層：模型層 (最核心) -->
  <rect x="125" y="204" width="220" height="168" rx="16" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
  <text x="235" y="236" text-anchor="middle" font-size="14" font-weight="700" fill="#38bdf8">第 1 層：模型層 (Model)</text>
  <text x="235" y="266" text-anchor="middle" font-size="12" fill="#e2e8f0">• 依任務複雜度選擇適當模型</text>
  <text x="235" y="290" text-anchor="middle" font-size="12" fill="#e2e8f0">• 簡單任務用輕量模型減風險</text>
  <text x="235" y="314" text-anchor="middle" font-size="12" fill="#e2e8f0">• 領域訓練資料微調 (Fine-tune)</text>
  <text x="235" y="346" text-anchor="middle" font-size="11.5" font-weight="700" fill="#34d399">最核心基礎安全防線</text>

  <!-- 右側：各層級具體緩解措施說明 -->
  <rect x="460" y="74" width="310" height="86" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="476" y="96" font-size="13" font-weight="700" fill="#0369a1">4. 用戶體驗層級 (UI / 文件透明)</text>
  <text x="476" y="118" font-size="12" fill="#334155">• 限制輸入長度與範圍，驗證輸入輸出</text>
  <text x="476" y="138" font-size="12" fill="#334155">• 文件明確揭露系統能力邊界與使用指南</text>

  <rect x="460" y="172" width="310" height="96" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="476" y="194" font-size="13" font-weight="700" fill="#1d4ed8">3. 元提示與接地層 (Grounding + RAG)</text>
  <text x="476" y="216" font-size="12" fill="#334155">• Meta-Prompt 嚴格規範 AI 角色與行為邊界</text>
  <text x="476" y="236" font-size="12" fill="#334155">• 檢索增強生成 (RAG) 強制依可信 SOP 作答</text>
  <text x="476" y="256" font-size="12" font-weight="700" fill="#1e40af">→ 附出處頁碼，大幅杜絕 AI 幻覺</text>

  <rect x="460" y="280" width="310" height="86" rx="10" fill="#ffffff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="476" y="302" font-size="13" font-weight="700" fill="#4338ca">2. 安全系統層級 (平台自動防護)</text>
  <text x="476" y="324" font-size="12" fill="#334155">• 內容分級篩選：仇恨、暴力、性內容、自傷</text>
  <text x="476" y="344" font-size="12" fill="#334155">• 啟用自動化演算法與濫用行為警報系統</text>

  <rect x="460" y="378" width="310" height="80" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="476" y="400" font-size="13" font-weight="700" fill="#065f46">搭配前置階段：衡量危害基準 (Baseline)</text>
  <text x="476" y="422" font-size="12" fill="#1e293b">先手動小樣本覆核驗證，再進行大規模</text>
  <text x="476" y="442" font-size="12" fill="#1e293b">自動化紅隊測試，量化比較緩解前後風險。</text>
</svg>`
};
