/* ==========================================================================
   团团云澡屋 (TuanTuan Cloud Spa) — Interactive Front-End Logic
   Zero dependencies, localStorage persistence, full A11y & validation.
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'tuantuan_bookings_v1';

  /* ---------- Pricing & Service Data (Single Source of Truth) ---------- */
  const SIZE_LABELS = {
    dog: {
      small: { name: '小型', hint: '< 8 kg' },
      medium: { name: '中型', hint: '8 – 20 kg' },
      large: { name: '大型', hint: '> 20 kg' }
    },
    cat: {
      small: { name: '小型', hint: '短毛 < 4 kg' },
      medium: { name: '中型', hint: '长毛 4–6.5 kg' },
      large: { name: '大型', hint: '大体型 > 6.5 kg' }
    }
  };

  const PACKAGES = [
    {
      id: 'bubble',
      name: '云朵泡泡浴',
      tagline: '日常清爽基础洗护',
      badgeColor: 'mint',
      featured: false,
      iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="14" r="4.5"/><circle cx="16.5" cy="8.5" r="2.8"/><circle cx="16.5" cy="17" r="1.8"/></svg>',
      prices: {
        dog: { small: 98, medium: 148, large: 218 },
        cat: { small: 138, medium: 168, large: 208 }
      },
      duration: {
        dog: { small: 60, medium: 80, large: 110 },
        cat: { small: 75, medium: 95, large: 115 }
      },
      features: [
        '低敏植萃浴露双重轻揉洁净',
        '40°C 恒温静音手吹至根部蓬松',
        '温和耳道清洁与眼周泪痕轻擦',
        '指甲圆润修磨 + 脚底杂毛修剪',
        '洗后柔光香雾与健康皮肤检查'
      ]
    },
    {
      id: 'marshmallow',
      name: '招牌棉花糖SPA',
      tagline: '蓬松护毛 + 精致修剪',
      badgeColor: 'coral',
      featured: true,
      ribbonText: '人气推荐',
      iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 17.5h11a4 4 0 0 0 .8-7.9A5.2 5.2 0 0 0 8.1 8a3.8 3.8 0 0 0-1.6 9.5z"/><path d="M12 11.5v3.5M10.2 13.2h3.6"/></svg>',
      prices: {
        dog: { small: 168, medium: 228, large: 318 },
        cat: { small: 198, medium: 238, large: 288 }
      },
      duration: {
        dog: { small: 100, medium: 125, large: 160 },
        cat: { small: 100, medium: 120, large: 145 }
      },
      features: [
        '含「云朵泡泡浴」全部基础项目',
        '微米牛奶泡泡浴 SPA 深层柔顺毛鳞',
        '全身精细造型修剪 / 长毛开结梳护',
        '草本护毛素热敷包裹 + 轻柔按摩',
        '肉球修护润膏滋养与拍立得留念照'
      ]
    },
    {
      id: 'star',
      name: '全能星宠高定',
      tagline: '深度焕新 · 敏感肌优选',
      badgeColor: 'butter',
      featured: false,
      iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.9 6.6 19.8l1-6.1-4.4-4.3 6.1-.9L12 3z"/></svg>',
      prices: {
        dog: { small: 248, medium: 328, large: 428 },
        cat: { small: 278, medium: 328, large: 388 }
      },
      duration: {
        dog: { small: 130, medium: 155, large: 190 },
        cat: { small: 125, medium: 145, large: 170 }
      },
      features: [
        '含「招牌棉花糖SPA」全部护理项目',
        '深海矿物泥 / 燕麦舒缓双效肌底护理',
        '全口温和护龈洁牙 + 清新口气护理',
        '除毛去底绒 / 资深造型师定制脸型',
        '赠送小领巾配饰与 14 天局部免费修边'
      ]
    }
  ];

  const ADDONS = [
    { id: 'milk-spa', name: '云朵奶泡SPA', price: 38, mins: 15 },
    { id: 'paw-balm', name: '肉球修护润膏', price: 25, mins: 10 },
    { id: 'ear-eye', name: '草本洁耳护眼', price: 28, mins: 10 },
    { id: 'face-trim', name: '精致圆脸修剪', price: 48, mins: 20 },
    { id: 'deshed', name: '除毛去底绒', price: 58, mins: 25 },
    { id: 'teeth', name: '温和刷牙护理', price: 35, mins: 10 }
  ];

  const BREED_CHIPS = {
    dog: ['比熊', '泰迪', '柯基', '柴犬', '萨摩耶', '金毛'],
    cat: ['布偶猫', '英短', '美短', '暹罗猫', '缅因猫', '金渐层']
  };

  /* ---------- Gallery Portfolio Items (6 Distinct Real Photos) ---------- */
  const GALLERY_ITEMS = [
    {
      id: 'bichon-mianhua',
      name: '棉花',
      breed: '比熊',
      category: 'teddy-bichon',
      pillClass: '',
      image: 'assets/gallery-bichon.jpg',
      alt: '刚做完圆润云朵造型、歪着头开心微笑的白色比熊棉花（侧面视角）',
      service: '上方对比案例 · 棉花糖SPA',
      packageId: 'marshmallow',
      petType: 'dog',
      petSize: 'small',
      duration: '110 分钟',
      groomer: '林奈奈',
      note: '圆蓬棉花糖头 + 大圆耳精修，侧面看也像一团刚揉好的白面团。',
      story: '棉花这次重点解决了耳周发黄和嘴边毛发凌乱的问题，先用亮白氨基酸泡泡轻轻乳化两遍，再全程低风速拉直卷毛。修出圆弧脸型和蓬松圆耳后，连走路都像一朵会蹦跶的云。',
      tags: ['上方对比案例', '云朵圆头', '微米奶泡']
    },
    {
      id: 'teddy-buding',
      name: '布丁',
      breed: '奶油贵宾',
      category: 'teddy-bichon',
      pillClass: '',
      image: 'assets/gallery-teddy.jpg',
      alt: '逆光下卷毛洁白蓬松、轮廓柔和立体的奶油贵宾犬布丁',
      service: '全能星宠高定',
      packageId: 'star',
      petType: 'dog',
      petSize: 'small',
      duration: '125 分钟',
      groomer: '林奈奈',
      note: '奶油白蓬松卷毛护理，头顶与垂耳线条柔和立体，阳光下像发着光。',
      story: '布丁第一次来还有点黏人，我们让家长在玻璃窗外陪了一会儿就完全放松啦。使用燕麦舒缓护理液保持卷毛弹性与光泽，细修耳毛与四肢轮廓，摸起来像刚晒过的羊毛毯。',
      tags: ['奶油贵宾护理', '燕麦舒缓', '新手友好']
    },
    {
      id: 'corgi-niangao',
      name: '年糕',
      breed: '威尔士柯基',
      category: 'corgi-shiba',
      pillClass: 'butter',
      image: 'assets/gallery-corgi.jpg',
      alt: '竖着大耳朵、乖巧坐着直视镜头的威尔士柯基犬年糕',
      service: '云朵泡泡浴',
      packageId: 'bubble',
      petType: 'dog',
      petSize: 'medium',
      duration: '90 分钟',
      groomer: '周阿满',
      note: '双层被毛深层去浮毛 + 颈胸白毛提亮，一双大耳朵干净又精神。',
      story: '换季期柯基的底绒特别厚，我们用了温和的开结排梳一点点梳通，再用 40°C 恒温风把里层绒毛吹透。颈前与小爪子的白毛重新变得松软洁白，回家掉毛也少了一大半。',
      tags: ['除毛去底绒', '颈胸亮白', '脚底净毛']
    },
    {
      id: 'shiba-tuanzi',
      name: '团子',
      breed: '赤柴',
      category: 'corgi-shiba',
      pillClass: 'mint',
      image: 'assets/gallery-shiba.jpg',
      alt: '洗完澡毛发绒密柔软、正吐着小粉舌头的赤柴犬团子',
      service: '招牌棉花糖SPA',
      packageId: 'marshmallow',
      petType: 'dog',
      petSize: 'medium',
      duration: '105 分钟',
      groomer: '周阿满',
      note: '静音哄洗完全不紧张，洗完蓬成小毛球，还乖乖吐出小粉舌营业。',
      story: '团子妈妈提前备注它不喜欢太吵的风筒，我们专门安排了靠里的安静工位，用低分贝吹水机搭配毛巾吸干，最后慢慢手吹。洗完脸颊两边绒绒的，摸上去手感特别治愈。',
      tags: ['静音安抚', '肉球润膏', '双层被毛护理']
    },
    {
      id: 'ragdoll-naicha',
      name: '奶茶',
      breed: '蓝山猫布偶',
      category: 'cat',
      pillClass: 'blush',
      image: 'assets/gallery-ragdoll.jpg',
      alt: '毛发丝滑蓬松、有着浅蓝色眼睛的蓝山猫纹布偶猫奶茶',
      service: '招牌棉花糖SPA',
      packageId: 'marshmallow',
      petType: 'cat',
      petSize: 'medium',
      duration: '110 分钟',
      groomer: '许晴',
      note: '二楼猫咪专属间安静洗护，大围脖和尾巴像云丝一样蓬松顺滑。',
      story: '奶茶是漂亮的蓝山猫纹布偶，腋下和尾巴根部有轻微油尾现象。我们先用猫咪专用去油慕斯局部乳化，再做温柔的低水位浸泡泡泡浴，全程没有哈气，吹完浅蓝眼睛衬着白围脖超仙。',
      tags: ['猫咪专区', '温柔去油尾', '长毛抗结']
    },
    {
      id: 'golden-fubao',
      name: '福宝',
      breed: '金毛',
      category: 'golden-samoyed',
      pillClass: 'butter',
      image: 'assets/gallery-golden.jpg',
      alt: '毛色金黄柔顺、开心吐着舌头微笑的大型金毛寻回犬福宝',
      service: '全能星宠高定',
      packageId: 'star',
      petType: 'dog',
      petSize: 'large',
      duration: '165 分钟',
      groomer: '陈麦芽',
      note: '丝滑流光金毛护毛护理，大耳尖与胸毛飘逸清爽，带着淡淡白桃香。',
      story: '福宝最爱去草坪打滚，脚缝和胸前积了不少灰尘。我们用深层净澈植萃浴露清洗两遍，搭配牛奶蛋白护毛膜热敷，顺便修了整齐的脚部与耳朵饰毛，整只大暖男瞬间焕然一新。',
      tags: ['大型犬专洗', '护毛热敷', '流光亮毛']
    }
  ];

  /* ---------- 6 Authentic Owner Reviews (100% Matched to Gallery Pets) ---------- */
  const REVIEWS = [
    {
      id: 'rev-1',
      galleryId: 'bichon-mianhua',
      ownerName: '苏女士',
      petLabel: '棉花 · 比熊',
      date: '2026-12-18',
      rating: 5,
      text: '以前在别家洗完总觉得头剪得歪歪的，团团云澡屋的奈奈真的好细心！棉花脸型剪得圆滚滚像一团棉花糖，眼周黄黄的泪痕也淡了好多，回家贴着脸闻全是淡淡奶香味。',
      tags: ['造型惊艳', '环境香香'],
      avatarId: 'su'
    },
    {
      id: 'rev-2',
      galleryId: 'ragdoll-naicha',
      ownerName: '林小姐',
      petLabel: '奶茶 · 蓝山猫布偶',
      date: '2026-12-15',
      rating: 5,
      text: '猫猫洗护最怕应激，这里二楼真的完全听不到狗狗叫，还有淡淡的新风味道。奶茶下巴和尾巴根之前一直有点出油，洗完蓬松得像换了只猫，到家还主动贴贴讨零食吃。',
      tags: ['猫猫友好', '温柔耐心'],
      avatarId: 'lin'
    },
    {
      id: 'rev-3',
      galleryId: 'corgi-niangao',
      ownerName: '陈先生',
      petLabel: '年糕 · 威尔士柯基',
      date: '2026-12-12',
      rating: 5,
      text: '年糕掉毛季在家每天像下雪，来店里做了除毛和胸前白毛护理，梳下来满满一筐底绒！玻璃窗外看着阿满全程笑眯眯安抚，连平时最抗拒剪指甲的步骤都乖乖配合了。',
      tags: ['造型惊艳', '温柔耐心'],
      avatarId: 'chen'
    },
    {
      id: 'rev-4',
      galleryId: 'shiba-tuanzi',
      ownerName: '周女士',
      petLabel: '团子 · 赤柴',
      date: '2026-12-09',
      rating: 5,
      text: '我家赤柴以前进美容店就像上战场，这次居然在团团云澡屋摇着尾巴出来！店家没有把它塞进闷热的烘干箱，全程静音手吹，白毛部分干净又柔软，肉球还抹了润膏。',
      tags: ['温柔耐心', '环境香香'],
      avatarId: 'zhou'
    },
    {
      id: 'rev-5',
      galleryId: 'teddy-buding',
      ownerName: '何小姐',
      petLabel: '布丁 · 奶油贵宾',
      date: '2026-12-05',
      rating: 5,
      text: '门店一推门就没有刺鼻的消毒水味或香精味，装修暖暖的像日系面包店。布丁洗完毛发蓬松得像奶油泡芙，亲戚朋友都来问在哪做的，关键价格透明，加购什么都提前说得清清楚楚。',
      tags: ['造型惊艳', '环境香香'],
      avatarId: 'he'
    },
    {
      id: 'rev-6',
      galleryId: 'golden-fubao',
      ownerName: '王先生',
      petLabel: '福宝 · 金毛',
      date: '2026-12-01',
      rating: 5,
      text: '大金毛洗澡真是体力活，团团给福宝洗了两个多小时依然很有耐心，从胸毛到脚趾缝都吹得干爽透亮。最加分的是洗完一周身上还是清爽的白桃香气，复购卡已经安排上了！',
      tags: ['温柔耐心', '环境香香'],
      avatarId: 'wang'
    }
  ];

  /* Warm Illustrated Inline SVG Clay Owner Avatars */
  function renderOwnerAvatarSvg(id) {
    const avatars = {
      su: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="32" fill="#FFE6D8"/>
        <circle cx="32" cy="56" r="20" fill="#FF9E84"/>
        <path d="M16 30c0-10 7-18 16-18s16 8 16 18v8c0 3-3 5-5 4-4-2-18-2-22 0-2 1-5-1-5-4v-8z" fill="#634133"/>
        <circle cx="32" cy="30" r="12.5" fill="#FDE0CA"/>
        <path d="M21 27c3-7 19-7 22 0-3-2-7-3-11-3s-8 1-11 3z" fill="#634133"/>
        <circle cx="27.5" cy="30.5" r="1.4" fill="#4A3528"/>
        <circle cx="36.5" cy="30.5" r="1.4" fill="#4A3528"/>
        <circle cx="24.5" cy="33.5" r="2.2" fill="#FFAD9E" opacity=".6"/>
        <circle cx="39.5" cy="33.5" r="2.2" fill="#FFAD9E" opacity=".6"/>
        <path d="M29.2 35c1.6 1.5 4 1.5 5.6 0" stroke="#A65E4E" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="44" cy="18" r="4" fill="#FFD166"/>
      </svg>`,
      lin: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="32" fill="#FFF2CC"/>
        <circle cx="32" cy="56" r="20" fill="#7DD3B0"/>
        <circle cx="32" cy="16" r="6" fill="#4D352B"/>
        <circle cx="32" cy="29" r="14" fill="#4D352B"/>
        <circle cx="32" cy="31" r="12" fill="#FFE4CE"/>
        <path d="M20 28c4-6 20-6 24 0-5-2-9-1-12-3-3 2-7 1-12 3z" fill="#4D352B"/>
        <rect x="23.5" y="29" width="7" height="5" rx="2.5" stroke="#6B4C3B" stroke-width="1.3"/>
        <rect x="33.5" y="29" width="7" height="5" rx="2.5" stroke="#6B4C3B" stroke-width="1.3"/>
        <path d="M30.5 31.5h3" stroke="#6B4C3B" stroke-width="1.3"/>
        <circle cx="27" cy="31.5" r="1.2" fill="#4A3528"/>
        <circle cx="37" cy="31.5" r="1.2" fill="#4A3528"/>
        <path d="M29.5 36.2c1.4 1.2 3.6 1.2 5 0" stroke="#A65E4E" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`,
      chen: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="32" fill="#DFF4EC"/>
        <circle cx="32" cy="56" r="20" fill="#6BB8E8"/>
        <path d="M24 44l8 5 8-5" fill="#FFF"/>
        <circle cx="32" cy="31" r="12.5" fill="#F9D5B8"/>
        <path d="M19.5 29c0-9 6-15 12.5-15S44.5 20 44.5 29c-2-5-7-8-12.5-8S21.5 24 19.5 29z" fill="#3B2B23"/>
        <circle cx="27.5" cy="31.5" r="1.4" fill="#3B2B23"/>
        <circle cx="36.5" cy="31.5" r="1.4" fill="#3B2B23"/>
        <path d="M28.5 36c2 1.8 5 1.8 7 0" stroke="#995848" stroke-width="1.7" stroke-linecap="round"/>
      </svg>`,
      zhou: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="32" fill="#FFE8EE"/>
        <circle cx="32" cy="56" r="20" fill="#FFB3C3"/>
        <path d="M18 33c0-11 6-19 14-19s14 8 14 19v6c0 4-3 6-6 6H24c-3 0-6-2-6-6v-6z" fill="#754A38"/>
        <circle cx="32" cy="31" r="12" fill="#FFE3CC"/>
        <path d="M20 29c4-8 20-8 24 0-3-3-8-4-12-4s-9 1-12 4z" fill="#754A38"/>
        <circle cx="27.5" cy="31.5" r="1.35" fill="#4A3528"/>
        <circle cx="36.5" cy="31.5" r="1.35" fill="#4A3528"/>
        <circle cx="24.2" cy="34.2" r="2" fill="#FF9AA8" opacity=".65"/>
        <circle cx="39.8" cy="34.2" r="2" fill="#FF9AA8" opacity=".65"/>
        <path d="M29.4 35.8c1.5 1.4 3.7 1.4 5.2 0" stroke="#A65E4E" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`,
      he: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="32" fill="#E6F4FD"/>
        <circle cx="32" cy="56" r="20" fill="#FFD166"/>
        <path d="M19 30c0-10 6-17 13-17s13 7 13 17v11H19V30z" fill="#54382A"/>
        <circle cx="32" cy="31" r="12" fill="#FEE2C9"/>
        <path d="M21 26c4-6 18-6 22 0-4-1-8 0-11-2-3 2-7 1-11 2z" fill="#54382A"/>
        <circle cx="27.5" cy="31.5" r="1.35" fill="#4A3528"/>
        <circle cx="36.5" cy="31.5" r="1.35" fill="#4A3528"/>
        <path d="M28.8 35.5c1.8 1.6 4.6 1.6 6.4 0" stroke="#A65E4E" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M20 23c4-5 20-5 24 0" stroke="#FF7E5F" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
      wang: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="32" fill="#FFF0E3"/>
        <circle cx="32" cy="56" r="20" fill="#FF8C70"/>
        <circle cx="32" cy="31" r="12.5" fill="#F8D2B4"/>
        <path d="M19 28c0-9 6-14 13-14s13 5 13 14l-2-2c-4-4-18-4-22 0l-2 2z" fill="#3D2B22"/>
        <path d="M25.5 31.2c.8-1 2.2-1 3 0M35.5 31.2c.8-1 2.2-1 3 0" stroke="#3D2B22" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M28.5 36.2c2 1.8 5 1.8 7 0" stroke="#995848" stroke-width="1.7" stroke-linecap="round"/>
      </svg>`
    };
    return avatars[id] || avatars.su;
  }

  /* ---------- Application State ---------- */
  const state = {
    petType: 'dog',
    petSize: 'small',
    packageId: 'marshmallow',
    addonIds: [],
    currentStep: 1,
    selectedDate: '',
    selectedSlot: '',
    galleryFilter: 'all',
    reviewFilter: 'all',
    dates: []
  };

  /* ---------- Helper Utilities ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function getPackage(id) {
    return PACKAGES.find((p) => p.id === id) || PACKAGES[1];
  }

  function getUnitPrice(pkgId, type, size) {
    const pkg = getPackage(pkgId);
    return pkg.prices[type][size];
  }

  function getDuration(pkgId, type, size) {
    const pkg = getPackage(pkgId);
    const base = pkg.duration[type][size];
    const extra = state.addonIds.reduce((sum, id) => {
      const addon = ADDONS.find((a) => a.id === id);
      return sum + (addon ? addon.mins : 0);
    }, 0);
    return base + extra;
  }

  function getAddonsTotal() {
    return state.addonIds.reduce((sum, id) => {
      const addon = ADDONS.find((a) => a.id === id);
      return sum + (addon ? addon.price : 0);
    }, 0);
  }

  function getTotalPrice() {
    return getUnitPrice(state.packageId, state.petType, state.petSize) + getAddonsTotal();
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[ch]);
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-show'), 2600);
  }

  /* ---------- Dates & Realistic Slot Availability ---------- */
  function buildNextDates() {
    const weekNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const now = new Date();
    const list = [];
    for (let i = 0; i < 7; i += 1) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const key = `${yyyy}-${mm}-${dd}`;
      const isWeekend = d.getDay() === 0 || d.getDay() === 6;
      const tag = i === 0 ? '今天' : i === 1 ? '明天' : (isWeekend ? '周末' : '工作日');
      list.push({
        key,
        week: weekNames[d.getDay()],
        dayText: `${Number(mm)}/${Number(dd)}`,
        fullLabel: `${mm}月${dd}日 ${weekNames[d.getDay()]}`,
        tag,
        isWeekend,
        dayIndex: i
      });
    }
    return list;
  }

  function getSlotsForDate(dateObj) {
    const baseTimes = ['10:00', '11:30', '13:00', '14:30', '15:30', '17:00', '18:00', '19:00'];
    const bookings = loadBookings().filter((b) => b.status === 'confirmed' && b.date === dateObj.key);
    const bookedSet = new Set(bookings.map((b) => b.slot));

    return baseTimes.map((time, idx) => {
      let status = 'ok';
      let label = '可预约';
      // Deterministic realistic occupancy for visual authenticity
      if (dateObj.dayIndex === 0 && idx < 2) {
        status = 'full';
        label = '已过/已满';
      } else if ((dateObj.dayIndex + idx) % 5 === 2 && !dateObj.isWeekend) {
        status = 'full';
        label = '已约满';
      } else if (dateObj.isWeekend && (idx === 1 || idx === 3 || idx === 4)) {
        status = 'full';
        label = '已约满';
      } else if ((dateObj.dayIndex + idx) % 3 === 1) {
        status = 'tight';
        label = '余1席';
      }

      if (bookedSet.has(time)) {
        status = 'full';
        label = '已预约';
      }
      return { time, status, label };
    });
  }

  /* ---------- localStorage Persistence ---------- */
  function loadBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore storage quota errors
    }
  }

  function updateBookingBadge() {
    const activeCount = loadBookings().filter((b) => b.status === 'confirmed').length;
    const badge = $('#bookingCountBadge');
    if (badge) badge.textContent = String(activeCount);
  }

  /* ---------- Header Scroll State & Active Nav ---------- */
  function initHeaderAndDrawer() {
    const header = $('#siteHeader');
    const mobileBtn = $('#mobileMenuBtn');
    const drawer = $('#mobileDrawer');
    const backdrop = $('#drawerBackdrop');
    const closeBtn = $('#closeDrawerBtn');

    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Active section highlight
    const sections = ['packages', 'gallery', 'booking', 'reviews', 'visit'].map((id) => document.getElementById(id)).filter(Boolean);
    const navLinks = $$('.nav-link');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
            });
          }
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      sections.forEach((sec) => io.observe(sec));
    }

    function openDrawer() {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      mobileBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      mobileBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    mobileBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);
    $$('.drawer-link, .drawer-cta', drawer).forEach((el) => el.addEventListener('click', closeDrawer));
    $('#drawerBookingsBtn').addEventListener('click', () => {
      closeDrawer();
      openBookingsModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* ---------- Render Packages & Price Calculator ---------- */
  function syncSizeHints() {
    const map = SIZE_LABELS[state.petType];
    Object.keys(map).forEach((sizeKey) => {
      const el1 = $(`[data-size-hint="${sizeKey}"]`);
      if (el1) el1.textContent = map[sizeKey].hint.replace(/\s+/g, '');
      const el2 = $(`[data-wiz-size-hint="${sizeKey}"]`);
      if (el2) el2.textContent = map[sizeKey].hint;
    });

    $$('[data-calc-type]').forEach((btn) => {
      const active = btn.dataset.calcType === state.petType;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    $$('[data-calc-size]').forEach((btn) => {
      const active = btn.dataset.calcSize === state.petSize;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    $$('[data-pet-type]').forEach((btn) => {
      const active = btn.dataset.petType === state.petType;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    $$('[data-pet-size]').forEach((btn) => {
      const active = btn.dataset.petSize === state.petSize;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderPackages(bump = false) {
    const grid = $('#packagesGrid');
    const typeLabel = state.petType === 'dog' ? '狗狗' : '猫咪';
    const sizeLabel = SIZE_LABELS[state.petType][state.petSize].name;

    grid.innerHTML = PACKAGES.map((pkg) => {
      const price = pkg.prices[state.petType][state.petSize];
      const mins = pkg.duration[state.petType][state.petSize];
      const ribbon = pkg.featured
        ? `<span class="package-ribbon">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L3 9.4l6.2-.9L12 2.8z"/></svg>
            ${pkg.ribbonText}
          </span>`
        : '';

      const itemsHtml = pkg.features.map((feat) => `
        <li>
          <span class="check-dot" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
          </span>
          <span>${escapeHtml(feat)}</span>
        </li>`).join('');

      return `
        <article class="package-card ${pkg.featured ? 'is-featured' : ''}">
          ${ribbon}
          <div class="package-head">
            <span class="clay-icon-badge ${pkg.badgeColor}" aria-hidden="true">${pkg.iconSvg}</span>
            <div>
              <h3 class="package-name">${escapeHtml(pkg.name)}</h3>
              <p class="package-tagline">${escapeHtml(pkg.tagline)}</p>
            </div>
          </div>

          <div class="package-price-box">
            <div class="price-figure">
              <span class="price-currency">¥</span>
              <span class="price-number ${bump ? 'is-bump' : ''}">${price}</span>
            </div>
            <div class="price-meta">
              <div>${typeLabel} · ${sizeLabel}</div>
              <div>约 ${mins} 分钟</div>
            </div>
          </div>

          <ul class="package-list">${itemsHtml}</ul>

          <div class="package-footer">
            <button type="button" class="btn ${pkg.featured ? 'btn-primary' : 'btn-secondary'} btn-block" data-select-pkg="${pkg.id}">
              <span>预约「${escapeHtml(pkg.name)}」</span>
            </button>
          </div>
        </article>`;
    }).join('');

    if (bump) {
      setTimeout(() => $$('.price-number.is-bump', grid).forEach((el) => el.classList.remove('is-bump')), 240);
    }

    $$('[data-select-pkg]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.packageId = btn.dataset.selectPkg;
        renderWizardPackages();
        updateSummary();
        goToBooking(2);
      });
    });
  }

  function renderAddonsChips() {
    const mainWrap = $('#addonsChips');
    const wizWrap = $('#wizardAddonsChips');
    const summaryEl = $('#addonsSelectedSummary');

    const markup = ADDONS.map((addon) => {
      const selected = state.addonIds.includes(addon.id);
      return `
        <button type="button" class="addon-chip ${selected ? 'is-selected' : ''}" data-addon-id="${addon.id}" aria-pressed="${selected}">
          <span>${selected ? '✓ ' : ''}${escapeHtml(addon.name)}</span>
          <span class="addon-chip-price">+¥${addon.price}</span>
        </button>`;
    }).join('');

    if (mainWrap) mainWrap.innerHTML = markup;
    if (wizWrap) wizWrap.innerHTML = markup;

    const totalAddon = getAddonsTotal();
    if (summaryEl) {
      summaryEl.textContent = state.addonIds.length > 0
        ? `已选 ${state.addonIds.length} 项加购，合计 +¥${totalAddon}`
        : '点击标签可同步加入预约账单';
    }

    $$('[data-addon-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.addonId;
        if (state.addonIds.includes(id)) {
          state.addonIds = state.addonIds.filter((x) => x !== id);
        } else {
          state.addonIds.push(id);
        }
        renderAddonsChips();
        updateSummary();
      });
    });
  }

  function initCalculatorControls() {
    $$('[data-calc-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.petType = btn.dataset.calcType;
        syncSizeHints();
        renderPackages(true);
        renderBreedChips();
        renderWizardPackages();
        updateSummary();
      });
    });
    $$('[data-calc-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.petSize = btn.dataset.calcSize;
        syncSizeHints();
        renderPackages(true);
        renderWizardPackages();
        updateSummary();
      });
    });
  }

  /* ---------- Before / After Comparison Slider ---------- */
  function initComparisonSlider() {
    const frame = $('#compareFrame');
    const afterWrap = $('#compareAfterWrap');
    const divider = $('#compareDivider');
    const handle = $('#compareHandle');
    if (!frame || !afterWrap || !divider || !handle) return;

    let pct = 50;
    let dragging = false;

    function setPercent(next) {
      pct = Math.max(4, Math.min(96, Math.round(next * 10) / 10));
      afterWrap.style.clipPath = `inset(0 0 0 ${pct}%)`;
      divider.style.left = `${pct}%`;
      handle.style.left = `${pct}%`;
      handle.setAttribute('aria-valuenow', String(Math.round(pct)));
    }

    function updateFromClientX(clientX) {
      const rect = frame.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = ((clientX - rect.left) / rect.width) * 100;
      setPercent(ratio);
    }

    handle.addEventListener('pointerdown', (e) => {
      dragging = true;
      handle.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    frame.addEventListener('pointerdown', (e) => {
      if (e.target === handle || handle.contains(e.target)) return;
      dragging = true;
      updateFromClientX(e.clientX);
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    window.addEventListener('pointerup', () => {
      dragging = false;
    });

    handle.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPercent(pct - 5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setPercent(pct + 5);
      } else if (e.key === 'Home') {
        e.preventDefault();
        setPercent(4);
      } else if (e.key === 'End') {
        e.preventDefault();
        setPercent(96);
      }
    });

    setPercent(50);

    const sameBtn = $('#bookSameBichonBtn');
    if (sameBtn) {
      sameBtn.addEventListener('click', () => {
        prefillFromPet(GALLERY_ITEMS[0]);
      });
    }
  }

  /* ---------- Gallery Rendering, Filtering & Lightbox ---------- */
  function renderGallery() {
    const grid = $('#galleryGrid');
    grid.innerHTML = GALLERY_ITEMS.map((item) => `
      <button type="button" class="gallery-card" data-category="${item.category}" data-gallery-id="${item.id}" aria-label="查看${escapeHtml(item.breed)}${escapeHtml(item.name)}的洗护详情">
        <div class="gallery-photo-wrap">
          <img src="${item.image}" alt="${escapeHtml(item.alt)}" loading="lazy" />
          <span class="gallery-service-badge">${escapeHtml(item.service)}</span>
        </div>
        <div class="gallery-body">
          <div class="gallery-title-row">
            <h3 class="gallery-name">${escapeHtml(item.name)}</h3>
            <span class="gallery-breed-pill ${item.pillClass}">${escapeHtml(item.breed)}</span>
          </div>
          <p class="gallery-note">${escapeHtml(item.note)}</p>
          <div class="gallery-meta-row">
            <span>美容师：${escapeHtml(item.groomer)} · ${escapeHtml(item.duration)}</span>
            <span class="gallery-open-hint">查看手记 →</span>
          </div>
        </div>
      </button>
    `).join('');

    $$('.gallery-card', grid).forEach((card) => {
      card.addEventListener('click', () => openLightbox(card.dataset.galleryId));
    });

    $$('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        state.galleryFilter = filter;
        $$('[data-filter]').forEach((b) => {
          const active = b.dataset.filter === filter;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        $$('.gallery-card', grid).forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !match);
          if (match) {
            card.classList.remove('is-entering');
            void card.offsetWidth;
            card.classList.add('is-entering');
          }
        });
      });
    });
  }

  let lastFocusedEl = null;
  function openModal(overlayEl) {
    lastFocusedEl = document.activeElement;
    overlayEl.classList.add('is-open');
    overlayEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const closeBtn = $('.icon-close-btn', overlayEl);
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(overlayEl) {
    overlayEl.classList.remove('is-open');
    overlayEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function openLightbox(galleryId) {
    const item = GALLERY_ITEMS.find((x) => x.id === galleryId);
    if (!item) return;

    $('#lightboxTitle').textContent = `${item.name}（${item.breed}）的洗护手记`;
    $('#lightboxContent').innerHTML = `
      <div class="lightbox-photo">
        <img src="${item.image}" alt="${escapeHtml(item.alt)}" />
      </div>
      <div class="lightbox-details">
        <div class="lightbox-tags">
          <span class="gallery-breed-pill ${item.pillClass}">${escapeHtml(item.breed)}</span>
          <span class="review-tag-pill">${escapeHtml(item.service)}</span>
          <span class="review-tag-pill mint">${escapeHtml(item.duration)}</span>
        </div>
        <div class="lightbox-note-box">
          <strong style="display:block; margin-bottom:6px; color:var(--ink-strong);">美容师 ${escapeHtml(item.groomer)} 的手记：</strong>
          ${escapeHtml(item.story)}
        </div>
        <div class="lightbox-tags">
          ${item.tags.map((t) => `<span class="mini-chip">${escapeHtml(t)}</span>`).join('')}
        </div>
        <button type="button" class="btn btn-primary btn-block" id="lightboxBookBtn">预约同款「${escapeHtml(item.service)}」</button>
      </div>
    `;

    $('#lightboxBookBtn').addEventListener('click', () => {
      closeModal($('#lightboxModal'));
      prefillFromPet(item);
    });

    openModal($('#lightboxModal'));
  }

  function prefillFromPet(item) {
    state.petType = item.petType;
    state.petSize = item.petSize;
    state.packageId = item.packageId;
    const breedInput = $('#petBreed');
    if (breedInput) breedInput.value = item.breed;
    syncSizeHints();
    renderPackages(false);
    renderBreedChips();
    renderWizardPackages();
    updateSummary();
    goToBooking(1);
    showToast(`已为你代入「${item.breed} · ${item.service}」`);
  }

  /* ---------- 4-Step Booking Wizard ---------- */
  function renderBreedChips() {
    const wrap = $('#breedQuickChips');
    if (!wrap) return;
    const list = BREED_CHIPS[state.petType];
    wrap.innerHTML = list.map((breed) => `<button type="button" class="mini-chip" data-breed-chip="${breed}">${breed}</button>`).join('');
    $$('[data-breed-chip]', wrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = $('#petBreed');
        input.value = btn.dataset.breedChip;
        clearFieldError('petBreed', 'errPetBreed');
        updateSummary();
      });
    });
  }

  function renderWizardPackages() {
    const wrap = $('#wizardPkgList');
    if (!wrap) return;
    wrap.innerHTML = PACKAGES.map((pkg) => {
      const selected = state.packageId === pkg.id;
      const price = pkg.prices[state.petType][state.petSize];
      const mins = pkg.duration[state.petType][state.petSize];
      return `
        <button type="button" class="wizard-pkg-card ${selected ? 'is-selected' : ''}" data-wiz-pkg="${pkg.id}" aria-pressed="${selected}">
          <div class="wizard-pkg-left">
            <span class="wizard-radio-dot" aria-hidden="true"></span>
            <div>
              <div class="choice-title">${escapeHtml(pkg.name)}</div>
              <div class="choice-sub">${escapeHtml(pkg.tagline)} · 约 ${mins} 分钟</div>
            </div>
          </div>
          <div class="wizard-pkg-price">¥${price}</div>
        </button>`;
    }).join('');

    $$('[data-wiz-pkg]', wrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.packageId = btn.dataset.wizPkg;
        renderWizardPackages();
        updateSummary();
      });
    });
  }

  function renderDateAndSlots() {
    state.dates = buildNextDates();
    if (!state.selectedDate || !state.dates.some((d) => d.key === state.selectedDate)) {
      state.selectedDate = state.dates[1].key; // Default to tomorrow for plenty of open slots
    }

    const dateStrip = $('#dateStrip');
    dateStrip.innerHTML = state.dates.map((d) => `
      <button type="button" class="date-pill ${d.key === state.selectedDate ? 'is-selected' : ''}" data-date-key="${d.key}" aria-pressed="${d.key === state.selectedDate}">
        <span class="date-week">${d.week}</span>
        <span class="date-day">${d.dayText}</span>
        <span class="date-tag">${d.tag}</span>
      </button>`).join('');

    $$('[data-date-key]', dateStrip).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedDate = btn.dataset.dateKey;
        state.selectedSlot = '';
        renderDateAndSlots();
        updateSummary();
      });
    });

    const activeDate = state.dates.find((d) => d.key === state.selectedDate) || state.dates[0];
    const slots = getSlotsForDate(activeDate);
    if (state.selectedSlot && !slots.some((s) => s.time === state.selectedSlot && s.status !== 'full')) {
      state.selectedSlot = '';
    }

    const slotsGrid = $('#slotsGrid');
    slotsGrid.innerHTML = slots.map((s) => {
      const selected = state.selectedSlot === s.time;
      const disabled = s.status === 'full';
      return `
        <button type="button" class="slot-btn ${selected ? 'is-selected' : ''}" data-slot="${s.time}" ${disabled ? 'disabled' : ''} aria-pressed="${selected}">
          <span class="slot-time">${s.time}</span>
          <span class="slot-status ${s.status}">${s.label}</span>
        </button>`;
    }).join('');

    $$('[data-slot]', slotsGrid).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        state.selectedSlot = btn.dataset.slot;
        clearFieldError(null, 'errSlot');
        $$('[data-slot]', slotsGrid).forEach((b) => {
          const isSel = b.dataset.slot === state.selectedSlot;
          b.classList.toggle('is-selected', isSel);
          b.setAttribute('aria-pressed', String(isSel));
        });
        updateSummary();
      });
    });
  }

  function updateSummary() {
    const petName = ($('#petName')?.value || '').trim();
    const petBreed = ($('#petBreed')?.value || '').trim();
    const typeLabel = state.petType === 'dog' ? '狗狗' : '猫咪';
    const sizeLabel = SIZE_LABELS[state.petType][state.petSize].name;
    const pkg = getPackage(state.packageId);
    const basePrice = getUnitPrice(state.packageId, state.petType, state.petSize);
    const mins = getDuration(state.packageId, state.petType, state.petSize);

    const petDesc = petName
      ? `${petName}${petBreed ? ' · ' + petBreed : ''}（${typeLabel} / ${sizeLabel}）`
      : `${petBreed ? petBreed + ' · ' : ''}${typeLabel} · ${sizeLabel}`;

    $('#sumPet').textContent = petDesc;
    $('#sumPackage').textContent = pkg.name;
    $('#sumBasePrice').textContent = `¥${basePrice}`;
    $('#sumDuration').textContent = `约 ${mins} 分钟`;

    const dateObj = state.dates.find((d) => d.key === state.selectedDate);
    if (dateObj && state.selectedSlot) {
      $('#sumDateTime').textContent = `${dateObj.fullLabel} ${state.selectedSlot}`;
    } else if (dateObj) {
      $('#sumDateTime').textContent = `${dateObj.fullLabel}（待选时段）`;
    } else {
      $('#sumDateTime').textContent = '请选择日期与时段';
    }

    const addonsWrap = $('#sumAddonsWrap');
    const addonsList = $('#sumAddonsList');
    if (state.addonIds.length > 0) {
      addonsWrap.style.display = 'block';
      addonsList.innerHTML = state.addonIds.map((id) => {
        const a = ADDONS.find((x) => x.id === id);
        if (!a) return '';
        return `<div class="summary-row" style="font-size:0.86rem;"><span class="summary-k">${escapeHtml(a.name)}</span><span class="summary-v">+¥${a.price}</span></div>`;
      }).join('');
    } else {
      addonsWrap.style.display = 'none';
      addonsList.innerHTML = '';
    }

    $('#sumTotalPrice').textContent = `¥${getTotalPrice()}`;
  }

  function showFieldError(inputId, errorId, msg) {
    const err = $(`#${errorId}`);
    if (err) {
      err.textContent = msg;
      err.classList.add('is-visible');
    }
    if (inputId) {
      const input = $(`#${inputId}`);
      if (input) input.classList.add('is-error');
    }
  }

  function clearFieldError(inputId, errorId) {
    const err = $(`#${errorId}`);
    if (err) {
      err.textContent = '';
      err.classList.remove('is-visible');
    }
    if (inputId) {
      const input = $(`#${inputId}`);
      if (input) input.classList.remove('is-error');
    }
  }

  function validateStep(step) {
    let ok = true;
    if (step === 1) {
      const name = $('#petName').value.trim();
      const breed = $('#petBreed').value.trim();
      if (!name) {
        showFieldError('petName', 'errPetName', '请填写毛孩子的昵称，方便我们温柔称呼 TA');
        ok = false;
      } else {
        clearFieldError('petName', 'errPetName');
      }
      if (!breed) {
        showFieldError('petBreed', 'errPetBreed', '请填写或点选一个宠物品种');
        ok = false;
      } else {
        clearFieldError('petBreed', 'errPetBreed');
      }
    } else if (step === 2) {
      if (!state.packageId) {
        showFieldError(null, 'errPackage', '请选择一档洗护套餐');
        ok = false;
      } else {
        clearFieldError(null, 'errPackage');
      }
    } else if (step === 3) {
      if (!state.selectedSlot) {
        showFieldError(null, 'errSlot', '请点击一个可预约的到店时间段');
        ok = false;
      } else {
        clearFieldError(null, 'errSlot');
      }
    } else if (step === 4) {
      const owner = $('#ownerName').value.trim();
      const phone = $('#ownerPhone').value.trim();
      if (!owner) {
        showFieldError('ownerName', 'errOwnerName', '请填写您的称呼');
        ok = false;
      } else {
        clearFieldError('ownerName', 'errOwnerName');
      }
      if (!/^1[3-9]\d{9}$/.test(phone)) {
        showFieldError('ownerPhone', 'errOwnerPhone', '请输入有效的 11 位手机号码');
        ok = false;
      } else {
        clearFieldError('ownerPhone', 'errOwnerPhone');
      }
    }
    return ok;
  }

  function setStep(nextStep) {
    state.currentStep = nextStep;
    $$('[data-step-panel]').forEach((panel) => {
      panel.classList.toggle('is-active', Number(panel.dataset.stepPanel) === nextStep);
    });
    $$('[data-step-btn]').forEach((tab) => {
      const s = Number(tab.dataset.stepBtn);
      tab.classList.toggle('is-active', s === nextStep);
      tab.classList.toggle('is-done', s < nextStep);
      tab.setAttribute('aria-selected', String(s === nextStep));
    });

    const prevBtn = $('#prevStepBtn');
    const nextBtn = $('#nextStepBtn');
    const submitBtn = $('#submitBookingBtn');

    prevBtn.style.visibility = nextStep === 1 ? 'hidden' : 'visible';
    nextBtn.style.display = nextStep === 4 ? 'none' : 'inline-flex';
    submitBtn.style.display = nextStep === 4 ? 'inline-flex' : 'none';
  }

  function goToBooking(step) {
    // Ensure form is visible (in case receipt was open)
    $('#wizardFormWrap').style.display = 'block';
    $('#receiptView').classList.remove('is-active');
    const liveTag = $('#sumLiveTag');
    if (liveTag) {
      liveTag.textContent = '实时算价';
      liveTag.classList.remove('is-confirmed');
    }
    setStep(step);
    const section = $('#booking');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function generateBookingId() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `TT-${y}${m}${d}-${rand}`;
  }

  function showReceipt(booking) {
    $('#wizardFormWrap').style.display = 'none';
    const receiptView = $('#receiptView');
    receiptView.classList.add('is-active');
    const liveTag = $('#sumLiveTag');
    if (liveTag) {
      liveTag.textContent = '已确认预约';
      liveTag.classList.add('is-confirmed');
    }

    $('#receiptCode').textContent = booking.id;
    const addonNames = booking.addons.length ? booking.addons.join('、') : '无额外加购';
    $('#receiptGrid').innerHTML = `
      <div><div class="receipt-item-k">毛孩子</div><div class="receipt-item-v">${escapeHtml(booking.petName)}（${escapeHtml(booking.petBreed)}）</div></div>
      <div><div class="receipt-item-k">类型 / 体型</div><div class="receipt-item-v">${booking.petType === 'dog' ? '狗狗' : '猫咪'} · ${escapeHtml(booking.sizeName)}</div></div>
      <div><div class="receipt-item-k">洗护套餐</div><div class="receipt-item-v">${escapeHtml(booking.packageName)}</div></div>
      <div><div class="receipt-item-k">预约时间</div><div class="receipt-item-v">${escapeHtml(booking.dateLabel)} ${escapeHtml(booking.slot)}</div></div>
      <div><div class="receipt-item-k">加购项目</div><div class="receipt-item-v">${escapeHtml(addonNames)}</div></div>
      <div><div class="receipt-item-k">预计费用</div><div class="receipt-item-v" style="color:var(--coral-dark);">¥${booking.total}（约 ${booking.duration} 分钟）</div></div>
      <div><div class="receipt-item-k">家长信息</div><div class="receipt-item-v">${escapeHtml(booking.ownerName)} · ${escapeHtml(booking.ownerPhone)}</div></div>
      <div><div class="receipt-item-k">特别叮嘱</div><div class="receipt-item-v">${escapeHtml(booking.notes || '无特殊叮嘱')}</div></div>
    `;

    $('#copyCodeBtn').onclick = () => copyText(booking.id, `已复制预约号：${booking.id}`);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch {
      showToast(`请手动复制：${text}`);
    }
    ta.remove();
  }

  function initBookingWizard() {
    renderBreedChips();
    renderWizardPackages();
    renderDateAndSlots();
    updateSummary();

    $$('[data-pet-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.petType = btn.dataset.petType;
        syncSizeHints();
        renderPackages(false);
        renderBreedChips();
        renderWizardPackages();
        updateSummary();
      });
    });

    $$('[data-pet-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.petSize = btn.dataset.petSize;
        syncSizeHints();
        renderPackages(false);
        renderWizardPackages();
        updateSummary();
      });
    });

    // Live input clearing & summary updates
    $('#petName').addEventListener('input', () => {
      clearFieldError('petName', 'errPetName');
      updateSummary();
    });
    $('#petBreed').addEventListener('input', () => {
      clearFieldError('petBreed', 'errPetBreed');
      updateSummary();
    });
    $('#ownerName').addEventListener('input', () => clearFieldError('ownerName', 'errOwnerName'));
    $('#ownerPhone').addEventListener('input', () => clearFieldError('ownerPhone', 'errOwnerPhone'));

    // Stepper tab clicks (allow going back freely, validate forward)
    $$('[data-step-btn]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = Number(tab.dataset.stepBtn);
        if (target < state.currentStep) {
          setStep(target);
        } else {
          for (let s = state.currentStep; s < target; s += 1) {
            if (!validateStep(s)) {
              setStep(s);
              return;
            }
          }
          setStep(target);
        }
      });
    });

    $('#prevStepBtn').addEventListener('click', () => {
      if (state.currentStep > 1) setStep(state.currentStep - 1);
    });

    $('#nextStepBtn').addEventListener('click', () => {
      if (!validateStep(state.currentStep)) return;
      if (state.currentStep < 4) setStep(state.currentStep + 1);
    });

    $('#bookingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      for (let s = 1; s <= 4; s += 1) {
        if (!validateStep(s)) {
          setStep(s);
          return;
        }
      }

      const pkg = getPackage(state.packageId);
      const dateObj = state.dates.find((d) => d.key === state.selectedDate) || state.dates[0];
      const booking = {
        id: generateBookingId(),
        createdAt: new Date().toISOString(),
        status: 'confirmed',
        petType: state.petType,
        petSize: state.petSize,
        sizeName: SIZE_LABELS[state.petType][state.petSize].name,
        petName: $('#petName').value.trim(),
        petBreed: $('#petBreed').value.trim(),
        packageId: pkg.id,
        packageName: pkg.name,
        addons: state.addonIds.map((id) => ADDONS.find((a) => a.id === id)?.name).filter(Boolean),
        date: dateObj.key,
        dateLabel: dateObj.fullLabel,
        slot: state.selectedSlot,
        duration: getDuration(state.packageId, state.petType, state.petSize),
        total: getTotalPrice(),
        ownerName: $('#ownerName').value.trim(),
        ownerPhone: $('#ownerPhone').value.trim(),
        notes: $('#bookingNotes').value.trim()
      };

      const existing = loadBookings();
      existing.unshift(booking);
      saveBookings(existing);
      updateBookingBadge();
      renderDateAndSlots();
      showReceipt(booking);
      showToast('预约成功！电子小票已保存到「我的预约」');
    });

    $('#printReceiptBtn').addEventListener('click', () => window.print());
    $('#receiptViewAllBtn').addEventListener('click', openBookingsModal);
    $('#bookAnotherBtn').addEventListener('click', () => {
      $('#bookingForm').reset();
      state.selectedSlot = '';
      state.addonIds = [];
      renderAddonsChips();
      renderDateAndSlots();
      updateSummary();
      goToBooking(1);
    });
  }

  /* ---------- My Bookings Modal ---------- */
  let pendingCancelId = null;

  function renderBookingsList() {
    const listWrap = $('#bookingsList');
    const items = loadBookings();
    if (!items.length) {
      listWrap.innerHTML = `
        <div class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="4"/>
            <path d="M8 3v4M16 3v4M3 10h18"/>
            <path d="M9 15h6"/>
          </svg>
          <p style="margin:0; font-weight:700;">还没有预约记录哦</p>
          <p style="margin:6px 0 18px; font-size:0.88rem;">挑一档舒服的云澡套餐，帮毛孩子约个香香的时段吧~</p>
          <a href="#booking" class="btn btn-primary btn-sm" id="emptyGoBookBtn">去预约云澡</a>
        </div>`;
      const emptyBtn = $('#emptyGoBookBtn');
      if (emptyBtn) emptyBtn.addEventListener('click', () => closeModal($('#bookingsModal')));
      return;
    }

    listWrap.innerHTML = items.map((b) => {
      const isCancelled = b.status === 'cancelled';
      const isConfirming = pendingCancelId === b.id;
      return `
        <div class="booking-item-card">
          <div class="booking-item-top">
            <span class="booking-item-id">${escapeHtml(b.id)}</span>
            <span class="status-pill ${isCancelled ? 'cancelled' : 'confirmed'}">${isCancelled ? '已取消' : '已确认'}</span>
          </div>
          <div class="booking-item-info">
            <div><strong>毛孩子：</strong>${escapeHtml(b.petName)}（${escapeHtml(b.petBreed)}）</div>
            <div><strong>套餐：</strong>${escapeHtml(b.packageName)}</div>
            <div><strong>时间：</strong>${escapeHtml(b.dateLabel)} ${escapeHtml(b.slot)}</div>
            <div><strong>预计费用：</strong>¥${b.total}</div>
          </div>
          <div class="booking-item-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-copy-id="${escapeHtml(b.id)}">复制编号</button>
            ${!isCancelled ? (isConfirming
              ? `<button type="button" class="btn btn-secondary btn-sm" data-keep-id="${escapeHtml(b.id)}">先不取消</button>
                 <button type="button" class="btn btn-danger-soft btn-sm" data-confirm-cancel="${escapeHtml(b.id)}">确认取消</button>`
              : `<button type="button" class="btn btn-danger-soft btn-sm" data-cancel-id="${escapeHtml(b.id)}">取消预约</button>`)
              : ''}
          </div>
        </div>`;
    }).join('');

    $$('[data-copy-id]', listWrap).forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.dataset.copyId, `已复制预约号：${btn.dataset.copyId}`));
    });
    $$('[data-cancel-id]', listWrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        pendingCancelId = btn.dataset.cancelId;
        renderBookingsList();
      });
    });
    $$('[data-keep-id]', listWrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        pendingCancelId = null;
        renderBookingsList();
      });
    });
    $$('[data-confirm-cancel]', listWrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.confirmCancel;
        const updated = loadBookings().map((b) => (b.id === targetId ? { ...b, status: 'cancelled' } : b));
        saveBookings(updated);
        pendingCancelId = null;
        updateBookingBadge();
        renderDateAndSlots();
        renderBookingsList();
        showToast('已为你取消该预约并释放时段');
      });
    });
  }

  function openBookingsModal() {
    pendingCancelId = null;
    renderBookingsList();
    openModal($('#bookingsModal'));
  }

  function initModals() {
    const lightbox = $('#lightboxModal');
    const bookings = $('#bookingsModal');

    $('#openBookingsBtn').addEventListener('click', openBookingsModal);
    $('#closeLightboxBtn').addEventListener('click', () => closeModal(lightbox));
    $('#closeBookingsBtn').addEventListener('click', () => closeModal(bookings));

    [lightbox, bookings].forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(overlay);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (lightbox.classList.contains('is-open')) closeModal(lightbox);
        if (bookings.classList.contains('is-open')) closeModal(bookings);
      }
    });
  }

  /* ---------- Reviews Rendering & Tag Filtering ---------- */
  function renderReviews() {
    const grid = $('#reviewsGrid');
    const starSvg = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L3 9.4l6.2-.9L12 2.8z"/></svg>';

    grid.innerHTML = REVIEWS.map((rev) => `
      <article class="review-card" data-review-tags="${rev.tags.join(',')}">
        <div class="review-head">
          <div class="owner-avatar">${renderOwnerAvatarSvg(rev.avatarId)}</div>
          <div>
            <div class="review-author">${escapeHtml(rev.ownerName)}</div>
            <div class="review-pet-line">${escapeHtml(rev.petLabel)}</div>
          </div>
        </div>
        <div class="review-stars-sm">
          <span class="mini-stars" aria-label="评分 ${rev.rating} 星">${starSvg.repeat(rev.rating)}</span>
          <span class="review-date">${escapeHtml(rev.date)}</span>
        </div>
        <p class="review-body">${escapeHtml(rev.text)}</p>
        <div class="review-footer">
          <div class="review-tags">
            ${rev.tags.map((t, i) => `<span class="review-tag-pill ${i % 2 === 1 ? 'mint' : ''}">${escapeHtml(t)}</span>`).join('')}
          </div>
          <button type="button" class="review-gallery-link" data-open-gallery="${rev.galleryId}">看 TA 洗护照 →</button>
        </div>
      </article>
    `).join('');

    $$('[data-open-gallery]', grid).forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(btn.dataset.openGallery));
    });

    $$('[data-review-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.reviewFilter;
        state.reviewFilter = filter;
        $$('[data-review-filter]').forEach((b) => {
          const active = b.dataset.reviewFilter === filter;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        $$('.review-card', grid).forEach((card) => {
          const tags = card.dataset.reviewTags.split(',');
          const match = filter === 'all' || tags.includes(filter);
          card.classList.toggle('is-hidden', !match);
          if (match) {
            card.classList.remove('is-entering');
            void card.offsetWidth;
            card.classList.add('is-entering');
          }
        });
      });
    });
  }

  /* ---------- Bootstrap ---------- */
  function init() {
    initHeaderAndDrawer();
    syncSizeHints();
    renderPackages(false);
    renderAddonsChips();
    initCalculatorControls();
    initComparisonSlider();
    renderGallery();
    initBookingWizard();
    initModals();
    renderReviews();
    updateBookingBadge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
