const state = {
  tab: "home",
  selectedScenario: "study",
  selectedSpace: "quiet",
  selectedDuration: "basic",
  selectedDrinks: ["americano"],
  memberPlan: "basic",
  activeSession: null,
};

const image = (name) => `assets/generated/${name}`;
const icon = (name, className = "") =>
  `<svg class="ui-icon ${className}" aria-hidden="true"><use class="icon-outline-layer" href="#icon-${name}"></use><use class="icon-solid-layer" href="#icon-${name}-solid"></use></svg>`;

const flowSteps = [
  ["选择场景", "我要干嘛"],
  ["推荐空间", "去哪坐"],
  ["身份入座", "刷卡 / 识别"],
  ["开始计时", "空间时长"],
  ["使用中", "实时状态"],
  ["续时 / 结束", "二次转化"],
];

const scenarios = [
  {
    id: "study",
    icon: "study",
    title: "我要自习",
    subtitle: "安静区 + 基础咖啡",
    spaceId: "quiet",
    recommend: "安静区单人学习位，推荐 2 小时基础入场",
    price: "¥20起",
    cta: "推荐学习位",
    detail: ["低噪声座位", "可加时到 4 小时", "适合写作业、备考、短时办公"],
  },
  {
    id: "group",
    icon: "group",
    title: "我要小组讨论",
    subtitle: "讨论桌 + 多人套餐",
    spaceId: "group",
    recommend: "讨论区 2/4 人桌，推荐 2 小时小组套餐",
    price: "¥58起",
    cta: "推荐讨论桌",
    detail: ["可锁定时段", "适合课程作业和社团会议", "可一起加购饮品"],
  },
  {
    id: "exhibit",
    icon: "exhibit",
    title: "我要看展",
    subtitle: "展览区 + 限定饮品",
    spaceId: "exhibit",
    recommend: "展览区入场，推荐限定饮品和明信片周边",
    price: "¥26起",
    cta: "推荐展览区",
    detail: ["查看本周小展", "可购买展览周边", "会员有作品提交入口"],
  },
  {
    id: "social",
    icon: "social",
    title: "我要轻社交",
    subtitle: "沙发区 + 双人饮品",
    spaceId: "sofa",
    recommend: "沙发区轻社交位，推荐双人 2 小时套餐",
    price: "¥46起",
    cta: "推荐沙发位",
    detail: ["适合朋友聊天", "低打扰社交区", "可加入学习搭子群"],
  },
  {
    id: "takeaway",
    icon: "takeaway",
    title: "我要外带",
    subtitle: "快速点单 + 自带杯优惠",
    spaceId: "pickup",
    recommend: "外带窗口，不占用空间时长，自带杯减 2 元",
    price: "¥18起",
    cta: "推荐外带窗口",
    detail: ["课间快速拿走", "自带杯 +2 绿色积分", "临期轻食可加购"],
  },
  {
    id: "event",
    icon: "calendar",
    title: "我要参加活动",
    subtitle: "工作坊 / 小展 / 市集",
    spaceId: "event",
    recommend: "活动区席位，推荐报名制工作坊或循环市集",
    price: "¥39起",
    cta: "推荐活动席位",
    detail: ["优先报名活动", "可获得绿色积分", "适合社群运营转化"],
  },
];

const spaceProducts = [
  {
    id: "quiet",
    icon: "seat",
    title: "安静区学习位",
    zone: "A区 12-18号",
    capacity: "剩余 6/8",
    price: 20,
    duration: "2小时",
    desc: "单人低噪声座位，适合自习、办公和备考。",
  },
  {
    id: "group",
    icon: "group",
    title: "小组讨论桌",
    zone: "B区 2/4人桌",
    capacity: "剩余 3桌",
    price: 58,
    duration: "2小时",
    desc: "可讨论、可协作，含基础饮品权益。",
  },
  {
    id: "sofa",
    icon: "social",
    title: "沙发轻社交区",
    zone: "C区 靠窗位",
    capacity: "剩余 4组",
    price: 46,
    duration: "2小时",
    desc: "适合轻聊天、学习搭子见面和短暂停留。",
  },
  {
    id: "exhibit",
    icon: "exhibit",
    title: "展览观展位",
    zone: "展墙 / 明信片台",
    capacity: "本周开放",
    price: 26,
    duration: "不限短停",
    desc: "观展、限定饮品和学生作品周边组合。",
  },
  {
    id: "pickup",
    icon: "takeaway",
    title: "外带窗口",
    zone: "吧台快速取",
    capacity: "约 6 分钟",
    price: 18,
    duration: "不占座",
    desc: "快速点单，自带杯可获得绿色积分。",
  },
  {
    id: "event",
    icon: "calendar",
    title: "活动席位",
    zone: "社区桌 / 工作坊",
    capacity: "剩余 12席",
    price: 39,
    duration: "按活动",
    desc: "工作坊、小展、市集报名和现场参与。",
  },
];

const durationOptions = [
  { id: "basic", label: "2小时基础入场", detail: "普通用户默认权益", price: 0, minutes: 120 },
  { id: "member", label: "4小时会员权益", detail: "基础会员 / 高级会员可用", price: 0, minutes: 240 },
  { id: "plus30", label: "+30分钟加时", detail: "适合快到期续坐", price: 6, minutes: 150 },
  { id: "plus60", label: "+1小时加时", detail: "延长深度学习时间", price: 10, minutes: 180 },
];

const drinkEntries = [
  {
    id: "americano",
    name: "美式入场券",
    price: 20,
    scene: "自习默认款",
    desc: "清爽黑咖，和 2 小时公共座位绑定最清楚。",
    image: "menu-coffee-cups.png",
  },
  {
    id: "latte",
    name: "岛上拿铁",
    price: 24,
    scene: "长时间学习",
    desc: "轻烘豆与牛乳的稳定组合，适合 2-4 小时停留。",
    image: "drink-signatures.png",
  },
  {
    id: "coldbrew",
    name: "青柠冷萃浪",
    price: 26,
    scene: "讨论 / 轻社交",
    desc: "冷萃、青柠气泡和一点海盐，适合小组讨论。",
    image: "drink-signatures.png",
  },
];

const activityTimeline = [
  ["1月", "开业拉新", "打开知名度，沉淀首批会员"],
  ["3/9月", "开学生活", "绑定新生与返校用户"],
  ["4-5月", "学期中办展期", "提高空间使用率与活动收入"],
  ["5-6月", "社区循环", "强化旧书、旧周边交换认同"],
  ["6/12月", "期末自习", "强化学习空间心智"],
  ["7-8月", "暑期考研", "维护暑期现金流"],
];

const peripheralActivities = [
  {
    title: "开业找新月",
    tag: "拉新",
    time: "开业首月",
    image: "opening-month-event.png",
    audience: "新生 / 周边学生",
    conversion: "首批会员",
    join: "99元早鸟会员、旧物交换角和首展招募一起上线。",
  },
  {
    title: "旧书 / 旧周边交换角",
    tag: "循环",
    time: "每周三",
    image: "campus-swap-market.png",
    audience: "返校用户",
    conversion: "绿色积分",
    join: "旧书、杯套、徽章、画材进入循环，积分可抵扣加时。",
  },
  {
    title: "考研自习打卡",
    tag: "自习",
    time: "7-8月",
    image: "study-room-booking.png",
    audience: "考研用户",
    conversion: "月卡 / 加时",
    join: "暑期长线自习用户可预约固定学习位。",
  },
];

const membershipRights = {
  basic: {
    title: "基础空间会员",
    price: "¥99 / 年",
    desc: "5杯基础咖啡券、每日5元券、单次到店延长至4小时。",
    rights: [
      ["空间权益", "消费后可坐4小时"],
      ["预约权益", "提前锁定学习位"],
      ["活动权益", "工作坊优先报名"],
      ["循环权益", "旧物交换积分翻倍"],
    ],
  },
  pro: {
    title: "高级空间会员",
    price: "¥199 / 年",
    desc: "优先预约、活动折扣、展览绿色通道和小组空间权益。",
    rights: [
      ["优先预约", "提前24小时锁定热门时段"],
      ["小组空间", "每月2次讨论桌权益"],
      ["展览权益", "学生作品上墙申请"],
      ["社群权益", "加入学习搭子和创作群"],
    ],
  },
};

const greenActions = [
  { action: "自带杯", points: "+2", benefit: "减 2 元", icon: "takeaway" },
  { action: "旧书交换", points: "+5", benefit: "获得交换资格", icon: "study" },
  { action: "旧画材寄售", points: "+10", benefit: "进入共创展示", icon: "exhibit" },
  { action: "参与循环市集", points: "+20", benefit: "优先摊位", icon: "store" },
  { action: "咖啡渣领取 / 回收打卡", points: "+5", benefit: "循环徽章", icon: "recycle" },
  { action: "临期轻食购买", points: "+3", benefit: "减少浪费", icon: "leaf" },
];

const topTitle = document.querySelector(".top-title span");
const topSubtitle = document.querySelector(".top-title small");
const homeSession = document.querySelector("#homeSession");
const flowStepsEl = document.querySelector("#flowSteps");
const homeMetrics = document.querySelector("#homeMetrics");
const homeScenes = document.querySelector("#homeScenes");
const recommendedSpace = document.querySelector("#recommendedSpace");
const scenarioList = document.querySelector("#scenarioList");
const spaceProductsEl = document.querySelector("#spaceProducts");
const durationOptionsEl = document.querySelector("#durationOptions");
const drinkEntriesEl = document.querySelector("#drinkEntries");
const checkoutSummary = document.querySelector("#checkoutSummary");
const calendarList = document.querySelector("#calendarList");
const memberCard = document.querySelector("#memberCard");
const greenList = document.querySelector("#greenList");
const modal = document.querySelector("#modal");
const modalContent = document.querySelector("#modalContent");

function hydrateStaticIcons() {
  document.querySelectorAll("svg.ui-icon").forEach((svg) => {
    const outline = svg.querySelector("use[href^='#icon-'], use[href^=\"#icon-\"]");
    if (!outline || svg.querySelector(".icon-solid-layer")) return;
    const href = outline.getAttribute("href");
    outline.classList.add("icon-outline-layer");
    const solid = document.createElementNS("http://www.w3.org/2000/svg", "use");
    solid.classList.add("icon-solid-layer");
    solid.setAttribute("href", `${href}-solid`);
    svg.appendChild(solid);
  });
}

function setTab(tab) {
  state.tab = tab;
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.dataset.view === tab);
  });
  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tab);
  });
}

function getScenario() {
  return scenarios.find((item) => item.id === state.selectedScenario) || scenarios[0];
}

function getSpace() {
  return spaceProducts.find((item) => item.id === state.selectedSpace) || spaceProducts[0];
}

function getDuration() {
  return durationOptions.find((item) => item.id === state.selectedDuration) || durationOptions[0];
}

function getSelectedDrinks() {
  return drinkEntries.filter((drink) => state.selectedDrinks.includes(drink.id));
}

function getTotal() {
  const space = getSpace();
  const duration = getDuration();
  const drinks = getSelectedDrinks().reduce((sum, drink) => sum + drink.price, 0);
  const spacePrice = space.id === "pickup" ? 0 : space.price;
  return spacePrice + duration.price + drinks;
}

function openModal(html) {
  modalContent.innerHTML = html;
  hydrateStaticIcons();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function renderHome() {
  const session = state.activeSession;
  topTitle.textContent = session ? "使用中" : "今日空间";
  topSubtitle.textContent = session ? `${session.space.title} · ${session.seat}` : "18/20 可入座";

  homeSession.innerHTML = session
    ? `
      <div class="session-head">
        <span>In-use System</span>
        <strong>${session.remaining}</strong>
      </div>
      <div class="session-ring" aria-label="剩余时间">
        <b>${session.percent}%</b>
        <small>剩余时长</small>
      </div>
      <div class="session-meta">
        <p><strong>${session.space.title}</strong>${session.seat} · ${session.duration.label}</p>
        <p>${session.drinks.length ? session.drinks.map((drink) => drink.name).join(" / ") : "未加购饮品"}</p>
      </div>
      <div class="session-actions">
        <button type="button" data-session-action="renew">续时</button>
        <button type="button" data-session-action="order">加点饮品</button>
        <button type="button" data-session-action="end">结束</button>
      </div>
    `
    : `
      <div class="session-empty">
        <span>未入座</span>
        <strong>先选空间，再点饮品</strong>
        <p>空间时长才是核心商品，咖啡作为入场和停留体验的加购项。</p>
        <button class="primary-btn" type="button" data-go="space">开始预约空间</button>
      </div>
    `;

  flowStepsEl.innerHTML = flowSteps
    .map(
      ([title, desc], index) => `
        <article class="flow-step ${index === 0 ? "active" : ""}">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <strong>${title}</strong>
          <small>${desc}</small>
        </article>
      `
    )
    .join("");

  homeMetrics.innerHTML = spaceProducts
    .slice(0, 4)
    .map(
      (item) => `
        <button class="metric-card" type="button" data-space-product="${item.id}" data-go-after="space">
          <span class="icon-box">${icon(item.icon)}</span>
          <strong>${item.capacity}</strong>
          <small>${item.title}</small>
        </button>
      `
    )
    .join("");

  homeScenes.innerHTML = scenarios
    .slice(0, 4)
    .map(
      (item) => `
        <button class="scene-chip ${state.selectedScenario === item.id ? "active" : ""}" type="button" data-scenario-select="${item.id}">
          <span class="icon-box">${icon(item.icon)}</span>
          <strong>${item.title}</strong>
          <small>${item.price}</small>
        </button>
      `
    )
    .join("");

  renderRecommendation();
}

function renderRecommendation() {
  const scenario = getScenario();
  const space = spaceProducts.find((item) => item.id === scenario.spaceId) || spaceProducts[0];
  recommendedSpace.innerHTML = `
    <div class="recommend-icon">${icon(space.icon)}</div>
    <span>${scenario.title} 推荐</span>
    <h3>${space.title}</h3>
    <p>${scenario.recommend}</p>
    <div class="recommend-meta">
      <strong>${space.capacity}</strong>
      <small>${space.zone} · ${space.duration}</small>
    </div>
    <button class="primary-btn wide" type="button" data-space-product="${space.id}" data-go-after="space">确认空间和时段</button>
  `;
}

function renderScenarios() {
  scenarioList.innerHTML = scenarios
    .map(
      (item) => `
        <article class="scenario-card ${state.selectedScenario === item.id ? "active" : ""}">
          <div class="scenario-icon">${icon(item.icon)}</div>
          <div>
            <span class="eyebrow">${item.subtitle}</span>
            <h3>${item.title}</h3>
            <p>${item.recommend}</p>
            <div class="scenario-meta">
              <span>${item.detail[0]}</span>
              <strong>${item.price}</strong>
            </div>
            <button class="primary-btn" type="button" data-scenario-select="${item.id}" data-go-after="space">${item.cta}</button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderSpace() {
  spaceProductsEl.innerHTML = spaceProducts
    .map(
      (item) => `
        <button class="space-product ${state.selectedSpace === item.id ? "active" : ""}" type="button" data-space-product="${item.id}">
          <span class="icon-box">${icon(item.icon)}</span>
          <strong>${item.title}</strong>
          <em>${item.capacity}</em>
          <small>${item.zone} · ${item.desc}</small>
        </button>
      `
    )
    .join("");

  durationOptionsEl.innerHTML = durationOptions
    .map(
      (item) => `
        <button class="duration-option ${state.selectedDuration === item.id ? "active" : ""}" type="button" data-duration="${item.id}">
          <strong>${item.label}</strong>
          <span>${item.detail}</span>
          <em>${item.price ? `+¥${item.price}` : "已含权益"}</em>
        </button>
      `
    )
    .join("");

  drinkEntriesEl.innerHTML = drinkEntries
    .map(
      (drink) => `
        <button class="drink-entry-card ${state.selectedDrinks.includes(drink.id) ? "active" : ""}" type="button" data-drink-toggle="${drink.id}">
          <img src="${image(drink.image)}" alt="${drink.name}" />
          <span>${drink.scene}</span>
          <strong>${drink.name}</strong>
          <small>¥${drink.price} · 加入空间订单</small>
        </button>
      `
    )
    .join("");

  renderCheckout();
}

function renderCheckout() {
  const space = getSpace();
  const duration = getDuration();
  const drinks = getSelectedDrinks();
  checkoutSummary.innerHTML = `
    <div class="checkout-lines">
      <p><span>空间</span><strong>${space.title}</strong></p>
      <p><span>时长</span><strong>${duration.label}</strong></p>
      <p><span>饮品</span><strong>${drinks.length ? drinks.map((drink) => drink.name).join(" / ") : "暂不加购"}</strong></p>
      <p><span>身份识别</span><strong>会员码 / 到店刷卡</strong></p>
    </div>
    <div class="checkout-total">
      <span>合计</span>
      <strong>¥${getTotal()}</strong>
    </div>
    <button class="primary-btn wide" type="button" data-checkout>结账并开始使用</button>
  `;
}

function renderCalendar() {
  calendarList.innerHTML = `
    <section class="activity-timeline">
      ${activityTimeline
        .map(
          ([month, title, desc]) => `
            <article class="timeline-item">
              <div class="timeline-month">${month}</div>
              <div class="timeline-body">
                <strong>${title}</strong>
                <p>${desc}</p>
              </div>
            </article>
          `
        )
        .join("")}
    </section>
    <section class="section">
      <div class="section-title">
        <h2>活动入口</h2>
        <span class="tiny-note">周边作为活动媒介</span>
      </div>
      <div class="activity-list">
        ${peripheralActivities
          .map(
            (activity, index) => `
              <article class="activity-card">
                <img src="${image(activity.image)}" alt="${activity.title}" />
                <div class="activity-copy">
                  <span class="pill">${activity.time}</span>
                  <h3>${activity.title}</h3>
                  <p>${activity.join}</p>
                  <div class="activity-meta">
                    <span>${activity.audience}</span>
                    <span>${activity.conversion}</span>
                  </div>
                  <button class="text-action" type="button" data-event="${index}">查看详情</button>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderMember() {
  const plan = membershipRights[state.memberPlan];
  memberCard.innerHTML = `
    <h3>${plan.title}</h3>
    <strong>${plan.price}</strong>
    <p>${plan.desc}</p>
    <div class="rights-grid">
      ${plan.rights.map(([name, desc]) => `<div><span>${name}</span><p>${desc}</p></div>`).join("")}
    </div>
  `;
}

function renderGreen() {
  greenList.innerHTML = greenActions
    .map(
      (item, index) => `
        <button type="button" data-green="${index}">
          ${icon(item.icon, "green-action-icon")}
          <span>${item.action}</span>
          <strong>${item.points}</strong>
          <small>${item.benefit}</small>
        </button>
      `
    )
    .join("");
}

function refresh() {
  renderHome();
  renderScenarios();
  renderSpace();
  renderCalendar();
  renderMember();
  renderGreen();
  hydrateStaticIcons();
}

function selectScenario(id) {
  const scenario = scenarios.find((item) => item.id === id);
  if (!scenario) return;
  state.selectedScenario = id;
  state.selectedSpace = scenario.spaceId;
  renderHome();
  renderScenarios();
  renderSpace();
}

function checkout() {
  const space = getSpace();
  const duration = getDuration();
  const drinks = getSelectedDrinks();
  state.activeSession = {
    space,
    duration,
    drinks,
    seat: space.id === "group" ? "B-03桌" : space.id === "pickup" ? "外带窗口" : "A-16座",
    remaining: duration.minutes >= 240 ? "03:42:18" : "01:42:18",
    percent: duration.minutes >= 240 ? 92 : 86,
  };
  closeModal();
  setTab("home");
  renderHome();
}

function openScenario(id) {
  const item = scenarios.find((scenario) => scenario.id === id);
  if (!item) return;
  openModal(`
    <h2 id="modalTitle">${item.title}</h2>
    <p>${item.recommend}</p>
    <ul class="modal-list">
      ${item.detail.map((detail) => `<li>${detail}</li>`).join("")}
    </ul>
    <button class="primary-btn wide" type="button" data-scenario-select="${item.id}" data-go-after="space">按这个场景预约</button>
  `);
}

function openRenew() {
  openModal(`
    <h2 id="modalTitle">续时购买</h2>
    <p>当前空间可继续加时，续时会写入 In-use 仪表盘。</p>
    <div class="renew-grid">
      <button type="button" data-renew="30">+30分钟 <span>¥6</span></button>
      <button type="button" data-renew="60">+1小时 <span>¥10</span></button>
      <button type="button" data-renew="member">会员延长 <span>权益</span></button>
    </div>
  `);
}

function openSessionOrder() {
  openModal(`
    <h2 id="modalTitle">使用中加点</h2>
    <p>饮品会加入当前空间单，不打断计时。</p>
    <div class="modal-drink-strip">
      ${drinkEntries
        .map((drink) => `<button type="button" data-drink-toggle="${drink.id}">${drink.name}<span>¥${drink.price}</span></button>`)
        .join("")}
    </div>
  `);
}

function endSession() {
  const session = state.activeSession;
  state.activeSession = null;
  renderHome();
  openModal(`
    <h2 id="modalTitle">本次使用已结束</h2>
    <p>${session ? `${session.space.title} · ${session.duration.label}` : "空间使用"}已归档，可继续预约下一段空间。</p>
    <ul class="modal-list">
      <li>绿色积分 +2</li>
      <li>本次停留数据进入会员空间记录</li>
      <li>可在我的页面查看身份权益</li>
    </ul>
    <button class="primary-btn wide" type="button" data-close-modal>知道了</button>
  `);
}

function openEvent(index) {
  const activity = peripheralActivities[index];
  if (!activity) return;
  openModal(`
    <img class="modal-image" src="${image(activity.image)}" alt="${activity.title}" />
    <h2 id="modalTitle">${activity.title}</h2>
    <p>${activity.join}</p>
    <ul class="modal-list">
      <li><strong>时间：</strong>${activity.time}</li>
      <li><strong>人群：</strong>${activity.audience}</li>
      <li><strong>转化目标：</strong>${activity.conversion}</li>
    </ul>
    <button class="primary-btn wide" type="button" data-close-modal>报名 / 关注活动</button>
  `);
}

function openGreen(index) {
  const item = greenActions[index];
  if (!item) return;
  openModal(`
    <h2 id="modalTitle">${item.action}</h2>
    <p>把循环行为变成可视化积分，让可持续成为用户愿意持续打开小程序的理由。</p>
    <ul class="modal-list">
      <li><strong>积分：</strong>${item.points} 绿色积分</li>
      <li><strong>权益：</strong>${item.benefit}</li>
      <li><strong>记录：</strong>计入本月循环数据仪表盘</li>
    </ul>
  `);
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;

  if (target.querySelector(".ui-icon")) {
    target.classList.add("is-pressed");
    window.setTimeout(() => target.classList.remove("is-pressed"), 220);
  }

  if (target.dataset.tab) setTab(target.dataset.tab);
  if (target.dataset.go) setTab(target.dataset.go);
  if (target.dataset.scenario) openScenario(target.dataset.scenario);
  if (target.dataset.scenarioSelect) selectScenario(target.dataset.scenarioSelect);
  if (target.dataset.spaceProduct) {
    state.selectedSpace = target.dataset.spaceProduct;
    renderHome();
    renderSpace();
  }
  if (target.dataset.goAfter) setTab(target.dataset.goAfter);
  if (target.dataset.duration) {
    state.selectedDuration = target.dataset.duration;
    renderSpace();
  }
  if (target.dataset.drinkToggle) {
    const id = target.dataset.drinkToggle;
    state.selectedDrinks = state.selectedDrinks.includes(id)
      ? state.selectedDrinks.filter((drinkId) => drinkId !== id)
      : [...state.selectedDrinks, id];
    renderSpace();
    if (state.activeSession) {
      state.activeSession.drinks = getSelectedDrinks();
      renderHome();
    }
  }
  if (target.dataset.checkout !== undefined) checkout();
  if (target.dataset.sessionAction === "renew") openRenew();
  if (target.dataset.sessionAction === "order") openSessionOrder();
  if (target.dataset.sessionAction === "end") endSession();
  if (target.dataset.renew) {
    if (state.activeSession) {
      state.activeSession.remaining = target.dataset.renew === "30" ? "02:12:18" : "02:42:18";
      state.activeSession.percent = target.dataset.renew === "30" ? 94 : 100;
    }
    closeModal();
    renderHome();
  }
  if (target.dataset.event) openEvent(Number(target.dataset.event));
  if (target.dataset.green) openGreen(Number(target.dataset.green));
  if (target.dataset.plan) {
    state.memberPlan = target.dataset.plan;
    document.querySelectorAll("[data-plan]").forEach((button) => {
      button.classList.toggle("active", button.dataset.plan === state.memberPlan);
    });
    renderMember();
  }
  if (target.dataset.closeModal !== undefined) closeModal();
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

refresh();
