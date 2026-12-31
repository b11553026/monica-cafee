const coffeeInfo = {
  "espresso": {name:'濃縮咖啡 Espresso',region:'義大利咖啡文化｜以高壓萃取濃縮咖啡液',desc:'濃郁、厚實，帶有焦糖與可可般的尾韻。適合喜歡純粹咖啡風味的人。',origin:'義式配方豆（本店示範設定）',roast:'中深焙',size:'短杯 30 ml',image:"assets/espresso-new.webp"},
  "americano": {name:'美式咖啡 Americano',region:'義式咖啡延伸｜濃縮咖啡加水',desc:'口感清爽、香氣直接，保留濃縮咖啡的風味，同時更容易入口。',origin:'義式配方豆（本店示範設定）',roast:'中深焙',size:'熱／冰 360 ml',image:"https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=1200&q=85"},
  "latte": {name:'拿鐵 Caffè Latte',region:'義大利｜Espresso 與蒸氣牛奶',desc:'綿密牛奶帶出咖啡的堅果與可可香，口感圓潤柔和，是經典日常選擇。',origin:'義式配方豆（本店示範設定）',roast:'中焙',size:'熱／冰 360 ml',image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=85"},
  "cappuccino": {name:'卡布奇諾 Cappuccino',region:'義大利｜濃縮咖啡、熱牛奶與奶泡',desc:'咖啡、牛奶與細緻奶泡比例平衡，入口輕盈，咖啡存在感比拿鐵更鮮明。',origin:'義式配方豆（本店示範設定）',roast:'中深焙',size:'熱 240 ml',image:"https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=1200&q=85"},
  "flatwhite": {name:'澳式馥芮白 Flat White',region:'澳洲／紐西蘭咖啡文化｜雙份濃縮與細奶泡',desc:'以細緻微奶泡呈現滑順質地，咖啡風味集中，奶感與咖啡香取得平衡。',origin:'義式配方豆（本店示範設定）',roast:'中焙',size:'熱 180–200 ml',image:"https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=1200&q=85"},
  "mocha": {name:'摩卡咖啡 Caffè Mocha',region:'義式咖啡延伸｜濃縮咖啡、牛奶與巧克力',desc:'巧克力甜香融合咖啡的微苦，口感濃厚，適合喜歡甜點系咖啡的人。',origin:'義式配方豆（本店示範設定）',roast:'中深焙',size:'熱／冰 360 ml',image:"https://images.unsplash.com/photo-1579888944880-d98341245702?auto=format&fit=crop&w=1200&q=85"},
  "coldbrew": {name:'冷萃咖啡 Cold Brew',region:'冷水長時間浸泡｜常見於現代精品咖啡店',desc:'以低溫長時間萃取，口感通常柔和、酸感較低，帶有可可、堅果或熟果調性。',origin:'依當季單品豆調整；產地請依每日豆單',roast:'中焙',size:'冰 360 ml',image:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1200&q=85"},
  "pour": {name:'手沖單品咖啡 Pour Over',region:'依豆款而定｜以濾杯手沖呈現產區特色',desc:'透過水溫、研磨與注水控制，呈現不同產區的花香、果酸、茶感與甜感。',origin:'衣索比亞／哥倫比亞／瓜地馬拉等當季輪替',roast:'依豆款',size:'熱 240 ml',image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85"},
  "ethiopia": {name:'衣索比亞耶加雪菲 Ethiopia Yirgacheffe',region:'衣索比亞・南方產區｜常見水洗處理風味',desc:'常見白花、柑橘、檸檬茶與細緻果酸調性，香氣明亮、尾韻乾淨。實際風味依莊園與批次而異。',origin:'衣索比亞・耶加雪菲（示範豆款）',roast:'淺焙',size:'手沖 240 ml',image:"https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85"},
  "colombia": {name:'哥倫比亞單品 Colombia',region:'哥倫比亞・安地斯山區咖啡產帶',desc:'常見紅糖、焦糖、堅果與熟果甜感，酸甜平衡，適合想探索單品咖啡的人。風味依處理法與批次而異。',origin:'哥倫比亞（示範豆款；莊園依當季豆單）',roast:'中焙',size:'手沖 240 ml',image:"https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85"},
  "guatemala": {name:'瓜地馬拉安提瓜 Guatemala Antigua',region:'瓜地馬拉・安提瓜火山谷地',desc:'常見可可、烤堅果與柑橘調性，口感扎實、甜感明確，適合喜歡平衡厚度的人。',origin:'瓜地馬拉・安提瓜（示範豆款）',roast:'中焙',size:'手沖 240 ml',image:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=85"},
  "decaf": {name:'低咖啡因咖啡 Decaf',region:'依原豆產地與脫咖啡因處理法而定',desc:'保留咖啡香氣，同時降低咖啡因含量。仍可能含有少量咖啡因，並非完全零咖啡因。',origin:'依當季低咖啡因豆款標示',roast:'依豆款',size:'熱／冰 360 ml',image:"https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=85"},
};
const modal = document.querySelector('#coffee-modal');
const closeButtons = document.querySelectorAll('[data-close-coffee]');
let lastCoffeeTrigger = null;
function closeCoffeeModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastCoffeeTrigger) lastCoffeeTrigger.focus();
}
document.querySelectorAll('.coffee-open').forEach(button => {
  button.addEventListener('click', () => {
    const item = coffeeInfo[button.dataset.coffee];
    if (!item || !modal) return;
    lastCoffeeTrigger = button;
    document.querySelector('#coffee-modal-image').src = item.image;
    document.querySelector('#coffee-modal-image').alt = item.name;
    document.querySelector('#coffee-modal-region').textContent = item.region;
    document.querySelector('#coffee-modal-title').textContent = item.name;
    document.querySelector('#coffee-modal-desc').textContent = item.desc;
    document.querySelector('#coffee-modal-origin').textContent = item.origin;
    document.querySelector('#coffee-modal-roast').textContent = item.roast;
    document.querySelector('#coffee-modal-size').textContent = item.size;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.coffee-close').focus();
  });
});
closeButtons.forEach(button => button.addEventListener('click', closeCoffeeModal));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeCoffeeModal();
});
document.querySelectorAll('.coffee-filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.coffee-filter').forEach(filter => filter.classList.toggle('active', filter === button));
    const category = button.dataset.coffeeFilter;
    document.querySelectorAll('.coffee-card').forEach((card, index) => {
      const id = card.querySelector('.coffee-open').dataset.coffee;
      const type = ['espresso','americano','latte','cappuccino','flatwhite','mocha'].includes(id) ? '義式' :
                   ['pour','ethiopia','colombia','guatemala'].includes(id) ? '單品' : '其他';
      card.hidden = category !== '全部' && category !== type;
    });
  });
});
