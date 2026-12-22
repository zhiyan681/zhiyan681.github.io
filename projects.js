/* =========================================================
   projects.js · Fi Fi 作品集 · 项目数据与二级页渲染（案例叙事版式）
   由 index.html 的作品点击跳转至 project.html?id=XX 使用
   ========================================================= */

/* ---------- 项目数据 ----------
   pc / mobile：图片路径数组，按分区顺序展示；填 null 的项自动跳过。
   accents：装饰点缀标签。
*/
const projectData = [
  { id:'01', title:'国风视觉插画', desc:'以中国龙与山水亭台为元素的国风主视觉插画，色彩温润、笔触写意，用于品牌节气传播与活动氛围。', accents:['中国龙','山水','亭台','写意'],
    pc:[
      'images/pc-01-01.jpg','images/pc-01-02.jpg','images/pc-01-03.jpg','images/pc-01-04.jpg',
      'images/pc-01-05.jpg','images/pc-01-06.jpg','images/pc-01-07.jpg','images/pc-01-08.jpg',
      'images/pc-01-09.jpg','images/pc-01-10.jpg','images/pc-01-11.jpg','images/pc-01-12.jpg',
      'images/pc-01-13.jpg','images/pc-01-14.jpg','images/pc-01-15.jpg','images/pc-01-16.jpg',
      'images/pc-01-17.jpg','images/pc-01-18.jpg','images/pc-01-19.jpg','images/pc-01-20.jpg',
      'images/pc-01-21.jpg','images/pc-01-22.jpg','images/pc-01-23.jpg','images/pc-01-24.jpg',
      'images/pc-01-25.jpg','images/pc-01-26.jpg','images/pc-01-27.jpg','images/pc-01-28.jpg',
      'images/pc-01-29.jpg','images/pc-01-30.jpg','images/pc-01-31.jpg','images/pc-01-32.jpg',
      'images/pc-01-33.jpg','images/pc-01-34.jpg','images/pc-01-35.jpg','images/pc-01-36.jpg',
      'images/pc-01-37.jpg','images/pc-01-38.jpg','images/pc-01-39.jpg','images/pc-01-40.jpg'
    ],
    mobile:[
      'images/mobile-01-01.jpg','images/mobile-01-02.jpg','images/mobile-01-03.jpg','images/mobile-01-04.jpg',
      'images/mobile-01-05.jpg','images/mobile-01-06.jpg','images/mobile-01-07.jpg','images/mobile-01-08.jpg',
      'images/mobile-01-09.jpg','images/mobile-01-10.jpg','images/mobile-01-11.jpg','images/mobile-01-12.jpg',
      'images/mobile-01-13.webp','images/mobile-01-14.webp','images/mobile-01-15.webp','images/mobile-01-16.webp',
      'images/mobile-01-17.webp','images/mobile-01-18.webp','images/mobile-01-19.jpg','images/mobile-01-20.webp',
      'images/mobile-01-21.webp','images/mobile-01-22.webp','images/mobile-01-23.webp','images/mobile-01-24.webp'
    ] },
  { id:'02', title:'积分金币礼盒兑换', desc:'3D 场景化呈现积分商城礼盒兑换玩法，突出金币、购物车与权益模块，强化活动利益点。', accents:['金币','购物车','权益','礼盒'],
    pc:[null,null,null,null,null,'images/work-02.jpg',null,null,null,null], mobile:['images/work-02.jpg'] },
  { id:'03', title:'618 狂欢直降活动', desc:'618 年中狂欢节促销海报，以购物车与产品组合为核心视觉，传达限时直降与会员满减信息。', accents:['满减','购物车','直降','会员'],
    pc:[null,null,null,null,null,'images/work-03.jpg',null,null,null,null], mobile:['images/work-03.jpg'] },
  { id:'04', title:'Babycare 618 抢先购', desc:'母婴品牌 618 抢先购主题视觉，以萌趣动物造型保温杯为主角，营造夏日童趣与购买紧迫感。', accents:['保温杯','萌趣动物','童趣','夏日'],
    pc:[null,null,null,null,null,'images/work-04.jpg',null,null,null,null], mobile:['images/work-04.jpg'] },
  { id:'05', title:'99 划算节营销视觉', desc:'天猫 99 划算节活动主视觉，以橙色礼盒场景突出会员叠加满减，传递节日囤货心智。', accents:['橙色礼盒','满减','囤货','爆款'],
    pc:[null,null,null,null,null,'images/work-05.jpg',null,null,null,null], mobile:['images/work-05.jpg'] },
  { id:'06', title:'中秋团圆营销视觉', desc:'中秋佳节主题海报，以月圆、桂花与产品组合营造团圆氛围，强化节日送礼场景。', accents:['月圆','桂花','团圆','送礼'],
    pc:[null,null,null,null,null,'images/work-06.jpg',null,null,null,null], mobile:['images/work-06.jpg'] },
  { id:'07', title:'夏日限时出逃计划', desc:'夏日主题营销视觉，以蓝天、路牌与清爽产品组合传达限时出逃的轻松与活力。', accents:['蓝天','路牌','清爽','活力'],
    pc:[null,null,null,null,null,'images/work-07.jpg',null,null,null,null], mobile:['images/work-07.jpg'] },
  { id:'08', title:'99 划算节营销视觉 · 版本二', desc:'99 划算节另一版活动主视觉，延续橙色礼盒调性，突出会员优惠与爆款组合。', accents:['礼盒','优惠','爆款','组合'],
    pc:[null,null,null,null,null,'images/work-08.jpg',null,null,null,null], mobile:['images/work-08.jpg'] },
  { id:'09', title:'天猫 618 × 蒙牛预售狂欢', desc:'天猫 618 与蒙牛联名预售主视觉，蓝橙撞色 3D 场景串联预售、付定与折扣三大节点，KEY VISION 整案呈现。', accents:['618','蒙牛','3D 场景','预售'],
    pc:[null,null,null,null,null,'images/work-09.jpg',null,null,null,null], mobile:['images/work-09.jpg'] },
  { id:'10', title:'空港积分惠 · 五五嗨购节', desc:'上海机场五五购物节与会员体系联合推广主视觉，3D 角色破屏而出，主打积分当钱花、最高抵 55%。', accents:['积分','五五嗨购节','3D 角色'],
    pc:[null,null,null,null,null,'images/work-10.png',null,null,null,null], mobile:['images/work-10.png'] },
  { id:'11', title:'马路生活节', desc:'城市有趣生活主场的活动主 KV，3D 立体字标与糖果色微缩城市场景营造节日氛围。', accents:['3D 立体字','糖果色','城市生活'],
    pc:[null,null,null,null,null,'images/work-11.webp',null,null,null,null], mobile:['images/work-11.webp'] },
  { id:'12', title:'第一站陆家嘴', desc:'抖音生活服务「第一站陆家嘴」城市文旅主视觉，Q 版地标建筑与游乐设施构成欢乐城市漫游。', accents:['城市文旅','Q 版地标','抖音'],
    pc:[null,null,null,null,null,'images/work-12.jpg',null,null,null,null], mobile:['images/work-12.jpg'] },
  { id:'13', title:'抖音夏日派对', desc:'抖音仔仔夏日派对主题视觉，泳池派对场景与角色 IP 结合，传达「我们和夏天，超合拍」。', accents:['IP 角色','夏日','泳池派对'],
    pc:[null,null,null,null,null,'images/work-13.png',null,null,null,null], mobile:['images/work-13.png'] },
  { id:'14', title:'盒马鲜生 · 畅享鲜活', desc:'盒马鲜生品牌主视觉，盒马 IP 河马与生鲜食材环绕的冰蓝水波场景，传递「盒你一起畅享鲜活」。', accents:['盒马 IP','生鲜','水波'],
    pc:[null,null,null,null,null,'images/work-14.jpg',null,null,null,null], mobile:['images/work-14.jpg'] },
  { id:'15', title:'暑期出行流量补给', desc:'运营商暑期流量包促销海报，云上小岛与超大饮料杯的清凉蓝调场景，5-100GB 随心选。', accents:['流量包','暑期','蓝调'],
    pc:[null,null,null,null,null,'images/work-15.jpg',null,null,null,null], mobile:['images/work-15.jpg'] },
  { id:'16', title:'双 11 奢护狂欢节', desc:'雅诗兰黛双 11 奢护主视觉，鎏金宫殿与天猫猫头构建节日礼遇氛围，粉金配色传递轻奢质感。', accents:['双11','美妆','鎏金'],
    pc:[null,null,null,null,null,'images/work-16.png',null,null,null,null], mobile:['images/work-16.png'] },
  { id:'17', title:'SHANWEI 秋日水果特辑', desc:'秋日水果特辑海报，丝网印质感版式与实拍果实结合，大字标题与编辑式排版构成杂志感。', accents:['水果','丝网印','编辑排版'],
    pc:[null,null,null,null,null,'images/work-17.png',null,null,null,null], mobile:['images/work-17.png'] },
  { id:'18', title:'ALL IN 城市派对', desc:'常德 ALL IN 城市活动海报，粉紫 3D 红绿灯符号化表达「下半场快乐不间断」。', accents:['3D 符号','粉紫','城市活动'],
    pc:[null,null,null,null,null,'images/work-18.png',null,null,null,null], mobile:['images/work-18.png'] },
  { id:'19', title:'飞鹤超级品牌日', desc:'飞鹤超级品牌日倒计时主视觉，云端发射塔与发光数字 3 构建开场仪式感。', accents:['品牌日','倒计时','云端'],
    pc:[null,null,null,null,null,'images/work-19.png',null,null,null,null], mobile:['images/work-19.png'] },
  { id:'20', title:'暑促季 · 畅玩攻略', desc:'学为贵暑促季主视觉，3D 路牌矩阵指引「爱旅行 / 爱运动 / 爱电竞 / 爱科技」四大方向。', accents:['路牌','暑促','3D'],
    pc:[null,null,null,null,null,'images/work-20.png',null,null,null,null], mobile:['images/work-20.png'] },
  { id:'21', title:'优选良品 · 草莓', desc:'生鲜水果促销海报，大字报式文案与微距实拍草莓的留白构图，「(莓)烦恼」谐音梗点题。', accents:['生鲜','大字报','留白'],
    pc:[null,null,null,null,null,'images/work-21.png',null,null,null,null], mobile:['images/work-21.png'] },
  { id:'22', title:'Natural & Organic', desc:'天然有机品牌主视觉，蜿蜒绿丘上陈列产品线的自然系场景，传达纯天然零添加。', accents:['有机','自然系','产品陈列'],
    pc:[null,null,null,null,null,'images/work-22.png',null,null,null,null], mobile:['images/work-22.png'] },
  { id:'23', title:'春日繁花绮梦', desc:'春日花卉活动主 KV，半透明渐变花朵与草地场景营造梦幻春日氛围。', accents:['花卉','梦幻','春日'],
    pc:[null,null,null,null,null,'images/work-23.png',null,null,null,null], mobile:['images/work-23.png'] },
  { id:'24', title:'校园开学季', desc:'校园主题横幅视觉，欧式教学楼与彩带气球的庆典氛围渲染，Don\'t wait for inspiration。', accents:['校园','庆典','手写体'],
    pc:[null,null,null,null,null,'images/work-24.png',null,null,null,null], mobile:['images/work-24.png'] },
  { id:'25', title:'FRESH HEALTHY · 番茄', desc:'生鲜海报，满版微距番茄切面与超大字号排版构成视觉冲击。', accents:['生鲜','满版','大字'],
    pc:[null,null,null,null,null,'images/work-25.png',null,null,null,null], mobile:['images/work-25.png'] },
  { id:'26', title:'清新黄桃', desc:'黄桃视觉概念海报，水墨晕染与东方留白美学的水果表达。', accents:['黄桃','水墨','留白'],
    pc:[null,null,null,null,null,'images/work-26.png',null,null,null,null], mobile:['images/work-26.png'] },
  { id:'27', title:'C4D 文档知识库', desc:'C4D 文档知识库 UI 引导页，飞舞的文档与格式图标在渐变流带上漂浮。', accents:['C4D','UI 引导','文档'],
    pc:[null,null,null,null,null,'images/work-27.png',null,null,null,null], mobile:['images/work-27.png'] },
  { id:'28', title:'汽车科技概念视觉', desc:'汽车概念视觉海报，蓝白科技感版式与半调网点构成的品牌表达。', accents:['汽车','科技感','半调网点'],
    pc:[null,null,null,null,null,'images/work-28.png',null,null,null,null], mobile:['images/work-28.png'] },
  { id:'29', title:'春天你好', desc:'春天你好主题横幅，油画质感笔触与手写花体字的春日氛围渲染。', accents:['油画','春天','花体字'],
    pc:[null,null,null,null,null,'images/work-29.png',null,null,null,null], mobile:['images/work-29.png'] }
];

/* ---------- ② 联动元素：正方形 3D 图标（活动各触点复用的视觉元素） ---------- */
const ELEM_ICONS = [
  { src:'images/icons/icon-01.jpg', name:'红包' },
  { src:'images/icons/icon-02.jpg', name:'金币' },
  { src:'images/icons/icon-03.jpg', name:'礼盒' },
  { src:'images/icons/icon-04.jpg', name:'购物车' },
  { src:'images/icons/icon-05.jpg', name:'优惠券' },
  { src:'images/icons/icon-06.jpg', name:'抽奖转盘' },
  { src:'images/icons/icon-07.jpg', name:'勋章' },
  { src:'images/icons/icon-08.jpg', name:'签到日历' },
  { src:'images/icons/icon-09.jpg', name:'秒杀时钟' },
  { src:'images/icons/icon-10.jpg', name:'满减标签' },
  { src:'images/icons/icon-11.jpg', name:'爆款榜单' },
  { src:'images/icons/icon-12.jpg', name:'会员卡' }
];

/* ---------- 渲染辅助 ---------- */
/* 排版模式：true = 只画排版骨架（色块+文字，不加载图片）；false = 加载真实图片 */
const LAYOUT_ONLY = false;
/* 参考图模式：在"参考 / 情绪板 / 探索稿"区填入真实上传图片；其余区仍显示占位骨架 */
const SHOW_REF_IMAGES = true;
/* 素材充足阈值：可用图少于此数时整体走排版骨架，避免出现空网格 */
const MIN_RICH = 8;
/* 由 renderProjectDetail 计算：本项目是否走真实图片 */
let USE_REAL = false;

function el(tag, cls, html){
  const e = document.createElement(tag);
  if(cls) e.className = cls;
  if(html != null) e.innerHTML = html;
  return e;
}
function imgTag(src){
  const i = document.createElement('img');
  i.src = src; i.alt = ''; i.loading = 'lazy';
  return i;
}
/* 占位块 */
function ph(cls, text){
  return '<div class="ph ' + (cls || '') + '">' + (text || '') + '</div>';
}
/* 媒体：真实模式且素材充足时出图片，否则出占位骨架 */
function media(src, phText, phCls){
  if(USE_REAL && src) return imgTag(src).outerHTML;
  return ph(phCls, phText);
}
/* 参考图媒体：仅参考区用真实图片，其余仍占位 */
function refMedia(src, phText, phCls){
  if(USE_REAL && SHOW_REF_IMAGES && src) return imgTag(src).outerHTML;
  return ph(phCls, phText);
}
/* 网格取数：真实模式下用实际图片数；图片为空时退回占位数量，避免空网格 */
function gridCount(imgs, count){
  return (USE_REAL && imgs && imgs.length) ? imgs.length : count;
}
/* 分区头 */
function secHeadHTML(no, title, note){
  return '<div class="sec-head">' +
    (no ? '<span class="sec-no">' + no + '</span>' : '') +
    '<span class="sec-title">' + title + '</span>' +
    (note ? '<span class="sec-note">' + note + '</span>' : '') +
  '</div>';
}
/* 完整分区 */
function secHTML(no, title, note, bodyHTML){
  return '<section class="sec">' + secHeadHTML(no, title, note) + bodyHTML + '</section>';
}
/* 叙述文字块 */
function narrHTML(label, paras){
  return '<div class="narr"><div class="narr-label">' + label + '</div>' +
    paras.map(p => '<p>' + p + '</p>').join('') + '</div>';
}
/* 网格（情绪板 / 过程稿 / 落地） */
function gridHTML(imgs, phText, colsClass, count){
  const n = gridCount(imgs, count);
  let cells = '';
  for(let i=0;i<n;i++){
    cells += '<div class="cell">' + media(imgs[i], phText + (i+1), '') + '</div>';
  }
  return '<div class="' + colsClass + '">' + cells + '</div>';
}
/* 参考图网格（情绪板等，用真实图片） */
function gridRefHTML(imgs, phText, colsClass, count){
  const n = gridCount(imgs, count);
  let cells = '';
  for(let i=0;i<n;i++){
    cells += '<div class="cell">' + refMedia(imgs[i], phText + (i+1), '') + '</div>';
  }
  return '<div class="' + colsClass + '">' + cells + '</div>';
}
/* 关键词卡片 */
function keysHTML(keys){
  const n = LAYOUT_ONLY ? 4 : (keys.length || 4);
  let cards = '';
  for(let i=0;i<n;i++){
    cards += '<span class="key-card">' + (keys[i] || ('关键词 ' + (i+1))) + '</span>';
  }
  return '<div class="keys">' + cards + '</div>';
}
/* 关键视觉 KV：大图 + 图配文列表 */
function kvHTML(mainSrc, caps, capTexts){
  const main = '<div class="kv-main">' + media(mainSrc, '主视觉 KV 大图', 'ph-kv') + '</div>';
  let list = '';
  caps.forEach((src,i)=>{
    const t = capTexts[i] || '作品说明';
    const parts = t.split(' · ');
    const b = parts[0];
    const s = parts[1] || '';
    list += '<div class="kv-cap">' + media(src, b, 'ph-cap') +
      '<div class="t"><b>' + b + '</b><span>' + s + '</span></div></div>';
  });
  return '<div class="kv">' + main + '<div class="kv-list">' + list + '</div></div>';
}
/* 探索过程网格：每稿带方向说明，放大更详细 */
function exploreGridHTML(imgs, count){
  const n = gridCount(imgs, count);
  let items = '';
  for(let i=0;i<n;i++){
    items += '<div class="explore-item">' +
      '<div class="cell">' + media(imgs[i], '探索稿 ' + (i+1), '') + '</div>' +
      '<div class="explore-meta"><b>方向 ' + (i+1) + '</b><span>方向探索说明占位：气质 / 取舍理由</span></div>' +
    '</div>';
  }
  return '<div class="explore-grid">' + items + '</div>';
}
/* 探索过程网格（参考图版，用真实图片） */
function exploreGridRefHTML(imgs, count){
  const n = gridCount(imgs, count);
  let items = '';
  for(let i=0;i<n;i++){
    items += '<div class="explore-item">' +
      '<div class="cell">' + refMedia(imgs[i], '探索稿 ' + (i+1), '') + '</div>' +
      '<div class="explore-meta"><b>方向 ' + (i+1) + '</b><span>方向探索说明占位：气质 / 取舍理由</span></div>' +
    '</div>';
  }
  return '<div class="explore-grid">' + items + '</div>';
}
/* 联动元素网格：正方形 3D 图标 + 名称 */
function elemsHTML(){
  let cells = '';
  ELEM_ICONS.forEach((it, i)=>{
    const inner = USE_REAL
      ? imgTag(it.src).outerHTML
      : ph('', '元素 ' + (i + 1));
    cells += '<div class="elem-cell">' + inner + '<span>' + it.name + '</span></div>';
  });
  return '<div class="elem-grid">' + cells + '</div>';
}

/* 复盘数据占位 */
function statsHTML(){
  const stats = ['曝光量','互动率','转化提升','设计周期'];
  return '<div class="stats">' + stats.map(s => '<div class="stat"><b>—</b><span>' + s + '</span></div>').join('') + '</div>';
}

/* 把单个项目渲染进目标容器（project.html 使用）—— 案例叙事版式 */
function renderProjectDetail(root, data){
  root.innerHTML = '';
  if(!data){
    root.innerHTML = '<p class="intro-desc">未找到该项目，或项目详情正在整理中。</p>';
    return;
  }
  const pc = (data.pc || []).filter(Boolean);
  const mobile = (data.mobile || []).filter(Boolean);
  const tag = data.id || '01';
  /* 素材充足才走真实图片，否则保持排版骨架 */
  USE_REAL = !LAYOUT_ONLY && (pc.length + mobile.length) >= MIN_RICH;
  const capTexts = [
    '主视觉画面 · 整体调性与主体',
    '氛围营造 · 色彩与光影关系',
    '细节刻画 · 材质与纹理质感',
    '延展应用 · 多场景落地表现'
  ];

  // 0. 开篇 / Hero
  const heroHTML = media(pc[0] || mobile[0] || '', '项目主视觉 / HERO', 'ph-hero');
  const intro =
    '<section class="intro">' +
      '<div class="intro-left">' +
        '<div class="intro-kicker">' + tag + ' · 项目详情</div>' +
        '<h2 class="intro-title">' + data.title + '</h2>' +
        '<p class="intro-desc">' + (data.desc || '') + '</p>' +
        ((data.accents||[]).length ? '<div class="intro-tags">' + data.accents.map(a => '<span>' + a + '</span>').join('') + '</div>' : '') +
      '</div>' +
      '<div class="intro-right">' + heroHTML + '</div>' +
    '</section>';
  root.insertAdjacentHTML('beforeend', intro);

  // ① 项目背景与命题
  const s1 =
    secHTML('①', '项目背景与命题', 'Context · Brief',
      '<div class="split">' +
        narrHTML('项目背景', [
          '此处放置项目背景说明：业务背景、发起节点与所处阶段。',
          '目标受众：核心用户画像与使用场景。',
          '设计命题：用一句话概括本次要回答的设计问题。'
        ]) +
        '<div class="col-media">' + refMedia(pc[1] || '', '语境 / 参考图', 'ph') + '</div>' +
      '</div>'
    );
  root.insertAdjacentHTML('beforeend', s1);

  // ② 联动元素 —— 活动各触点复用的正方形 3D 图标
  const s2 =
    secHTML('②', '联动元素', 'Linked Elements',
      narrHTML('联动元素', [
        '贯穿活动各触点的复用视觉元素：统一的圆润体块、统一光位与材质，保证从主会场到分会场、从 Banner 到弹窗的调性一致。'
      ]) +
      elemsHTML()
    );
  root.insertAdjacentHTML('beforeend', s2);

  // ③ 视觉探索过程（放大、更详细）
  const s3 =
    secHTML('③', '视觉探索过程', 'Exploration',
      narrHTML('探索与迭代', [
        '方向探索：早期尝试的几个视觉方向——写意水墨、工笔重彩、现代几何国风，各自的气质与适配场景。',
        '草图与迭代：从草图到成稿的关键演进节点，以及中途的取舍理由。',
        '定型说明：最终收敛到某一方向的核心原因。'
      ]) +
      exploreGridRefHTML(pc.slice(9, 15), 6)
    );
  root.insertAdjacentHTML('beforeend', s3);

  // ④ 关键视觉定稿
  const s4 =
    secHTML('④', '关键视觉定稿', 'Key Visuals',
      kvHTML(pc[15] || pc[0] || '', pc.slice(16, 20), capTexts)
    );
  root.insertAdjacentHTML('beforeend', s4);

  // ⑤ 落地应用 —— 剩余全部素材瀑布流展示（PC 端）
  const pcRest = pc.slice(20);
  const s5 =
    secHTML('⑤', '落地应用', 'Application',
      '<div class="app-sub">落地展示 · ' + (USE_REAL ? pcRest.length : 4) + ' 张</div>' +
      gridHTML(pcRest, 'PC 作品 ', 'mflow mflow-5', 4)
    );
  root.insertAdjacentHTML('beforeend', s5);

  // ⑥ 设计复盘（含数据占位）
  const s6 =
    secHTML('⑥', '设计复盘', 'Reflection',
      statsHTML() +
      '<div class="split" style="margin-top:30px;">' +
        narrHTML('复盘与反思', [
          '成果：项目达成的核心目标与可量化的结果。',
          '反思：过程中值得沉淀的经验，或下一版可优化点。'
        ]) +
        '<div class="ref-cards">' +
          '<div class="ref-card"><b>成果</b><span>项目达成的关键目标与价值。</span></div>' +
          '<div class="ref-card"><b>亮点</b><span>本次设计中最出彩的处理。</span></div>' +
          '<div class="ref-card"><b>可优化</b><span>下一版可继续打磨的方向。</span></div>' +
        '</div>' +
      '</div>'
    );
  root.insertAdjacentHTML('beforeend', s6);
}

/* 按 id 取项目 */
function getProjectById(id){
  if(!id) return null;
  return projectData.find(p => p.id === id) || projectData[parseInt(id, 10) - 1] || null;
}
