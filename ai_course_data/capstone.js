/**
 * AI 應用規劃師（中級）課程整合與實務架構資料
 * 包含兩大核心模組：
 * 1. summary（全篇內容總結）
 * 2. global_architecture（全域架構圖）
 */
(function () {
  const summaryModule = {
    id: "summary",
    title: "全篇內容總結：六大單元知識脈絡與 AI 技術光譜",
    subtitle: "串聯 AI 基礎、產業應用、負責任治理、機器學習、鑑別式與生成式 AI",
    outline_points: [
      "學習脈絡串聯：從「基礎理論與產業需求（單元一、二）」出發，建立「負責任 AI 治理護欄（單元三）」，再深入「機器學習（單元四）」、「鑑別式 AI（單元五）」與「生成式 AI（單元六）」三大技術核心。",
      "技術演進光譜：規則式專家系統（人工編寫邏輯）→ 傳統機器學習（特徵工程＋統計最佳化）→ 鑑別式深度學習（自動特徵提取＋精準分類/回歸）→ 生成式 AI（大規模預訓練＋內容生成與推理）。",
      "四大範疇核心對比：釐清機器學習、鑑別式 AI、生成式 AI 與負責任 AI 在目標函數、資料需求、輸出型態與企業風險上的本質差異。",
      "企業 AI 導入黃金三角：高品質資料（Data）× 適配模型（Model）× 合規治理（Governance），缺一不可。"
    ],
    detail: `本課程六大單元構成一條完整的「理論認知 → 商業場景 → 倫理治理 → 核心演算法 → 前沿生成技術」學習鏈：

1. 【單元一：AI 基礎理論】建立人工智慧的範疇定義（弱 AI vs 強 AI）、符號主義與聯結主義的演進，以及資料、演算法與算力三大支柱。
2. 【單元二：產業常見的 AI 應用功能】將技術對應至智慧製造、智慧醫療、智慧金融與零售等場域，釐清分類、預測、辨識、推薦與自動化決策等商業價值。
3. 【單元三：負責任的 AI 應用】強調系統上線前的必備護欄：公平性（避免演算法偏見）、可解釋性（XAI）、隱私保護、強健性與當責機制。
4. 【單元四：機器學習技術理論與案例】奠定監督式學習、非監督式學習與強化學習的數學與工程直覺，涵蓋特徵工程、過擬合防範（Bias-Variance Tradeoff）與模型評估指標。
5. 【單元五：鑑別式 AI 的原理與應用】聚焦「尋找決策邊界 P(Y|X)」，涵蓋 CNN 影像辨識、物件偵測（YOLO）、異常檢測與結構化資料精準預測，是目前工業落地的主力。
6. 【單元六：生成式 AI 的原理與應用】聚焦「學習資料分佈 P(X) 或 P(X,Y) 並創造新內容」，涵蓋 Transformer 注意力機制、大型語言模型（LLM）、擴散模型（Diffusion）與檢索增強生成（RAG）。

實務規劃師的核心能力，不在於盲目追求最新大模型，而在於依據問題本質精準選型：需要「低延遲、可解釋、穩定判斷」時採用傳統 ML 或鑑別式 AI；需要「非結構化理解、知識問答、內容生成」時導入生成式 AI；並全程以負責任 AI 規範進行風險控管。`,
    flowchart: `flowchart LR
  U1["單元一 AI基礎理論 (三大支柱與演進)"] --> U2["單元二 產業應用功能 (商業痛點與場景)"]
  U2 --> U3["單元三 負責任AI (公平性、XAI與合規護欄)"]
  U3 --> U4["單元四 機器學習理論 (監督/非監督與特徵工程)"]
  U4 --> U5["單元五 鑑別式AI (決策邊界、CNN與精準分類)"]
  U4 --> U6["單元六 生成式AI (Transformer、LLM與RAG)"]
  U5 --> HY["企業混合AI落地 (穩定判斷＋創意推論)"]
  U6 --> HY`,
    analogy: "【培養一位全能主廚的學徒之路】單元一像認識食材營養與刀具種類（基礎理論）；單元二像了解餐廳客群想吃什麼菜（產業需求）；單元三像考取食品安全與衛生證照，確保食材不過敏、不中毒（負責任 AI）；單元四像學會掌握火候、鹽糖比例與試吃調整（機器學習調參）；單元五像成為專業品鑑師，一眼辨別牛排幾分熟、魚肉新不新鮮（鑑別式 AI）；單元六則像成為創意主廚，能根據冰箱現有食材寫出全新食譜並擺盤上桌（生成式 AI）。",
    industrial_app: "【智慧工廠的混合式 AI（Hybrid AI）實戰配置】在半導體或精密機械加工廠中，不會只用單一模型解決所有問題：第一線機台感測器採用「傳統機器學習（如 XGBoost / Isolation Forest）」預測軸承剩餘壽命（RUL）；AOI 光學檢測站採用「鑑別式 AI（CNN / YOLO）」在 20 毫秒內精準判定焊點瑕疵類型；設備維修中心則導入「生成式 AI（LLM + RAG）」將龐雜的機台手冊與歷史維修日誌轉化為即時故障排除對話助理；全廠系統皆受「負責任 AI」監控，記錄模型推論信心度與資料漂移（Data Drift），確保產線決策可稽核、可追溯。",
    comparison_table: [
      {
        dimension: "核心目標",
        ml: "從歷史資料學習規律，進行數值預測、分群或行為優化",
        discriminative: "學習特徵與標籤之間的決策邊界，精準判斷「這是什麼」",
        generative: "學習原始資料的分佈規律，創造出「前所未見的新內容」",
        responsible_ai: "確保 AI 系統安全、公平、透明、可解釋且符合法規倫理"
      },
      {
        dimension: "數學本質",
        ml: "經驗風險最小化（最佳化損失函數）",
        discriminative: "估計條件機率分佈 P(Y|X)",
        generative: "估計聯合機率 P(X,Y) 或資料分佈 P(X)",
        responsible_ai: "公平性指標約束、Shapley 值歸因、差分隱私數學保證"
      },
      {
        dimension: "代表演算法 / 架構",
        ml: "線性回歸、決策樹、隨機森林、XGBoost、K-Means",
        discriminative: "SVM、邏輯回歸、CNN、ResNet、YOLO、BERT（分類頭）",
        generative: "GPT/LLM（Decoder-only）、Diffusion、VAE、GAN、RAG",
        responsible_ai: "SHAP、LIME、Fairlearn、聯邦學習、內容浮水印與護欄"
      },
      {
        dimension: "資料與算力需求",
        ml: "中小規模結構化表格資料即可訓練，CPU 或入門 GPU 即可",
        discriminative: "需大量高品質人工標註資料（影像/聲音/感測），中度 GPU 算力",
        generative: "需海量無標註語料預訓練＋領域微調，高階 GPU 叢集算力",
        responsible_ai: "需貫穿資料集檢視、訓練驗證與上線監控全生命週期"
      },
      {
        dimension: "主要風險與限制",
        ml: "高度依賴人工特徵工程，對非結構化資料處理力弱",
        discriminative: "面臨分布外（OOD）資料易誤判、對抗樣本攻擊風險",
        generative: "幻覺（Hallucination）、版權爭議、推論延遲與高能耗",
        responsible_ai: "可能增加開發週期與推論成本，需在效能與合規間取得平衡"
      }
    ]
  };

  const globalArchitectureModule = {
    id: "global_architecture",
    title: "全域架構圖：AI 理論到工業級系統落地的五層參考架構",
    subtitle: "整合 OT 現場設備、DataOps、AI 模型引擎、MLOps 治理與企業應用",
    outline_points: [
      "第一層【感知與邊緣採集層（OT / Edge）】：整合 PLC、工業感測器、AOI 相機與 MES 設備日誌，負責高頻時序與影像資料採集。",
      "第二層【資料工程與特徵層（DataOps）】：執行資料清洗、異常值過濾、標註管線（Labeling）、特徵儲存庫（Feature Store）與向量資料庫（Vector DB）。",
      "第三層【AI 核心引擎層（ML / 鑑別式 / 生成式）】：依據延遲與任務需求，分流至輕量邊緣推論引擎（ONNX / TensorRT）或雲端/地端大模型服務（LLM + RAG）。",
      "第四層【負責任 AI 與 MLOps 治理層】：貫穿模型全生命週期，提供模型版控、自動化再訓練、資料漂移監控、可解釋性（SHAP/LIME）與安全護欄。",
      "第五層【工業與企業應用層（IT / OT 融合）】：對接產線戰情室看板、預測性維護系統、自動光學分揀與智慧維修輔助系統。"
    ],
    detail: `要將單元一至單元六的知識真正落地為穩定運作的工業系統，必須依循「五層雲邊協同參考架構」：

1. 【感知與邊緣採集層】解決「資料從哪裡來」的問題。現場設備（如 PLC、振動規、氣壓感測器、工業相機）透過 Modbus TCP、OPC UA 或 GigE Vision 將原始訊號送入邊緣閘道器（Edge Gateway），進行毫秒級緩衝與時間戳記對齊。
2. 【資料工程與特徵層】解決「垃圾進、垃圾出」的問題。結構化數據經過 ETL 與特徵工程進入 Feature Store（支援單元四、五）；非結構化的維修手冊、SOP 與工單則切塊（Chunking）並轉為向量嵌入存入 Vector DB（支援單元六 RAG）。
3. 【AI 核心引擎層】實現「適才適所」的模型調度。需要極低延遲與決定性輸出的任務（如機台急停、瑕疵踢除）由部署在 Edge 端的鑑別式模型與機器學習模型（ONNX Runtime）處理；需要跨模態理解與報告生成的高階推論，則交由廠區地端伺服器或雲端 LLM 處理。
4. 【負責任 AI 與 MLOps 治理層】是系統長期可靠的關鍵。透過模型登錄庫（Model Registry）追蹤版本，利用 XAI 工具解釋每次異常判定原因，並在偵測到設備老化導致資料分佈偏移（Drift）時觸發告警與再訓練。
5. 【工業與企業應用層】將 AI 輸出轉化為實際行動：不僅在戰情室或 HMI 顯示告警，更能直接寫回 PLC 控制訊號（閉環控制）或連動 ERP/MES 自動開立保養工單。`,
    flowchart: `flowchart TD
  subgraph L1["1. 感知與邊緣採集層 (OT與現場設備)"]
    S1["PLC 控制器 (Modbus / OPC UA)"]
    S2["高頻感測器 (振動、電流、氣壓)"]
    S3["工業視覺相機 (AOI 影像採集)"]
  end

  subgraph L2["2. 資料工程與特徵層 (DataOps)"]
    D1["即時串流與清洗 (ETL / 時間對齊)"]
    D2["特徵儲存庫 (Feature Store)"]
    D3["向量資料庫 (Vector DB - SOP與維修知識)"]
  end

  subgraph L3["3. AI 核心引擎層 (單元四、五、六)"]
    M1["傳統機器學習 (單元四: 預測性維護/迴歸)"]
    M2["鑑別式 AI (單元五: 視覺瑕疵/異常分類)"]
    M3["生成式 AI (單元六: LLM＋RAG 故障診斷)"]
  end

  subgraph L4["4. 負責任 AI 與 MLOps 治理層 (單元三)"]
    G1["可解釋性 XAI (SHAP特徵歸因)"]
    G2["漂移監控與模型版控 (Data Drift / CI-CD)"]
    G3["安全護欄與權限稽核 (合規與防幻覺)"]
  end

  subgraph L5["5. 工業與企業應用層 (單元二 / IT-OT融合)"]
    A1["產線智慧戰情室 (即時狀態監控)"]
    A2["產線閉環控制 (瑕疵自動分揀/急停)"]
    A3["智慧維修助理 (自動生成工單與SOP)"]
  end

  S1 --> D1
  S2 --> D1
  S3 --> D1
  D1 --> D2
  D1 --> D3
  D2 --> M1
  D2 --> M2
  D3 --> M3
  M1 --> G1
  M2 --> G1
  M3 --> G3
  G1 --> G2
  G2 --> A1
  M2 --> A2
  M3 --> A3`,
    analogy: "【現代化大型醫療中心的協同運作體系】抽血儀器、核磁共振與心電圖機就像「感知層」，持續收集生理訊號；檢驗科資料庫與電子病歷就像「資料層」，整理並歸檔歷史紀錄；判讀 X 光片是否有陰影的放射科軟體是「鑑別式 AI」，根據病歷與最新醫學論文撰寫治療建議書的專科助理是「生成式 AI」；醫院的醫療倫理委員會與感染管制室就是「負責任 AI 與治理層」，確保診斷公平、病患隱私不外洩；最終，門診醫師與手術室團隊就是「應用層」，執行精準治療。",
    industrial_app: "【半導體封測廠雲邊協同架構（Cloud-Edge Collaboration）】在高速打線機與晶圓切割機旁，部署工業級邊緣電腦（IPC）運行 ONNX 鑑別式模型，於 10 毫秒內偵測異常震動並觸發 PLC 降速保護（Edge 閉環）；同時，每日產生的數百萬筆感測特徵與工程師處理紀錄會彙整至廠區私有雲平台，透過 MLOps 管線評估模型準確率衰減情況，並讓現場工程師透過地端部署的 RAG 生成式 AI 系統查詢「同型機台過去三個月的類似異常解法」，大幅縮短平均修復時間（MTTR）。",
    architecture_layers: [
      {
        layer: "感知與邊緣採集層 (OT / Edge)",
        mapped_units: "單元一（資料基礎）",
        components: "PLC、光電/近接感測器、氣壓表、工業相機、Edge Gateway",
        responsibility: "高頻率訊號擷取、協定轉換（Modbus TCP / OPC UA）、斷線本地快取"
      },
      {
        layer: "資料工程與特徵層 (DataOps)",
        mapped_units: "單元四（特徵工程）",
        components: "時序資料庫（InfluxDB/TimescaleDB）、Feature Store、Vector DB",
        responsibility: "雜訊濾波、滑動視窗特徵計算、文件切塊與向量化索引"
      },
      {
        layer: "AI 核心引擎層 (Model Serving)",
        mapped_units: "單元四、五、六",
        components: "ML.NET / scikit-learn、ONNX Runtime / YOLO、LLM + RAG",
        responsibility: "數值預測、影像瑕疵辨識、時序異常偵測、自然語言診斷推論"
      },
      {
        layer: "負責任 AI 與 MLOps 層",
        mapped_units: "單元三（負責任 AI）",
        components: "SHAP/LIME、MLflow、Drift Detector、Prompt Guardrails",
        responsibility: "決策歸因解釋、模型效能監控、版本回滾、資料隱私與防幻覺檢查"
      },
      {
        layer: "工業與企業應用層",
        mapped_units: "單元二（產業應用）",
        components: "工業戰情室 HMI、MES/ERP 介面、自動化分揀機構",
        responsibility: "即時狀態視覺化、預警通知、閉環控制寫入、維修工單自動化"
      }
    ]
  };

  window.CAPSTONE_DATA = {
    title: "總結與全域架構實務應用",
    subtitle: "AI 應用規劃師（中級）全課程知識整合與工業級五層參考架構",
    outline: [
      {
        id: "summary",
        title: summaryModule.title,
        points: summaryModule.outline_points
      },
      {
        id: "global_architecture",
        title: globalArchitectureModule.title,
        points: globalArchitectureModule.outline_points
      }
    ],
    summary: summaryModule,
    global_architecture: globalArchitectureModule,
    slides: [summaryModule, globalArchitectureModule]
  };
})();
