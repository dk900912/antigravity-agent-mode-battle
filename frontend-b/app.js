/* ==========================================================================
   呼噜波波 (PurrPop Grooming) — 交互逻辑与数据驱动渲染
   Zero dependencies · Pure ES6 · LocalStorage persistence
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'purrpop_bookings_v1';

  /* ------------------------------------------------------------------------
     Pricing & Packages Data (Cat / Dog Dual Zones)
     ------------------------------------------------------------------------ */
  const SIZE_TIERS = {
    dog: [
      { label: '1–5kg · 迷你/小型犬', short: '1–5kg', delta: 0, mins: 0 },
      { label: '5–10kg · 中小型犬', short: '5–10kg', delta: 30, mins: 15 },
      { label: '10–20kg · 中型犬', short: '10–20kg', delta: 65, mins: 30 },
      { label: '20–30kg · 中大型犬', short: '20–30kg', delta: 110, mins: 45 },
    ],
    cat: [
      { label: '短毛猫 · 4kg 以内', short: '短毛≤4kg', delta: 0, mins: 0 },
      { label: '短毛猫 · 4kg 以上', short: '短毛>4kg', delta: 25, mins: 10 },
      { label: '中长毛猫 · 蓬松开结', short: '中长毛', delta: 55, mins: 25 },
      { label: '长毛大猫 · 如缅因/布偶', short: '长毛大猫', delta: 95, mins: 40 },
    ],
  };

  const ADDONS = [
    { id: 'tear', name: '去泪痕舒缓护理', price: 35, mins: 10, icon: 'ic-drop' },
    { id: 'paw', name: '蜂蜜护爪膏修护', price: 25, mins: 5, icon: 'ic-paw' },
    { id: 'spa', name: '氨基酸泡泡 SPA', price: 58, mins: 20, icon: 'ic-bubbles' },
    { id: 'oral', name: '温和口腔洁净', price: 42, mins: 10, icon: 'ic-tooth' },
  ];

  const PACKAGES = {
    dog: [
      {
        id: 'dog-basic',
        name: '基础焕新洗',
        tagline: '日常清爽 · 洗吹护理一步到位',
        basePrice: 98,
        baseMins: 55,
        theme: 'theme-pistachio',
        icon: 'ic-bubbles',
        iconColor: 'pistachio',
        btnClass: 'btn-pistachio',
        badge: '',
        features: [
          '弱酸氨基酸无泪洁毛沐浴（双洗）',
          '38°C 变频低噪暖风柔吹拉毛',
          '耳道清洁与眼周轻柔擦拭',
          '脚底毛修剪与指甲圆润打磨',
        ],
      },
      {
        id: 'dog-trim',
        name: '蓬松精修剪',
        tagline: '圆润萌感造型 · 全店人气最高',
        basePrice: 178,
        baseMins: 95,
        theme: 'featured',
        icon: 'ic-scissors',
        iconColor: 'pink',
        btnClass: 'btn-primary',
        badge: '最受欢迎',
        features: [
          '含「基础焕新洗」全部 4 项护理',
          '全手工精修轮廓（泰迪/圆头/日系）',
          '面部胡须与眉眼比例细腻修饰',
          '耳边/颈部定制柔和丝带蝴蝶结',
        ],
      },
      {
        id: 'dog-spa',
        name: '莓果 SPA 全套',
        tagline: '深度滋养毛根 · 敏感肌也舒缓',
        basePrice: 238,
        baseMins: 120,
        theme: 'theme-lavender',
        icon: 'ic-sparkle',
        iconColor: 'lavender',
        btnClass: 'btn-lavender',
        badge: '深度滋养',
        features: [
          '含「蓬松精修剪」全部洗护造型项目',
          '燕麦莓果氨基酸微泡深层去油脂',
          '山茶花精油护毛泥膜热敷 8 分钟',
          '赠送蜂蜜护爪按揉与拍立得留念卡',
        ],
      },
    ],
    cat: [
      {
        id: 'cat-quiet',
        name: '静音轻柔洗',
        tagline: '独立猫房 · 温和安抚零犬吠',
        basePrice: 128,
        baseMins: 50,
        theme: 'theme-pistachio',
        icon: 'ic-cat',
        iconColor: 'pistachio',
        btnClass: 'btn-pistachio',
        badge: '',
        features: [
          '双层隔音独立猫房 1v1 慢节奏陪洗',
          '猫咪专属无香弱酸慕斯两遍清洗',
          '低噪音手持柔和暖风慢吹至全干',
          '温和去油耳道护理与修剪指尖',
        ],
      },
      {
        id: 'cat-detangle',
        name: '顺滑开结护理',
        tagline: '针对浮毛打结 · 洗完像丝绒云朵',
        basePrice: 198,
        baseMins: 80,
        theme: 'featured',
        icon: 'ic-sparkle',
        iconColor: 'lavender',
        btnClass: 'btn-lavender',
        badge: '猫主子推荐',
        features: [
          '含「静音轻柔洗」全部独立猫房流程',
          '局部毛结轻柔排梳与浮毛深度清理',
          '尾巴去黑下巴温和植萃乳化护理',
          '山茶花防静电顺滑喷雾定型护理',
        ],
      },
      {
        id: 'cat-cloud',
        name: '呼噜云朵 SPA',
        tagline: '蓬松高光泽 · 赛级质感养护',
        basePrice: 268,
        baseMins: 105,
        theme: 'theme-lavender',
        icon: 'ic-bubbles',
        iconColor: 'pink',
        btnClass: 'btn-primary',
        badge: '旗舰礼遇',
        features: [
          '含「顺滑开结护理」全部 4 项项目',
          '微纳米氧气牛奶浴软化角质层',
          '可舔舐洋甘菊护爪润唇膏轻按',
          '洗后猫草小礼袋 + 柔光定妆照 3 张',
        ],
      },
    ],
  };

  /* ------------------------------------------------------------------------
     Gallery Portfolio Items (5 Unique Photos in assets/ — NO duplicate hero images)
     All breeds verified visually against each actual file via read_file.
     ------------------------------------------------------------------------ */
  const GALLERY_ITEMS = [
    {
      id: 'maltese',
      name: '棉花糖',
      breed: '白色马尔济斯',
      zone: 'dog',
      categories: ['dog', 'creative'],
      badge: '汪星人 · 创意',
      frameClass: 'frame-pink',
      image: 'assets/gallery-maltese.png',
      alt: '刚洗完澡蓬松干净的白色马尔济斯犬，圆亮黑眼睛，耳毛柔顺干净',
      duration: '85 分钟',
      stylist: '阿糖（资深日系造型师）',
      packageId: 'dog-trim',
      note: '棉花糖的毛质偏细软，平时容易在眼周留泪痕。我们用无泪弱酸慕斯做了两次温和眼周冷敷清洁，耳毛修出轻盈的云朵弧度，吹干后整只像会走路的奶油糖。',
      shampoos: ['洋甘菊无泪慕斯', '丝蛋白蓬松护毛素', '去泪痕植物纯露'],
    },
    {
      id: 'british-blue',
      name: '雾蓝',
      breed: '英国短毛猫 · 蓝猫',
      zone: 'cat',
      categories: ['cat'],
      badge: '喵星人',
      frameClass: 'frame-pistachio',
      image: 'assets/gallery-british-blue.png',
      alt: '刚护理完毛发绒密有光泽的蓝灰色英国短毛猫，琥珀色圆眼睛安静看向镜头',
      duration: '55 分钟',
      stylist: '小柚（认证猫行为洗护师）',
      packageId: 'cat-quiet',
      note: '雾蓝第一次进独立猫房有点警惕，我们先让它闻了闻费洛蒙毛巾，等它自己踩奶放松才开机。短密双层毛重点做了去油与浮毛梳理，吹完后摸上去像天鹅绒一样紧实发亮。',
      shampoos: ['无香猫咪氨基酸浴露', '温和去油尾根乳', '防静电顺毛喷雾'],
    },
    {
      id: 'schnauzer',
      name: '胡椒',
      breed: '暖棕椒盐迷你雪纳瑞',
      zone: 'dog',
      categories: ['dog', 'creative'],
      badge: '汪星人 · 创意',
      frameClass: 'frame-honey',
      image: 'assets/gallery-schnauzer.png',
      alt: '刚修整胡须和眉线的暖棕椒盐色迷你雪纳瑞犬，精神的立耳歪头看镜头',
      duration: '100 分钟',
      stylist: '阿木（宠物美学主理）',
      packageId: 'dog-trim',
      note: '胡椒家长喜欢利落又亲和的造型，我们把眉线修出温柔弧度、嘴边胡须梳理得蓬松有型，耳缘顺着立耳轮廓修干净，整只歪头看人时透着调皮小绅士的味道。',
      shampoos: ['燕麦深层洁净香波', '雪纳瑞护色亮毛乳', '蜂蜜护爪膏'],
    },
    {
      id: 'maine-coon',
      name: '松果',
      breed: '棕虎斑缅因猫',
      zone: 'cat',
      categories: ['cat'],
      badge: '喵星人',
      frameClass: 'frame-lavender',
      image: 'assets/gallery-maine-coon.png',
      alt: '毛发蓬松飘逸的棕虎斑缅因猫，拥有标志性耳尖簇毛和饱满围脖长毛',
      duration: '105 分钟',
      stylist: '小柚（认证猫行为洗护师）',
      packageId: 'cat-cloud',
      note: '松果是大体型长毛宝贝，胸前围脖和腋下容易藏暗结。我们分三段慢慢排梳开结，再用 38°C 双风口低噪吹干，耳尖小毛撮与大围脖自然展开，气场十足。',
      shampoos: ['长毛蓬松云朵慕斯', '丝滑开结调理乳', '氧气微泡 SPA'],
    },
    {
      id: 'pom',
      name: '橘子汽水',
      breed: '橘棕色博美犬',
      zone: 'dog',
      categories: ['dog'],
      badge: '汪星人',
      frameClass: 'frame-pink',
      image: 'assets/gallery-pom.png',
      alt: '毛发饱满蓬松的橘棕色博美犬，圆润胸毛像一朵暖橘色小绒球',
      duration: '90 分钟',
      stylist: '阿糖（资深日系造型师）',
      packageId: 'dog-spa',
      note: '橘子汽水毛量特别丰厚，关键是不贴皮乱剪！我们用圆弧剪法把胸前围脖和大尾巴修出立体空气感，走起路来一颤一颤的，像刚烤好的暖橘舒芙蕾。',
      shampoos: ['甜橙植物丰盈洗剂', '山茶花护毛泥膜', '温和口腔洁净啫喱'],
    },
  ];

  /* ------------------------------------------------------------------------
     Authentic Chinese Reviews (6 Detailed Cards, Non-Conflicting Pet Names!)
     ------------------------------------------------------------------------ */
  const OWNER_AVATARS = {
    lin: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" fill="#FCE5EC"/><circle cx="32" cy="40" r="22" fill="#F6B2C3"/><path d="M16 28c0-11 7-18 16-18s16 7 16 18v12c-3-4-8-6-16-6s-13 2-16 6V28z" fill="#5D3A2E"/><circle cx="32" cy="33" r="13" fill="#FFE0CC"/><circle cx="27" cy="32.5" r="1.9" fill="#3B2820"/><circle cx="37" cy="32.5" r="1.9" fill="#3B2820"/><path d="M28.8 37.2c1.8 1.6 4.6 1.6 6.4 0" stroke="#C43D62" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="24" cy="36" r="2.2" fill="#F8A8B8" opacity=".6"/><circle cx="40" cy="36" r="2.2" fill="#F8A8B8" opacity=".6"/><path d="M20 26c4-6 18-7 24 0" stroke="#5D3A2E" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="46" cy="20" r="5" fill="#F26A8D"/></svg>`,
    chen: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" fill="#E3F4EE"/><circle cx="32" cy="58" r="21" fill="#6ABEA7"/><path d="M18 28c0-10 6-16 14-16s14 6 14 16v5H18v-5z" fill="#3E2B22"/><circle cx="32" cy="33" r="13" fill="#FAD7BE"/><rect x="21" y="29" width="9" height="7" rx="3" fill="none" stroke="#3B2820" stroke-width="2"/><rect x="34" y="29" width="9" height="7" rx="3" fill="none" stroke="#3B2820" stroke-width="2"/><path d="M30 32h4" stroke="#3B2820" stroke-width="2"/><circle cx="25.5" cy="32.5" r="1.5" fill="#3B2820"/><circle cx="38.5" cy="32.5" r="1.5" fill="#3B2820"/><path d="M28.5 39c2 1.4 5 1.4 7 0" stroke="#A65E46" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M23 50h18" stroke="#FFF9F2" stroke-width="3" stroke-linecap="round"/></svg>`,
    zhou: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" fill="#EFE8FB"/><circle cx="32" cy="58" r="22" fill="#B49CE2"/><path d="M15 30c0-12 8-19 17-19s17 7 17 19v16H15V30z" fill="#4B352D"/><circle cx="32" cy="33" r="13" fill="#FFE3D0"/><circle cx="27" cy="33" r="1.9" fill="#3B2820"/><circle cx="37" cy="33" r="1.9" fill="#3B2820"/><path d="M29 37.8c1.7 1.3 4.3 1.3 6 0" stroke="#C43D62" stroke-width="1.9" stroke-linecap="round" fill="none"/><path d="M19 25c3-5 11-7 16-3 3 2 7 2 10 0" stroke="#4B352D" stroke-width="4" stroke-linecap="round" fill="none"/><rect x="24" y="47" width="16" height="6" rx="3" fill="#FFF9F2" opacity=".85"/></svg>`,
    xu: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" fill="#FDEFD8"/><circle cx="32" cy="58" r="22" fill="#F4A261"/><path d="M19 27c0-9 6-14 13-14s13 5 13 14v3H19v-3z" fill="#6D4C3D"/><path d="M20 20c5-4 19-4 24 0" stroke="#FFF4E6" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="32" cy="33" r="13" fill="#FCD9C2"/><circle cx="27" cy="32.5" r="1.8" fill="#3B2820"/><circle cx="37" cy="32.5" r="1.8" fill="#3B2820"/><path d="M29 38c1.8 1.5 4.2 1.5 6 0" stroke="#9C573E" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M23 48c5 3 13 3 18 0" stroke="#FFF9F2" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`,
    tang: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" fill="#FCEBF0"/><circle cx="32" cy="58" r="22" fill="#73BFA9"/><circle cx="19" cy="20" r="6" fill="#4A2E23"/><circle cx="45" cy="20" r="6" fill="#4A2E23"/><path d="M18 30c0-10 6-16 14-16s14 6 14 16v8H18v-8z" fill="#4A2E23"/><circle cx="32" cy="33" r="13" fill="#FFE2CE"/><circle cx="27" cy="32.5" r="1.9" fill="#3B2820"/><circle cx="37" cy="32.5" r="1.9" fill="#3B2820"/><path d="M29 37.5c1.6 1.5 4.4 1.5 6 0" stroke="#C43D62" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="24" cy="35.5" r="2" fill="#F6A2B7" opacity=".6"/><circle cx="40" cy="35.5" r="2" fill="#F6A2B7" opacity=".6"/></svg>`,
    he: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" fill="#E9F2FD"/><circle cx="32" cy="58" r="22" fill="#F2859F"/><path d="M17 28c0-10 7-16 15-16s15 6 15 16v7H17v-7z" fill="#362822"/><circle cx="32" cy="33" r="13" fill="#FBE0CE"/><circle cx="27" cy="32.5" r="1.8" fill="#3B2820"/><circle cx="37" cy="32.5" r="1.8" fill="#3B2820"/><path d="M28.5 38c2 1.2 5 1.2 7 0" stroke="#A65E46" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M18 18h28" stroke="#F4A261" stroke-width="4" stroke-linecap="round"/></svg>`,
  };

  const REVIEWS = [
    {
      owner: '林晚晚',
      pet: '布偶猫「小汤圆」· 2 岁',
      avatar: 'lin',
      date: '2026-12-19',
      tags: ['cat', 'shy'],
      tagLabels: [{ text: '猫家长', cls: 'cat' }, { text: '胆小宝宝', cls: 'mint' }, { text: '独立猫房', cls: '' }],
      quote: '以前带小汤圆去别家洗澡，一路听见狗叫就开始哈气。呼噜波波有真正隔音的独立猫房，小柚洗前先陪它玩了十分钟逗猫棒，回来居然主动摊肚皮！胸口毛吹得像棉花云一样顺。',
    },
    {
      owner: '陈大白',
      pet: '柯基「黄油」· 1 岁半',
      avatar: 'chen',
      date: '2026-12-16',
      tags: ['dog', 'first'],
      tagLabels: [{ text: '狗家长', cls: 'dog' }, { text: '首次到店', cls: '' }, { text: '屁股修圆', cls: 'mint' }],
      quote: '黄油是掉毛大户，我们提前选了 5 公里免费接送，专车阿姨带着消毒航空箱准时到楼下，中间还拍小视频报平安。回家时圆屁股修得超对称，家里沙发连续一周都没怎么粘浮毛！',
    },
    {
      owner: '周青青',
      pet: '橘白猫「土豆泥」· 3 岁',
      avatar: 'zhou',
      date: '2026-12-11',
      tags: ['cat', 'first'],
      tagLabels: [{ text: '猫家长', cls: 'cat' }, { text: '首次到店', cls: '' }, { text: '静音轻柔洗', cls: 'mint' }],
      quote: '土豆泥从来没在外面洗过澡，我还担心要被五花大绑。结果透过玻璃窗看全程，美容师语速特别轻，风筒声音比我家吹风机还小。价格跟网页上算的一分不差，没有推销办卡！',
    },
    {
      owner: '许航',
      pet: '比熊「糯米球」· 9 个月',
      avatar: 'xu',
      date: '2026-12-07',
      tags: ['dog', 'shy'],
      tagLabels: [{ text: '狗家长', cls: 'dog' }, { text: '胆小宝宝', cls: 'mint' }, { text: '去泪痕护理', cls: '' }],
      quote: '小狗特别怕吹风机的声音，阿糖直接把它抱在膝盖上，垫了温毛巾慢慢低档吹。顺便加购了去泪痕和护爪膏，眼周清爽好多，回家连着舔了两天都没有红，成分让人放心。',
    },
    {
      owner: '唐小满',
      pet: '银渐层「奶酪」· 4 岁',
      avatar: 'tang',
      date: '2026-12-02',
      tags: ['cat'],
      tagLabels: [{ text: '猫家长', cls: 'cat' }, { text: '顺滑开结', cls: '' }, { text: '半年老客', cls: 'mint' }],
      quote: '已经连续来呼噜波波大半年了。最喜欢他们不关铁笼子、洗完就在温暖的木窝里等家长接。奶酪每次闻到他们家蜂蜜护爪膏的味道都很安静，还送了小包猫草，细节太暖了。',
    },
    {
      owner: '何宇翔',
      pet: '赤柴「柿子」· 2 岁',
      avatar: 'he',
      date: '2026-11-26',
      tags: ['dog'],
      tagLabels: [{ text: '狗家长', cls: 'dog' }, { text: '氨基酸 SPA', cls: '' }, { text: '换毛季救星', cls: 'mint' }],
      quote: '换毛季柿子挠得厉害，洗护师检查完建议做个温和燕麦氨基酸泡泡 SPA，洗完毛根蓬松得像刚弹过的棉花，香味是淡淡的奶果味不冲鼻。线上预约选时段非常直观，不用电话来回确认。',
    },
  ];

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const state = {
    zone: 'dog',
    sizeIdx: 0,
    addons: new Set(),
    packageId: 'dog-trim',
    galleryFilter: 'all',
    reviewFilter: 'all',
    comfortTags: new Set(),
    pickup: false,
    selectedDate: '',
    selectedSlot: '',
    activeModalItem: null,
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getAddonTotal() {
    let price = 0;
    let mins = 0;
    state.addons.forEach((id) => {
      const found = ADDONS.find((a) => a.id === id);
      if (found) {
        price += found.price;
        mins += found.mins;
      }
    });
    return { price, mins };
  }

  function getCurrentSize() {
    return SIZE_TIERS[state.zone][state.sizeIdx] || SIZE_TIERS[state.zone][0];
  }

  function getCurrentPackage() {
    return PACKAGES[state.zone].find((p) => p.id === state.packageId) || PACKAGES[state.zone][0];
  }

  function generateDates() {
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const dates = [];
    const base = new Date();
    // Skip Monday (closed for sanitizing) or show next 7 open business days
    let offset = 0;
    while (dates.length < 7) {
      const d = new Date(base);
      d.setDate(base.getDate() + offset);
      offset += 1;
      if (d.getDay() === 1) continue; // Monday closed
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      dates.push({
        iso: `${yyyy}-${mm}-${dd}`,
        week: offset === 1 ? '今天' : offset === 2 ? '明天' : weekdays[d.getDay()],
        day: dd,
        month: `${d.getMonth() + 1}月`,
      });
    }
    return dates;
  }

  const AVAILABLE_DATES = generateDates();
  const BASE_SLOTS = ['09:30', '11:00', '13:30', '15:00', '16:30', '18:30'];

  function getSlotStatuses(dateIso) {
    // Deterministic lively availability based on selected date string
    const seed = dateIso.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return BASE_SLOTS.map((time, idx) => {
      const n = (seed + idx * 7) % 10;
      if (n === 2) return { time, status: 'full', label: '已满' };
      if (n === 0 || n === 5 || n === 8) return { time, status: 'tight', label: '紧张' };
      return { time, status: 'open', label: '可约' };
    });
  }

  /* ------------------------------------------------------------------------
     Render Packages & Estimator
     ------------------------------------------------------------------------ */
  function renderEstimatorMeta() {
    const label = $('#sizeSliderLabel');
    const badge = $('#sizeSliderBadge');
    const ticks = $('#sizeSliderTicks');
    const slider = $('#sizeSlider');
    const tiers = SIZE_TIERS[state.zone];

    label.textContent = state.zone === 'dog' ? '狗狗体重档位' : '猫咪毛长 / 体型';
    badge.textContent = tiers[state.sizeIdx].label;
    slider.value = String(state.sizeIdx);
    ticks.innerHTML = tiers.map((t) => `<span>${t.short}</span>`).join('');

    $('#addonSummaryBadge').textContent = `已选 ${state.addons.size} 项`;
    $$('#addonGrid .addon-chip').forEach((btn) => {
      btn.setAttribute('aria-pressed', state.addons.has(btn.dataset.addon) ? 'true' : 'false');
    });
  }

  function renderPackages() {
    const grid = $('#packagesGrid');
    const size = getCurrentSize();
    const addonSum = getAddonTotal();
    const list = PACKAGES[state.zone];

    grid.innerHTML = list.map((pkg) => {
      const total = pkg.basePrice + size.delta + addonSum.price;
      const mins = pkg.baseMins + size.mins + addonSum.mins;
      const noteParts = [`基础 ¥${pkg.basePrice}`];
      if (size.delta > 0) noteParts.push(`体型/毛长 +¥${size.delta}`);
      if (addonSum.price > 0) noteParts.push(`加购 +¥${addonSum.price}`);

      return `
        <article class="package-card ${pkg.theme}">
          ${pkg.badge ? `<span class="package-ribbon">${pkg.badge}</span>` : ''}
          <div class="package-head">
            <span class="clay-icon ${pkg.iconColor}" aria-hidden="true">
              <svg><use href="#${pkg.icon}"></use></svg>
            </span>
            <div>
              <h3 class="package-name">${pkg.name}</h3>
              <p class="package-tagline">${pkg.tagline}</p>
            </div>
          </div>

          <div class="package-price-well">
            <div class="price-figure">
              <span class="price-currency">¥</span>
              <span class="price-number">${total}</span>
            </div>
            <span class="price-duration">
              <svg aria-hidden="true"><use href="#ic-clock"></use></svg>
              约 ${mins} 分钟
            </span>
          </div>

          <p class="price-note">${noteParts.join(' · ')}</p>

          <ul class="package-features">
            ${pkg.features.map((f) => `
              <li class="package-feature">
                <span class="check-dot" aria-hidden="true"><svg><use href="#ic-check"></use></svg></span>
                <span>${f}</span>
              </li>
            `).join('')}
          </ul>

          <div class="package-footer">
            <button class="btn ${pkg.btnClass} btn-block" type="button" data-select-pkg="${pkg.id}">
              选此套餐去预约
              <svg aria-hidden="true"><use href="#ic-arrow-right"></use></svg>
            </button>
          </div>
        </article>
      `;
    }).join('');

    $$('[data-select-pkg]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.packageId = btn.dataset.selectPkg;
        syncBookingControls();
        renderSummary();
        $('#bookingReceipt').hidden = true;
        $('#bookingLayout').style.display = '';
        $('#booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
        const chosen = getCurrentPackage();
        showToast(`已带入「${chosen.name}」至预约台`);
      });
    });
  }

  function setZone(newZone, { resetPackage = true } = {}) {
    state.zone = newZone;
    if (resetPackage) {
      state.packageId = newZone === 'dog' ? 'dog-trim' : 'cat-detangle';
    }
    $('#tabDog').setAttribute('aria-selected', newZone === 'dog' ? 'true' : 'false');
    $('#tabCat').setAttribute('aria-selected', newZone === 'cat' ? 'true' : 'false');
    renderEstimatorMeta();
    renderPackages();
    syncBookingControls();
    renderSummary();
  }

  /* ------------------------------------------------------------------------
     Render Gallery & Modal
     ------------------------------------------------------------------------ */
  function renderGallery() {
    const grid = $('#galleryGrid');
    const cardsHtml = GALLERY_ITEMS.map((item) => {
      const hidden = state.galleryFilter !== 'all' && !item.categories.includes(state.galleryFilter);
      return `
        <button class="gallery-card ${item.frameClass}${hidden ? ' is-hidden' : ''}" type="button" data-gallery-id="${item.id}" aria-label="查看${item.name}（${item.breed}）造型详情">
          <div class="gallery-img-frame">
            <img src="${item.image}" alt="${escapeHtml(item.alt)}" loading="lazy">
            <span class="gallery-floating-tag">${item.badge}</span>
            <span class="gallery-zoom-hint" aria-hidden="true">
              <svg><use href="#ic-zoom"></use></svg>
            </span>
          </div>
          <div class="gallery-meta">
            <div>
              <div class="gallery-pet-name">${item.name}</div>
              <div class="gallery-breed">${item.breed}</div>
            </div>
            <span class="gallery-duration-pill">${item.duration}</span>
          </div>
        </button>
      `;
    }).join('');

    const inviteCard = `
      <div class="gallery-invite-card">
        <span class="clay-icon pink" aria-hidden="true"><svg><use href="#ic-heart"></use></svg></span>
        <h3>下一位主角，<br>就是你家小可爱</h3>
        <p>每次到店我们都会记录柔光留念照，带回家贴冰箱也超可爱。</p>
        <a class="btn btn-primary btn-sm" href="#booking">预约今日席位</a>
      </div>
    `;

    grid.innerHTML = cardsHtml + inviteCard;

    $$('[data-gallery-id]', grid).forEach((card) => {
      card.addEventListener('click', () => {
        const item = GALLERY_ITEMS.find((g) => g.id === card.dataset.galleryId);
        if (item) openGalleryModal(item);
      });
    });

    // Update counts
    $('#countAll').textContent = String(GALLERY_ITEMS.length);
    $('#countDog').textContent = String(GALLERY_ITEMS.filter((i) => i.categories.includes('dog')).length);
    $('#countCat').textContent = String(GALLERY_ITEMS.filter((i) => i.categories.includes('cat')).length);
    $('#countCreative').textContent = String(GALLERY_ITEMS.filter((i) => i.categories.includes('creative')).length);
  }

  function getVisibleGalleryItems() {
    if (state.galleryFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((i) => i.categories.includes(state.galleryFilter));
  }

  function renderGalleryModalContent(item) {
    state.activeModalItem = item;
    const list = getVisibleGalleryItems();
    const idx = list.findIndex((i) => i.id === item.id);

    const photoCard = $('#modalPhotoCard');
    photoCard.style.background = item.zone === 'cat' ? 'var(--bg-lavender-soft)' : 'var(--bg-berry-soft)';
    photoCard.innerHTML = `<img id="modalPetImg" src="${item.image}" alt="${escapeHtml(item.alt)}">`;

    const chip = $('#modalZoneChip');
    chip.className = `zone-chip ${item.zone}`;
    chip.textContent = item.badge;

    $('#modalPetTitle').textContent = `${item.name} · ${item.breed}`;
    $('#modalMetaRow').innerHTML = `
      <span class="modal-meta-chip">耗时：${item.duration}</span>
      <span class="modal-meta-chip">洗护师：${item.stylist}</span>
    `;
    $('#modalStylistNote').textContent = item.note;
    $('#modalShampooList').innerHTML = item.shampoos.map((s) => `<span class="shampoo-chip">${s}</span>`).join('');

    const total = list.length;
    $('#modalCounter').textContent = `${idx >= 0 ? idx + 1 : 1} / ${total}`;
    $('#modalPrevBtn').disabled = total <= 1;
    $('#modalNextBtn').disabled = total <= 1;
  }

  function stepGalleryModal(dir) {
    if (!state.activeModalItem) return;
    const list = getVisibleGalleryItems();
    if (list.length <= 1) return;
    const idx = list.findIndex((i) => i.id === state.activeModalItem.id);
    const nextIdx = (idx + dir + list.length) % list.length;
    renderGalleryModalContent(list[nextIdx]);
  }

  function openGalleryModal(item) {
    const backdrop = $('#galleryModalBackdrop');
    renderGalleryModalContent(item);
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#closeGalleryModal').focus();
  }

  function closeGalleryModal() {
    const backdrop = $('#galleryModalBackdrop');
    if (!backdrop.classList.contains('open')) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    $('#modalPhotoCard').innerHTML = '';
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     Render Reviews
     ------------------------------------------------------------------------ */
  function renderReviews() {
    const grid = $('#reviewsGrid');
    const starsSvg = new Array(5).fill('<svg aria-hidden="true"><use href="#ic-star"></use></svg>').join('');
    grid.innerHTML = REVIEWS.map((r) => {
      const hidden = state.reviewFilter !== 'all' && !r.tags.includes(state.reviewFilter);
      return `
        <article class="review-card${hidden ? ' is-hidden' : ''}">
          <div class="review-top">
            <div class="review-avatar" aria-hidden="true">${OWNER_AVATARS[r.avatar]}</div>
            <div>
              <div class="review-owner">${r.owner}</div>
              <div class="review-pet-info">${r.pet}</div>
            </div>
          </div>
          <div class="review-stars-mini">
            <span class="stars-inline" aria-label="5 星好评">${starsSvg}</span>
            <span class="review-date">${r.date}</span>
          </div>
          <p class="review-quote">“${r.quote}”</p>
          <div class="review-tags">
            ${r.tagLabels.map((t) => `<span class="review-tag ${t.cls}">${t.text}</span>`).join('')}
          </div>
        </article>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Booking Desk Controls & Live Summary
     ------------------------------------------------------------------------ */
  function renderBookingDates() {
    const grid = $('#dateGrid');
    if (!state.selectedDate) {
      state.selectedDate = AVAILABLE_DATES[0].iso;
    }
    grid.innerHTML = AVAILABLE_DATES.map((d) => `
      <button class="date-tile" type="button" data-date="${d.iso}" aria-pressed="${state.selectedDate === d.iso}">
        <span class="d-week">${d.week}</span>
        <span class="d-day">${d.day}</span>
        <span class="d-month">${d.month}</span>
      </button>
    `).join('');

    $$('.date-tile', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedDate = btn.dataset.date;
        state.selectedSlot = '';
        renderBookingDates();
        renderBookingSlots();
        renderSummary();
        clearFieldError('errDate');
      });
    });
  }

  function renderBookingSlots() {
    const grid = $('#slotGrid');
    const statuses = getSlotStatuses(state.selectedDate);
    // Pick first open slot automatically if none selected
    if (!state.selectedSlot || statuses.find((s) => s.time === state.selectedSlot)?.status === 'full') {
      const firstOpen = statuses.find((s) => s.status !== 'full');
      state.selectedSlot = firstOpen ? firstOpen.time : '';
    }
    grid.innerHTML = statuses.map((s) => `
      <button class="slot-btn" type="button" data-slot="${s.time}" aria-pressed="${state.selectedSlot === s.time}" ${s.status === 'full' ? 'disabled' : ''}>
        <span class="slot-time">${s.time}</span>
        <span class="slot-status ${s.status}">${s.label}</span>
      </button>
    `).join('');

    $$('.slot-btn:not(:disabled)', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedSlot = btn.dataset.slot;
        renderBookingSlots();
        renderSummary();
        clearFieldError('errSlot');
      });
    });
  }

  function syncBookingControls() {
    // Mini zone buttons
    $$('[data-form-zone]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.formZone === state.zone ? 'true' : 'false');
    });

    // Package select options
    const pkgSelect = $('#bookingPackage');
    const pkgs = PACKAGES[state.zone];
    pkgSelect.innerHTML = pkgs.map((p) => `<option value="${p.id}">${p.name}（基础 ¥${p.basePrice}）</option>`).join('');
    if (!pkgs.find((p) => p.id === state.packageId)) {
      state.packageId = pkgs[0].id;
    }
    pkgSelect.value = state.packageId;

    // Size select options
    const sizeSelect = $('#bookingSize');
    $('#bookingSizeLabel').textContent = state.zone === 'dog' ? '狗狗体重档位' : '猫咪毛长 / 体型';
    sizeSelect.innerHTML = SIZE_TIERS[state.zone].map((t, i) =>
      `<option value="${i}">${t.label}${t.delta ? `（+¥${t.delta}）` : '（标准）'}</option>`
    ).join('');
    sizeSelect.value = String(state.sizeIdx);

    // Booking addon chips
    const wrap = $('#bookingAddonsWrap');
    wrap.innerHTML = ADDONS.map((a) => `
      <button class="soft-chip-btn" type="button" data-form-addon="${a.id}" aria-pressed="${state.addons.has(a.id) ? 'true' : 'false'}">
        ${a.name} +¥${a.price}
      </button>
    `).join('');
    $$('[data-form-addon]', wrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.formAddon;
        if (state.addons.has(id)) state.addons.delete(id);
        else state.addons.add(id);
        renderEstimatorMeta();
        renderPackages();
        syncBookingControls();
        renderSummary();
      });
    });

    // Auto hint cat room comfort tag visually when switching to cat
    const catRoomBtn = $('[data-comfort="需单独猫房"]');
    if (catRoomBtn && state.zone === 'cat' && !state.comfortTags.has('需单独猫房')) {
      // Gentle default only if user hasn't explicitly toggled? Better leave explicit or pre-check on cat toggle!
    }
  }

  function renderSummary() {
    const pkg = getCurrentPackage();
    const size = getCurrentSize();
    const addonSum = getAddonTotal();
    const total = pkg.basePrice + size.delta + addonSum.price;
    const mins = pkg.baseMins + size.mins + addonSum.mins;

    const zoneChip = $('#summaryZoneChip');
    zoneChip.className = `zone-chip ${state.zone}`;
    zoneChip.textContent = state.zone === 'dog' ? '狗狗专区' : '猫咪专区';

    const rows = [
      { k: pkg.name, v: `¥${pkg.basePrice}` },
      { k: size.short, v: size.delta ? `+¥${size.delta}` : '标准含' },
    ];

    state.addons.forEach((id) => {
      const a = ADDONS.find((x) => x.id === id);
      if (a) rows.push({ k: a.name, v: `+¥${a.price}` });
    });

    if (state.pickup) {
      rows.push({ k: '5km 专车接送', v: '免费', free: true });
    }

    if (state.selectedDate || state.selectedSlot) {
      rows.push({ k: '预约时间', v: `${state.selectedDate || '未选'} ${state.selectedSlot || ''}`.trim() });
    }

    $('#summaryList').innerHTML = rows.map((r) => `
      <div class="summary-row">
        <span class="k">${escapeHtml(r.k)}</span>
        <span class="v${r.free ? ' free' : ''}">${escapeHtml(r.v)}</span>
      </div>
    `).join('');

    const tagsEl = $('#summaryTagsPreview');
    tagsEl.innerHTML = Array.from(state.comfortTags).map((t) => `<span class="review-tag mint">${escapeHtml(t)}</span>`).join('');

    $('#summaryDurationText').textContent = `预计耗时约 ${mins} 分钟`;
    $('#summaryTotalPrice').textContent = `¥${total}`;
  }

  /* ------------------------------------------------------------------------
     Validation & LocalStorage Bookings
     ------------------------------------------------------------------------ */
  function setFieldError(inputId, errId, msg) {
    const input = inputId ? $(`#${inputId}`) : null;
    const err = $(`#${errId}`);
    if (input) input.classList.add('is-invalid');
    if (err) err.textContent = msg;
  }

  function clearFieldError(errId, inputId) {
    const err = $(`#${errId}`);
    if (err) err.textContent = '';
    if (inputId) {
      const input = $(`#${inputId}`);
      if (input) input.classList.remove('is-invalid');
    }
  }

  function loadBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Storage unavailable (private mode edge case)
    }
    updateBookingCountBadge(list.length);
  }

  function updateBookingCountBadge(count) {
    const badge = $('#bookingCountBadge');
    badge.textContent = String(count);
    badge.classList.toggle('empty', count === 0);
  }

  function generateBookingCode() {
    const d = new Date();
    const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `PP-${ymd}-${rand}`;
  }

  function handleBookingSubmit(e) {
    e.preventDefault();

    const petName = $('#petName').value.trim();
    const petBreed = $('#petBreed').value.trim();
    const ownerName = $('#ownerName').value.trim();
    const ownerPhone = $('#ownerPhone').value.trim();
    const pickupAddress = $('#pickupAddress').value.trim();
    const note = $('#bookingNote').value.trim();

    ['errPetName', 'errPetBreed', 'errOwnerName', 'errOwnerPhone', 'errPickupAddress', 'errDate', 'errSlot'].forEach((id) => {
      $(`#${id}`).textContent = '';
    });
    ['petName', 'petBreed', 'ownerName', 'ownerPhone', 'pickupAddress'].forEach((id) => {
      $(`#${id}`).classList.remove('is-invalid');
    });

    const errors = [];
    if (!petName) {
      setFieldError('petName', 'errPetName', '请填写宝贝的昵称哦');
      errors.push('petName');
    }
    if (!petBreed) {
      setFieldError('petBreed', 'errPetBreed', '请填写品种或体型，方便我们准备工具');
      errors.push('petBreed');
    }
    if (!ownerName) {
      setFieldError('ownerName', 'errOwnerName', '请填写家长称呼');
      errors.push('ownerName');
    }
    if (!/^1\d{10}$/.test(ownerPhone.replace(/\s|-/g, ''))) {
      setFieldError('ownerPhone', 'errOwnerPhone', '请输入正确的 11 位手机号码');
      errors.push('ownerPhone');
    }
    if (state.pickup && !pickupAddress) {
      setFieldError('pickupAddress', 'errPickupAddress', '已开启免费接送，请填写 5 公里内地址');
      errors.push('pickupAddress');
    }
    if (!state.selectedDate) {
      setFieldError('', 'errDate', '请选择预约日期');
      errors.push('date');
    }
    if (!state.selectedSlot) {
      setFieldError('', 'errSlot', '请选择一个可约时段');
      errors.push('slot');
    }

    const banner = $('#formErrorBanner');
    if (errors.length > 0) {
      banner.hidden = false;
      banner.textContent = `还有 ${errors.length} 项信息需要补充，请查看表单红字提示后再提交。`;
      const firstInput = $(`#${errors[0]}`);
      if (firstInput) firstInput.focus();
      return;
    }
    banner.hidden = true;

    const pkg = getCurrentPackage();
    const size = getCurrentSize();
    const addonSum = getAddonTotal();
    const addonNames = Array.from(state.addons)
      .map((id) => ADDONS.find((a) => a.id === id)?.name)
      .filter(Boolean);

    const record = {
      code: generateBookingCode(),
      createdAt: new Date().toLocaleString('zh-CN', { hour12: false }),
      zone: state.zone,
      zoneLabel: state.zone === 'dog' ? '狗狗专区' : '猫咪专区',
      petName,
      petBreed,
      ownerName,
      ownerPhone: ownerPhone.replace(/\s|-/g, ''),
      packageName: pkg.name,
      sizeLabel: size.label,
      addons: addonNames,
      comfortTags: Array.from(state.comfortTags),
      pickup: state.pickup,
      pickupAddress: state.pickup ? pickupAddress : '',
      date: state.selectedDate,
      slot: state.selectedSlot,
      totalPrice: pkg.basePrice + size.delta + addonSum.price,
      durationMins: pkg.baseMins + size.mins + addonSum.mins,
      note,
    };

    const existing = loadBookings();
    existing.unshift(record);
    saveBookings(existing);

    renderReceipt(record);
    renderDrawerBookings();
    showToast(`预约成功！编号 ${record.code}`);
  }

  function renderReceipt(rec) {
    $('#receiptCode').textContent = rec.code;
    const rows = [
      ['宝贝信息', `${rec.petName}（${rec.petBreed} · ${rec.zoneLabel}）`],
      ['预约套餐', `${rec.packageName} · ${rec.sizeLabel}`],
      ['护理加购', rec.addons.length ? rec.addons.join('、') : '无'],
      ['到店时间', `${rec.date} ${rec.slot}（预计约 ${rec.durationMins} 分钟）`],
      ['安抚标签', rec.comfortTags.length ? rec.comfortTags.join('、') : '无特殊备注'],
      ['接送服务', rec.pickup ? `免费上门接送 · ${rec.pickupAddress}` : '家长自行到店'],
      ['联系电话', `${rec.ownerName} · ${rec.ownerPhone}`],
      ['预估总价', `¥${rec.totalPrice}（到店满意后结账）`],
    ];
    $('#receiptDetails').innerHTML = rows.map(([k, v]) => `
      <div class="summary-row">
        <span class="k">${escapeHtml(k)}</span>
        <span class="v">${escapeHtml(v)}</span>
      </div>
    `).join('');

    $('#bookingLayout').style.display = 'none';
    const receipt = $('#bookingReceipt');
    receipt.hidden = false;
    receipt.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* ------------------------------------------------------------------------
     My Bookings Slide-Over Drawer
     ------------------------------------------------------------------------ */
  function renderDrawerBookings() {
    const list = loadBookings();
    updateBookingCountBadge(list.length);
    const body = $('#drawerBookingsList');

    if (list.length === 0) {
      body.innerHTML = `
        <div class="drawer-empty">
          <span class="clay-icon lavender" aria-hidden="true"><svg><use href="#ic-calendar"></use></svg></span>
          <h3 style="font-family:var(--font-display);font-size:18px;font-weight:800">还没有预约记录哦</h3>
          <p style="font-size:14px;color:var(--ink-secondary)">填好预约台后，凭证会自动保存在这里，方便随时查看或取消。</p>
          <a class="btn btn-primary btn-sm" href="#booking" id="drawerGoBookBtn">去预约洗护</a>
        </div>
      `;
      const goBtn = $('#drawerGoBookBtn');
      if (goBtn) goBtn.addEventListener('click', closeDrawer);
      return;
    }

    body.innerHTML = list.map((rec) => `
      <article class="saved-booking-card">
        <div class="saved-booking-top">
          <span class="saved-code">${escapeHtml(rec.code)}</span>
          <span class="saved-price">¥${rec.totalPrice}</span>
        </div>
        <div class="saved-info">
          <strong>${escapeHtml(rec.petName)}</strong> · ${escapeHtml(rec.petBreed)}（${escapeHtml(rec.zoneLabel)}）<br>
          套餐：${escapeHtml(rec.packageName)}${rec.addons.length ? ` + ${escapeHtml(rec.addons.join('、'))}` : ''}<br>
          时间：${escapeHtml(rec.date)} ${escapeHtml(rec.slot)}<br>
          ${rec.pickup ? `接送：免费上门 · ${escapeHtml(rec.pickupAddress)}<br>` : ''}
          ${rec.comfortTags.length ? `安抚：${escapeHtml(rec.comfortTags.join('、'))}` : ''}
        </div>
        <div class="saved-actions">
          <button class="btn-cancel-booking" type="button" data-cancel-code="${escapeHtml(rec.code)}">取消预约</button>
        </div>
      </article>
    `).join('');

    $$('[data-cancel-code]', body).forEach((btn) => {
      let armed = false;
      btn.addEventListener('click', () => {
        if (!armed) {
          armed = true;
          btn.textContent = '再点一次确认取消';
          setTimeout(() => {
            if (btn.isConnected) {
              armed = false;
              btn.textContent = '取消预约';
            }
          }, 3000);
          return;
        }
        const code = btn.dataset.cancelCode;
        const next = loadBookings().filter((b) => b.code !== code);
        saveBookings(next);
        renderDrawerBookings();
        showToast(`已取消预约 ${code}`);
      });
    });
  }

  function openDrawer() {
    renderDrawerBookings();
    $('#drawerBackdrop').classList.add('open');
    $('#bookingsDrawer').classList.add('open');
    $('#bookingsDrawer').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#closeBookingsDrawer').focus();
  }

  function closeDrawer() {
    $('#drawerBackdrop').classList.remove('open');
    $('#bookingsDrawer').classList.remove('open');
    $('#bookingsDrawer').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     Mobile Nav Drawer
     ------------------------------------------------------------------------ */
  function openMobileMenu() {
    $('#mobileNavBackdrop').classList.add('open');
    $('#mobileNavPanel').classList.add('open');
    $('#mobileNavPanel').setAttribute('aria-hidden', 'false');
    $('#openMobileMenu').setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    $('#mobileNavBackdrop').classList.remove('open');
    $('#mobileNavPanel').classList.remove('open');
    $('#mobileNavPanel').setAttribute('aria-hidden', 'true');
    $('#openMobileMenu').setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     Scroll Spy, Sticky Header & Reveal
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    const header = $('#siteHeader');
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveals = $$('.reveal');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      reveals.forEach((el) => io.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     Init & Event Bindings
     ------------------------------------------------------------------------ */
  function init() {
    // Initial render
    renderEstimatorMeta();
    renderPackages();
    renderGallery();
    renderReviews();
    renderBookingDates();
    renderBookingSlots();
    syncBookingControls();
    renderSummary();
    updateBookingCountBadge(loadBookings().length);
    initScrollEffects();

    // Zone Tabs
    $('#tabDog').addEventListener('click', () => setZone('dog'));
    $('#tabCat').addEventListener('click', () => setZone('cat'));

    // Hero quick button -> Cat zone
    $('#heroQuickCatBtn').addEventListener('click', () => {
      setZone('cat');
      $('#packages').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Footer zone shortcuts
    $$('[data-footer-zone]').forEach((link) => {
      link.addEventListener('click', () => {
        setZone(link.dataset.footerZone);
      });
    });

    // Size Slider
    $('#sizeSlider').addEventListener('input', (e) => {
      state.sizeIdx = Number(e.target.value);
      renderEstimatorMeta();
      renderPackages();
      syncBookingControls();
      renderSummary();
    });

    // Top Add-on chips
    $$('#addonGrid .addon-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.addon;
        if (state.addons.has(id)) state.addons.delete(id);
        else state.addons.add(id);
        renderEstimatorMeta();
        renderPackages();
        syncBookingControls();
        renderSummary();
      });
    });

    // Gallery filters
    $$('[data-gallery-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.galleryFilter = btn.dataset.galleryFilter;
        $$('[data-gallery-filter]').forEach((b) => {
          b.setAttribute('aria-pressed', b.dataset.galleryFilter === state.galleryFilter ? 'true' : 'false');
        });
        renderGallery();
      });
    });

    // Gallery Modal controls
    $('#closeGalleryModal').addEventListener('click', closeGalleryModal);
    $('#modalPrevBtn').addEventListener('click', () => stepGalleryModal(-1));
    $('#modalNextBtn').addEventListener('click', () => stepGalleryModal(1));
    $('#galleryModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'galleryModalBackdrop') closeGalleryModal();
    });
    $('#bookSameStyleBtn').addEventListener('click', () => {
      const item = state.activeModalItem;
      closeGalleryModal();
      if (!item) return;
      state.zone = item.zone;
      state.packageId = item.packageId;
      setZone(item.zone, { resetPackage: false });
      $('#bookingNote').value = `希望预约「${item.name}（${item.breed}）」同款造型`;
      $('#bookingReceipt').hidden = true;
      $('#bookingLayout').style.display = '';
      $('#booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast(`已填入「${item.name}」同款造型备注`);
    });

    // Review filters
    $$('[data-review-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.reviewFilter = btn.dataset.reviewFilter;
        $$('[data-review-filter]').forEach((b) => {
          b.setAttribute('aria-pressed', b.dataset.reviewFilter === state.reviewFilter ? 'true' : 'false');
        });
        renderReviews();
      });
    });

    // Booking form mini zone toggle
    $$('[data-form-zone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const z = btn.dataset.formZone;
        if (z === 'cat') {
          state.comfortTags.add('需单独猫房');
          const tagBtn = $('[data-comfort="需单独猫房"]');
          if (tagBtn) tagBtn.setAttribute('aria-pressed', 'true');
        }
        setZone(z);
      });
    });

    $('#bookingPackage').addEventListener('change', (e) => {
      state.packageId = e.target.value;
      renderSummary();
    });

    $('#bookingSize').addEventListener('change', (e) => {
      state.sizeIdx = Number(e.target.value);
      renderEstimatorMeta();
      renderPackages();
      renderSummary();
    });

    // Comfort tag chips
    $$('[data-comfort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tag = btn.dataset.comfort;
        if (state.comfortTags.has(tag)) state.comfortTags.delete(tag);
        else state.comfortTags.add(tag);
        btn.setAttribute('aria-pressed', state.comfortTags.has(tag) ? 'true' : 'false');
        renderSummary();
      });
    });

    // Pickup toggle
    $('#pickupSwitch').addEventListener('click', () => {
      state.pickup = !state.pickup;
      $('#pickupSwitch').setAttribute('aria-checked', state.pickup ? 'true' : 'false');
      $('#pickupAddressWrap').hidden = !state.pickup;
      if (!state.pickup) clearFieldError('errPickupAddress', 'pickupAddress');
      renderSummary();
    });

    // Inline clear on typing
    [['petName', 'errPetName'], ['petBreed', 'errPetBreed'], ['ownerName', 'errOwnerName'], ['ownerPhone', 'errOwnerPhone'], ['pickupAddress', 'errPickupAddress']].forEach(([inp, err]) => {
      $(`#${inp}`).addEventListener('input', () => clearFieldError(err, inp));
    });

    // Booking submit
    $('#bookingForm').addEventListener('submit', handleBookingSubmit);

    // Receipt actions
    $('#copyCodeBtn').addEventListener('click', async () => {
      const code = $('#receiptCode').textContent.trim();
      try {
        await navigator.clipboard.writeText(code);
        showToast(`已复制编号 ${code}`);
      } catch {
        showToast(`预约编号：${code}`);
      }
    });
    $('#receiptViewDrawerBtn').addEventListener('click', openDrawer);
    $('#receiptNewBookingBtn').addEventListener('click', () => {
      $('#bookingReceipt').hidden = true;
      $('#bookingLayout').style.display = '';
      $('#bookingForm').reset();
      state.comfortTags.clear();
      state.pickup = false;
      $('#pickupSwitch').setAttribute('aria-checked', 'false');
      $('#pickupAddressWrap').hidden = true;
      $$('[data-comfort]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      syncBookingControls();
      renderBookingDates();
      renderBookingSlots();
      renderSummary();
      $('#petName').focus();
    });

    // Drawer open/close
    $('#openBookingsDrawer').addEventListener('click', openDrawer);
    $('#closeBookingsDrawer').addEventListener('click', closeDrawer);
    $('#drawerBackdrop').addEventListener('click', closeDrawer);

    // Mobile menu
    $('#openMobileMenu').addEventListener('click', openMobileMenu);
    $('#closeMobileMenu').addEventListener('click', closeMobileMenu);
    $('#mobileNavBackdrop').addEventListener('click', closeMobileMenu);
    $$('.mobile-nav-link, #mobileBookNow').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
    $('#mobileOpenBookings').addEventListener('click', () => {
      closeMobileMenu();
      openDrawer();
    });

    // Back to top
    $('#backToTopBtn').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Global keyboard handler (ESC close + Arrow keys inside gallery modal)
    document.addEventListener('keydown', (e) => {
      const modalOpen = $('#galleryModalBackdrop').classList.contains('open');
      if (modalOpen && e.key === 'ArrowLeft') {
        e.preventDefault();
        stepGalleryModal(-1);
      } else if (modalOpen && e.key === 'ArrowRight') {
        e.preventDefault();
        stepGalleryModal(1);
      } else if (e.key === 'Escape') {
        closeGalleryModal();
        closeDrawer();
        closeMobileMenu();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
