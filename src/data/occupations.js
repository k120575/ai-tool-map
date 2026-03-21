export const occupationCategories = [
  {
    label: '科技 / 工程',
    items: [
      { id: 'frontend', label: '前端工程師' },
      { id: 'backend', label: '後端工程師' },
      { id: 'fullstack', label: '全端工程師' },
      { id: 'mobile_dev', label: '行動應用開發' },
      { id: 'devops', label: 'DevOps / SRE' },
      { id: 'data_engineer', label: '資料工程師' },
      { id: 'data_scientist', label: '資料科學家' },
      { id: 'ai_ml_engineer', label: 'AI / 機器學習工程師' },
      { id: 'qa', label: 'QA / 測試工程師' },
      { id: 'security', label: '資安工程師' },
      { id: 'embedded', label: '韌體 / 嵌入式工程師' },
      { id: 'game_dev', label: '遊戲開發' },
    ],
  },
  {
    label: '設計',
    items: [
      { id: 'ui_designer', label: 'UI 設計師' },
      { id: 'ux_designer', label: 'UX 設計師' },
      { id: 'graphic_designer', label: '平面設計師' },
      { id: 'motion_designer', label: '動態設計師' },
      { id: 'industrial_designer', label: '工業設計師' },
    ],
  },
  {
    label: '產品 / 管理',
    items: [
      { id: 'pm', label: '產品經理 / PM' },
      { id: 'project_manager', label: '專案管理' },
      { id: 'scrum_master', label: 'Scrum Master / Agile Coach' },
      { id: 'cto', label: 'CTO / 技術主管' },
      { id: 'ceo_founder', label: 'CEO / 創辦人' },
    ],
  },
  {
    label: '行銷 / 營運',
    items: [
      { id: 'marketing', label: '行銷企劃' },
      { id: 'digital_marketing', label: '數位行銷' },
      { id: 'seo_sem', label: 'SEO / SEM' },
      { id: 'social_media', label: '社群經營' },
      { id: 'content_marketing', label: '內容行銷' },
      { id: 'growth', label: '成長駭客 / Growth' },
      { id: 'operations', label: '營運管理' },
    ],
  },
  {
    label: '業務 / 客服',
    items: [
      { id: 'sales', label: '業務 / 銷售' },
      { id: 'account_manager', label: '客戶經理 / AM' },
      { id: 'customer_success', label: '客戶成功 / CS' },
      { id: 'customer_service', label: '客服' },
    ],
  },
  {
    label: '金融',
    items: [
      { id: 'finance', label: '金融 / 銀行' },
      { id: 'accounting', label: '會計' },
      { id: 'investment', label: '投資 / 分析師' },
      { id: 'insurance', label: '保險' },
      { id: 'fintech', label: 'FinTech' },
    ],
  },
  {
    label: '法律 / 人資',
    items: [
      { id: 'legal', label: '法律 / 律師' },
      { id: 'hr', label: '人資 / HR' },
      { id: 'recruiter', label: '獵頭 / 招募' },
    ],
  },
  {
    label: '教育',
    items: [
      { id: 'teacher', label: '教師 / 講師' },
      { id: 'professor', label: '教授 / 研究員' },
      { id: 'student', label: '學生' },
      { id: 'tutor', label: '家教 / 補教' },
    ],
  },
  {
    label: '醫療 / 生技',
    items: [
      { id: 'doctor', label: '醫師' },
      { id: 'nurse', label: '護理師' },
      { id: 'pharmacist', label: '藥師' },
      { id: 'biotech', label: '生技 / 生醫' },
    ],
  },
  {
    label: '媒體 / 創作',
    items: [
      { id: 'journalist', label: '記者 / 編輯' },
      { id: 'content_creator', label: '內容創作者 / YouTuber' },
      { id: 'photographer', label: '攝影師' },
      { id: 'video_producer', label: '影片製作' },
      { id: 'writer', label: '作家 / 文字工作者' },
    ],
  },
  {
    label: '傳統產業',
    items: [
      { id: 'manufacturing', label: '製造業' },
      { id: 'logistics', label: '物流 / 供應鏈' },
      { id: 'construction', label: '營建 / 土木' },
      { id: 'architecture', label: '建築師' },
      { id: 'real_estate', label: '不動產 / 房仲' },
      { id: 'agriculture', label: '農業' },
      { id: 'restaurant', label: '餐飲 / 旅宿' },
      { id: 'retail', label: '零售 / 電商' },
    ],
  },
  {
    label: '其他',
    items: [
      { id: 'government', label: '公務員 / 政府機關' },
      { id: 'nonprofit', label: 'NGO / 非營利組織' },
      { id: 'freelancer', label: '自由業 / 接案' },
      { id: 'entrepreneur', label: '創業中' },
      { id: 'unemployed', label: '待業中' },
      { id: 'retired', label: '退休' },
      { id: 'other', label: '其他' },
    ],
  },
];

// Flat list for backward compatibility
export const occupations = occupationCategories.flatMap((cat) => cat.items);

export const occupationNameMap = Object.fromEntries(
  occupations.map((o) => [o.id, o.label]),
);
