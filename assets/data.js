/* 共有データ: 事務所情報・お知らせ・実績はここだけを直せば全ページに反映されます。
   事実情報はすべて仮の値です。本番素材を受け取ったら、このファイルと
   各ページの初期表示（フッター等）の仮値を実素材に差し替えてください。 */
window.SITE_DATA = {
  office: {
    name: "○○設計室（仮）",
    representative: "○○ ○○（仮）",
    postalCode: "〒000-0000",
    address: "○○県○○市○○町0-0（仮）",
    phoneDisplay: "000-0000-0000（仮）",
    phoneHref: "",
    hours: "9:00〜18:00（仮）",
    holiday: "日曜・祝日（仮）",
    note: "打ち合わせは予約制です（仮）"
  },
  news: [
    { date: "2026-00-00", title: "ホームページを公開しました", photo: "images/about-office.webp", photoAlt: "事務所の室内" },
    { date: "2026-00-00", title: "初回相談の受付について", photo: "images/about-meeting.webp", photoAlt: "図面を見ながら打ち合わせをしている様子" }
  ],
  works: [
    {
      id: "house1",
      name: "中庭のある平屋",
      type: "house",
      typeLabel: "戸建住宅",
      area: "○○市（仮）",
      floorArea: "98.5㎡（仮）",
      structure: "木造 平屋建て（仮）",
      year: "2024年（仮）",
      featured: true,
      consultType: "new",
      points: "中庭を家の中心に置き、どの部屋からも庭の緑と空が見えるように計画した平屋です。\n廊下をできるだけ短くし、暮らしの動線が中庭を囲む形にまとめています。",
      photos: [
        { src: "images/works/house1-exterior.webp", alt: "中庭のある平屋の外観。木の外壁と庭の緑が見える" },
        { src: "images/works/house1-living.webp", alt: "中庭のある平屋のリビング。中庭に向いた大きな窓から光が入る" },
        { src: "images/works/house1-detail.webp", alt: "中庭のある平屋の細部。中庭と室内のつながりが見える", ratio: "3:4" }
      ]
    },
    {
      id: "house2",
      name: "吹き抜けのある家",
      type: "house",
      typeLabel: "戸建住宅",
      area: "○○市（仮）",
      floorArea: "112.0㎡（仮）",
      structure: "木造 2階建て（仮）",
      year: "2023年（仮）",
      featured: true,
      consultType: "new",
      points: "リビングの吹き抜けを通して、上下階の気配がゆるやかにつながる住まいです。高い位置の窓から光を取り入れ、夏と冬の日差しの入り方を分けて考えています。",
      photos: [
        { src: "images/works/house2-exterior.webp", alt: "吹き抜けのある家の外観。白い壁と木の玄関まわりが見える" },
        { src: "images/works/house2-living.webp", alt: "吹き抜けのある家のリビング。吹き抜けと階段が見える" },
        { src: "images/works/house2-detail.webp", alt: "吹き抜けのある家の細部。窓から入る光と木の手すりが見える", ratio: "3:4" }
      ]
    },
    {
      id: "house3",
      name: "縦格子の家",
      type: "house",
      typeLabel: "戸建住宅",
      area: "○○町（仮）",
      floorArea: "105.5㎡（仮）",
      structure: "木造 2階建て（仮）",
      year: "2025年（仮）",
      featured: false,
      consultType: "new",
      points: "通りに面した側に縦格子を立て、視線をやわらげながら光と風を通す住まいです。格子の内側には小さな庭を設け、外との距離を細かく調整できるようにしています。",
      photos: [
        { src: "images/works/house3-exterior.webp", alt: "縦格子の家の外観。木の縦格子が通りに面して並ぶ" },
        { src: "images/works/house3-living.webp", alt: "縦格子の家のリビング。格子越しの光が入る" },
        { src: "images/works/house3-detail.webp", alt: "縦格子の家の細部。木の格子と窓まわりが見える", ratio: "3:4" }
      ]
    },
    {
      id: "duplex1",
      name: "玄関を分けた二世帯",
      type: "duplex",
      typeLabel: "二世帯住宅",
      area: "○○市（仮）",
      floorArea: "148.0㎡（仮）",
      structure: "木造 2階建て（仮）",
      year: "2024年（仮）",
      featured: true,
      consultType: "new",
      points: "玄関と水まわりを分け、二つの暮らしがそれぞれ落ち着けるようにした二世帯住宅です。共有するのは庭の一角だけにし、会いたい時に自然に集まれる距離を残しています。",
      photos: [
        { src: "images/works/duplex1-exterior.webp", alt: "玄関を分けた二世帯の外観。玄関が二つ並んで見える" },
        { src: "images/works/duplex1-living.webp", alt: "玄関を分けた二世帯のリビング。窓の外に庭が見える" },
        { src: "images/works/duplex1-detail.webp", alt: "玄関を分けた二世帯の細部。玄関まわりの収納が見える", ratio: "3:4" }
      ]
    },
    {
      id: "duplex2",
      name: "庭を共有する二世帯",
      type: "duplex",
      typeLabel: "二世帯住宅",
      area: "○○市（仮）",
      floorArea: "156.5㎡（仮）",
      structure: "木造 2階建て（仮）",
      year: "2022年（仮）",
      featured: false,
      consultType: "new",
      points: "一つの庭を二世帯で共有し、庭を通して日々の様子が伝わる二世帯住宅です。住戸の間には音に配慮した壁の構成を取り、近さと静けさの両立を図っています。",
      photos: [
        { src: "images/works/duplex2-exterior.webp", alt: "庭を共有する二世帯の外観。庭に面した大きな窓が見える" },
        { src: "images/works/duplex2-living.webp", alt: "庭を共有する二世帯のリビング。庭に向いた窓が見える" },
        { src: "images/works/duplex2-detail.webp", alt: "庭を共有する二世帯の細部。庭と縁側のつながりが見える", ratio: "3:4" }
      ]
    },
    {
      id: "shop1",
      name: "店舗のある住まい",
      type: "shop",
      typeLabel: "店舗・事業用",
      area: "○○市（仮）",
      floorArea: "132.0㎡（仮）",
      structure: "木造 2階建て（仮）",
      year: "2025年（仮）",
      featured: false,
      consultType: "business",
      points: "1階を店舗、2階を住まいとした店舗併用住宅です。店舗の入口と住まいの入口を分け、営業時間外の暮らしが店舗側から見えない計画にしています。用途に合わせた法規の確認も設計の範囲に含めています。",
      photos: [
        { src: "images/works/shop1-exterior.webp", alt: "店舗のある住まいの外観。1階に店舗の入口と大きな窓が見える" },
        { src: "images/works/shop1-interior.webp", alt: "店舗のある住まいの店舗内観。木の棚と窓からの光が見える" },
        { src: "images/works/shop1-detail.webp", alt: "店舗のある住まいの細部。店舗と住まいの入口の分かれ方が見える", ratio: "3:4" }
      ]
    }
  ],
  flowSteps: [
    { num: 1, title: "初回相談", period: "目安期間: 1回 60分程度（仮）／打ち合わせ回数: 1回（仮）", client: "施主がすること: 建築予定地の情報と、ご希望の暮らし、時期の希望を話していただきます。土地が決まっていない段階でも相談できます。", text: "事務所からは、設計の進め方と設計料の考え方を説明し、次の段階で必要になる資料を案内します。", src: "../images/flow/step1.webp", alt: "初回相談の様子。テーブルに置かれた住宅の模型と図面" },
    { num: 2, title: "敷地・条件の整理", period: "目安期間: 約2週間（仮）／打ち合わせ回数: 1回（仮）", client: "施主がすること: 敷地の資料（測量図など、お持ちのもの）を見せていただき、予算の考え方を確認します。", text: "敷地を現地で確認し、日差しや風、法規上の条件を整理して、設計で守る条件をまとめます。", src: "../images/flow/step2.webp", alt: "建築予定地。草のある敷地と測量の機材" },
    { num: 3, title: "基本設計", period: "目安期間: 約1〜2か月（仮）／打ち合わせ回数: 3回程度（仮）", client: "施主がすること: 間取りと外観の案を見て、暮らし方に合うかを確かめ、優先するものを決めていただきます。", text: "平面と立面の基本案を作り、模型や図面で形を確認しながら進めます。この段階の終わりに設計契約の内容を確認します。", src: "../images/flow/step3.webp", alt: "基本設計の模型。木造住宅の白い模型" },
    { num: 4, title: "実施設計", period: "目安期間: 約2〜3か月（仮）／打ち合わせ回数: 3回程度（仮）", client: "施主がすること: 素材、設備、造作家具などの仕様を、見本を見ながら決めていただきます。", text: "工事に必要な詳しい図面を作成し、工事費の見積もりを取れる形にまとめます。", src: "../images/flow/step4.webp", alt: "実施設計の図面。定規と鉛筆が置かれた詳しい図面" },
    { num: 5, title: "確認申請", period: "目安期間: 約1か月（仮）／打ち合わせ回数: 必要に応じて（仮）", client: "施主がすること: 申請に必要な書類への記入と、申請手数料の支払いをお願いします。", text: "実施設計の図面をもとに確認申請を行い、審査機関からの質疑に対応します。", src: "../images/flow/step5.webp", alt: "確認申請の書類。机に重ねられた書類の束" },
    { num: 6, title: "工事監理", period: "目安期間: 工事期間中（仮）／現場確認: 段階ごと（仮）", client: "施主がすること: 工事の節目に現場で確認に立ち会っていただきます。変更したい点が出たら、その都度相談してください。", text: "工事が図面どおりに進んでいるかを現場で確認し、施主へ報告します。設計から工事監理まで同じ担当が一貫して対応します。", src: "../images/flow/step6.webp", alt: "工事監理の現場。木造住宅の骨組みが組み上がった工事現場", supervision: true },
    { num: 7, title: "引き渡し", period: "目安期間: 完成後 約2週間（仮）", client: "施主がすること: 完成した建物を一緒に確認し、使い方の説明を受けていただきます。", text: "完了検査に立ち会い、確認できた状態で引き渡します。引き渡し後の相談先もこの時に案内します。", src: "../images/flow/step7.webp", alt: "完成した木造住宅の玄関まわり。夕方の光に照らされた外観" }
  ],
  fees: [
    { scale: "小規模（〜100㎡）（仮）", costLabel: "工事費の目安", cost: "○○万円程度（仮）", feeLabel: "設計監理料の目安", fee: "工事費の ○%程度（仮）" },
    { scale: "中規模（100〜150㎡）（仮）", costLabel: "工事費の目安", cost: "○○万円程度（仮）", feeLabel: "設計監理料の目安", fee: "工事費の ○%程度（仮）" },
    { scale: "大規模（150㎡〜）（仮）", costLabel: "工事費の目安", cost: "○○万円程度（仮）", feeLabel: "設計監理料の目安", fee: "工事費の ○%程度（仮）" }
  ]
};
