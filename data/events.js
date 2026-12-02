/* ============================================================
 * 噬界者诸天纪 · 剧情事件正文（v10.1）
 * ------------------------------------------------------------
 * 这里只放文本与选项效果，改剧情不用动主程序。
 * text 是段落数组，一段一行；界面不会自动空行。
 * 触发条件写在 when() 里，返回 true 就弹。
 *
 * 【文本归属】
 *  · 事件 1~8（吃/意识恢复/未知的本质/寿元的应用/身体补完计划/
 *    高墙的破碎/意外的窥视/我命令，我看见）的标题、正文、选项文案
 *    全部恢复为作者原始手稿（见提示词目录《简要说明·02 剧情事件》
 *    与《游戏流程提示词.md》），未再改写。
 *  · 事件 9（真理的捷径）与新增的 10 个事件（order_echo_dark/
 *    order_echo_horror/order_echo_god/first_body_dark/
 *    first_body_horror/first_body_god/split/
 *    act1_end_dark/act1_end_horror/act1_end_god）
 *    是 v10 第一幕流程的补充内容，由程序侧编排。
 *
 * 【机制效果】
 *  · 所有 when() 触发条件、act() 效果均与 v10 现状保持一致，未改动。
 *  · act 只使用 S、log(cat,msg)、UI.dirty.add('all')，不引入新全局。
 *
 * 【新增事件的程序钩子】（详见 story.md 第 4 节）
 *  · first_body_* : onBodyPartBuilt() 第一次被调用时置 S.flags.firstPartBuilt=true，
 *                 并按 S.flags.bodyLine 主动触发对应 id；when() 同条件作兜底。
 *  · split      : onBodyPartBuilt() 里 horror_node>=2 时 Story.trigger('split')。
 *                 产出递减公式在 bodyRate()（-12%/座，议事厅 +20%，下限 35%）。
 *  · act1_end_* : checkAct1End() 判定「本线末位研究完成 + 至少两处部位长成」后
 *                 Story.trigger('act1_end_'+S.flags.bodyLine)，并置 S.flags.act1Done=true。
 *                 三线各有一份收束文本：dark 壁那边的味道 / horror 对岸的呼吸 / god 门缝。
 *  · order_echo_* : 依赖 S.explore.done.order 与 S.flags.bodyLine，按三条路线
 *                 各给一套文本与选项，靠 when() 轮询触发。
 *                 「号令」降身躯造价已由主程序 bodyCostMult() 实现
 *                 （每研究一次 -9%，下限 20%）。
 *  · first_body_dark/horror/god、split、act1_end_dark/horror/god 由程序主动触发，
 *    when() 同条件作为兜底；order_echo_* 没有程序钩子，只靠 when() 轮询。
 * ============================================================ */
/* 神明线 · 神圣的战争 → 落第二幕并放开战场（自走棋） */
function godStartHolyWar(){
  S.flags.act2Line='god';
  S.flags.transitionCommitted=true;
  S.flags.godGloryDone=true;
  log('sys', '【圣战】神国的门开了。第一批灵魂提着自己的光走出去。');
  try{ UI.playAct2Cutscene('god', null, function(){ enterAct2('god'); }); }
  catch(e){ enterAct2('god'); }
}
window.STORY_EVENTS = {

  /* ---------------- 事件1 · 吃 ---------------- */
  eat: {
    title: '吃',
    when: function(){ return (S.mawClicks||0) >= BAL("story.events.eat.when.operand"); },
    text: [
      '好饿，我好饿。',
      '这是你的想法。',
      '饥饿感如同烈火，灼烧着你，要将你彻底的拖入死亡。',
      '周边是一片黑暗，你感受不到自己的形体。',
      '死亡威胁着你。',
      '我需要进食！',
      '你号令着嘴张开，但是，你真的存在嘴吗？',
      '但这样的号令确实可以使得饥饿感略有缓解，于是你不停号令……'
    ],
    choices: [
      { label: '我吃吃吃', desc: '每一口都更饱一点',
        act: function(){ S.flags.eatMult = (S.flags.eatMult || 1) * BAL("story.events.eat.choices.0.act.operand"); } }
    ]
  },

  /* ---------------- 事件2 · 意识恢复 ---------------- */
  awake: {
    title: '意识恢复',
    when: function(){ return (S.mawClicks||0) >= BAL("story.events.awake.when.operand"); },
    text: [
      '随着你的进食，你的寿元充足了起来，死亡的威胁大大缓解。',
      '摆脱死亡带来的阴影，你终于有机会好好思考你的处境。',
      '记忆片段闪过，但模糊不清。',
      '你放弃了回忆过去。',
      '你尝试感受身体。',
      '空荡荡的，饥饿感始终如影随形，灼烧着。',
      '下意识的，你又号令了一次张嘴，一股说不清道不明的东西自无形之中而诞生，你捕捉住了它。'
    ],
    choices: [
      { label: '这是什么？', desc: '在「本源」之下，多出一页「探究」',
        act: function(){
          S.flags.exploreOpen = true;
          S.ui.tab = 'explore';
          UI.dirty.add('all');
          log('sys', '【探究】你学会了把东西喂给一个问题——它会慢慢长出答案。');
        } }
    ]
  },

  /* ---------------- 事件3 · 未知的本质 ---------------- */
  essence: {
    title: '未知的本质',
    when: function(){ return !!(S.explore && S.explore.done && S.explore.done.essence); },
    text: [
      '这未知的物质，或许不能称之为物质，难道是精神吗，可是也并不像精神。',
      '你称之为物质精神二态体。',
      '简直是天才一般的命名。',
      '总之，这未知无时无刻不在被消耗着，以一种莫名的方式支持着你每一次号令，支持着你每一刻思绪的存在。',
      '你命名为寿元。'
    ],
    choices: [
      { label: '这有什么用？', desc: '解锁后续探究',
        act: function(){
          S.flags.homeStage = Math.max(S.flags.homeStage || 0, 1);
          S.flags.exploreOpen = true;
          S.flags.namedLife = true;
        } },
      { label: '看起来有点说法', desc: '解锁后续探究',
        act: function(){
          S.flags.homeStage = Math.max(S.flags.homeStage || 0, 1);
          S.flags.exploreOpen = true;
          S.flags.namedLife = true;
        } }
    ]
  },

  /* ---------------- 事件4 · 寿元的应用 ---------------- */
  apply: {
    title: '寿元的应用',
    when: function(){ return !!(S.explore && S.explore.done && S.explore.done.apply); },
    text: [
      '你肚子很饿，尽管每次号令能够给自己带来饱腹感，你还是想吃点甜的。',
      '你把视线投向了寿元，这是自己唯一能够确切感受到的东西。',
      '你尝试发出了号令。',
      '「甜的食物！」',
      '随着你不断进食，逐渐富裕起来的寿元，被号令之后，从那浩如烟海中抽出了一丝，在你面前确切地形成了……白糖。',
      '你并没有因为寿元没有变出正常的食物而伤心，而是注意到了寿元竟然可以被转化为物质。',
      '只要号令得足够准确，或者是直接呼唤出了名词，这意味着什么？',
      '「天地孕育，赐福世间诸灵，千般万般诸境变化，幸得垂怜，可得大道之理，奇妙无穷之气——一缕灵气！」',
      '只见那股玄之又玄的能量出现在你的眼前。',
      '你并没有在意那几乎被抽空的寿元。',
      '你颤抖着，尽管你现在还没有身躯，但你认为自己应该这么做。'
    ],
    choices: [
      { label: '世界的真理已经展开！', desc: '几乎抽空了你的寿元',
        act: function(){
          /* 真理的代价：寿元保留 20%（即扣除 80%）。
             直接乘以 0.2，不取整、不设下限——否则寿元低于 1200 时，
             旧的 Math.max(300, …) 会使实际扣除不足 80%，甚至不降反增。 */
          S.res[0] *= BAL("story.events.apply.choices.0.act.S_res_0");
          S.flags.exploreOpen = true;
          log('sys', '【寿元】你把大半条命换成了一个答案。');
        } }
    ]
  },

  /* ---------------- 事件5 · 身体补完计划 ---------------- */
  bodyplan: {
    title: '身体补完计划',
    when: function(){ return !!(S.explore && S.explore.done && S.explore.done.bodyplan); },
    text: [
      '缺失躯体所带来的异样感，始终像一根刺扎在你的心里。',
      '寿元……',
      '或许，借此，你能拥有一具举手投足间，拥有着无上威能的强大躯体。'
    ],
    choices: [
      { label: '就让世界感受触手怪的可怖吧！', desc: '黑暗向 · 身体补全',
        act: function(){ S.flags.bodyLine = 'dark'; S.flags.homeStage = BAL("story.events.bodyplan.choices.0.act.S_flags_homeStage"); } },
      { label: '数值正是成王的理由！', desc: '恐怖向 · 身体补全',
        act: function(){ S.flags.bodyLine = 'horror'; S.flags.homeStage = BAL("story.events.bodyplan.choices.1.act.S_flags_homeStage"); } },
      { label: '不是，哥们，你怎么库库冒圣光啊？', desc: '神明向 · 身体补全',
        act: function(){ S.flags.bodyLine = 'god'; S.flags.homeStage = BAL("story.events.bodyplan.choices.2.act.S_flags_homeStage"); } }
    ]
  },

  /* ---------------- 事件6 · 高墙的破碎（黑暗线） ---------------- */
  wall_break: {
    title: '高墙的破碎',
    when: function(){ return !!(S.flags.bodyLine === 'dark' && S.explore.done && S.explore.done.dark2); },
    text: [
      '那层无形的屏障终于被击破。',
      '你缓缓睁开了双眼。',
      '霎时周边千万里之地，你意识所覆盖之处，一切尽收于你眼底。',
      '你身处于诸天万界缝隙之处，无穷能量与物质喷涌又消逝。',
      '这里是位面的起源之地，亦是消亡之所在。'
    ],
    choices: [
      { label: '不择手段的让世界毁灭吧', desc: '（无）', act: function(){} }
    ]
  },

  /* ---------------- 事件7 · 意外的窥视（恐怖线） ---------------- */
  peek: {
    title: '意外的窥视',
    when: function(){ return !!(S.flags.bodyLine === 'horror' && S.explore.done && S.explore.done.horror3); },
    text: [
      '对于科纳文明来说，这是值得庆祝的一天。',
      '伟大的学者默克，主持建造的天文望远镜在今日落成，',
      '巧妙地利用了宇宙持续扩张的边界的拓扑结构，使得科纳文明的视野将前无所有的扩大，',
      '全宇宙最顶尖的大脑齐聚于主控室，屏息凝神地盯着巨大的屏幕，',
      '宇宙与宇宙的边界之间究竟存在着什么？',
      '那满是雪花的屏幕逐渐清晰……',
      '一颗眼睛两个眼睛三个眼睛无穷多个眼睛，顿时整个屏幕挤满了密密麻麻的眼睛，',
      '主控室中顶尖的生物脑纷纷炸开，血雾弥漫，',
      '「看到你了！」'
    ],
    choices: [
      { label: '偷窥狂不得好死', desc: '记下这个位面的坐标', act: function(){ S.flags.knownCoord = true; } },
      { label: '我只是存在而已', desc: '记下这个位面的坐标', act: function(){ S.flags.knownCoord = true; } }
    ]
  },

  /* ---------------- 事件8 · 我命令，我看见（神明线） ---------------- */
  command: {
    title: '我命令，我看见',
    when: function(){ return !!(S.flags.bodyLine === 'god' && S.explore.done && S.explore.done.god3); },
    text: [
      '你身处于位面的夹缝之间，',
      '在这里，有着极其丰厚的能量与物质，',
      '正适合你把坚固基石铺开，汲取寿元，',
      '最后，拯救世界。'
    ],
    choices: [
      { label: '不对，你不是要来毁灭世界的吗？', desc: '', act: function(){} },
      { label: '神爱世人', desc: '', act: function(){} }
    ]
  },

  /* ---------------- 事件9 · 真理的捷径（第二次探究开始时） ---------------- */
  shortcut: {
    title: '真理的捷径',
    when: function(){ return false; },   /* 由 expStart 主动触发，不靠轮询 */
    text: [
      '你苦思冥想，却难以找到答案。',
      '太慢了。',
      '攒下的寿元堆在一旁。',
      '你忽然想到：号令能换物质，能不能换个答案？',
      '略微开口，寿元便急剧减少，你急忙止损。',
      '那更小一点呢？',
      '减少的寿元不像先前这么多了，',
    ],
    choices: [
      { label: '真理的大门已经被打开了', desc: '别人努力研究，虚浮不堪，而你依靠寿元加速，基础扎实',
        act: function(){
          S.flags.canAccel = true;
          log('sys', '【号令】你把寿元推进探究里——烧得很快，答案也来得很快。');
        } },
      { label: '慢一点也无妨。', desc: '享受解题的乐趣。',
        act: function(){
          S.flags.canAccel = true;
        } }
    ]
  },

  /* ---------------- 事件10 · 号令的余响（新增 · 三线各一版） ---------------- */
  /* 号令研究第一次完成后触发；文本与选项按 S.flags.bodyLine 分成三条路线。
     三条都只置 S.flags.orderEcho（旧存档兼容）；降身躯造价由主程序
     bodyCostMult() 按 expDone('order') 结算。 */
  order_echo_dark: {
    title: '号令的余响',
    when: function(){
      return !!(S.flags.bodyLine === 'dark' && !S.story.order_echo
        && S.explore && S.explore.done && S.explore.done.order >= BAL("story.events.order_echo_dark.when.S_explore_done_order_"));
    },
    text: [
      '你想让黑暗里长出第一块肉。',
      '第一次，你喊了很长一串：从哪儿长、长多厚、往哪个方向探。',
      '黑暗动了动，吐出一小块歪歪扭扭的东西，寿元却薄了一层。',
      '你盯着它看了很久，忽然觉得不对。',
      '它根本没听懂那么长的句子，只听懂了最后那个“长”字。',
      '第二次，你只喊了一个字。',
      '那块肉照样长了出来，甚至比上回更快。',
      '你试着把命令再削短。',
      '削到后来，连字都不用了——念头刚起，黑暗里的东西就先动了起来。',
      '它们比你更早知道你要什么。',
      '这让你有点不安，又有点欣喜。',
      '毕竟省下来的每一口气，最后都会变成新的肉。'
    ],
    choices: [
      { label: '把长话削成一个字。', desc: '字咬得越紧，往后长肉越省。',
        act: function(){
          S.flags.orderEcho = true;
          log('sys', '【号令】长话削成一个字，黑暗里的肉先于声音动了。');
        } }
    ]
  },

  order_echo_horror: {
    title: '号令的余响',
    when: function(){
      return !!(S.flags.bodyLine === 'horror' && !S.story.order_echo
        && S.explore && S.explore.done && S.explore.done.order >= BAL("story.events.order_echo_horror.when.S_explore_done_order_"));
    },
    text: [
      '你试着下了一道很长的号令。',
      '话还没说完，黑暗里就有什么东西跟着念了一遍。',
      '它念得比你慢，一字不落，像在学。',
      '你停下来。它也跟着停了。',
      '你换了一句短的。',
      '它这次跟得很快，几乎和你同时收声。',
      '你忽然明白：号令不是喊给世界听的，是喊给黑暗里那些正在学你的东西听的。',
      '你说得越长，它们学得越杂。',
      '你试着只留下最必要的两个字。',
      '黑暗里安静了一瞬，然后整片暗处同时应了一声。',
      '那不是回声。',
      '是很多张嘴，第一次用同一个声音说话。'
    ],
    choices: [
      { label: '让它们学同一句话。', desc: '话压得越短，往后长节点越省。',
        act: function(){
          S.flags.orderEcho = true;
          log('sys', '【号令】黑暗里学你说话的东西，第一次和你同时收声。');
        } }
    ]
  },

  order_echo_god: {
    title: '号令的余响',
    when: function(){
      return !!(S.flags.bodyLine === 'god' && !S.story.order_echo
        && S.explore && S.explore.done && S.explore.done.order >= BAL("story.events.order_echo_god.when.S_explore_done_order_"));
    },
    text: [
      '你学着经文里的样子，朝夹缝下了一道很长的号令。',
      '天地孕育、诸灵俯首、万道归流——你几乎把能想到的词都念了一遍。',
      '夹缝里的光闪了闪，像在打哈欠。',
      '什么都没有发生。',
      '你停下来，觉得自己像个对着空山念经的傻子。',
      '第二次，你只说了一个字：“起。”',
      '脚下那点还没聚拢的光应声一亮，凝成一块温热的石头。',
      '你愣了愣。',
      '原来神谕不需要长，只需要准确即可。',
      '你开始练习把整段经文压成一个字。',
      '压到最后，也许连一个字都不用。',
      '到那时，世界会先于你的声音，替你完成。'
    ],
    choices: [
      { label: '把经文压成一个字。', desc: '神谕越简，往后铺基石越省。',
        act: function(){
          S.flags.orderEcho = true;
          log('sys', '【号令】整段经文压成一个字，石头应声而起。');
        } }
    ]
  },

  /* ---------------- 事件11 · 第一座身躯（新增 · 三线各一版） ---------------- */
  /* 首次建成身躯部位后触发；三个事件按 S.flags.bodyLine 分流。
     !S.story.first_body 只用于旧存档兼容（旧版只弹一次通用事件）。 */
  first_body_dark: {
    title: '第一块肉',
    when: function(){
      return !!(S.flags && S.flags.bodyLine === 'dark' && S.flags.firstPartBuilt
        && !S.story.first_body);
    },
    text: [
      '第一块躯体长出来的时候，你正在数自己还剩多少寿元，以打发无聊的时光。',
      '数到一半，忽地震颤了一下',
      '不是疼。是痒，痒得你想伸手进去挠。',
      '你低头，看见一块暗红色的东西从自己的意识中冒出来，表面湿漉漉的，还在轻轻收缩。',
      '它没有骨头，也没有关节。',
      '你试着碰它。它立刻裹住你的指尖，往回吞了半寸。',
      '你抽回手。它不甘心地缩了缩，开始转向黑暗。',
      '夹缝里漂着的碎石、死光，被它一缕一缕吸过去。',
      '吸进去的东西在它体内转了一圈，吐出来时，已经被转换成了寿元',
      '你静静的看着寿元，任由它四处飘荡',
      '从今往后，万事不必亲力亲为',
      '你看着它吞食的样子，忽然分不清——是你在养它，还是它在养你。',
      '它又轻轻缩了一下，像是在笑。'
    ],
    choices: [
      { label: '再喂它一点。', desc: '喂饱了，它才有力气替你吃。',
        act: function(){} },
      { label: '让它先饿着。', desc: '饿着的东西，才认得清主人。',
        act: function(){} }
    ]
  },

  first_body_horror: {
    title: '第一只眼',
    when: function(){
      return !!(S.flags && S.flags.bodyLine === 'horror' && S.flags.firstPartBuilt
        && !S.story.first_body);
    },
    text: [
      '第一座节点落成的时候，你以为是多长了一只耳朵。',
      '因为你先听见了心跳。',
      '那声音不在体内，在外面，隔着一层薄薄的黑暗，一下，一下。',
      '你循着声音找过去，才看见它——一只眼，长在没有脸的地方。',
      '它没有眼皮，也没有眼白，只有一颗漆黑的瞳仁，正对着你。',
      '你试着从它看出去。',
      '视角翻了个面。',
      '你看见一团蜷在黑暗里的东西：没有形状，边缘不停蠕动，',
      '那是你。',
      '你和它对视了很久。谁都没动。',
      '最后是它先眨的眼。',
      '你忽然有个很轻的念头：以后再长几座，是不是就能从四面八方一起看自己了。',
    ],
    choices: [
      { label: '让它睁着。', desc: '有东西盯着，总比一个人发慌好。',
        act: function(){} },
      { label: '把视线挪开。', desc: '被自己看久了，会想不起自己是谁。',
        act: function(){} }
    ]
  },

  first_body_god: {
    title: '第一块基石',
    when: function(){
      return !!(S.flags && S.flags.bodyLine === 'god' && S.flags.firstPartBuilt
        && !S.story.first_body);
    },
    text: [
      '第一块基石落下去的时候，没有声音。',
      '夹缝太深，连回声都懒得传回来。',
      '你等了很久，你很有耐心的',
      '终于，眼前的空间变得方方正正的',
      '在诸天万界的夹缝之中，你开辟出了稳定的空间，',
      '所有途经于此的能量与物质被消融为寿元，同时支出一小部分以换取稳定的空间',
      '你切实的感受着这片空间',
      '很奇特',
      '你试着把寿元渡进去',
      '它安安静静地接住，寿元顺着石纹爬开，发光照亮了这一小小的空间',
      '你看到了那些死去的生灵，他们的灵魂被光吸引而来，带着祥和的表情融入基石',
    ],
    choices: [
      { label: '世间苦难繁多，神明悲哀，于是召来神国庇佑', desc: '更多，更多的基石',
        act: function(){} },
      { label: '这日子什么时候才到头啊', desc: '我也不知道。',
        act: function(){} }
    ]
  },

  /* ---------------- 事件12 · 一分为三（恐怖线，新增） ---------------- */
  split: {
    title: '一分为三',
    when: function(){
      return !!(S.flags && S.flags.bodyLine === 'horror' && !S.story.split
        && S.buildings && (S.buildings.horror_node || 0) >= BAL("story.events.split.when.operand"));
    },
    text: [
      '第二个节点长出来的时候，你听见有人在说话。',
      '"这块归我。"',
      '"凭什么。"',
      '"凭我先睁的眼。"',
      '你盯着那两块意识节点，看它们吵得翻天覆地',
      '"烦死了，快闭嘴！"',
      '"你闭嘴!"',
      '你还想说什么，发现自己竟然说不了话，惊恐……哦，我也是意识节点，那没事了',
      '也许以后，你再也不能够以你来代称，应该以你们来代称了。',
      '但是现在最重要的还是得考虑一下，过会儿吃什么'
    ],
    choices: [
      { label: '是啊，吃什么', desc: '吃饭实在是世界上最大的事情',
        act: function(){
          S.flags.splitDone = true;
          S.story.split = true;
          log('sys', '【身躯】恭喜，现在有三个你了！嗯……马上就要有第4个了');
        } },
      { label: '肃静！', desc: '我们应该坐下来谈谈过会儿明天吃什么',
        act: function(){
          S.flags.splitDone = true;
          S.story.split = true;
          log('sys', '【身躯】意识议事厅可以降低，随着意识节点增加，导致的寿元产出损耗');
        } }
    ]
  },

  /* ---------------- 事件13 · 夹缝之外（第一幕收束 · 三线各一版） ---------------- */
  /* 与 checkAct1End() 同条件：本线末位研究完成 + 该线每一个部位都长成过
     （god 线只有一处部位，故 1 座即算长齐）。
     不看 S.flags.act1Done——
     那是"已收束"的标记，若事件因故漏弹，这里还能补上。
     when 只读 S：三线部位表按 BODY_PARTS 硬写在这里，不引外部常量。
     主程序按 S.flags.bodyLine 拼 id 主动触发（act1_end_dark/horror/god），
     when() 同条件作兜底。三条线各写各的收束：
     黑暗线是"饿着等"，恐怖线是"很多个一起看"，神明线是"把门留着，等光够亮"。 */
  act1_end_dark: {
    title: '隔墙有耳',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'dark') return false;
      if(S.story.act1_end_dark) return false;
      var d = S.explore && S.explore.done; if(!d) return false;
      if(!(d.dark5 > BAL("story.events.act1_end_dark.when.d_dark5_"))) return false;
      var built = ((S.buildings && S.buildings.dark_core) || 0)
                + ((S.buildings && S.buildings.dark_net) || 0);
      return built >= BAL("story.events.act1_end_dark.when.operand");
    },
    text: [
      '你长成了。',
      '从一团只会喊饿的东西，长成了有手、有牙、有算计的形状。',
      '狭小的夹缝已经满足不了你想要吞噬一切的贪欲了',
      '位面在浓稠的虚空中沉浮。',
      '有的亮，有的暗，有的正在死去。时而隐去，时而出现。',
      '你没有急着过去。',
      '你把触手同时贴上好几个位面的世界壁。',
      '很薄。',
      '薄到能感觉到位面里，有人在走动、在争吵、在睡觉。',
      '真是鲜美的食物啊……',
      '每一个都够你吃很久。',
      '可是你现在的你太孱弱了，根本不足以吞噬一个位面',
    ],
    choices: [
      { label: '你给我等着', desc: '人是铁，饭是钢，饿了就要吃饭',
        act: function(){
          S.flags.act1Done = true;
          S.flags.act1Line = S.flags.bodyLine;
          log('sys', '【第一幕】你盯着附近悬浮的位面，身体逐渐控制不住……');
        } },
      { label: '你必须想象你是不饥饿的', desc: '精神食粮也是食粮，想象一下也能填饱肚子……吧？',
        act: function(){
          S.flags.act1Done = true;
          S.flags.act1Line = S.flags.bodyLine;
          log('sys', '【第一幕】要忍得住，想得开。输了还是赢了？你说吃饱了');
        } }
    ]
  },

  act1_end_horror: {
    title: '对岸的呼吸',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'horror') return false;
      if(S.story.act1_end_horror) return false;
      if(!S.story.split) return false;
      var d = S.explore && S.explore.done; if(!d) return false;
      if(!(d.horror5 > BAL("story.events.act1_end_horror.when.d_horror5_"))) return false;
      var built = ((S.buildings && S.buildings.horror_node) || 0)
                + ((S.buildings && S.buildings.horror_hall) || 0);
      return built >= BAL("story.events.act1_end_horror.when.operand");
    },
    text: [
      '你长成了。',
      '不，是你们长成了。',
      '两座节点，两双眼睛，后来又是第三双、第四双。',
      '现在它们一起睁开，看向四周浮浮沉沉的各个位面。',
      '诸天万界都是在一个巨大的粘稠的虚空海之中浮浮沉沉，比较小的位面轻而易举就可以被巨大的洪流推动',
      '你任由自己随着洪流移动，',
      '啪叽一声，落在了一个位面的世界壁上',
      '你身上密密麻麻的意识都朝这个位面里面看去',
      '"哇，好大一个位面啊！"',
      '"别一副没见过世面的模样，蠢死了"',
      '"我就是你，你在骂你自己吗？"',
      '有一双眼睛把视线贴上薄壁，听了听。',
      '对面很吵：有人在祷告，有人在哭，有人在敲钟。',
      '听着听着，那口钟忽然停了。',
      '占星学会的天才，年纪轻轻便已成为占星学会副会长的伯特莱姆，',
      '只道是寻常夜晚，伯特兰姆照例仰视天外天，观察着星辰的变化，但是……',
      '奇怪，天上怎么多了这么多的星星？不对，这不是星星！',
      '你们一起笑了。',
      '不着急。',
    ],
    choices: [
      { label: '继续看着。', desc: '解锁关于该位面的剧情链',
        act: function(){
          S.flags.act1Done = true;
          S.flags.act1Line = S.flags.bodyLine;
          S.flags.horrorDescend = false;
          log('sys', '【第一幕】你们俯瞰着那位面众生因你们的注视而引起的纷乱，有趣，有趣！');
        } },
      { label: '准备降临', desc: '解锁关于该位面的剧情链',
        act: function(){
          S.flags.act1Done = true;
          S.flags.act1Line = S.flags.bodyLine;
          S.flags.horrorDescend = true;
          log('sys', '【第一幕】小点声，别把他们给吓跑了。');
        } }
    ]
  },

  act1_end_god: {
    title: '你们等我',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'god') return false;
      if(S.story.act1_end_god) return false;
      var d = S.explore && S.explore.done; if(!d) return false;
      if(!(d.god4 > BAL("story.events.act1_end_god.when.d_god4_"))) return false;
      var built = (S.buildings && S.buildings.god_base) || 0;
      return built >= BAL("story.events.act1_end_god.when.operand");
    },
    text: [
      '基石铺到了尽头。',
      '你在夹缝里圈出的那片空间，如今有了边、有了光、有了回声。',
      '无数死去的灵魂顺着光游进来，安安静静地伏在基石上。',
      '你站在自己的神国边缘，往外看。',
      '说是诸天万界的夹缝，更准确来说，你正身处于浓稠的虚空海中',
      '在这一片无际的海洋之中，诸天万界或璀璨或迟暮，或生存或死亡',
      '有的位面在燃烧，有的在沉没，有的已经死去。',
      '有哭声在这片虚空海中回荡，',
      '你感受着他们的呐喊与不甘，他们的痛苦与迷茫，',
      '你朝那些位面望去',
      '他们的世界壁薄得像一层纸。',
      '你可以现在就推开它。',
      '但推开之后，你惊起的涟漪会直接让数个位面破灭，这是你所不愿的。',
      '你收回手。',
      '「还没到时候。」',
      '你对自己说，也对那些伏在脚边的灵魂说。',
      '「等我再强大一些」',
      '「等我能护住一切」',
      '光安静下来。',
      '河那边的哭，还在继续。',
      '你静静的听着。'
    ],
    choices: [
      { label: '把光再抬高一点。', desc: '神明不会放弃任何一个人',
        act: function(){
          S.flags.act1Done = true;
          S.flags.act1Line = S.flags.bodyLine;
          log('sys', '【第一幕】你爱着世间一切的生灵，为他们高举火炬。');
        } },
      { label: '先记住那些哭声。', desc: '再等等，再等等，我马上就到了',
        act: function(){
          S.flags.act1Done = true;
          S.flags.act1Line = S.flags.bodyLine;
          log('sys', '【第一幕】你记下每一声哭声的位面坐标，即刻抵达。');
        } }
    ]
  },

  /* ============================================================
     第二阶段过渡 · 事件14/15/16
     触发入口：本源页第一幕收束面板 → 玩家点「撕开世界壁 / 灾从天降 / 抬高炬火」
     → checkAct2Start() 按 bodyLine 拼 id 主动 Story.trigger。
     when() 同条件兜底，双保险。三线互斥，绝不在别的路线触发。
     ============================================================ */

  /* ---- 事件14 · 黑暗线 · 无法忍耐的饥饿 ----
     玩家已造出至少 4 张物质捕捉网（触手本体是捕捉网，核心只负责转化，不算触手）。
     叙事交代「同时大口嚼好几个世界」的由来：撕帷幕的一瞬触手探进好几个位面，
     被那些位面的反抗一一打退，只能收拢到同一个位面上；逃散的触手会在第二阶段陆续归队。 */
  transition_dark: {
    title: '无法忍耐的饥饿',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'dark') return false;
      if(S.story.transition_dark) return false;
      if(!S.flags.act1Done) return false;
      var b = S.buildings || {};
      return (b.dark_net||0) >= BAL("story.events.transition_dark.when.operand");
    },
    text: [
      '第一根触手长出来的时候，你还能数清它。',
      '第二根、第三根、第四根……',
      '现在它们一起贴在夹缝的薄壁上，像一群饿极了的蛇。',
      '隔壁位面的味道透过壁渗过来，甜的、腥的、烫的。',
      '你的胃在叫。',
      '不是比喻。是真的在叫。',
      '几个位面同时在你面前晃。',
      '每一个都在发光，每一个都在响，每一个里面都有活物在动。',
      '为什么要挑？',
      '你饿了。',
      '你要全部。',
    ],
    choices: [
      { label: '撕开世界壁', desc: '一口吃成胖子，先从最近的那个开始',
        act: function(){
          S.flags.act2Line = 'dark';
          S.flags.transitionCommitted = true;
          log('sys', '【第二阶段】你的触手同时撕开了好几道裂缝。');
          try{ UI.playAct2Cutscene('dark', null, function(){ enterAct2('dark'); }); }
          catch(e){ enterAct2('dark'); }
        } },
      { label: '再等等', desc: '再长一根触手，就一根',
        act: function(){
          /* 不锁死：删掉已读标记，让玩家下次还能再进入本事件 */
          if(S.story) delete S.story.transition_dark;
          log('sys', '你又闭上眼。可那几股味道还在往里钻。');
        } }
    ]
  },

  /* ---- 事件15 · 恐怖线 · 喧闹 ----
     玩家意识节点 ≥ 7，且第一幕选了「准备降临」。
     学者伯特莱姆的视角；为第二阶段降临版过场铺垫。 */
  transition_horror: {
    title: '喧闹',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'horror') return false;
      if(S.story.transition_horror) return false;
      if(!S.flags.act1Done) return false;
      if(!S.flags.horrorDescend) return false;   /* 只有「准备降临」分支才走这条事件 */
      var b = S.buildings || {};
      return (b.horror_node||0) >= BAL("story.events.transition_horror.when.operand");
    },
    text: [
      '你们落在这个位面的世界壁上，已经有些时候了。',
      '七双眼睛同时睁开。',
      '对面那个世界，一下子变得好吵。',
      '占星学会的钟乱敲。传讯水晶烧了一块又一块。',
      '边关的烽火连成一条线，从东烧到西。',
      '教会连夜翻开最厚的那本经，从第一页念到最后一页，又从最后一页念回第一页。',
      '皇帝把将军叫起来，将军把士兵叫起来，士兵把老婆孩子叫醒。',
      '所有人都在问同一句话——',
      '「天上那是什么？」',
      '天文塔的顶，伯特莱姆扶着栏杆，仰着头。',
      '他年纪还轻，头发还没白，眼睛却已经先老了。',
      '他看着你们。',
      '你们也看着他。',
      '他忽然笑了一下。',
      '「原来……」',
      '「我们才是被看着的那一边。」',
    ],
    choices: [
      { label: '灾从天降！', desc: '把第一层皮探进去，先让他们看看',
        act: function(){
          S.flags.act2Line = 'horror';
          S.flags.transitionCommitted = true;
          log('sys', '【第二阶段】你们挤进那道缝。世界壁发出一声很轻的、像布被撕开的响。');
          try{ UI.playAct2Cutscene('horror', 'descend', function(){ enterAct2('horror'); }); }
          catch(e){ enterAct2('horror'); }
        } },
      { label: '再看一会儿。', desc: '热闹还没看够',
        act: function(){
          /* 不锁死：删掉已读标记 */
          if(S.story) delete S.story.transition_horror;
          log('sys', '你们把眼睛眯起来一点。让对面再吵一会儿。');
        } }
    ]
  },

  /* ---- 事件16 · 神明线 · 同情 ----
     玩家基石 ≥ 10。
     两个选项决定走不走代行者支线：
       ①「你们真的可以胜任吗」→ 不解锁代行者研究，走纯积累（30基石）路径
       ②「我想听他们多说一些」→ 解锁独立探究区（proxy_sea / proxy_vessel / proxy_plan） */
  transition_god: {
    title: '同情',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'god') return false;
      if(S.story.transition_god) return false;
      if(!S.flags.act1Done) return false;
      var b = S.buildings || {};
      return (b.god_base||0) >= BAL("story.events.transition_god.when.operand");
    },
    text: [
      '第十块基石落下去的时候，整个神国轻轻晃了一下。',
      '光厚了一层。',
      '伏在基石上的灵魂们抬起头，一齐看向你。',
      '它们已经能想起一些生前的事：一个名字、一张脸、一声没喊完的「娘」。',
      '有一个爬得最靠前。',
      '它比别的灵魂都亮一点，也稳一点。',
      '它伸出几乎是手的东西，碰了碰你的指尖。',
      '它没有说话。它把一幅画面递过来——',
      '一个哭声很多的位面。',
      '一个力量层次并不高的位面。',
      '一个正在慢慢死掉的位面。',
      '「让我们去。」',
      '它说。',
      '「让我们替你，先去把那里的哭声接住。」',
      '你低头看它。',
      '它还太小，太小。',
      '小到你不确定它能不能扛住横渡虚空海的风。',
      '可它的眼神很定。',
    ],
    choices: [
      { label: '你们真的可以胜任吗', desc: '不走代行者支线。自己把基石垒到 30 块再亲自出发',
        act: function(){
          S.flags.proxyResearchOpen = false;
          log('sys', '你没有答应。你把它按回基石上：再等一等，等我亲自去。');
          log('sys', '【解锁】后续将以「纯积累」方式进入第二阶段：继续建造基石至 30 块，期间会陆续提前解锁建筑与兵种研究。');
        } },
      { label: '我想听他们多说一些', desc: '开启「神明代行者」支线，在探究界面解锁独立研究区',
        act: function(){
          S.flags.proxyResearchOpen = true;
          log('sys', '你伸出两根手指，把那枚灵魂轻轻夹起来，放进掌心。');
          log('sys', '【解锁】在探究界面解锁了关于「神明代行者」的独立研究区——先想透灵魂横渡虚空海的可能性，再想透代行者的形状，最后才是投放计划。');
          try{ UI.toast('<b>探究界面解锁了「神明代行者」研究区。</b>','sys',3200); }catch(e){}
        } }
    ]
  },

  /* ============================================================
     第二阶段战场内事件
     触发入口：SIEGE.tick / moveUnit / 路线变体钩子
     ============================================================ */

  /* ---- 黑暗线 · 蛀虫投奔 · 系列事件（边打边收编，但此时还不是军团系统） ----
     触发：SIEGE 在玩家占领城市达到一定数量时按序触发。
     设计：玩家是反派；投奔的不是崇拜者，全是对面文明的蛀虫。
     收编后写入 S.darkFollowers，给的是「更高效地吃」的战场 buff。 */
  siege_dark_follower1: {
    title: '怕死的贵族',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'dark') return false;
      if(S.story.siege_dark_follower1) return false;
      if(!S.flags.act2) return false;
      var cities = BAL("story.events.siege_dark_follower1.when.cities");
      if(S.siege && S.siege.cells){
        Object.values(S.siege.cells).forEach(function(c){
          if(c.owner==='player' && (c.terrain==='city'||c.terrain==='capital')) cities++;
        });
      }
      return cities >= BAL("story.events.siege_dark_follower1.when.operand");
    },
    text: [
      '你的触手刚刚卷起那座城市的市长府。',
      '城墙还燃着，你的唾液还滴在青石板上。',
      '一个穿绸缎的男人跌跌撞撞跑出来，跪在你面前。',
      '「大、大人！我、我愿降！」',
      '他叫出自己的名字、爵位、封地，像在市场上叫卖一颗白菜。',
      '「我知道军粮在哪、兵道在哪、王室金库在哪。」',
      '「我还可以帮您劝降下一家。真的，下一家是我侄子。」',
      '你俯视他。',
      '他不是崇拜你。',
      '他只是怕死。',
      '够用了。',
    ],
    choices: [
      { label: '收下。', desc: '获得带路党：占领速度加快，吞噬收益 +20%',
        act: function(){
          S.darkFollowers = S.darkFollowers || [];
          S.darkFollowers.push({id:'noble', name:'怕死的贵族', bonus:{occupySpeed:BAL("story.events.siege_dark_follower1.choices.0.act.occupySpeed"), yieldMult:BAL("story.events.siege_dark_follower1.choices.0.act.yieldMult")}});
          log('sys', '【收编】怕死的贵族加入了你的队伍。占领城市收益 +20%。');
          try{ if(S.siege) S.siege.darkYieldMult = (S.siege.darkYieldMult||1) + BAL("story.events.siege_dark_follower1.choices.0.act.operand"); }catch(e){}
        } },
      { label: '吃了。', desc: '一个贵族的寿元不算多，但聊胜于无',
        act: function(){
          S.res[0] += BAL("story.events.siege_dark_follower1.choices.1.act.S_res_0");
          log('sys', '你把他卷进嘴里。吃完打了个小小的嗝。+200 寿元。');
        } }
    ]
  },

  siege_dark_follower2: {
    title: '投诚的佣兵',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'dark') return false;
      if(S.story.siege_dark_follower2) return false;
      if(!S.story.siege_dark_follower1) return false;
      var cities = BAL("story.events.siege_dark_follower2.when.cities");
      if(S.siege && S.siege.cells){
        Object.values(S.siege.cells).forEach(function(c){
          if(c.owner==='player' && (c.terrain==='city'||c.terrain==='capital')) cities++;
        });
      }
      return cities >= BAL("story.events.siege_dark_follower2.when.operand");
    },
    text: [
      '第三座城市陷落的时候，你听见一阵笑。',
      '一支佣兵团从街角转出来，刀剑倒提着，甲胄上的家徽全撕掉了。',
      '为首的女人吹了声口哨。',
      '「大怪物，做生意吗？」',
      '她把他们前任雇主——也就是这个城市的守备官——的人头踢了过来。',
      '「佣兵没有祖国。只有出价的人。」',
      '「你出得起，我们就替你砍人。砍谁，你指。」',
      '你看着她。',
      '她眼里没有火，只有算盘。',
      '和那个贵族一样。',
      '也正因如此，你放心了。',
    ],
    choices: [
      { label: '收下。', desc: '获得打手：战场每秒回复本体 HP，能替本体吸引火力',
        act: function(){
          S.darkFollowers = S.darkFollowers || [];
          S.darkFollowers.push({id:'mercenary', name:'投诚的佣兵团', bonus:{taunt:true, regen:BAL("story.events.siege_dark_follower2.choices.0.act.regen")}});
          log('sys', '【收编】投诚的佣兵团加入了你的队伍。本体每秒回复 2 HP，佣兵会优先挡在本体面前。');
          try{ if(S.siege) S.siege.darkRegen = (S.siege.darkRegen||0) + BAL("story.events.siege_dark_follower2.choices.0.act.operand"); }catch(e){}
        } },
      { label: '吃了。', desc: '佣兵的肉比贵族有嚼劲',
        act: function(){
          S.res[0] += BAL("story.events.siege_dark_follower2.choices.1.act.S_res_0");
          log('sys', '你把他们整团吃了。+600 寿元。佣兵头子临死前还在算账。');
        } }
    ]
  },

  siege_dark_follower3: {
    title: '想分赃的官吏',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'dark') return false;
      if(S.story.siege_dark_follower3) return false;
      if(!S.story.siege_dark_follower2) return false;
      var cities = BAL("story.events.siege_dark_follower3.when.cities");
      if(S.siege && S.siege.cells){
        Object.values(S.siege.cells).forEach(function(c){
          if(c.owner==='player' && (c.terrain==='city'||c.terrain==='capital')) cities++;
        });
      }
      return cities >= BAL("story.events.siege_dark_follower3.when.operand");
    },
    text: [
      '打到第五座城的时候，城里的大半官吏没跑。',
      '他们把账簿搬到了你的触手面前。',
      '「大人您看，这是国库的存底。」',
      '「这是各家贵族的产业清单。」',
      '「这是我们准备献给您的……比例。」',
      '为首的老吏伸出手，五指张开。',
      '「五成，五成就行。您吃大头，我们跑腿。」',
      '「您吃完了这个世界，总还得有人帮您收拾、帮您算数、帮您看看下一个世界有哪些好下口的。」',
      '你笑了。',
      '这是一群把自己切成小块、主动塞进你嘴里的东西。',
      '他们算得很清楚：跟着你，比跟你作对，活得久。',
    ],
    choices: [
      { label: '收下。', desc: '获得分赃班子：占领城市立即获得一次寿元，总量 +50%',
        act: function(){
          S.darkFollowers = S.darkFollowers || [];
          S.darkFollowers.push({id:'clerk', name:'想分赃的官吏', bonus:{instantYield:BAL("story.events.siege_dark_follower3.choices.0.act.instantYield"), yieldMult:BAL("story.events.siege_dark_follower3.choices.0.act.yieldMult")}});
          log('sys', '【收编】想分赃的官吏加入了你的队伍。今后占领城市额外再获 50% 寿元。');
          try{ if(S.siege) S.siege.darkYieldMult = (S.siege.darkYieldMult||1) + BAL("story.events.siege_dark_follower3.choices.0.act.operand"); }catch(e){}
        } },
      { label: '吃了。', desc: '账簿留下，人就免了',
        act: function(){
          S.res[0] += BAL("story.events.siege_dark_follower3.choices.1.act.S_res_0");
          log('sys', '你留下账簿，把人吃了。+1500 寿元。');
        } }
    ]
  },

  /* ---- 黑暗线 · 逃散触手陆续归队 ----
     过场里被甩在虚空海里的触手，按时间轴陆续循着味道找回来。 */
  siege_dark_tentacle_back: {
    title: '熟悉的饿',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'dark') return false;
      if(S.story.siege_dark_tentacle_back) return false;
      if(!S.flags.act2) return false;
      if(!S.siege) return false;
      return S.siege.tick >= BAL("story.events.siege_dark_tentacle_back.when.S_siege_tick_");
    },
    text: [
      '战场边缘的虚空海忽然翻了个泡。',
      '一根你熟悉的触手从海里探出来，湿漉漉的，饿得发慌。',
      '是过场里被甩出去的那几根之一。',
      '它循着你的味道找了回来。',
      '它现在很想吃点什么。',
    ],
    choices: [
      { label: '让它加入。', desc: '本体 HP +40，ATK +5',
        act: function(){
          if(S.siege){
            Object.values(S.siege.units).forEach(function(u){
              if(u.avatar && u.side==='player'){
                u.maxhp += BAL("story.events.siege_dark_tentacle_back.choices.0.act.u_maxhp"); u.hp += BAL("story.events.siege_dark_tentacle_back.choices.0.act.u_hp"); u.atk += BAL("story.events.siege_dark_tentacle_back.choices.0.act.u_atk");
              }
            });
          }
          log('sys', '【触手归队】逃散的触手回来了。本体 HP +40，ATK +5。');
        } }
    ]
  },

  siege_dark_tentacle_back_2: {
    title: '第二阵水声',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'dark') return false;
      if(S.story.siege_dark_tentacle_back_2) return false;
      if(!S.story.siege_dark_tentacle_back) return false;
      if(!S.flags.act2 || !S.siege) return false;
      return S.siege.tick >= BAL("story.events.siege_dark_tentacle_back_2.when.S_siege_tick_");
    },
    text: [
      '第二阵水声贴着地图边缘响起来。',
      '这回是两根。它们在虚空海里缠成了一团，回来时还在争抢最前面那一口。',
      '你把它们拆开，按回自己的身体。',
      '失散时沾上的虚空寒气，让新长出的皮肉更硬了一些。',
    ],
    choices: [
      { label: '都回来。', desc: '本体 HP +55，ATK +4',
        act: function(){
          if(S.siege){
            Object.values(S.siege.units||{}).forEach(function(u){
              if(u.avatar && u.side==='player'){
                u.maxhp += BAL("story.events.siege_dark_tentacle_back_2.choices.0.act.u_maxhp"); u.hp += BAL("story.events.siege_dark_tentacle_back_2.choices.0.act.u_hp"); u.atk += BAL("story.events.siege_dark_tentacle_back_2.choices.0.act.u_atk");
              }
            });
          }
          log('sys', '【触手归队·第二批】两根触手缠在一起找回来了。本体 HP +55，ATK +4。');
        } }
    ]
  },

  siege_dark_tentacle_back_3: {
    title: '黑暗认出了黑暗',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'dark') return false;
      if(S.story.siege_dark_tentacle_back_3) return false;
      if(!S.story.siege_dark_tentacle_back_2) return false;
      if(!S.flags.act2 || !S.siege) return false;
      return S.siege.tick >= BAL("story.events.siege_dark_tentacle_back_3.when.S_siege_tick_");
    },
    text: [
      '远处那片被炮火照亮的黑暗，忽然逆着光站了起来。',
      '不是敌军的伏兵。是你被甩出去的一股触手，终于循着血腥味摸到了战场。',
      '它们这一路显然也没少吃，比你记忆里粗了一圈。',
      '你没有问它们吃了什么。反正现在，都归你。',
    ],
    choices: [
      { label: '把这股力量也接上。', desc: '本体 HP +70，ATK +6',
        act: function(){
          if(S.siege){
            Object.values(S.siege.units||{}).forEach(function(u){
              if(u.avatar && u.side==='player'){
                u.maxhp += BAL("story.events.siege_dark_tentacle_back_3.choices.0.act.u_maxhp"); u.hp += BAL("story.events.siege_dark_tentacle_back_3.choices.0.act.u_hp"); u.atk += BAL("story.events.siege_dark_tentacle_back_3.choices.0.act.u_atk");
              }
            });
          }
          log('sys', '【触手归队·第三批】更粗的一股触手回到本体。HP +70，ATK +6。');
        } }
    ]
  },

  siege_dark_tentacle_back_4: {
    title: '一根都没少',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'dark') return false;
      if(S.story.siege_dark_tentacle_back_4) return false;
      if(!S.story.siege_dark_tentacle_back_3) return false;
      if(!S.flags.act2 || !S.siege) return false;
      return S.siege.tick >= BAL("story.events.siege_dark_tentacle_back_4.when.S_siege_tick_");
    },
    text: [
      '最后一根触手回来得很慢。',
      '它拖着一条在别的位面被打断的伤，爬过已经属于你的平原、森林和空城。',
      '它停在你面前。你认得那道伤，也认得伤口后面仍然没压下去的饥饿。',
      '你把它接了回去。',
      '至此，伸出去的那些，一根都没少。',
    ],
    choices: [
      { label: '现在，完整了。', desc: '本体 HP +90，ATK +8',
        act: function(){
          if(S.siege){
            Object.values(S.siege.units||{}).forEach(function(u){
              if(u.avatar && u.side==='player'){
                u.maxhp += BAL("story.events.siege_dark_tentacle_back_4.choices.0.act.u_maxhp"); u.hp += BAL("story.events.siege_dark_tentacle_back_4.choices.0.act.u_hp"); u.atk += BAL("story.events.siege_dark_tentacle_back_4.choices.0.act.u_atk");
              }
            });
          }
          log('sys', '【触手归队·最后一批】最后一根也回来了。本体 HP +90，ATK +8。');
        } }
    ]
  },

  /* ---- 黑暗线 · 奇观 ---- */
  siege_wonder_dark: {
    title: '先贤纪念碑',
    when: function(){
      /* 只由围猎/战场里踩到奇观格子时显式触发；不能因为刚进第二阶段就自动弹。 */
      return false;
    },
    text: [
      '你的触手扫过一座大理石纪念碑。',
      '碑上刻满了名字——这个文明曾经的英雄、诗人、学者。',
      '碑文最后一行还在发光：',
      '「愿我们的勇气，比黑暗更长久。」',
      '你笑了一下。',
      '黑暗的时间，比勇气长得多。',
    ],
    choices: [
      { label: '嚼碎。', desc: '吃了这座碑，连同它承载的那些名字。+400 寿元',
        act: function(){
          S.res[0] += BAL("story.events.siege_wonder_dark.choices.0.act.S_res_0");
          log('sys', '你嚼碎了先贤纪念碑。碑上的名字一个一个灭掉。+400 寿元。');
        } },
      { label: '留下。', desc: '黑暗不必动手，让它自己腐朽。解锁隐藏要素「留下的碑」',
        act: function(){
          S.flags.darkLeftWonder = true;
          log('sys', '你收回了触手。就让这座碑立在那里，让这个文明在死前多看它几眼。');
          log('sys', '【隐藏要素】你留下了一座先贤纪念碑。这件事会留到终局。');
        } }
    ]
  },

  /* ---- 恐怖线 · 奇观 ---- */
  siege_wonder_horror: {
    title: '占星台',
    when: function(){
      /* 只由踩到奇观格子时显式触发。 */
      return false;
    },
    text: [
      '你们的目光落到一座高塔上。',
      '占星台的顶，圆形星图还在缓缓转。',
      '星图中央刻着一句话：',
      '「诸天皆有轨道。」',
      '你们一起笑了。',
      '轨道？',
      '你们就是轨道外面的东西。',
    ],
    choices: [
      { label: '渗透。', desc: '从星图里把视线伸进去，让占星师再也画不出圆',
        act: function(){
          log('sys', '占星台的星图从中心开始发黑，像一滴墨落进水。');
        } }
    ]
  },

  /* ---- 光明线 · 奇观 ---- */
  siege_wonder_god: {
    title: '先贤祠堂',
    when: function(){
      /* 只由踩到奇观格子时显式触发。 */
      return false;
    },
    text: [
      '你走进一座祠堂。',
      '里面供着这个位面曾经的圣徒、英雄、殉道者。',
      '他们的画像看着你。',
      '没有恨，也没有喜。',
      '你能听见他们的声音，细细碎碎：',
      '「原来外面还有别的世界。」',
      '「原来死之后，还能被谁接住。」',
    ],
    choices: [
      { label: '把名字都收进基石。', desc: '让他们也成为你的灵魂之一',
        act: function(){
          S.flags.godShrineSouls = (S.flags.godShrineSouls||0) + BAL("story.events.siege_wonder_god.choices.0.act.operand");
          log('sys', '你把祠堂里所有名字抄进自己的基石。12 位古代圣徒的灵魂加入了你的神国。');
        } }
    ]
  },

  /* ---- 第三阶段 · 诸天双探究完成 · 引出洞天真意 ---- */
  s3_insight: {
    title: '诸天之外',
    when: function(){
      if(!S.flags || (S.flags.stage||0)!==3) return false;
      if(S.story && S.story.s3_insight) return false;
      if(!S.story || !S.story['s3_enter_'+(S.flags.act1Line||'dark')]) return false;
      if((S.flags.__storyHold||0)>(S.t||0)) return false;
      if(typeof expDone!=='function') return false;
      return expDone('a3_eye')>0 && expDone('a3_host')>0;
    },
    text: [
      '诸天视野铺开，灵魂航标钉住了每一座你吃过的位面。',
      '两样东西叠在一起，天穹就不再是整块。它后面还有一层——不是更高的天，是更深的天。',
      '那层天里没有星辰。只有一座座浮着的洞天，悬在虚空海里，像被掏空的果子。',
      '你看见了下一步：把洞天真意想透，再撕开这一层。'
    ],
    choices: [
      { label: '记住这层天', desc: '探究里会多出「洞天真意」。',
        act: function(){
          S.flags.s3_insight=true;
          log('event','你把那层天的样子记下来。探究里多了一项：洞天真意。');
          try{UI.toast('<b>洞天真意</b> · 已可探究','sys',3200);}catch(e){}
          UI.dirty.add('all');
        } }
    ]
  },

  /* ---- 光明 · 投放结果在第一个圣战位面留下的遗址 ---- */
  siege_god_proxy_redeemed: {
    title: '那张空椅子',
    when: function(){
      if(!S.flags || S.flags.bodyLine!=='god' || S.story.siege_god_proxy_redeemed) return false;
      if(!S.flags.act2 || !S.siege || S.siege.proxyOutcome!=='redeemed' || !S.siege.capital) return false;
      var cap=S.siege.cells[S.siege.capital.q+','+S.siege.capital.r];
      return !!(cap&&cap.owner==='player');
    },
    text: [
      '首都中央还放着一张椅子。',
      '椅背上全是划痕：每一道，都对应一条他始终没能签下去的法令。',
      '城里的人还记得那位过分仁慈的大人。他们没有推倒这里，只是把椅子留在原地。',
      '你曾把他从这张椅子上拉开。',
      '现在，他就站在你身侧，披着裁决骑士的甲，终于不必再独自替所有人犹豫。',
    ],
    choices: [
      { label: '让旧法令见光。', desc: '位面记忆生效：己方全体 ATK +2',
        act: function(){
          Object.values(S.siege.units||{}).forEach(function(u){ if(u.side==='player') u.atk+=BAL("story.events.siege_god_proxy_redeemed.choices.0.act.u_atk"); });
          log('sys', '【位面记忆·旧椅】你替旧法令补上执行的人。己方全体 ATK +2。');
        } }
    ]
  },

  siege_god_proxy_lost: {
    title: '塔顶还剩一滩光',
    when: function(){
      if(!S.flags || S.flags.bodyLine!=='god' || S.story.siege_god_proxy_lost) return false;
      if(!S.flags.act2 || !S.siege || S.siege.proxyOutcome!=='lost' || !S.siege.capital) return false;
      var cap=S.siege.cells[S.siege.capital.q+','+S.siege.capital.r];
      return !!(cap&&cap.owner==='player');
    },
    text: [
      '首都旧塔的顶楼没有人。',
      '只有一滩干涸以后仍然发亮的光，沿着地砖的缝，流到你脚边。',
      '城里的人说，那位大人曾在这里坐了几十年。后来他们再推门，就只剩这个。',
      '你认得这一点光。',
      '他曾爬到你手心，曾说要替你去。现在你只能替他走完最后这一段。',
    ],
    choices: [
      { label: '替他做完没做完的事。', desc: '位面记忆生效：己方全体 HP 上限与当前 HP +20',
        act: function(){
          Object.values(S.siege.units||{}).forEach(function(u){ if(u.side==='player'){u.maxhp+=BAL("story.events.siege_god_proxy_lost.choices.0.act.u_maxhp");u.hp+=BAL("story.events.siege_god_proxy_lost.choices.0.act.u_hp");} });
          log('sys', '【位面记忆·余光】你把塔顶最后一点光分给他们。己方全体 HP +20。');
        } }
    ]
  },

  /* ============================================================
     第二阶段终局 · 胜负结算 + 路线专属产物
     触发入口：SIEGE.tick 判胜/判负时 Story.trigger('siege_win_line' / 'siege_lose_line')
     ============================================================ */

  /* ---- 黑暗 · 胜利：吃干抹净 + 终局「带不带他们走」 ---- */
  siege_win_dark: {
    title: '吃干抹净',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'dark') return false;
      if(S.story.siege_win_dark) return false;
      if(!S.siege) return false;
      return S.siege.over && S.siege.won;
    },
    get text(){
      var followers=(S.darkFollowers||[]).filter(function(f){return f&&f.name;});
      var lines=[
        '最后一位守军的旗帜倒下了。',
        '这个位面，从地图的一头到另一头，全是你的牙印。',
        '你把最后一口咽下去，舔了舔嘴角。',
        '西幻文明的史诗写到这里就该合上了。',
        '你准备走。',
        '去下一个位面。',
        '下下一个。',
      ];
      if(!followers.length){
        return lines.concat([
          '你回头。身后没有脚步声。',
          '那些想借你活命的人，没有一个跟到这里。',
          '世界壁上的洞开始漏进虚空海的风。这个位面会怎样，已经与你无关。',
          '没有谁来求你带走谁。你独自走向下一张地图。',
          '【当前没有可带走的追随者。军团系统将在第三阶段解锁。】',
        ]);
      }
      var names=followers.map(function(f){return f.name;}).join('、');
      return lines.concat([
        '——直到你听见身后一阵窸窸窣窣。',
        '是还活着的蛀虫：'+names+'。',
        '他们跟在你的触手后面，一路小跑，终于敢拦住你。',
        '「大人……您要走了吗？」',
        '「您走了，这个位面就……就被吃完了。世界壁全是洞，虚空海会灌进来的。」',
        '「我们会变成疯子的。会死得很惨的。」',
        '他们不是忠于你，也不是突然爱上了这个位面。',
        '他们只是怕死，也舍不得下一场分赃。',
        '【可带走的追随者：'+names+'。带上他们将立即解锁军团系统；不带则推迟到第三阶段。】',
      ]);
    },
    choices: [
      { label: '带上。', desc: '解锁军团系统：这些利益之徒成为黑暗军团的第一批成员',
        when: function(){ return (S.darkFollowers||[]).some(function(f){return f&&f.name;}); },
        act: function(){
          var followers=(S.darkFollowers||[]).filter(function(f){return f&&f.name;});
          if(!followers.length){
            window.STORY_EVENTS.siege_win_dark.choices[2].act();
            return;
          }
          S.flags.legion2 = true;
          S.flags.act2Done = true;
          S.flags.act2Ending = 'dark_take';
          S.legion2 = {
            name: '黑暗军团',
            members: followers.map(function(f){return f.name;}),
            tier: BAL("story.events.siege_win_dark.choices.0.act.tier"),
            motto: '为了更高效地吃',
          };
          S.res[0] += BAL("story.events.siege_win_dark.choices.0.act.S_res_0");
          log('sys', '【解锁军团系统】你嗯了一声，把他们卷进自己的影子里。黑暗军团成立——成员：'+followers.map(function(f){return f.name;}).join('、')+'。');
          log('sys', '【第二阶段结束】吃干抹净 +8000 寿元。下一个位面见。');
          try{ UI.toast('<b>解锁军团界面。</b>','sys',3600); }catch(e){}
          try{ UI.showAct2End && UI.showAct2End(); }catch(e){}
        } },
      { label: '不带。', desc: '把他们留在这里等死。军团推迟到第三阶段才解锁。',
        when: function(){ return (S.darkFollowers||[]).some(function(f){return f&&f.name;}); },
        act: function(){
          S.flags.legion2 = false;
          S.flags.act2Done = true;
          S.flags.act2Ending = 'dark_leave';
          S.res[0] += BAL("story.events.siege_win_dark.choices.1.act.S_res_0");
          log('sys', '你看了他们一眼，没说话。触手收了回来。');
          log('sys', '你听见身后的哭声、骂声、跪地声混在一起。你没有回头。');
          log('sys', '【第二阶段结束】吃干抹净 +12000 寿元。军团系统将在第三阶段解锁。');
          try{ UI.showAct2End && UI.showAct2End(); }catch(e){}
        } },
      { label: '独自离开。', desc: '没有幸存者需要抉择。军团推迟到第三阶段才解锁。',
        when: function(){ return !(S.darkFollowers||[]).some(function(f){return f&&f.name;}); },
        act: function(){
          S.flags.legion2 = false;
          S.flags.act2Done = true;
          S.flags.act2Ending = 'dark_leave';
          S.legion2 = {name:'黑暗军团', members:[], tier:BAL("story.events.siege_win_dark.choices.2.act.tier"), motto:'第三阶段再议'};
          S.res[0] += BAL("story.events.siege_win_dark.choices.2.act.S_res_0");
          log('sys', '没有人跟来。你独自撕开世界壁，把这个位面留在身后。');
          log('sys', '【第二阶段结束】吃干抹净 +12000 寿元。军团系统将在第三阶段解锁。');
          try{ UI.showAct2End && UI.showAct2End(); }catch(e){}
        } },
      { label: '留下一座城。', desc: '隐藏结局：不吃干抹净，留一座城给这个文明，看他们会变成什么样',
        when: function(){ return !!S.flags.darkLeftWonder; },
        act: function(){
          var followers=(S.darkFollowers||[]).filter(function(f){return f&&f.name;});
          S.flags.legion2 = followers.length>0;
          S.flags.act2Done = true;
          S.flags.act2Ending = 'dark_spare';
          S.legion2 = followers.length ? {
            name: '黑暗军团',
            members: followers.map(function(f){return f.name;}),
            tier: BAL("story.events.siege_win_dark.choices.3.act.tier"),
            motto: '我们也想看看他们能长成什么样',
          } : {name:'黑暗军团', members:[], tier:BAL("story.events.siege_win_dark.choices.3.act.tier_v2"), motto:'第三阶段再议'};
          S.res[0] += BAL("story.events.siege_win_dark.choices.3.act.S_res_0");
          log('sys', '【隐藏结局 · 留下一座城】你收回触手，留下了一座没动的城。');
          log('sys', '「留着。」你说，「下次回来看看，他们会长成什么样。」');
          if(followers.length){
            log('sys', '【解锁军团系统】黑暗军团成立——活下来的蛀虫决定跟着你，看你怎么一个一个位面吃下去。');
          }else{
            log('sys', '身后没有追随者。你独自离开，军团系统将在第三阶段解锁。');
          }
          log('sys', '【第二阶段结束】留下一座城 +6000 寿元。这件事会留到第三阶段。');
          try{ UI.showAct2End && UI.showAct2End(); }catch(e){}
        } }
    ]
  },

  /* ---- 恐怖 · 胜利：教派献世 + 终局「捞不捞教派走」 ---- */
  siege_win_horror: {
    title: '把世界献给你',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'horror') return false;
      if(S.story.siege_win_horror) return false;
      if(!S.siege) return false;
      return S.siege.over && S.siege.won;
    },
    text: [
      '最后一位还站着的国王跪下了。',
      '不是跪给国王看的，是跪给你们看的。',
      '这个位面的教会全部改信。',
      '所有经文的第一页都被撕掉，换成了同一个名字——你们。',
      '一个老祭司从人群里走出来。',
      '他的眼睛已经哭瞎了，但脸上的笑容是真诚的。',
      '「我把这个世界献给您。」',
      '「所有的祈祷、所有的恐惧、所有的夜不能寐。」',
      '「只求您看我一眼。」',
      '你们看着他。',
      '看着这个把自己一生的信仰揉碎了、重新拼成你们形状的老人。',
    ],
    choices: [
      { label: '捞走教派。', desc: '解锁位面牧场 + 军团系统：一群狂热的、已经坏掉的追随者',
        act: function(){
          S.flags.legion2 = true;
          S.flags.act2Done = true;
          S.flags.act2Ending = 'horror_taken';
          S.pasture = BAL("story.events.siege_win_horror.choices.0.act.S_pasture");
          S.legion2 = {
            name: '低语军团',
            members: ['盲眼老祭司', '改信的教会', '被你看过一眼的人'],
            tier: BAL("story.events.siege_win_horror.choices.0.act.tier"),
            motto: '替你散播低语',
          };
          log('sys', '【解锁位面牧场】这个位面被改造成了你的牧场，将持续产出寿元。');
          log('sys', '【解锁军团系统】你捞走了教派。低语军团成立——他们替你到别的位面散播你的名字。');
          try{ UI.toast('<b>解锁位面牧场 · 解锁军团界面。</b>','sys',3600); }catch(e){}
          try{ UI.showAct2End && UI.showAct2End(); }catch(e){}
        } },
      { label: '不捞。', desc: '只留下牧场，让教派在这个位面继续发烂。军团推迟到第三阶段。',
        act: function(){
          S.flags.legion2 = false;
          S.flags.act2Done = true;
          S.flags.act2Ending = 'horror_left';
          S.pasture = BAL("story.events.siege_win_horror.choices.1.act.S_pasture");
          log('sys', '【解锁位面牧场】位面牧场已开始运转。');
          log('sys', '你没有带走他们。老祭司跪在原地，笑了很久，最后哭了。');
          log('sys', '军团系统将在第三阶段解锁。');
          try{ UI.showAct2End && UI.showAct2End(); }catch(e){}
        } }
    ]
  },

  /* ---- 光明 · 胜利：乐园 + 军团 ---- */
  siege_win_god: {
    title: '把这里变成乐园',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'god') return false;
      if(S.story.siege_win_god) return false;
      if(!S.siege) return false;
      return S.siege.over && S.siege.won;
    },
    text: [
      '最后一位反抗者放下了剑。',
      '他看着你，眼里没有认输，只有疲惫。',
      '「你们赢了。」他说。',
      '你摇了摇头。',
      '「不是我赢了。」',
      '「是这个位面，终于不用再哭了。」',
      '你抬起手。',
      '光从你的掌心漫出去，漫过城墙，漫过焦土，漫过每一张还在发抖的脸。',
      '哭声停了。',
      '孩子不再躲进床底。',
      '老人不再数着日子等死。',
      '这个位面开始以另一种节奏呼吸。',
      '——它变成了乐园。',
    ],
    choices: [
      { label: '庇佑所有灵魂，组建军团。', desc: '解锁乐园 + 军团系统：光之军团为下一场圣战做准备',
        act: function(){
          S.flags.legion2 = true;
          S.flags.act2Done = true;
          S.flags.act2Ending = 'god_paradise';
          S.paradise = {level:BAL("story.events.siege_win_god.choices.0.act.level"), drain:BAL("story.events.siege_win_god.choices.0.act.drain"), faith:BAL("story.events.siege_win_god.choices.0.act.faith"), wallBases:BAL("story.events.siege_win_god.choices.0.act.wallBases")};
          S.legion2 = {
            name: '光之军团',
            members: ['庇佑的灵魂', '被接住的哭声', '愿意跟着你的人'],
            tier: BAL("story.events.siege_win_god.choices.0.act.tier"),
            motto: '必要的恶，必要的牺牲',
          };
          log('sys', '【解锁乐园】这个位面已经化作乐园。乐园每秒消耗 5 寿元，但产出 50 信仰。');
          log('sys', '【解锁军团系统】庇佑的灵魂们自愿组建光之军团。他们将为下一场圣战而战。');
          log('sys', '【提示】在探究界面解锁「世界壁基石」研究——让乐园逐渐自给自足。');
          try{ UI.toast('<b>解锁乐园 · 解锁军团界面。</b>','sys',3600); }catch(e){}
          try{ UI.showAct2End && UI.showAct2End(); }catch(e){}
        } }
    ]
  },

  /* ---- 三线共用 · 失败：撤退不死局 ---- */
  siege_lose_dark: {
    title: '撤退',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'dark') return false;
      if(S.story.siege_lose_dark) return false;
      if(!S.siege) return false;
      return S.siege.over && !S.siege.won;
    },
    text: [
      '你的落点被端掉了。',
      '这个位面的反抗比你想象的更狠一点。',
      '你把剩下的触手收回来，舔了舔伤口。',
      '没关系。',
      '你饿了这么久，不在乎再多饿一会儿。',
      '下次回来，你就不是这个分量了。',
    ],
    choices: [
      { label: '重整旗鼓。', desc: '损失 30% 当前寿元，重开一局战场',
        act: function(){
          S.res[0] = Math.floor(S.res[0]*BAL("story.events.siege_lose_dark.choices.0.act.S_res_0_"));
          delete S.story.siege_lose_dark;
          if(S.siege){
            S.siege = null;
            log('sys', '【撤退】损失 30% 寿元。回到战场页可重新开局。');
          }
          try{ UI.renderSiege && UI.renderSiege(); }catch(e){}
        } }
    ]
  },
  siege_lose_horror: {
    title: '暂时闭上眼',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'horror') return false;
      if(S.story.siege_lose_horror) return false;
      if(!S.siege) return false;
      return S.siege.over && !S.siege.won;
    },
    text: [
      '你们被打了回来。',
      '这个位面的反抗比想象中激烈。',
      '几双眼睛被打瞎了。',
      '不过没关系。',
      '眼睛还会再长出来。',
    ],
    choices: [
      { label: '再睁开。', desc: '损失 30% 当前寿元，重开一局战场',
        act: function(){
          S.res[0] = Math.floor(S.res[0]*BAL("story.events.siege_lose_horror.choices.0.act.S_res_0_"));
          delete S.story.siege_lose_horror;
          S.siege = null;
          log('sys', '【撤退】损失 30% 寿元。回到战场页可重新开局。');
          try{ UI.renderSiege && UI.renderSiege(); }catch(e){}
        } }
    ]
  },
  siege_lose_god: {
    title: '暂退',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'god') return false;
      if(S.story.siege_lose_god) return false;
      if(!S.siege) return false;
      return S.siege.over && !S.siege.won;
    },
    text: [
      '你退了一步。',
      '这个位面还没有准备好。',
      '你也没有。',
      '你听见基石上的灵魂小声问你：',
      '「我们还会回去吗？」',
      '「会的。」你说。',
      '「等我们把光烧得更亮一些。」',
    ],
    choices: [
      { label: '回去再准备。', desc: '损失 30% 当前寿元，重开一局战场',
        act: function(){
          S.res[0] = Math.floor(S.res[0]*BAL("story.events.siege_lose_god.choices.0.act.S_res_0_"));
          delete S.story.siege_lose_god;
          S.siege = null;
          log('sys', '【撤退】损失 30% 寿元。回到战场页可重新开局。');
          try{ UI.renderSiege && UI.renderSiege(); }catch(e){}
        } }
    ]
  },

  /* ============================================================
     神明代行者 · 背叛与双分支收束
     ============================================================ */

  /* ---- 沉默钩子：第 80 天，投放界面停止推送最新消息 ---- */
  proxy_silent: {
    title: '沉默',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'god') return false;
      if(S.story.proxy_silent) return false;
      if(!S.proxy || S.proxy.state !== 'active') return false;
      return (S.proxy.day||0) >= BAL("story.events.proxy_silent.when.operand");
    },
    text: [
      '这一天，你没有收到新的回报。',
      '第二天也没有。',
      '第三天也没有。',
      '你翻开之前的日志。',
      '那些仁慈的句子、那些「再想想」的犹豫、那些「没忍心罚」的退让。',
      '你忽然意识到一件事——',
      '他太软了。',
      '他可能在那个位面遇到了什么事。',
      '他可能正在替一群人做他自己扛不动的决定。',
      '他可能……已经不在了。',
      '你握紧拳头。',
      '光在你掌心闪了一下。',
    ],
    choices: [
      { label: '主动一点。', desc: '解锁新研究「隔着屏障看一眼」，耗费大量寿元，亲自看一眼那个位面',
        act: function(){
          S.proxy.state = 'silent';
          S.flags.proxyGazeOpen = true;
          S.flags.proxyBranch = 'active';
          log('sys', '【抉择】你选择主动。在探究界面解锁了「隔着屏障看一眼」研究。');
          log('sys', '【提示】完成该研究后，前往投放界面可以强行透过屏障看一眼那个位面。');
          try{ UI.toast('<b>探究界面解锁了「隔着屏障看一眼」。</b>','sys',3600); }catch(e){}
        } },
      { label: '等等看。', desc: '他也许只是忙。再垒几块基石，等到 20 块再说。',
        act: function(){
          S.proxy.state = 'silent';
          S.flags.proxyBranch = 'passive';
          log('sys', '你选择等等看。也许他只是忙。');
          log('sys', '【提示】当基石数达到 20 块仍无消息时，你会意识到出事。');
        } }
    ]
  },

  /* ---- 主动分支 · 隔屏看一眼之后 ---- */
  proxy_gaze_result: {
    title: '屏障那边',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'god') return false;
      if(S.story.proxy_gaze_result) return false;
      if(!S.proxy || S.proxy.state !== 'silent') return false;
      if(S.flags.proxyBranch !== 'active') return false;
      if(expDone('proxy_gaze') <= BAL("story.events.proxy_gaze_result.when.operand")) return false;
      /* 必须玩家主动点了「透过屏障看一眼」按钮才允许触发（消耗 3000 寿元） */
      if(!S.flags.proxyGazeUsed) return false;
      return true;
    },
    text: [
      '你把视线硬塞进那座位面。',
      '世界壁发出一声很轻的响。',
      '——你看见他了。',
      '他还活着。',
      '他坐在一座城的中央，身上披着别人给他披的袍子。',
      '他面前跪着一群人。',
      '有贵族、有将军、有抱着孩子的母亲。',
      '他们都在等他做一个他不愿意做的决定。',
      '你看见他的眼神。',
      '那不再是你手心里那枚干净的灵魂了。',
      '那是一个正在被「仁慈」磨碎的人。',
      '他没有背叛你。',
      '他只是被「当好人」这件事压垮了。',
      '你忽然明白了一件事——',
      '必要的恶，是为了护住必要的善。',
      '有些时候，你必须替他们做那个他们做不出来的决定。',
    ],
    choices: [
      { label: '把他接回来。', desc: '只错过了十几年。把他从那张椅子上拉开，让他变回你手心的那枚灵魂。',
        act: function(){
          S.proxy.state = 'redeemed';
          S.proxy.redeemed = true;
          S.flags.proxyEnded = true;
          S.flags.proxyKnight = true;
          S.flags.necessaryEvil = true;
          log('sys', '【接回】你伸出手，把他从那张椅子上拉开。');
          log('sys', '他在你掌心里哭了很久。然后安静下来。');
          log('sys', '「我明白了。」他说。「必要的恶，是为了护住必要的善。」');
          log('sys', '【解锁】他将以「裁决骑士」的身份加入你的下一场圣战。');
          log('sys', '【领悟】你领悟了必要之恶。现在，你可以撕开帷幕了。');
          try{ Story.trigger('god_glory'); }catch(e){}
        } }
    ]
  },

  /* ---- 被动分支 · 20 基石后仍无消息 ---- */
  proxy_passive_realize: {
    title: '你终于意识到出事',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'god') return false;
      if(S.story.proxy_passive_realize) return false;
      if(!S.proxy || S.proxy.state !== 'silent') return false;
      if(S.flags.proxyBranch !== 'passive') return false;
      var b = S.buildings || {};
      return (b.god_base||0) >= BAL("story.events.proxy_passive_realize.when.operand");
    },
    text: [
      '第二十块基石落下去的时候，你回头望了一眼投放界面。',
      '那里已经很久很久没有新的字了。',
      '你数了数日子。',
      '……太久了。',
      '你忽然意识到出事了。',
      '你把力量投放到那个位面——这一次你尽可能收着力，让光束精确地穿过屏障，不伤及无辜。',
      '可你已经顾不了那么多了。',
      '力量穿过屏障。',
      '你看见一片废墟。',
      '那个位面还在，但他不在了。',
      '城里的人告诉你——',
      '「那位大人」在某一个夜里，把自己关进了塔顶。',
      '第二天，他们只在塔顶找到一滩光。',
      '他流浪了几十年，没有背叛过任何人。',
      '他只是……把自己耗尽了。',
      '灵魂随着虚空海飘散开，找不回来了。',
      '你握紧拳头。',
      '你想起他第一次爬到你手心的样子。',
      '你想起他说「让我们去」的样子。',
      '——必要的恶。',
      '如果你当初替他做了那些他做不出来的决定，他就不会把自己耗尽。',
      '仁慈有时候不是爱，是放弃。',
      '你终于懂了。',
    ],
    choices: [
      { label: '把光抬高一点。', desc: '领悟必要之恶。撕开帷幕。',
        act: function(){
          S.proxy.state = 'lost';
          S.proxy.lost = true;
          S.flags.proxyEnded = true;
          S.flags.necessaryEvil = true;
          log('sys', '【失去】他的灵魂已在虚空海中飘散。基石上的灵魂们安静了很久。');
          log('sys', '【领悟】你领悟了必要之恶。');
          try{ Story.trigger('proxy_tear_open'); }catch(e){}
        } }
    ]
  },

  /* ---- 收束 · 领悟必要之恶 · 撕开帷幕 ---- */
  proxy_tear_open: {
    title: '必要之恶',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'god') return false;
      if(S.story.proxy_tear_open) return false;
      /* 被接回的分支先走「风采依旧」三连事件，链末自行进入第二幕 */
      if(S.proxy && S.proxy.state==='redeemed' && !S.flags.godGloryDone) return false;
      return !!S.flags.proxyEnded;
    },
    text: [
      '你站起身。',
      '光从你身上升起来，照亮了整片夹缝。',
      '基石上的灵魂们同时抬头看你。',
      '你没有说话。',
      '你伸出手，按在夹缝的薄壁上。',
      '——这一次，你没有犹豫。',
      '要护住一些东西，就必须先撕开一些东西。',
      '必要的恶，必要的牺牲。',
      '你记住了。',
    ],
    choices: [
      { label: '撕开帷幕。', desc: '进入第二阶段',
        act: function(){
          S.flags.act2Line = 'god';
          S.flags.transitionCommitted = true;
          try{ UI.playAct2Cutscene('god', null, function(){ enterAct2('god'); }); }
          catch(e){ enterAct2('god'); }
        } }
    ]
  },

  /* ---- 纯积累路径 · 30 基石 · 不走代行者支线 ----
     触发条件：走过 transition_god，且不开启代行者，或开启后始终零研究推进。
     已完成任一代行者研究、解锁投放界面或创建代行者后，均不再属于纯积累。 */
  god_accumulate_ready: {
    title: '终于到时候',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'god') return false;
      if(S.story.god_accumulate_ready) return false;
      if(S.flags.act2) return false;
      if(!ACT2.isGodPureAccumulation()) return false;
      var b = S.buildings || {};
      return (b.god_base||0) >= BAL("story.events.god_accumulate_ready.when.operand");
    },
    text: [
      '第三十块基石落下去的时候，神国轻轻震了一下。',
      '光厚得像一层绒。',
      '基石上的灵魂们一齐站起身。',
      '它们已经等了很久很久了。',
      '有些灵魂甚至已经想不起自己生前叫什么。',
      '但它们都记得为什么留在这里。',
      '——它们相信你。',
      '你站在神国边缘，往外望。',
      '那些哭声还在那里。',
      '有些变小了，有些变大了，有些已经没了。',
      '你忽然意识到一件事——',
      '你等得越完美，外面等死的就越多。',
      '「必要之恶」不一定是从别人那里学来的。',
      '有时候，是从「我终于不能再等了」这一刻长出来的。',
      '你握紧拳头。',
      '光从你掌心亮起来。',
      '「我去了。」',
      '你对基石上的灵魂们说。',
      '「这一次，我把哭声接回来。」',
    ],
    choices: [
      { label: '撕开帷幕。', desc: '进入第二阶段',
        act: function(){
          S.flags.act2Line = 'god';
          S.flags.transitionCommitted = true;
          log('sys', '【领悟】纯粹的积累也能抵达同样的领悟——必要的恶，必要的牺牲。');
          try{ UI.playAct2Cutscene('god', null, function(){ enterAct2('god'); }); }
          catch(e){ enterAct2('god'); }
        } }
    ]
  },

  /* ============================================================
     神明线 · 第二阶段入口链（第2阶段的详细说明.md）
     风采依旧 → 20 秒 → 崩溃的秩序 → 10 秒 → 神圣的战争 → 第二幕 / 自走棋
     前提：代行者被接回（proxy redeemed）。其余分支沿用原有收束事件。
     计时用 S.t（游戏内秒）；剧情弹窗期间 Game.tick 暂停，所以阅读时不会跳字。
     ============================================================ */
  god_glory: {
    title: '风采依旧',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'god') return false;
      if(S.flags.act2) return false;
      if(!S.flags.proxyEnded) return false;
      if(!S.proxy || S.proxy.state !== 'redeemed') return false;
      if(S.story.god_glory) return false;
      return true;
    },
    text: [
      '苍蓝位面的人们只见一道光划破天际，随后整个位面被这道光轻轻照了一下。没有人知道发生了什么。',
      '「该死，是他的神明来了！」',
      '联邦议会的议长盯着天上那道光，手在抖。他见过无数次神明代行者施展神迹，绝不会认错这股力量。',
      '安塞尔姆停下了翻找垃圾桶的动作。',
      '那道光把此地的黑暗照开了。他抬头，看了很久。',
      '然后他跪下，眼泪把脸上的灰冲出两道白痕。',
      '「神……」',
      '你凝结成一道光影，落在他面前。一道风轻轻把他扶起来。',
      '你看着他满身的污垢。',
      '「让你受苦了。」',
      '安塞尔姆笑得有些癫狂，又痴痴地看着你，看着你那具完美的躯壳。',
      '「神啊，风采依旧啊！」',
    ],
    choices: [
      { label: '我来接你回家了。', desc: '把这段错过的时间收回来',
        act: function(){
          S.flags.godGloryAt = S.t;
          log('sys', '【第二阶段】你伸出手。安塞尔姆握住它，指节还在抖。');
          log('sys', '【纪事】神降于苍蓝位面。消息传开时，议会的灯亮了一整夜。');
          UI.dirty.add('all');
        } },
      { label: '（你无言以对）', desc: '有些话，隔了十几年就说不出口了',
        act: function(){
          S.flags.godGloryAt = S.t;
          log('sys', '【第二阶段】你张了张嘴，什么也没说出来。安塞尔姆先笑了。');
          log('sys', '【纪事】神降于苍蓝位面。消息传开时，议会的灯亮了一整夜。');
          UI.dirty.add('all');
        } }
    ]
  },

  god_broken_order: {
    title: '崩溃的秩序',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'god') return false;
      if(S.flags.act2) return false;
      if(S.story.god_broken_order) return false;
      if(!S.story.god_glory || !S.flags.godGloryAt) return false;
      return S.t >= S.flags.godGloryAt + 20;
    },
    text: [
      '你带着安塞尔姆跨过千山万水，落在一处偏僻的地方。',
      '挥手之间，一座简单的茶亭拔地而起。风把水烧开，洗净他身上的污垢。',
      '他开口，絮絮叨叨讲了很多。你耐心听着。',
      '讲腐朽的官僚，讲奢靡的生活，讲变了质的权力。',
      '他们眼里的人，只有他们自己。',
      '自由、公平、正义，成了自私者的通行证。',
      '为众人鸣不平的人，死在深巷暗路里。',
      '为众人抱薪的人，冻毙在风雪里。',
      '「他们说，是我挡了路。」安塞尔姆说到这里，停了一下。',
      '「刀捅进来的时候，我还在想，是不是我哪里做错了。」',
      '你的意识开始震荡。',
      '也许你把改变世界想得太简单了。',
      '爱与和平，怎么可能让那些虫豸自己滚进垃圾桶。',
    ],
    choices: [
      { label: '新的秩序必须付诸血与火', desc: '不再等他们自己想通',
        act: function(){
          S.flags.godOrderAt = S.t;
          S.flags.necessaryEvil = true;
          log('sys', '【抉择】你把茶盏放下。火从这里开始烧。');
          UI.dirty.add('all');
        } },
      { label: '这是必要之恶！', desc: '把刀握在自己手里',
        act: function(){
          S.flags.godOrderAt = S.t;
          S.flags.necessaryEvil = true;
          log('sys', '【抉择】有些恶必须有人来做。你来做。');
          UI.dirty.add('all');
        } }
    ]
  },

  god_holy_war: {
    title: '神圣的战争',
    when: function(){
      if(!S.flags || S.flags.bodyLine !== 'god') return false;
      if(S.flags.act2) return false;
      if(S.story.god_holy_war) return false;
      if(!S.story.god_broken_order || !S.flags.godOrderAt) return false;
      return S.t >= S.flags.godOrderAt + 10;
    },
    text: [
      '你构造起的神国里，灵魂们在愤怒。',
      '他们已经知道了安塞尔姆遭遇的一切。',
      '「审判！」',
      '「鲜血！」',
      '「战争！」',
      '怒吼一层一层涌上来，撞在神国的壁上，又折返回来。',
      '你感受着那些愤怒。',
      '你回应了他们。',
    ],
    choices: [
      { label: '掀起圣战', desc: '进入第二阶段 · 开启战场',
        act: function(){ godStartHolyWar(); } },
      { label: '掀起圣战', desc: '进入第二阶段 · 开启战场',
        act: function(){ godStartHolyWar(); } },
      { label: '掀起圣战', desc: '进入第二阶段 · 开启战场',
        act: function(){ godStartHolyWar(); } }
    ]
  }

};


/* 主程序叙事、过场、结局与旧剧情链文案。 */
window.STORY_TEXT = {
  "narrative.text": "登顶宿主「{v0}」寄来一封没有落款的信:\n\n\"系统, 我站在绝巅看了一圈, 天下无敌了。\n\n然后我发现——绝巅之上, 只有风。\n\n你说的那个'更大的世界', 什么时候带我去看?\"", /* 原主程序 L4202 */
  "narrative.text_v2": "宿主「{v0}」来信:\n\n\"系统你个老六!新手礼包就三枚下品灵石?隔壁系统的宿主开局就是一条狗, 装备全靠捡呢?\"\n\n——信末画了个中指, 但他今晚就突破了。", /* 原主程序 L4203 */
  "narrative.act": "搬家路上顺手清了三个拦路的\"同行\"。守藏史:\"下回账本给你打折。\"(+{v0} {v1})", /* 原主程序 L4236 */
  "narrative.act_v2": "七杀阵被魔军从内部撕开——阵法的弱点永远在自己人。七剑折其三, 白发老者带残阵退走。(+{v0} {v1})", /* 原主程序 L4261 */
  "narrative.act_v3": "七杀阵斩落两支魔军(-2支), 你的本源被剑气削了一层(-{v0})。七剑退走——他们还会再来。", /* 原主程序 L4265 */
  "narrative.act_v4": "七剑山庄连地基都被你搬回了深渊。江湖失去了一个传说, 深渊多了一座山庄的废墟。(+{v0} {v1})", /* 原主程序 L4269 */
  "narrative.act_v5": "七杀阵大阵——\"七星归位\"——把魔军钉死在阵眼(军团-3)。你重伤遁走(-{v0})。山庄还在。", /* 原主程序 L4270 */
  "narrative.act_v6": "骨腔里塞满了它没来得及吃的小世界, 一颗颗像龙眼。全吃了(+{v0} {v1})。", /* 原主程序 L4309 */
  "narrative.onFire": "位面胎长成, 第一缕界膜凝成的瞬间——你吸了一口气, 连膜带核全部吞下(+{v0} {v1})。", /* 原主程序 L4323 */
  "narrative.text_v3": "两只猎物同时被你的魔须惊动——「{v0}」与「{v1}」隔着虚空产生了共鸣。\n\n它们开始互相喊话:\n\n\"你也听见了?有个东西在看我们!\"\n\n\"结盟!把你们的界膜借给我!\"", /* 原主程序 L4330 */
  "narrative.text_v4": "【{v0}】\n\n界膜残破处, 一队使者举着白幡出来:\n\n\"上仙饶命!我等愿岁岁纳贡, 世世为奴——只求留我等一脉香火!\"\n\n使者的袖子里, 各揣着一枚\"破界符\"。", /* 原主程序 L4340 */
  "narrative.act_v7": "白幡挂上了城头。位面更名为\"深渊辖境第{v0}号\"——他们的第一笔贡品是破界符的图纸, 倒是很诚实。", /* 原主程序 L4342 */
  "narrative.act_v8": "你收了破界符, 放使者回去——三日后, \"援军\"抵达时, 位面已在你的胃里。破界符成了他们的讣告。(+{v0})", /* 原主程序 L4344 */
  "narrative.onFire_v2": "岁贡之夜, 全境张灯结彩。灯火最亮的那一刻, 整座位面滑进了你的口(+{v0})。", /* 原主程序 L4352 */
  "narrative.text_v5": "【{v0}】\n\n位面深处的至强者们做出了最后的决定——引爆位面之核。\n\n\"宁为玉碎!深渊想吃我们?连桌子一起炸给你!\"\n\n核焰已燃, 三息之后, 这里将只剩虚空。", /* 原主程序 L4359 */
  "narrative.act_v9": "你在核焰炸开前的一息吞下了位面之核——嘴被烫了, 但值。(+{v0})", /* 原主程序 L4362 */
  "narrative.act_v10": "核焰吞了你的半条魔须(-{v0}), 位面在虚空中化作流火。什么都没剩下。", /* 原主程序 L4363 */
  "narrative.onFire_v3": "烟花散尽, 你在灰烬里捡到了半块没炸透的位面之核(+{v0} {v1})。", /* 原主程序 L4369 */
  "narrative.act_v11": "魔军拔除了镜点防线, 缴获远征军辎重(+{v0} {v1})。", /* 原主程序 L4401 */
  "narrative.act_v12": "镜点守军顽强。远征军反推一程(-{v0})。", /* 原主程序 L4402 */
  "narrative.act_v13": "你当着联军探子的面, 慢条斯理地吃掉了一个中千世界(+{v0} 道基)。", /* 原主程序 L4414 */
  "narrative.act_v14": "上诉被驳回。执意程序正义的天道们联署加罚(-{v0})。", /* 原主程序 L4448 */
  "narrative.act_v15": "猎队全灭。你把悬赏令的赏格改成了自己的名字, 贴回原处。(+{v0} 鸿蒙)", /* 原主程序 L4460 */
  "narrative.act_v16": "猎队太专业了, 损失一成鸿蒙脱身(-{v0})。你的通缉画像被更新成了\"凶恶版\"。", /* 原主程序 L4461 */
  "narrative.act_v17": "你找了个分身\"自首\"。赏金到账的同时, 分身把押送的混沌舰船一并吃空。(+{v0})", /* 原主程序 L4463 */
  "narrative.act_v18": "自首被识破——猎头们管这叫\"送货上门\"。(-{v0})", /* 原主程序 L4464 */
  "narrative.act_v19": "潮水灌进了你的每一道魔须(+{v0} 鸿蒙)。", /* 原主程序 L4473 */
  "narrative.act_v20": "三千舰被魔军拦下大半。撤离行动变成了一场规模空前的\"投喂\"。(+{v0})", /* 原主程序 L4485 */
  "narrative.act_v21": "远征军成功撤离了一个位面的民众——「{v0}」里的文明灯火熄了一半, 抗性反而更硬了。", /* 原主程序 L4486 */
  "narrative.act_v22": "三千盏灯一夜俱灭。陆沉舟的剑架在你魔须上时, 他笑了:\"师父, 弟子尽力了。\"(+{v0} 寿元)", /* 原主程序 L4611 */
  "narrative.text_v6": "\n\n(第{v0}次收网——场主的耐心, 和他的饲料一样, 是有限的。)", /* 原主程序 L4650 */
  "narrative.act_v23": "【出栏之战】我方之势 {v0} VS 场主 {v1}", /* 原主程序 L4656 */
  "narrative.act_v24": "【再战】我方之势 {v0} VS 场主 {v1}", /* 原主程序 L4669 */
  "narrative.act_v25": "【终战】我方之势 {v0} VS 场主 {v1}", /* 原主程序 L4681 */
  "narrative.act_v26": "【绝命】我方之势 {v0} VS 场主 {v1}", /* 原主程序 L4693 */
  "narrative.text_v7": "「{v0}」贫瘠得连文明都懒得长——但内核深处, 一口老箱子正散发着\"囤积\"的味道。\n\n箱子上的刻字被岁月磨平了, 只剩一个\"藏\"字。", /* 原主程序 L4726 */
  "narrative.act_v27": "箱里的东西年代久远——灵石、丹药、还有一封没寄出去的信。(+{v0} {v1})", /* 原主程序 L4728 */
  "narrative.0.text": "「{v0}」在你面前跪下, 却没有抬头。\n\n\"主上。属下有一桩旧事未了——修到这个境界, 心里总有一处是空的。\"\n\n他说得很轻, 像怕被你听见。", /* 原主程序 L4982 */
  "narrative.1.text": "「{v0}」的心结越缠越紧。\n\n他练功时走火, 醒来第一句话是:\"主上, 如果有一天属下不再需要您……\"\n\n后半句他没说。", /* 原主程序 L4983 */
  "narrative.2.text": "「{v0}」站在深渊边上, 站了很久。\n\n\"主上。属下想问最后一句——您吃尽诸天, 可曾有过一个, 不想吃的人?\"", /* 原主程序 L4984 */
  "narrative.act_v28": "你抬手, 一掌把「{v0}」按进地里:\"打不过我, 就别跟自己过不去。\"他从坑里爬起来, 笑了。", /* 原主程序 L4990 */
  "narrative.act_v29": "本源不足(需 {v0} {v1})。", /* 原主程序 L4997 */
  "narrative.act_v30": "你分出一缕本源, 把「{v0}」的旧事连根抹平。他愣了很久, 才想起要谢恩。", /* 原主程序 L4998 */
  "narrative.text_v8": "「{v0}」站在深渊出口, 背对着你。\n\n\"主上。属下跟了您这么久, 吃下的每一口都记得。\"\n\n\"可属下也是个人。\"\n\n他转过身, 手里握着您赐的那件兵器。", /* 原主程序 L5005 */
  "narrative.act_v31": "【追杀】我方 {v0} VS 「{v1}」 {v2}", /* 原主程序 L5011 */
  "narrative.act_v32": "叛徒的血洒在深渊入口。你吞了他的道, 也吞了他没说完的话。(+{v0}, {v1}感悟+2)", /* 原主程序 L5018 */
  "narrative.act_v33": "他打穿你的魔须, 走了。你只来得及撕下他半只袖子(-{v0})。", /* 原主程序 L5022 */
  "narrative.text_v9": "一位故人摸进深渊, 声称「{v0}」欠他一条命。\n\n按深渊的规矩, 旧账可以由主人代偿——也可以让旧账连人一起消失。", /* 原主程序 L5045 */
  "narrative.text_v10": "「{v0}」卡在{v1}很久了。\n\n瓶颈不在功法, 在道心: 他问你——**为主人修的道, 还算自己的道吗?**", /* 原主程序 L5047 */
  "narrative.text_v11": "万界同盟的密使偷偷联系「{v0}」:\n\n\"深渊给你的, 我们加倍。盟主之位、自由身、还有——**尊严**。\"\n\n密使不知道, 这段对话已经在魔将录里存了档。", /* 原主程序 L5048 */
  "narrative.act_v34": "「{v0}」独自渡过了这一劫——晋入{v1}。他的道心比以前硬了。", /* 原主程序 L5051 */
  "narrative.commander.text.commander": "「{v0}」统领的军团在围猎中抢了同僚的猎物——两支魔军差点自己打起来。", /* 原主程序 L5059 */
  "narrative.academy.text.academy": "「{v0}」在研究院搞了个\"禁忌实验\"——三卷大道感悟被烧成了灰。", /* 原主程序 L5059 */
  "narrative.messenger.text.messenger": "「{v0}」发放的主神任务被宿主们集体抗议——\"奖励太抠了!\"", /* 原主程序 L5059 */
  "narrative.cabinet.text.cabinet": "「{v0}」以内阁首辅身份替你做了个决定——**他没有请示你**。", /* 原主程序 L5059 */
  "narrative.text_v12": "「{v0}」在岗位上出了点岔子。", /* 原主程序 L5060 */
  "narrative.act_v35": "你当众撑了「{v0}」——他看你的眼神变了, 别的魔将眼神也变了。", /* 原主程序 L5062 */
  "narrative.act_v36": "「{v0}」被撤职——他回到闲职, 眼神里多了一点寒意。", /* 原主程序 L5064 */
  "narrative.text_v13": "「{v0}」参悟功成的刹那, 你在道的纹路里看见了一行小字——像是上一位参悟者留下的:\n\n\"**路的尽头还有路。**\"", /* 原主程序 L5070 */
  "narrative.act_v37": "路的尽头还有路——你把这句话嚼碎了咽下去(+{v0})。", /* 原主程序 L5073 */
  "narrative.text_v14": "宿主「{v0}」在轮回镜前站定了。\n\n\"我算了很久。系统给我金手指, 主神给我任务——可**主神上面的主人是谁?**\n\n我杀穿了一个又一个世界, 现在我想见见他。\"\n\n轮回镜的镜面, 出现了第一道裂纹。", /* 原主程序 L5079 */
  "narrative.act_v38": "裂纹闭合。「{v0}」的灵魂连同他的疑问一起被碾碎。其余宿主安静得可怕。(忠诚-10)", /* 原主程序 L5081 */
  "narrative.act_v39": "「{v0}」听完沉默了很久, 然后笑了:\"原来我也是粮。好——那我做最肥的那颗。\"忠诚锁定100。", /* 原主程序 L5082 */
  "narrative.act_v40": "「{v0}」跳进了裂缝——他没有死, 他成了**下一个噬界者**。深渊里, 又多了一个同行。", /* 原主程序 L5083 */
  "narrative.act_v41": "「{v0}」带着{v1}离开了轮回镜。他会在诸天某处, 用你造的系统对付你。", /* 原主程序 L5084 */
  "narrative.text_v15": "深渊入口来了个奇怪的家伙——{v0}, {v1}\n\n他不打, 不跪, 不谈判。他只是坐在你的深渊门口, 像在等一班永远不来的车。", /* 原主程序 L5090 */
  "narrative.act_v42": "「{v0}」讲了一个他年轻时被门扔出来的故事。你听得入神——道痕+1。", /* 原主程序 L5092 */
  "narrative.act_v43": "「{v0}」临走前哼了一段小调——调子里藏着半页大道。", /* 原主程序 L5092 */
  "narrative.act_v44": "「{v0}」留下一壶酒就走了。酒入腹, 比寿元还暖。", /* 原主程序 L5092 */
  "narrative.act_v45": "「{v0}」拍了拍屁股走了:\"没意思。下次换个地方浪。\"", /* 原主程序 L5093 */
  "narrative.act_v46": "「{v0}」入腹——他到最后都在笑:\"原来车来了。\"", /* 原主程序 L5094 */
  "narrative.act_v47": "「{v0}」一拂袖躲开了——\"吃人之前, 先学会看人。\"他顺手削掉了你一缕本源(-{v1})。", /* 原主程序 L5094 */
  "narrative.act_v48": "贡品送出去了。「{v0}」暂时收了刀。", /* 原主程序 L5102 */
  "narrative.text_v16": "「{v0}」的态度升至顶点——{v1}亲自到访深渊:\n\n\"结盟吧。深渊的朋友, 总比深渊的敌人划算。\"", /* 原主程序 L5110 */
  "narrative.act_v49": "与「{v0}」缔盟。他们的资源开始流入深渊——顺带着, 他们的敌人名单上多了你。", /* 原主程序 L5112 */
  "narrative.act_v50": "盟约的墨迹未干, 你吞了使团。「{v0}」成为历史——万界从此都知道: 深渊的盟约, 是餐前祷告。(+{v1})", /* 原主程序 L5113 */
  "narrative.act_v51": "叛徒的军队被魔军碾碎——「{v0}」蓝图被夺回。深渊不留叛徒的坟, 只留他的粮。(+{v1})", /* 原主程序 L5123 */
  "narrative.tianji": "<div class=\"m-title\">天机推演 · 战前推算</div>{v0}", /* 原主程序 L5200 */
  "narrative.chanshi": "<div class=\"m-title\">魔须缠丝 · 收获加成</div>{v0}", /* 原主程序 L5239 */
  "narrative.win": "【{v0}】天机在握——下一次围猎成功率+25%。", /* 原主程序 L5265 */
  "narrative.win_v2": "【{v0}】魔须无损——下一次大额吞噬+30%。", /* 原主程序 L5266 */
  "narrative.lose": "【{v0}】推演失败, 无妨——深渊不看天时。", /* 原主程序 L5272 */
  "narrative.showRitual": "<div class=\"rit-inner\"><div class=\"rit-vert\"><span>{v0}</span></div><div class=\"rit-text\">{v1}</div><div class=\"rit-gain\"><div><label>道痕(全局产出)</label><b>+{v2}%</b></div><div><label>{v3}启程资粮</label><b>{v4}</b></div><div><label>万界归流</label><b>{v5}汇入粮道</b></div></div><button class=\"btn gold big\" data-act=\"ritualDone\">踏 入 {v6}</button></div>", /* 原主程序 L7911 */
  "narrative.showActEnd": "<button class=\"btn gold big\" data-act=\"act2Enter\">{v0}</button><button class=\"btn big\" data-act=\"actEndClose\">再等等</button>", /* 原主程序 L7983 */
  "narrative.showActEnd_v2": "<div class=\"act2-gate-hint\">{v0}</div><button class=\"btn big\" data-act=\"actEndClose\">继续吃</button>", /* 原主程序 L7986 */
  "narrative.dark_take.d.showAct2End.d": "{v0}跟在你触手后面，走向下一个位面。军团已解锁。", /* 原主程序 L9349 */
  "origins.mortal.desc": "你曾是修仙位面的顶尖大能。寿元将尽的那一刻, 你做了一个决定:\n与其赴死, 不如成为\"死\"本身。\n\n修仙界倾尽全力把你打出了位面。可深渊里, 你听见了熟悉的声音——\n当年守在你洞府外的童子, 如今已是照夜盟的盟主。\n\n家师在时, 常说要照亮黑夜。\n可黑夜把你吞了, 盟主大人。", /* 原主程序 L148 */
  "origins.pig.desc": "深渊里没有饥饿——除了你的。\n\n你吞噬, 你成长, 你突破。每一次, 本源深处都传来一声极轻的、\n像有人称重般的低语。\n\n你把这当作错觉。毕竟, 谁会给一头猪,\n称一称它今天吃了多少呢?\n\n——这个起源的真相, 会在中期揭开。", /* 原主程序 L150 */
  "origins.door.desc": "你记不清自己被扔出来多久了。\n\n只记得门缝里最后传来的一句话, 温柔得让人发抖:\n\"还不够饿。\"\n\n所以你吃。一层一层地吃。\n你要吃得够饿——够饿到, 配得上回去。\n\n门后的东西在等你回家。或者说, 在等菜齐。", /* 原主程序 L152 */
  "narrative.0.nm": "浪人·白霜", /* 原主程序 L4182 */
  "narrative.0.d": "背着一口锈剑, 到处找\"值得出剑的东西\"。", /* 原主程序 L4182 */
  "narrative.1.nm": "醉僧·不戒", /* 原主程序 L4183 */
  "narrative.1.d": "酒肉穿肠过, 佛祖心中留——顺便到处管闲事。", /* 原主程序 L4183 */
  "narrative.2.nm": "疯道人", /* 原主程序 L4184 */
  "narrative.2.d": "逢人就问\"你为什么吃\", 问完就跑。", /* 原主程序 L4184 */
  "narrative.3.nm": "无名琴师", /* 原主程序 L4185 */
  "narrative.3.d": "一曲《忘渊》, 听者皆忘故乡。", /* 原主程序 L4185 */
  "narrative.4.nm": "屠夫·胡三", /* 原主程序 L4186 */
  "narrative.4.d": "前杀猪匠, 后杀神魔。刀法来自案板。", /* 原主程序 L4186 */
  "narrative.5.nm": "扫地老仆", /* 原主程序 L4187 */
  "narrative.5.d": "在某位面扫了八千年台阶。没人知道他扫的是谁的门前。", /* 原主程序 L4187 */
  "narrative.title": "宿主来信", /* 原主程序 L4198 */
  "narrative.label": "嘉奖", /* 原主程序 L4205 */
  "narrative.desc": "军团侵蚀力 90 秒 +10%", /* 原主程序 L4205 */
  "narrative.act_v52": "回信只有一个字:\"稳\"。宿主盯着这个字看了半炷香, 然后更疯地修炼去了。", /* 原主程序 L4205 */
  "narrative.label_v2": "画饼", /* 原主程序 L4206 */
  "narrative.desc_v2": "\"吃掉位面就带你飞升\"(该宿主+30进度)", /* 原主程序 L4206 */
  "narrative.act_v53": "宿主看完回信, 默默把\"飞升\"两个字刻在了剑上。", /* 原主程序 L4206 */
  "narrative.title_v2": "守藏史来访", /* 原主程序 L4210 */
  "narrative.text_v17": "一只铜箱自己走进了深渊——是真的自己走, 箱底长了八条小腿。\n\n箱盖掀开, 一个干瘪的老者坐在里面, 自称\"守藏史\":\n\n\"老朽替历代噬界者看管囤积, 一守四万年。你是第叁个对老朽讲规矩的——第一个把自己撑死了, 第二个被宝山砸死了。\n\n老朽这里有几单买卖, 慢慢来。\"", /* 原主程序 L4213 */
  "narrative.text_v18": "四万年", /* 原主程序 L4213 */
  "narrative.text_v19": "四万七千年", /* 原主程序 L4213 */
  "narrative.label_v3": "成交", /* 原主程序 L4215 */
  "narrative.desc_v3": "解锁守藏史系列事件(后续随机到访)", /* 原主程序 L4215 */
  "narrative.act_v54": "守藏史的铜箱在深渊角落安了家。他会不定时来\"送外卖\"——代价另算。", /* 原主程序 L4215 */
  "narrative.label_v4": "吃掉箱子", /* 原主程序 L4216 */
  "narrative.desc_v4": "规矩已破, 一不做二不休(资源+8%, 后续守藏史事件变敌对)", /* 原主程序 L4216 */
  "narrative.act_v55": "铜箱入腹。守藏史最后的声音:\"账, 记上了。\"", /* 原主程序 L4216 */
  "narrative.title_v3": "守藏史的外卖", /* 原主程序 L4220 */
  "narrative.text_v20": "铜箱爬进本源, 盖子掀开——里面是一坛\"老酒\"、半部残经、和一颗来路不明的丹。\n\n守藏史:\"三选一。代价记账, 利率很公道——比你想的公道。\"", /* 原主程序 L4223 */
  "narrative.label_v5": "取老酒", /* 原主程序 L4225 */
  "narrative.desc_v5": "立刻大量资源(记账)", /* 原主程序 L4225 */
  "narrative.act_v56": "酒入腹, 醇得让本源打了个嗝。守藏史在账本上划了一笔。", /* 原主程序 L4225 */
  "narrative.label_v6": "取残经", /* 原主程序 L4226 */
  "narrative.desc_v6": "转化效率永久+2%", /* 原主程序 L4226 */
  "narrative.act_v57": "残经只有半部——另一半在他箱子里。守藏史:\"想看后文?下次的交易。\"", /* 原主程序 L4226 */
  "narrative.label_v7": "取丹", /* 原主程序 L4227 */
  "narrative.desc_v7": "宿主召唤成本-10%(一次)", /* 原主程序 L4227 */
  "narrative.act_v58": "丹药炼进系统。下一个宿主, 会便宜一成。", /* 原主程序 L4227 */
  "narrative.title_v4": "守藏史讨账", /* 原主程序 L4231 */
  "narrative.text_v21": "铜箱这次没带外卖, 只带来一本账:\n\n\"小伙子, 三单交易, 连本带利, 该还了。\n\n别紧张——老朽不收寿元。老朽要你帮我**搬一次家**: 前面有个囤积点被一个吃多了的同行盯上了, 老朽要换个地方藏。\"", /* 原主程序 L4234 */
  "narrative.label_v8": "帮忙搬家", /* 原主程序 L4236 */
  "narrative.desc_v8": "护送一程(军团侵蚀力永久+8%, 获得宝藏资源)", /* 原主程序 L4236 */
  "narrative.label_v9": "赖账", /* 原主程序 L4237 */
  "narrative.desc_v9": "不还(守藏史翻脸, 后续无外卖, 资源-12%)", /* 原主程序 L4237 */
  "narrative.act_v59": "\"赖账的, 老朽见得多了。\"铜箱八条小腿齐齐一颤, 消失在深渊里——连同你的信用。", /* 原主程序 L4237 */
  "narrative.title_v5": "宝藏的失主", /* 原主程序 L4241 */
  "narrative.text_v22": "一个背着七把剑的年轻人堵在了深渊入口, 自称\"寻宝人\":\n\n\"前辈。家师毕生寻找四十七号囤积, 临终前说宝物认主——上一任主人是位大能, 陨落前把宝藏托给了'守藏的老东西'。\n\n前辈既取了宝藏, 按老规矩, **见者有份**。\"", /* 原主程序 L4244 */
  "narrative.label_v10": "分他一成", /* 原主程序 L4246 */
  "narrative.desc_v10": "江湖规矩(资源-2%, 解锁\"寻宝人盟友\")", /* 原主程序 L4246 */
  "narrative.act_v60": "寻宝人收下一成, 留下一枚骨哨:\"深渊前辈遇到宝藏拿不动, 吹这个。\"", /* 原主程序 L4246 */
  "narrative.label_v11": "独吞", /* 原主程序 L4247 */
  "narrative.desc_v11": "哪来的规矩(寻宝人发誓报仇, 未来事件池新增伏击)", /* 原主程序 L4247 */
  "narrative.act_v61": "年轻人拔剑又收回, 转身走入黑暗:\"前辈, 后会有期。\"——这个\"后会有期\", 你最好当真。", /* 原主程序 L4247 */
  "narrative.label_v12": "吃掉他", /* 原主程序 L4248 */
  "narrative.desc_v12": "见者也没份(寿元+5%, 但\"寻宝人\"背后有师门)", /* 原主程序 L4248 */
  "narrative.act_v62": "七把剑落进深渊。他师父的师门——\"七剑山庄\", 三百年后会来要个说法。位面之壁的时间, 总是站在仇家那边。", /* 原主程序 L4248 */
  "narrative.title_v6": "七剑伏杀", /* 原主程序 L4252 */
  "narrative.text_v23": "深渊的边界处, 七道剑光同时落下——七剑山庄的\"七杀阵\"。\n\n为首的白发老者声音像淬了冰:\"孽障。吾徒背七剑寻宝三百年, 死在你深渊里。\n\n今日, 剑债剑偿。\"", /* 原主程序 L4255 */
  "narrative.label_v13": "军团迎敌", /* 原主程序 L4257 */
  "narrative.desc_v13": "七杀阵 vs 魔军", /* 原主程序 L4257 */
  "narrative.label_v14": "交还宝藏", /* 原主程序 L4267 */
  "narrative.desc_v14": "吐出四十七号囤积(资源-25%, 七剑退, 守藏史面子上过不去)", /* 原主程序 L4267 */
  "narrative.act_v63": "宝山原路吐回。白发老者收剑入鞘:\"识相。守藏老儿藏你的东西, 老夫管不着——但这一页, 翻篇了。\"", /* 原主程序 L4267 */
  "narrative.label_v15": "斩草除根", /* 原主程序 L4268 */
  "narrative.desc_v15": "倾巢而出, 灭七剑山庄(高风险)", /* 原主程序 L4268 */
  "narrative.title_v7": "焚香祭渊", /* 原主程序 L4275 */
  "narrative.text_v24": "某个未被吞噬的位面出现了新教派——\"渊祭\"。\n\n他们不知道你长什么样, 就用黑曜石雕了个环形的\"口\"; 不知道你要什么, 就烧掉最好的收成。\n\n祭文只有一句:\"大口在上, 吃剩的给我们。\"", /* 原主程序 L4278 */
  "narrative.label_v16": "受香", /* 原主程序 L4280 */
  "narrative.desc_v16": "承认这个教派(持续小额收益, 解锁后续)", /* 原主程序 L4280 */
  "narrative.act_v64": "渊祭的香火顺着界膜渗进来——有点焦糊, 但有营养。", /* 原主程序 L4280 */
  "narrative.label_v17": "显灵", /* 原主程序 L4281 */
  "narrative.desc_v17": "回应祭文(该位面抗性-15%, 成为顺民位面)", /* 原主程序 L4281 */
  "narrative.act_v65": "你在祭火里投下一缕影子。渊祭教徒狂喜——\"大口显灵了!\"位面上下, 无人再提\"抵抗\"。", /* 原主程序 L4281 */
  "narrative.label_v18": "吃掉祭坛", /* 原主程序 L4282 */
  "narrative.desc_v18": "连信徒一起(短平快)", /* 原主程序 L4282 */
  "narrative.act_v66": "祭坛连同三千信徒坠入深渊。他们的执念在腹中继续念诵祭文——念了三天才消化完。", /* 原主程序 L4282 */
  "narrative.title_v8": "文明余烬", /* 原主程序 L4286 */
  "narrative.text_v25": "又一方文明在你腹中熄灭。\n\n消散前, 亿万生灵最后的执念凝成一点微光, 飘在你的本源深处, 不肯走。\n\n它在问: 这一切, 值得吗?", /* 原主程序 L4288 */
  "narrative.label_v19": "咀嚼执念", /* 原主程序 L4290 */
  "narrative.desc_v19": "把\"值得吗\"也吃掉(资源+)", /* 原主程序 L4290 */
  "narrative.act_v67": "执念很苦, 但很有营养。吃完的那一刻, 你短暂地想起了一个词——\"初心\"。然后忘了。", /* 原主程序 L4290 */
  "narrative.label_v20": "放其归尘", /* 原主程序 L4291 */
  "narrative.desc_v20": "任它消散(道痕+1)", /* 原主程序 L4291 */
  "narrative.act_v68": "微光散作星尘。你的从属与魔军看着它消散——不知为何, 它们此后更忠了。道痕+1。", /* 原主程序 L4291 */
  "narrative.title_v9": "深渊回音", /* 原主程序 L4295 */
  "narrative.text_v26": "深渊最底层, 你的魔须触到了一段\"回音\"——上一个噬界者临终的嘶吼, 刻在虚无的岩层上:\n\n\"别往上吃!门是假的!——\"\n\n后面被抹掉了。抹得很整齐, 像被谁用手指擦掉。", /* 原主程序 L4297 */
  "narrative.label_v21": "听完", /* 原主程序 L4299 */
  "narrative.desc_v21": "把回音刻进本源(道痕+2)", /* 原主程序 L4299 */
  "narrative.act_v69": "回音入本源。你把那半句警告当成了前人的疯话——疯话也是话, 聊胜于无。道痕+2。", /* 原主程序 L4299 */
  "narrative.label_v22": "吃掉岩层", /* 原主程序 L4300 */
  "narrative.desc_v22": "回音也是能量(资源+)", /* 原主程序 L4300 */
  "narrative.act_v70": "岩层入腹。嘶吼在你胃里重复了一万遍, 最后成了白噪音。", /* 原主程序 L4300 */
  "narrative.title_v10": "旧噬者遗骸", /* 原主程序 L4304 */
  "narrative.text_v27": "虚空的裂隙里卡着一副巨大的骸骨——不是神明, 不是神魔。\n\n骨腔内侧刻满了计数的刻痕, 从\"一\"到\"无量\"。\n\n它数完了自己的每一次吞噬, 然后停在了\"无量\"。骨腔中央有一行小字:\n\n\"数到头了。原来不是吃完了, 是被吃完了。\"", /* 原主程序 L4306 */
  "narrative.label_v23": "刻上自己的第一笔", /* 原主程序 L4308 */
  "narrative.desc_v23": "继承计数(道痕+3)", /* 原主程序 L4308 */
  "narrative.act_v71": "你在\"无量\"后面添了一道新痕。骸骨深处, 某种意志轻轻叹了口气——像是欣慰, 又像是抱歉。道痕+3。", /* 原主程序 L4308 */
  "narrative.label_v24": "搜刮骨腔", /* 原主程序 L4309 */
  "narrative.desc_v24": "骸骨里囤着它的遗产(资源+)", /* 原主程序 L4309 */
  "narrative.title_v11": "位面胎动", /* 原主程序 L4313 */
  "narrative.text_v28": "你的魔须抚过一处虚空, 感到了规律的心跳——一颗**位面胎**正在成形, 还没长出界膜。\n\n它是纯白的, 温热的, 没有文明, 没有抗性, 没有防御。\n\n它是这个虚空里最干净的东西。", /* 原主程序 L4315 */
  "narrative.label_v25": "等它出生再吃", /* 原主程序 L4317 */
  "narrative.desc_v25": "成熟位面价值×2(90秒)", /* 原主程序 L4317 */
  "narrative.act_v72": "你把胎位记了下来, 等它长结实。耐心是掠食者的美德。", /* 原主程序 L4317 */
  "narrative.label_v26": "现在就吃", /* 原主程序 L4318 */
  "narrative.desc_v26": "流产的位面, 价值减半但立刻到手", /* 原主程序 L4318 */
  "narrative.act_v73": "胎衣剥落, 半成形的位面之核滑进你的胃。味道很嫩——嫩得让人有点愧疚。", /* 原主程序 L4318 */
  "narrative.title_v12": "胎熟", /* 原主程序 L4322 */
  "narrative.title_v13": "双子共鸣", /* 原主程序 L4327 */
  "narrative.label_v27": "剪断共鸣", /* 原主程序 L4332 */
  "narrative.desc_v27": "魔须从中一绞(双方抗性-10%)", /* 原主程序 L4332 */
  "narrative.act_v74": "共鸣绞断。两只猎物各自以为对方背叛了, 再也没能结盟。", /* 原主程序 L4332 */
  "narrative.label_v28": "让它们结盟", /* 原主程序 L4333 */
  "narrative.desc_v28": "盟约是更大的盘子(两者价值+20%)", /* 原主程序 L4333 */
  "narrative.act_v75": "界膜相接, 盟约缔成。它们把兵力和资源统筹起来对付你——同时, 也把家底集中了起来。一锅炖, 更香。", /* 原主程序 L4333 */
  "narrative.title_v14": "猎物诈降", /* 原主程序 L4337 */
  "narrative.label_v29": "受降为牧场", /* 原主程序 L4342 */
  "narrative.desc_v29": "该位面折为贡品(抗性-60%, 价值-40%)", /* 原主程序 L4342 */
  "narrative.label_v30": "识破诈降", /* 原主程序 L4343 */
  "narrative.desc_v30": "使者袖里的破界符是给\"援军\"引路的", /* 原主程序 L4343 */
  "narrative.act_v76": "你装作受降, 使者却当夜引来了联军先遣——诈降之外还有反诈。抗性+20%。", /* 原主程序 L4345 */
  "narrative.label_v31": "假意受降, 三日后再吃", /* 原主程序 L4346 */
  "narrative.desc_v31": "让希望多飞三天(价值+15%)", /* 原主程序 L4346 */
  "narrative.act_v77": "你接受了纳贡。使者们回去筹备\"岁贡\"——他们将用余生三天, 学习什么叫\"深渊的信用\"。", /* 原主程序 L4346 */
  "narrative.title_v15": "岁贡之夜", /* 原主程序 L4350 */
  "narrative.title_v16": "猎物自爆", /* 原主程序 L4356 */
  "narrative.label_v32": "抢先吞核", /* 原主程序 L4361 */
  "narrative.desc_v32": "核焰吞掉(收益60%, 风险反噬)", /* 原主程序 L4361 */
  "narrative.label_v33": "撤离旁观", /* 原主程序 L4364 */
  "narrative.desc_v33": "看一场烟花(无事发生)", /* 原主程序 L4364 */
  "narrative.act_v78": "你退开三丈, 看位面之核炸成一场盛大的烟花。碎片里总有点能捡的。", /* 原主程序 L4364 */
  "narrative.title_v17": "烟花残渣", /* 原主程序 L4368 */
  "narrative.title_v18": "猎物互吃", /* 原主程序 L4373 */
  "narrative.text_v29": "深渊的消息传得太快: 三方位面在得知\"邻居被吃了\"之后, 做出了同一个决定——\n\n**先下手为强**。\n\n三方联军互相开战, 抢夺对方的\"深渊防御图纸\"。战场就摆在你的猎场里。", /* 原主程序 L4376 */
  "narrative.label_v34": "坐山观虎斗", /* 原主程序 L4378 */
  "narrative.desc_v34": "战后收尸(下一猎物价值+25%)", /* 原主程序 L4378 */
  "narrative.act_v79": "三方打成一团。你盘在虚空高处, 像看三只螳螂抢一只蝉——黄雀是你。", /* 原主程序 L4378 */
  "narrative.label_v35": "三方都吃", /* 原主程序 L4379 */
  "narrative.desc_v35": "趁乱开三口(资源+但军团疲惫, 侵蚀力90秒-20%)", /* 原主程序 L4379 */
  "narrative.act_v80": "魔军分成三路, 战场变猎场。三方的防御图纸, 最后都进了你的档案库——无用, 但有趣。", /* 原主程序 L4379 */
  "narrative.title_v19": "深渊贤者", /* 原主程序 L4383 */
  "narrative.text_v30": "一个疯疯癫癫的老头不知怎么摸进了深渊, 逢人(须)就问:\n\n\"你为什么吃?\"\n\n魔须刺他, 他就笑:\"问对了才准吃。\"\n\n——他身上没有寿元, 没有资源, 没有抗性。他只有一个问题。", /* 原主程序 L4385 */
  "narrative.label_v36": "\"为了活着。\"", /* 原主程序 L4387 */
  "narrative.desc_v36": "诚实作答(道痕+2)", /* 原主程序 L4387 */
  "narrative.act_v81": "老头听完, 点了点头:\"不错, 至少诚实。上一个答'为了正义', 我让他饿着走了。\"(道痕+2)", /* 原主程序 L4387 */
  "narrative.label_v37": "\"因为饿。\"", /* 原主程序 L4388 */
  "narrative.desc_v37": "干脆作答(他抛下一册手记消失了)", /* 原主程序 L4388 */
  "narrative.act_v82": "老头眼里的疯气忽然清了:\"饿, 是深渊的正道。\"(留下《饿经》一册——转化效率+3%)", /* 原主程序 L4388 */
  "narrative.label_v38": "直接吃", /* 原主程序 L4389 */
  "narrative.desc_v38": "他闪开了, 没吃到(无事发生)", /* 原主程序 L4389 */
  "narrative.act_v83": "魔须扑空。老头的笑声在深渊里荡了三天:\"下回想清楚再动手!\"", /* 原主程序 L4389 */
  "narrative.title_v20": "镜点防线", /* 原主程序 L4393 */
  "narrative.text_v31": "万界联军的探子沿着你吞噬留下的\"孔洞\"逆向回溯, 在千界之隙建立了镜点防线。\n\n镜面另一侧, 是他们集结的远征军。(他们在镜点修长城——只等一个反攻的时机。)", /* 原主程序 L4396 */
  "narrative.label_v39": "拔除镜点", /* 原主程序 L4398 */
  "narrative.desc_v39": "军团强攻(胜: 缴获; 败: 损失一成资源)", /* 原主程序 L4398 */
  "narrative.label_v40": "镜面对峙", /* 原主程序 L4403 */
  "narrative.desc_v40": "按兵不动(防线自行风化)", /* 原主程序 L4403 */
  "narrative.act_v84": "你在镜面另一侧静静看着他们修长城。工期漫长, 联军的预算永远在路上。", /* 原主程序 L4403 */
  "narrative.label_v41": "假情报", /* 原主程序 L4404 */
  "narrative.desc_v41": "投放假坐标(资源+4%, 下一镜点延迟)", /* 原主程序 L4404 */
  "narrative.act_v85": "一卷伪造的\"深渊坐标图\"流入联军参谋部。他们连夜远征了一片空白虚空。", /* 原主程序 L4404 */
  "narrative.title_v21": "万界同盟", /* 原主程序 L4408 */
  "narrative.text_v32": "太多千界在同一片黑暗里消失了。\n\n幸存的千界放下万年恩怨, 缔结「万界同盟」——四个联合政府签署《深渊协约》: 共享界膜情报, 共建镜点防线, 共组远征军。\n\n(十年作壁上观, 十一年反攻, 三十一年内乱……历史总是惊人地相似。)", /* 原主程序 L4411 */
  "narrative.label_v42": "挑拨离间", /* 原主程序 L4413 */
  "narrative.desc_v42": "伪造宣战书(资源+8%)", /* 原主程序 L4413 */
  "narrative.act_v86": "一封\"泄露\"的密函让四个联合政府互相猜忌。同盟的第一次全体会议不欢而散。", /* 原主程序 L4413 */
  "narrative.label_v43": "示威", /* 原主程序 L4414 */
  "narrative.desc_v43": "当面吞掉一个中千世界(价值+15%)", /* 原主程序 L4414 */
  "narrative.act_v87": "示威目标刚好被吃完了。你随手撕了联军一面镜墙。", /* 原主程序 L4414 */
  "narrative.label_v44": "放任结盟", /* 原主程序 L4415 */
  "narrative.desc_v44": "同盟兴衰如四季, 皆是盘中餐", /* 原主程序 L4415 */
  "narrative.act_v88": "你冷眼看着万界同盟的旗帜升起。旗帜越鲜艳, 烧起来越暖和。", /* 原主程序 L4415 */
  "narrative.title_v22": "气运劫案", /* 原主程序 L4419 */
  "narrative.text_v33": "荒唐事: 某千界的气运金龙被一伙\"律贼\"偷走了——当着十万天兵的面。\n\n为首的贼人不慌不忙, 把金龙熔了, 铸成一寸高的小金龙, 放回原位。\n\n现在, 两国为此开战了。赃物在我们手上。", /* 原主程序 L4422 */
  "narrative.label_v45": "熔了吃掉", /* 原主程序 L4424 */
  "narrative.desc_v45": "气运入腹(资源+10%)", /* 原主程序 L4424 */
  "narrative.act_v89": "一寸金龙的气运在你腹中化开, 醇厚绵长。战争的火焰是最好的下酒菜。", /* 原主程序 L4424 */
  "narrative.label_v46": "还给皇帝", /* 原主程序 L4425 */
  "narrative.desc_v46": "物归原主(该位面军团进度+15%)", /* 原主程序 L4425 */
  "narrative.act_v90": "小金龙回到了龙座上。皇帝大喜过望——他不知道, 真龙早就在你的胃里了。", /* 原主程序 L4425 */
  "narrative.label_v47": "招募律贼", /* 原主程序 L4426 */
  "narrative.desc_v47": "这群人才值得录用(军团+1支)", /* 原主程序 L4426 */
  "narrative.act_v91": "律贼们加入了魔军。他们的入伙仪式是偷走你的一缕魔念——你笑了笑, 没点破。", /* 原主程序 L4426 */
  "narrative.title_v23": "法则潮汐", /* 原主程序 L4430 */
  "narrative.text_v34": "中央天道的经纬网每月校准一次。这次校准出了故障——一段法则从网上脱落, 化作潮汐扫过诸天。\n\n潮水所过之处, 万物法则短暂失效: 火不烧, 水不流, 重力打了个盹。", /* 原主程序 L4433 */
  "narrative.label_v48": "潮中拾贝", /* 原主程序 L4435 */
  "narrative.desc_v48": "捡拾脱落法则(大量资源)", /* 原主程序 L4435 */
  "narrative.act_v92": "魔须在潮水里捞了两百缕无主法则。它们失去归属, 温顺得像小动物。", /* 原主程序 L4435 */
  "narrative.label_v49": "织进本源", /* 原主程序 L4436 */
  "narrative.desc_v49": "法则产出永久+3%", /* 原主程序 L4436 */
  "narrative.act_v93": "脱落的法则被你织进本源。天道那边大概会发现账目对不上——对不上就对不上。", /* 原主程序 L4436 */
  "narrative.title_v24": "天道清算", /* 原主程序 L4440 */
  "narrative.text_v35": "中央天道终于走完了流程: 勘验、取证、合议。\n\n一卷金色的\"清算令\"贴在了你的深渊入口:\n\n\"查: 深渊意志, 未经许可吞噬大千世界贰拾有肆, 扰乱法则经纬一百二十条。\n\n判: 没收违法所得, 责令恢复原状, 并处罚金。\n\n——天道, 万法之公。\"", /* 原主程序 L4443 */
  "narrative.label_v50": "交罚金", /* 原主程序 L4445 */
  "narrative.desc_v50": "寿元-15%(天道撤令, 但会再来)", /* 原主程序 L4445 */
  "narrative.act_v94": "你按\"估价\"交了罚金。天道收钱办事, 撤了清算令——它甚至给你开了张收据。诸天的官僚主义, 宇宙通行。", /* 原主程序 L4445 */
  "narrative.label_v51": "上诉", /* 原主程序 L4446 */
  "narrative.desc_v51": "找天道的上级(风险与机遇)", /* 原主程序 L4446 */
  "narrative.act_v95": "你把清算令撕了, 按\"程序\"递交了异议书。天道的上级——某个更老的天道——批复:\"程序瑕疵, 原判撤销。\"(道痕+4)", /* 原主程序 L4447 */
  "narrative.label_v52": "撕令", /* 原主程序 L4449 */
  "narrative.desc_v52": "硬顶(天道敌意+)", /* 原主程序 L4449 */
  "narrative.act_v96": "清算令在你魔须上化成金粉。天道的账房里, 你的名字被移进了\"待武力执行\"栏。", /* 原主程序 L4449 */
  "narrative.title_v25": "神魔悬赏", /* 原主程序 L4453 */
  "narrative.text_v36": "混沌猎场贴出了新的悬赏令——通缉对象是你:\n\n\"噬界者一只, 特征: 饿。赏格: 鸿蒙十粒。\n\n**活捉赏双倍——它体内囤着至少三个纪元的存货。**\"", /* 原主程序 L4456 */
  "narrative.label_v53": "反杀猎队", /* 原主程序 L4458 */
  "narrative.desc_v53": "悬赏猎队成了赏金", /* 原主程序 L4458 */
  "narrative.label_v54": "找画师", /* 原主程序 L4462 */
  "narrative.desc_v54": "贿赂画师, 悬赏画像改成\"慈眉善目\"", /* 原主程序 L4462 */
  "narrative.act_v97": "新的通缉令贴出来了——画上的你慈眉善目, 手捧莲花。猎人们看着画像集体懵了三天。", /* 原主程序 L4462 */
  "narrative.label_v55": "自首", /* 原主程序 L4463 */
  "narrative.desc_v55": "骗赏金(50%得手)", /* 原主程序 L4463 */
  "narrative.title_v26": "鸿蒙潮汐", /* 原主程序 L4468 */
  "narrative.text_v37": "鸿蒙潮来了。\n\n未判的混沌如雪崩般涌来, 万物之始在虚空中翻涌——这是收获的盛宴, 也是神魔的狂欢。", /* 原主程序 L4471 */
  "narrative.label_v56": "全力汲取", /* 原主程序 L4473 */
  "narrative.desc_v56": "大量鸿蒙入腹", /* 原主程序 L4473 */
  "narrative.label_v57": "囤积为薪", /* 原主程序 L4474 */
  "narrative.desc_v57": "转化效率永久+3%", /* 原主程序 L4474 */
  "narrative.act_v98": "你把整场潮汐冻起来垒成薪堆——叩门那日, 火会烧得很旺。", /* 原主程序 L4474 */
  "narrative.title_v27": "远征军夜袭", /* 原主程序 L4478 */
  "narrative.text_v38": "万界同盟的远征军不宣而战——三千艘跨界舰趁你的军团围猎时直扑深渊入口。\n\n他们的目标不是杀你, 是**救**: 每艘舰的货舱里, 装的是\"未被吞噬位面\"的撤离民众。", /* 原主程序 L4481 */
  "narrative.label_v58": "拦舰", /* 原主程序 L4483 */
  "narrative.desc_v58": "军团截击(胜: 缴获; 败: 损失)", /* 原主程序 L4483 */
  "narrative.label_v59": "放行", /* 原主程序 L4487 */
  "narrative.desc_v59": "看他们撤离(仁慈?不——省得拆)——后续事件", /* 原主程序 L4487 */
  "narrative.act_v99": "你收了魔须, 看三千舰载着灯火远去。深渊里难得安静了一晚。", /* 原主程序 L4487 */
  "narrative.title_v28": "灯火原罪", /* 原主程序 L4491 */
  "narrative.text_v39": "当年放走的撤离民众, 他们的后裔建起了一座\"灯火碑\"——刻着每一位从深渊口中救回的人名。\n\n碑很香。功德的味道, 比气运更醇。\n\n——放生, 原来也是种“养殖”。你学到了。", /* 原主程序 L4493 */
  "narrative.label_v60": "吃碑", /* 原主程序 L4495 */
  "narrative.desc_v60": "功德入腹(资源+15%)", /* 原主程序 L4495 */
  "narrative.act_v100": "碑入腹时, 亿万个名字在诵经。功德是你吃过最干净的口粮——没有挣扎, 只有祝福。", /* 原主程序 L4495 */
  "narrative.label_v61": "留碑", /* 原主程序 L4496 */
  "narrative.desc_v61": "碑在功德自生(道痕+3)", /* 原主程序 L4496 */
  "narrative.act_v101": "你绕开了那座碑。深渊里第一次有东西比你\"活\"得久——这种感觉, 奇怪地不错。道痕+3。", /* 原主程序 L4496 */
  "narrative.c_mortal.name": "旧门人", /* 原主程序 L4530 */
  "narrative.c_mortal.nodes.0.text": "第一缕魔须伸向第一个位面时, 你在亿万气息里嗅到了一个熟悉的味道——当年守在你洞府外扫了三百年的童子。他如今是个剑修, 名叫陆沉舟, 白眉如雪, 声如古钟。", /* 原主程序 L4532 */
  "narrative.c_mortal.nodes.1.text": "陆沉舟寻着旧主的气息, 结成了\"照夜盟\"。", /* 原主程序 L4533 */
  "narrative.c_mortal.nodes.2.text": "照夜盟的\"焚影灯\"越传越广。陆沉舟在盟中大殿挂了一幅画像——画的是你当年的模样, 落款: \"家师在时, 常说要照亮黑夜。\"", /* 原主程序 L4534 */
  "narrative.c_mortal.nodes.3.text": "照夜盟的百万灯笼, 同时指向了深渊。", /* 原主程序 L4535 */
  "narrative.c_mortal.nodes.4.text": "染天之后, 照夜盟的灯没能跟上你。但陆沉舟的剑, 会。他说过要照亮黑夜——他的剑光, 三百年后会抵达每一处你吞噬过的废墟。", /* 原主程序 L4536 */
  "narrative.c_pig.name": "养殖场", /* 原主程序 L4539 */
  "narrative.c_pig.nodes.0.text": "第一口吞噬落下时, 本源深处传来一声极轻的——**咔嗒**。像有人在称重。你按住了这直觉。谁会给一头猪称重呢。", /* 原主程序 L4541 */
  "narrative.c_pig.nodes.1.text": "你吞到第十个位面, 习惯性地清点了突破的收获。差了一成。\n\n不是错觉——每次突破, 总有一成收益被\"截留\"。你翻遍了本源的每一寸, 没找到漏点。\n\n被截留的东西, 走的是**别的账房**。", /* 原主程序 L4542 */
  "narrative.c_pig.nodes.2.text": "千界之隙里, 你的魔须碰到了一层\"壁\"——比位面之壁更硬, 更冷, 表面光滑如镜。\n\n镜里映着你的样子: 一团努力吞吃黑暗的意志, 憨态可掬。\n\n**这是围栏。**", /* 原主程序 L4543 */
  "narrative.c_pig.nodes.3.text": "法则境的突破让你看见了\"壁外\"——无数和你一样的黑暗意志, 在各自的牧场里安静地吃食。它们不知道自己被称重。\n\n你数了数, 目光所及, 有三十七个牧场。\n\n你的, 编号肆拾柒。", /* 原主程序 L4544 */
  "narrative.c_pig.nodes.4.text": "档案到了。这一次, 不再是截留——是**出栏**。", /* 原主程序 L4545 */
  "narrative.c_door.name": "归门", /* 原主程序 L4548 */
  "narrative.c_door.nodes.0.text": "第一口吞噬时, 门后的笑声很近, 近得像在耳边:\n\n\"又一个被扔出来的。\"\n\n笑声没有恶意——这才是最可怕的。它是**习惯**。门扔出来的东西太多了, 多到不值得惊讶。", /* 原主程序 L4550 */
  "narrative.c_door.nodes.1.text": "混沌里的东西认得你的气息。", /* 原主程序 L4551 */
  "narrative.c_door.nodes.2.text": "染天的瞬间, 你胸口浮现出一枚**印记**——门的形状, 边缘在倒数什么。你看不懂刻度, 但你知道它在走。\n\n印记是门选人的资格。\n还是倒计时?", /* 原主程序 L4552 */
  "narrative.c_door.nodes.3.text": "印记又深了一分。你发现它的刻度对上了某种规律: 你每突破一次, 它就暗一分。\n\n暗, 不是消失。\n是**门那边, 快亮了**。", /* 原主程序 L4553 */
  "narrative.c_door.nodes.4.text": "印记只剩最后一格。门后的低语变了——不再是\"回来\", 而是:\n\n\"快了。\"", /* 原主程序 L4554 */
  "narrative.c_thou.name": "千界之隙", /* 原主程序 L4557 */
  "narrative.c_thou.nodes.0.text": "踏入千界境, 你看见千界之隙里的景象: 无数世界的碎片像岛屿漂在虚空, 岛上有人在生火, 在修墙, 在建城。", /* 原主程序 L4559 */
  "narrative.c_thou.nodes.1.text": "万界同盟的旗帜升起来了。", /* 原主程序 L4560 */
  "narrative.c_thou.nodes.2.text": "联军档案库里, 你的代号定为「深渊潮汐」。档上批注:\"它不吃完, 只吃到会再生的程度——不, 它是吃不完。它在**长**。\"", /* 原主程序 L4561 */
  "narrative.c_law.name": "牧者与屠夫", /* 原主程序 L4563 */
  "narrative.c_law.nodes.0.text": "法则境的天空是一张巨大的经纬网。你每吞一方大千, 网上就空一格。中央天道沉默着, 像一位看着账本亏空的管家。", /* 原主程序 L4565 */
  "narrative.c_law.nodes.1.text": "天道的使者来了。", /* 原主程序 L4566 */
  "narrative.c_law.nodes.2.text": "你发现自己的法则里混进了\"别人的丝线\"——天道在你织道时偷偷搭了桥。拆, 还是留着当路标?", /* 原主程序 L4567 */
  "narrative.c_chaos.name": "彼岸低语", /* 原主程序 L4569 */
  "narrative.c_chaos.nodes.0.text": "混沌没有上下, 但你的本源始终朝着同一个方向倾斜——门的方向。混沌神魔绕着那扇门筑巢, 像蛾子绕着灯。", /* 原主程序 L4571 */
  "narrative.c_chaos.nodes.1.text": "你遇见了另一位噬界者。", /* 原主程序 L4572 */
  "narrative.c_chaos.nodes.2.text": "门后的低语越来越清晰。它叫的不是名字——你还没有名字。它叫的是:\"回来。\"", /* 原主程序 L4573 */
  "narrative.c_chaos.nodes.3.text": "门, 显形了。", /* 原主程序 L4574 */
  "narrative.title_v29": "照夜盟立", /* 原主程序 L4604 */
  "narrative.text_v40": "深渊边缘, 三千位面残修举火结盟, 号\"照夜\"。\n\n盟主陆沉舟立于灯山之巅, 白眉垂目, 声如古钟:\n\n\"家师在时, 常说要照亮黑夜。今夜——我等以身为灯。\"\n\n**你听出来了。** 那是当年守你洞府的童子, 那个偷吃你丹房供果、被你罚扫了三百年台阶的小家伙。", /* 原主程序 L4606 */
  "narrative.label_v62": "给他留个位置", /* 原主程序 L4608 */
  "narrative.desc_v62": "照夜盟沦为你的\"灯下黑\"(该线后续事件解锁)", /* 原主程序 L4608 */
  "narrative.act_v102": "你没动灯山。陆沉舟不知道他的盟主之位, 是你\"赏\"的。", /* 原主程序 L4608 */
  "narrative.label_v63": "吹灯", /* 原主程序 L4609 */
  "narrative.desc_v63": "军团夜袭灯山(胜: 收益+陆沉舟身死; 败: 焚影反噬)", /* 原主程序 L4609 */
  "narrative.act_v103": "焚影灯阵反噬——你的魔须被烧断三条, 陆沉舟的剑第一次真正\"看见\"了你(-10%寿元)。", /* 原主程序 L4612 */
  "narrative.title_v30": "照夜总攻", /* 原主程序 L4616 */
  "narrative.text_v41": "照夜盟倾巢而出。百万灯山连成一条火河, 直灌深渊——\n\n陆沉舟的剑指着你, 三百年的台阶都白扫了:\n\n\"师父。当年你教弟子'道心要亮'。\n\n**如今道心亮了, 师父呢?**\"", /* 原主程序 L4618 */
  "narrative.label_v64": "答他", /* 原主程序 L4620 */
  "narrative.desc_v64": "\"罢了。\"——道心还剩几分? (道痕+5, 照夜盟转为暗中供奉)", /* 原主程序 L4620 */
  "narrative.act_v104": "你答了两个字。陆沉舟收剑, 背过身去, 肩膀抖了很久。\n\n\"弟子明白了。师父的道, 是饿。\"\n\n照夜盟没有散——他们转为暗中供奉深渊, 灯火照旧, 只是祭文换了。", /* 原主程序 L4620 */
  "narrative.label_v65": "吞了这条火河", /* 原主程序 L4621 */
  "narrative.desc_v65": "百万灯山皆是薪柴(资源+20%, 陆沉舟身死)", /* 原主程序 L4621 */
  "narrative.act_v105": "火河入腹, 三千位面的夜从此没了灯。陆沉舟至死握剑——剑尖朝着深渊, 像一根倒插的火柴。", /* 原主程序 L4621 */
  "narrative.label_v66": "F001 · 用旧物答他", /* 原主程序 L4622 */
  "narrative.desc_v66": "祭出他偷的供果核(50%: 唤醒旧忆, 照夜盟反戈助你)", /* 原主程序 L4622 */
  "narrative.act_v106": "你把那枚他三百岁偷的蟠桃核抛了回去。陆沉舟接住, 愣了半晌, 忽然嚎啕大哭——照夜盟的灯, 当夜全灭。三千残修改投深渊。", /* 原主程序 L4622 */
  "narrative.act_v107": "桃核扔过去, 陆沉舟踩碎了它:\"师父已经死了。你只是穿着他影子的东西。\"焚影灯阵反噬(-12%寿元)。", /* 原主程序 L4623 */
  "narrative.title_v31": "截留的一成", /* 原主程序 L4628 */
  "narrative.text_v42": "你顺着自己的突破轨迹倒查, 找到了那一成收益的去向:\n\n它没有消失。它被**存进了某个账户**——账户名是一串你看不懂的符号, 但签名处有个图标:\n\n一颗**秤星**。\n\n截留你的东西, 给自己留了名。", /* 原主程序 L4630 */
  "narrative.label_v67": "顺着秤星摸过去", /* 原主程序 L4632 */
  "narrative.desc_v67": "危险, 但会摸到账房", /* 原主程序 L4632 */
  "narrative.act_v108": "魔须顺着秤星爬了很远, 被一道\"栅栏\"弹了回来。栅栏上挂着牌子:**\"肆拾柒号, 勿翻墙。\"**\n\n连编号都懒得遮掩。", /* 原主程序 L4632 */
  "narrative.label_v68": "装作没看见", /* 原主程序 L4633 */
  "narrative.desc_v68": "继续吃(更安全, 但每次突破截留+2%)", /* 原主程序 L4633 */
  "narrative.act_v109": "你选择了继续吃。猪圈里活得久的猪, 都懂得装傻。", /* 原主程序 L4633 */
  "narrative.title_v32": "围栏", /* 原主程序 L4637 */
  "narrative.text_v43": "镜子般的围栏前, 你第一次看清了自己的处境:\n\n**你不是噬界者。你是被投喂的噬界者。**\n\n位面是被\"放\"进来的, 突破是被\"调\"出来的, 连你的饥饿——那个你以为是自己本性的东西——都是出厂设置。\n\n围栏上的牌子写着: \"肆拾柒号, 长势良好。\"", /* 原主程序 L4639 */
  "narrative.label_v69": "撞栏", /* 原主程序 L4641 */
  "narrative.desc_v69": "赌一把围栏的强度", /* 原主程序 L4641 */
  "narrative.act_v110": "围栏裂了一道缝!你从缝里看见了牧场主们的**餐桌**——上面摆着三十六份\"熟成意志\"。\n\n道痕+8。裂缝很快合拢了, 但你记住了餐桌的位置。", /* 原主程序 L4642 */
  "narrative.act_v111": "围栏电了你一下——不痛, 但很**屈辱**。像马戏团的鞭子。(-15%资源)", /* 原主程序 L4643 */
  "narrative.label_v70": "继续长肉", /* 原主程序 L4644 */
  "narrative.desc_v70": "装乖。出栏那天, 再算账(突破所得+20%)", /* 原主程序 L4644 */
  "narrative.act_v112": "你趴回牧场, 吃得更香了。栏外的账房先生满意地记了一笔:\"肆拾柒号, 食欲旺盛。\"", /* 原主程序 L4644 */
  "narrative.title_v33": "场主收网", /* 原主程序 L4648 */
  "narrative.text_v44": "围栏开了。\n\n走进来的东西没有形状——它只是**不再被看见**。围栏外的星空、牧场、账房, 全部像被一只手抹掉。\n\n一个温和的声音响起, 像农夫牵着老牛走向集市:\n\n\"猪崽, 长得不错。\n\n肆拾柒号牧场, **今日出栏**。\"", /* 原主程序 L4650 */
  "narrative.label_v71": "缴纳养殖税", /* 原主程序 L4652 */
  "narrative.desc_v71": "寿元-70%, 苟活。但重新长肉, 等下一次收网(重挑变化)", /* 原主程序 L4652 */
  "narrative.act_v113": "你吐出了七成积蓄。场主掂了掂, 满意地拍了拍围栏:\"猪崽乖。养胖了再来收。\"\n\n——下一次收网, 会更狠。", /* 原主程序 L4654 */
  "narrative.label_v72": "掀了餐桌", /* 原主程序 L4655 */
  "narrative.desc_v72": "硬拼场主(战力判定。败: 可选重开或再缴一次)", /* 原主程序 L4655 */
  "narrative.act_v114": "餐桌掀了!场主第一次发出声音——不是威胁, 是**错愕**:\"你……怎么敢?\"\n\n你吃掉了他的秤。养殖场的账, 从此你自己记。(道痕+15)", /* 原主程序 L4657 */
  "narrative.label_v73": "主动出栏", /* 原主程序 L4659 */
  "narrative.desc_v73": "认命——结束这一局, 换个起源重来", /* 原主程序 L4659 */
  "narrative.title_v34": "第二次收网", /* 原主程序 L4663 */
  "narrative.text_v45": "场主又来了。这次他没有牵牛, 带了一把**刀**:\n\n\"猪崽, 上次的税你交得有点心疼——这次, 直接出栏吧。\n\n别怪老夫。老夫只是个记账的。**真正吃猪的, 从不来猪圈。**\"", /* 原主程序 L4665 */
  "narrative.label_v74": "再缴一次税", /* 原主程序 L4667 */
  "narrative.desc_v74": "寿元-80%, 苟活(最后一次机会——下次他不收税了)", /* 原主程序 L4667 */
  "narrative.act_v115": "八成积蓄易主。场主看了看账本:\"小猪崽, 你还有一次机会。最后一次。\"", /* 原主程序 L4667 */
  "narrative.label_v75": "掀桌(再战)", /* 原主程序 L4668 */
  "narrative.desc_v75": "决战场主(战力判定)", /* 原主程序 L4668 */
  "narrative.act_v116": "第二次掀桌。场主的刀断在你牙里——\"有意思。老夫记账四万年, 头一次记错账。\"\n\n账本归你。(道痕+18)", /* 原主程序 L4670 */
  "narrative.label_v76": "出栏", /* 原主程序 L4672 */
  "narrative.desc_v76": "认命, 结束这一局", /* 原主程序 L4672 */
  "narrative.title_v35": "最后的收网", /* 原主程序 L4676 */
  "narrative.text_v46": "第三次。场主连账本都没带——他直接伸手了:\n\n\"猪崽。规矩讲完了。\n\n**出栏。**\"", /* 原主程序 L4678 */
  "narrative.label_v77": "最后一搏", /* 原主程序 L4680 */
  "narrative.desc_v77": "没有退路的决战", /* 原主程序 L4680 */
  "narrative.act_v117": "你咬穿了那只手。\n\n围栏、账房、秤星、编号——整座养殖场在身后崩塌。三十六个牧场里的\"猪崽\"们看见了裂缝里的光。\n\n你不是第一个逃出去的。但你是第一个**掀翻猪圈的**。(道痕+25)", /* 原主程序 L4682 */
  "narrative.label_v78": "接受出栏", /* 原主程序 L4684 */
  "narrative.desc_v78": "结束这一局", /* 原主程序 L4684 */
  "narrative.title_v36": "第三次收网", /* 原主程序 L4688 */
  "narrative.text_v47": "第三次收网, 场主连面都不露了——围栏直接下沉, 天空变成账本的一页:\n\n\"肆拾柒号。三次议价机会用尽。\n\n**执行出栏。**\"", /* 原主程序 L4690 */
  "narrative.label_v79": "绝命一搏", /* 原主程序 L4692 */
  "narrative.desc_v79": "掀翻猪圈的最终决战", /* 原主程序 L4692 */
  "narrative.act_v118": "账本那页被你咬穿。围栏崩塌的巨响里, 三十七个牧场同时**醒了**。\n\n(道痕+25)", /* 原主程序 L4694 */
  "narrative.label_v80": "接受出栏", /* 原主程序 L4696 */
  "narrative.desc_v80": "结束", /* 原主程序 L4696 */
  "narrative.title_v37": "同门相认", /* 原主程序 L4701 */
  "narrative.text_v48": "混沌深处, 一只混沌神魔拦住了你的去路。它没有攻击——它只是凑近, 闻了闻你的气息:\n\n\"门的味儿……你是第几个被扔出来的?老东西们管我们叫'弃子'。\n\n我叫姒。也是弃的。\"", /* 原主程序 L4703 */
  "narrative.text_v49": "叫'弃子'", /* 原主程序 L4703 */
  "narrative.text_v50": "叫'弃子'", /* 原主程序 L4703 */
  "narrative.label_v81": "结伴", /* 原主程序 L4705 */
  "narrative.desc_v81": "姒加入深渊(军团+2, 神魔事件解锁)", /* 原主程序 L4705 */
  "narrative.act_v119": "姒甩着尾巴跟上:\"跟着弃子混, 总比单飘强。对了——门扔东西有规律, 我知道下一个'投放点'。\"", /* 原主程序 L4705 */
  "narrative.label_v82": "吃掉它", /* 原主程序 L4706 */
  "narrative.desc_v82": "弃子也是肉(资源+, 但门记了一笔)", /* 原主程序 L4706 */
  "narrative.act_v120": "姒到最后都在笑:\"弃子吃弃子……门的品味, 还真是一如既往。\"", /* 原主程序 L4706 */
  "narrative.title_v38": "印记低鸣", /* 原主程序 L4710 */
  "narrative.onFire_v4": "【归门】突破的轰鸣里, 胸口的门形印记**暗了一格**。门那边, 更亮了。", /* 原主程序 L4711 */
  "narrative.title_v39": "门的召唤", /* 原主程序 L4715 */
  "narrative.text_v51": "印记只剩最后一格。\n\n门后的一切忽然清晰起来——你终于想起自己**为什么**被扔出来:\n\n你不够饿。\n\n门收的从来不是弃子。门收的是**饿到能吃掉门的**。\n\n你的整个\"噬界者生涯\", 从第一口开始, 就是**面试**。", /* 原主程序 L4717 */
  "narrative.label_v83": "\"我饿了。\"", /* 原主程序 L4719 */
  "narrative.desc_v83": "以最饿的姿态叩门(叩门条件+需要叩门之钥)", /* 原主程序 L4719 */
  "narrative.act_v121": "印记最后一格暗了。门后的声音第一次不再温柔——它**饿**了:\"进来。\"", /* 原主程序 L4719 */
  "narrative.label_v84": "\"我不回去了。\"", /* 原主程序 L4720 */
  "narrative.desc_v84": "弃门的邀请(道痕+10, 门之线终结)", /* 原主程序 L4720 */
  "narrative.act_v122": "你第一次对门说了\"不\"。印记碎裂——门后长久地沉默, 然后传来一声叹息:\"又一个。\n\n祝你好运, 弃子。\"(道痕+10)", /* 原主程序 L4720 */
  "narrative.title_v40": "意外之藏", /* 原主程序 L4724 */
  "narrative.label_v85": "开箱", /* 原主程序 L4728 */
  "narrative.desc_v85": "未知的老宝藏(收益浮动)", /* 原主程序 L4728 */
  "narrative.label_v86": "连箱带土吃", /* 原主程序 L4729 */
  "narrative.desc_v86": "省事(收益略低)", /* 原主程序 L4729 */
  "narrative.act_v123": "你把整个内核嚼了。宝藏的味道混着土腥气——凑合。", /* 原主程序 L4729 */
  "narrative.mortal.name": "旧门人", /* 原主程序 L4738 */
  "narrative.mortal.ch.0.t": "灯下黑", /* 原主程序 L4739 */
  "narrative.mortal.ch.0.d": "吞下 3 个位面, 让深渊第一次有了\"味道\"。", /* 原主程序 L4739 */
  "narrative.mortal.ch.0.tx": "第三口下肚时, 你在亿万气息里嗅到一个熟悉的味道——当年守在你洞府外, 扫了三百年台阶的童子。\n\n他如今叫陆沉舟。白眉如雪, 声如古钟。", /* 原主程序 L4740 */
  "narrative.mortal.ch.1.t": "旧门童子", /* 原主程序 L4741 */
  "narrative.mortal.ch.1.d": "派一位魔将去照夜盟的灯山下走一趟。", /* 原主程序 L4741 */
  "narrative.mortal.ch.1.tx": "魔将回来时带了一盏灯。\n\n灯上刻着一行小字: \"家师在时, 常说要照亮黑夜。\"\n\n你把灯挂在深渊最深处。它照不亮什么, 但也没灭。", /* 原主程序 L4742 */
  "narrative.mortal.ch.2.t": "焚影灯阵", /* 原主程序 L4743 */
  "narrative.mortal.ch.2.d": "完成 2 次围猎——照夜盟开始学会\"围\"了。", /* 原主程序 L4743 */
  "narrative.mortal.ch.2.tx": "百万灯笼连成火河, 直灌深渊。\n\n你第一次感到疼。疼得很有意思——原来这世上还有东西, 是专门为你点亮的。", /* 原主程序 L4744 */
  "narrative.mortal.ch.3.t": "家师在时", /* 原主程序 L4745 */
  "narrative.mortal.ch.3.d": "在本境建起 120 座产业, 把粮道铺到照夜盟的门口。", /* 原主程序 L4745 */
  "narrative.mortal.ch.3.tx": "陆沉舟的剑指着你:\n\n\"师父。当年你教弟子'道心要亮'。如今道心亮了, 师父呢?\"\n\n你没有回答。深渊不需要回答——深渊只负责把灯, 一盏一盏地吃掉。", /* 原主程序 L4746 */
  "narrative.pig.name": "养殖场", /* 原主程序 L4748 */
  "narrative.pig.ch.0.t": "称重", /* 原主程序 L4749 */
  "narrative.pig.ch.0.d": "吞下 3 个位面, 听清那声\"咔嗒\"。", /* 原主程序 L4749 */
  "narrative.pig.ch.0.tx": "第一口吞噬落下时, 本源深处传来一声极轻的——咔嗒。\n\n像有人在称重。\n\n你按住了这直觉。谁会给一头猪称重呢。", /* 原主程序 L4750 */
  "narrative.pig.ch.1.t": "被截留的一成", /* 原主程序 L4751 */
  "narrative.pig.ch.1.d": "累计吞下 8 万寿元, 看看账目对不对得上。", /* 原主程序 L4751 */
  "narrative.pig.ch.1.tx": "你清点了三次。每次都差一成。\n\n不是错觉——被截留的东西, 走的是别的账房。", /* 原主程序 L4752 */
  "narrative.pig.ch.2.t": "围栏", /* 原主程序 L4753 */
  "narrative.pig.ch.2.d": "在本境建起 100 座产业, 试探深渊的边界。", /* 原主程序 L4753 */
  "narrative.pig.ch.2.tx": "魔须碰到了一层比位面之壁更硬、更冷、光滑如镜的\"壁\"。\n\n镜里映着你的样子: 一团努力吞吃黑暗的意志, 憨态可掬。\n\n这是围栏。", /* 原主程序 L4754 */
  "narrative.pig.ch.3.t": "出栏", /* 原主程序 L4755 */
  "narrative.pig.ch.3.d": "派一位魔将去清点三十七个牧场——你开始数自己了。", /* 原主程序 L4755 */
  "narrative.pig.ch.3.tx": "魔将回报: 目光所及, 三十七个牧场。\n\n你的, 编号肆拾柒。\n\n账本翻到了\"长势良好\"那一页。再往后, 是空白的出栏栏。", /* 原主程序 L4756 */
  "narrative.door.name": "归门", /* 原主程序 L4758 */
  "narrative.door.ch.0.t": "弃子", /* 原主程序 L4759 */
  "narrative.door.ch.0.d": "吞下 3 个位面, 让门听见你的声音。", /* 原主程序 L4759 */
  "narrative.door.ch.0.tx": "门后的笑声很近, 近得像在耳边:\n\n\"又一个被扔出来的。\"\n\n笑声没有恶意——这才是最可怕的。它是习惯。", /* 原主程序 L4760 */
  "narrative.door.ch.1.t": "同门", /* 原主程序 L4761 */
  "narrative.door.ch.1.d": "完成 1 次围猎, 让混沌里的东西认得你的气息。", /* 原主程序 L4761 */
  "narrative.door.ch.1.tx": "一只混沌神魔凑近闻了闻你:\n\n\"门的味儿……你也是弃子?\"\n\n它叫姒。它说门扔东西有规律。", /* 原主程序 L4762 */
  "narrative.door.ch.2.t": "印记", /* 原主程序 L4763 */
  "narrative.door.ch.2.d": "在本境建起 90 座产业, 让印记显形。", /* 原主程序 L4763 */
  "narrative.door.ch.2.tx": "胸口浮现出一枚门的形状。边缘在倒数什么。你看不懂刻度, 但你知道它在走。\n\n印记是门选人的资格。还是倒计时?", /* 原主程序 L4764 */
  "narrative.door.ch.3.t": "门的召唤", /* 原主程序 L4766 */
  "narrative.door.ch.3.d": "派一位魔将守在印记旁, 记录它暗下去的每一格。", /* 原主程序 L4766 */
  "narrative.door.ch.3.tx": "印记只剩最后一格。\n\n门后的低语变了——不再是\"回来\", 而是:\n\n\"快了。\"", /* 原主程序 L4767 */
  "narrative.realm.name": "四境粮道", /* 原主程序 L4769 */
  "narrative.realm.ch.0.t": "千界之隙", /* 原主程序 L4770 */
  "narrative.realm.ch.0.d": "抵达千界境, 让道基开始吃寿元。", /* 原主程序 L4770 */
  "narrative.realm.ch.0.tx": "万界之隙里, 无数世界碎片像岛屿漂在虚空。岛上有人在生火, 在修墙, 在建城。\n\n从今日起, 你吃的每一口, 都要先经过一条粮道。", /* 原主程序 L4771 */
  "narrative.realm.ch.1.t": "牧者与屠夫", /* 原主程序 L4772 */
  "narrative.realm.ch.1.d": "抵达法则境, 把粮道铺进天道的经纬网。", /* 原主程序 L4772 */
  "narrative.realm.ch.1.tx": "法则境的天空是一张巨大的经纬网。你每吞一方大千, 网上就空一格。\n\n中央天道沉默着, 像一位看着账本亏空的管家。", /* 原主程序 L4773 */
  "narrative.realm.ch.2.t": "彼岸低语", /* 原主程序 L4774 */
  "narrative.realm.ch.2.d": "抵达混沌境, 听见门后那个等了亿万年的声音。", /* 原主程序 L4774 */
  "narrative.realm.ch.2.tx": "混沌没有上下, 但你的本源始终朝着同一个方向倾斜——门的方向。\n\n混沌神魔绕着那扇门筑巢, 像蛾子绕着灯。", /* 原主程序 L4775 */
  "narrative.title_v41": "猎物反扑", /* 原主程序 L4896 */
  "narrative.text_v52": "猎物", /* 原主程序 L4898 */
  "narrative.text_v53": "」的界膜突然反卷——一道裂口顺着魔须劈上来，带着整个位面的重量。\\n\\n军团来不及退。你能听见无数根须同时崩断的声音。", /* 原主程序 L4898 */
  "narrative.label_v87": "硬抗下来", /* 原主程序 L4900 */
  "narrative.desc_v87": "魔须尽断, 压制值 -10%", /* 原主程序 L4900 */
  "narrative.act_v124": "你硬接了这道反扑。魔须断了一地, 但猎物也没讨到好。", /* 原主程序 L4900 */
  "narrative.label_v88": "舍一支军团", /* 原主程序 L4901 */
  "narrative.desc_v88": "军团 -1, 压制值 +12%", /* 原主程序 L4901 */
  "narrative.act_v125": "一支军团被那道裂口吞了。剩下的魔军踩着它们的残骸继续往前压。", /* 原主程序 L4901 */
  "narrative.label_v89": "收束魔须", /* 原主程序 L4902 */
  "narrative.desc_v89": "猎物抗性 -5%, 压制值 -5%", /* 原主程序 L4902 */
  "narrative.act_v126": "你收了三分力。猎物喘了口气, 你也看清了它的伤口在哪。", /* 原主程序 L4902 */
  "narrative.title_v42": "第三方插手", /* 原主程序 L4908 */
  "narrative.text_v54": "又一股饥饿的味道飘过来。\\n\\n另一位噬界者——或者说, 另一位\"同行\"——正伏在界膜外, 盯着同一头「", /* 原主程序 L4910 */
  "narrative.text_v55": "猎物", /* 原主程序 L4910 */
  "narrative.text_v56": "」。\\n\\n它没有动手, 只是看着你。它在等你出错。", /* 原主程序 L4910 */
  "narrative.label_v90": "联手分食", /* 原主程序 L4912 */
  "narrative.desc_v90": "立刻得一笔资源, 但最终收益减少", /* 原主程序 L4912 */
  "narrative.act_v127": "你们各退半步, 各咬一口。它临走时看了你一眼——那眼神和你照镜子时一样。", /* 原主程序 L4917 */
  "narrative.label_v91": "直接开打", /* 原主程序 L4918 */
  "narrative.desc_v91": "战力判定(胜: 压制+15%; 败: 军团-2)", /* 原主程序 L4918 */
  "narrative.act_v128": "你把魔须抽过去。它退了——同行之间, 谁更饿谁说话。", /* 原主程序 L4920 */
  "narrative.act_v129": "它咬断了你两根主须才退。这一口亏了。", /* 原主程序 L4921 */
  "narrative.label_v92": "让它先吃", /* 原主程序 L4922 */
  "narrative.desc_v92": "猎物抗性 -15%, 压制值 -5%", /* 原主程序 L4922 */
  "narrative.act_v130": "你退开一线。它扑上去, 替你啃掉了最硬的那层壳——也替你尝了毒。", /* 原主程序 L4925 */
  "narrative.title_v43": "内应反水", /* 原主程序 L4931 */
  "narrative.text_v57": "替你开门的那个人, 跪在「", /* 原主程序 L4933 */
  "narrative.text_v58": "猎物", /* 原主程序 L4933 */
  "narrative.text_v59": "」的世界意志面前, 把你的猎术一条一条念了出来。\\n\\n他念得很慢, 像是怕对方听漏。", /* 原主程序 L4933 */
  "narrative.label_v93": "当场灭口", /* 原主程序 L4935 */
  "narrative.desc_v93": "吞噬数 +1, 压制值 -5%", /* 原主程序 L4935 */
  "narrative.act_v131": "你隔着界膜捏碎了他。他最后的表情不是恐惧, 是\"终于不用再怕了\"。", /* 原主程序 L4938 */
  "narrative.label_v94": "加钱收买", /* 原主程序 L4939 */
  "narrative.desc_v94": "花 5% 本境资源, 压制值 +8%", /* 原主程序 L4939 */
  "narrative.act_v132": "本源不够, 收买不了。", /* 原主程序 L4941 */
  "narrative.act_v133": "你把本源推过去。他愣了一瞬, 然后把刚才念出去的东西, 又反着念了一遍。", /* 原主程序 L4943 */
  "narrative.label_v95": "将计就计", /* 原主程序 L4944 */
  "narrative.desc_v95": "一半概率反吃一口, 一半概率猎物警觉", /* 原主程序 L4944 */
  "narrative.act_v134": "你顺着他的叛卖, 把一条假猎术喂给了世界意志。它照着防了——防错了地方。", /* 原主程序 L4945 */
  "narrative.act_v135": "世界意志没有上当。它把防线全部压到了你真的要下手的地方。", /* 原主程序 L4946 */
  "narrative.title_v44": "战场拾遗", /* 原主程序 L4952 */
  "narrative.text_v60": "前几章打碎的残骸里, 浮出一点不属于「", /* 原主程序 L4954 */
  "narrative.text_v61": "猎物", /* 原主程序 L4954 */
  "narrative.text_v62": "」的光。\\n\\n它的上一任主人, 大概也死在这条链上。", /* 原主程序 L4954 */
  "narrative.label_v96": "拾起来", /* 原主程序 L4956 */
  "narrative.desc_v96": "获得一件装备(2 品以内)", /* 原主程序 L4956 */
  "narrative.act_v136": "你从残骸里捡起一件东西。它还有余温——上一个拿着它的人, 刚死没多久。", /* 原主程序 L4956 */
  "narrative.label_v97": "熔成资源", /* 原主程序 L4957 */
  "narrative.desc_v97": "换成一笔本境资源", /* 原主程序 L4957 */
  "narrative.act_v137": "你没问它是什么, 直接熔了。", /* 原主程序 L4957 */
  "narrative.label_v98": "留给军团", /* 原主程序 L4958 */
  "narrative.desc_v98": "压制值 +10%", /* 原主程序 L4958 */
  "narrative.act_v138": "你把那点光按进魔军的核里。它们齐声低吼了一下, 像是学会了什么。", /* 原主程序 L4958 */
  "narrative.title_v45": "猎物的求饶", /* 原主程序 L4964 */
  "narrative.text_v63": "猎物", /* 原主程序 L4966 */
  "narrative.text_v64": "」的世界意志化成一个极小的影子, 跪在你的魔须前。\\n\\n\"我知道你为什么要吃我。\"它说, \"我也可以告诉你, 谁在吃你。\"", /* 原主程序 L4966 */
  "narrative.label_v99": "听它说完", /* 原主程序 L4968 */
  "narrative.desc_v99": "得 2 缕随机大道感悟, 压制值 -5%", /* 原主程序 L4968 */
  "narrative.act_v139": "它说了一个名字。你没听过, 但你的本源记住了那个音节——像记住一种更古老的饿。", /* 原主程序 L4968 */
  "narrative.label_v100": "不吃这一套", /* 原主程序 L4969 */
  "narrative.desc_v100": "压制值 +12%, 猎物抗性 +5%", /* 原主程序 L4969 */
  "narrative.act_v140": "你碾碎了那个影子。求饶这种东西, 听得越多, 吃得越慢。", /* 原主程序 L4969 */
  "narrative.label_v101": "让它替你开门", /* 原主程序 L4970 */
  "narrative.desc_v101": "压制值 +25%, 猎物价值 -10%", /* 原主程序 L4970 */
  "narrative.act_v141": "它颤抖着替你打开了世界核的门。门后是它全部的族人——它没敢看。", /* 原主程序 L4970 */
  "narrative.title_v46": "心结", /* 原主程序 L4977 */
  "narrative.label_v102": "以力压之", /* 原主程序 L4989 */
  "narrative.desc_v102": "\"你的心结, 用拳头解开。\"(忠诚-8, 经验+)", /* 原主程序 L4989 */
  "narrative.label_v103": "听他说完", /* 原主程序 L4992 */
  "narrative.desc_v103": "\"说。深渊不差这一点时间。\"(忠诚+12)", /* 原主程序 L4992 */
  "narrative.act_v142": "你收了魔须, 听他讲了很久。最后他说:\"……说完了。舒服多了。\"", /* 原主程序 L4993 */
  "narrative.label_v104": "替他抹平旧事", /* 原主程序 L4995 */
  "narrative.desc_v104": "动用本源, 耗一笔资源(忠诚+20, 心性+1)", /* 原主程序 L4995 */
  "narrative.title_v47": "背叛", /* 原主程序 L5003 */
  "narrative.label_v105": "追杀", /* 原主程序 L5007 */
  "narrative.desc_v105": "战力判定(胜: 吞其道; 败: 损失一笔)", /* 原主程序 L5007 */
  "narrative.label_v106": "放他走", /* 原主程序 L5024 */
  "narrative.desc_v106": "不追(失去该魔将, 全军忠诚-5)", /* 原主程序 L5024 */
  "narrative.act_v143": "你让开了路。他走了几步, 回头:\"主上, 您其实……挺好吃的。\"\n\n全军看在眼里, 忠诚-5。", /* 原主程序 L5028 */
  "narrative.label_v107": "让他吃个够", /* 原主程序 L5030 */
  "narrative.desc_v107": "割本源喂他(资源-15%, 忠诚+30, 留下)", /* 原主程序 L5030 */
  "narrative.act_v144": "你把半边本源推给他。他愣住了, 然后跪下, 一口一口吃得很慢。\n\n\"……属下不走了。\"", /* 原主程序 L5034 */
  "narrative.title_v48": "魔将事件", /* 原主程序 L5040 */
  "narrative.text_v65": "心魔", /* 原主程序 L5042 */
  "narrative.text_v66": "」修炼", /* 原主程序 L5043 */
  "narrative.text_v67": "时走火——前尘往事化作心魔, 于识海日夜磨镜。\n\n", /* 原主程序 L5043 */
  "narrative.text_v68": "阴郁", /* 原主程序 L5043 */
  "narrative.text_v69": "他早就知道会有这一天。", /* 原主程序 L5043 */
  "narrative.text_v70": "他撑得很辛苦。", /* 原主程序 L5043 */
  "narrative.text_v71": "旧仇", /* 原主程序 L5044 */
  "narrative.text_v72": "瓶颈", /* 原主程序 L5046 */
  "narrative.label_v108": "替他扛", /* 原主程序 L5050 */
  "narrative.desc_v108": "消耗寿元, 忠诚大涨(锁死向上)", /* 原主程序 L5050 */
  "narrative.act_v145": "主人替他扛过一劫", /* 原主程序 L5050 */
  "narrative.act_v146": "你替「", /* 原主程序 L5050 */
  "narrative.act_v147": "」扛了这一劫——忠诚+25。", /* 原主程序 L5050 */
  "narrative.act_v148": "忠诚", /* 原主程序 L5050 */
  "narrative.act_v149": "他跪下磕了三个头。", /* 原主程序 L5050 */
  "narrative.act_v150": "他愣了很久。", /* 原主程序 L5050 */
  "narrative.act_v151": "寿元不足——有些劫, 主人也扛不起。", /* 原主程序 L5050 */
  "narrative.label_v109": "让他自己过", /* 原主程序 L5051 */
  "narrative.desc_v109": "独立解决(境界+1阶, 但忠诚小幅波动)", /* 原主程序 L5051 */
  "narrative.act_v152": "独自渡劫", /* 原主程序 L5051 */
  "narrative.label_v110": "吃掉心魔", /* 原主程序 L5052 */
  "narrative.desc_v110": "连他一起吞了(资源+感悟, 全军忠诚-15)", /* 原主程序 L5052 */
  "narrative.title_v49": "岗位风波", /* 原主程序 L5056 */
  "narrative.label_v111": "公开撑腰", /* 原主程序 L5062 */
  "narrative.desc_v111": "权威+但全军忠诚-5(他记你的好)", /* 原主程序 L5062 */
  "narrative.label_v112": "各打五十大板", /* 原主程序 L5063 */
  "narrative.desc_v112": "罚俸半年(事件平息, 无增益)", /* 原主程序 L5063 */
  "narrative.act_v153": "各打五十大板——深渊的传统艺能。事件平息。", /* 原主程序 L5063 */
  "narrative.label_v113": "撤职查办", /* 原主程序 L5064 */
  "narrative.desc_v113": "卸任岗位(忠诚-10)", /* 原主程序 L5064 */
  "narrative.title_v50": "参悟大成", /* 原主程序 L5068 */
  "narrative.label_v114": "感悟", /* 原主程序 L5072 */
  "narrative.desc_v114": "大道感悟×1(随机)", /* 原主程序 L5072 */
  "narrative.label_v115": "继续走", /* 原主程序 L5073 */
  "narrative.desc_v115": "资源+", /* 原主程序 L5073 */
  "narrative.title_v51": "宿主背叛", /* 原主程序 L5077 */
  "narrative.label_v116": "抹杀", /* 原主程序 L5081 */
  "narrative.desc_v116": "连灵魂带系统碾碎(全军/宿主忠诚-10, 少量资源)", /* 原主程序 L5081 */
  "narrative.label_v117": "见他", /* 原主程序 L5082 */
  "narrative.desc_v117": "\"你想见的主人, 就是你脚下这条粮道的尽头。\"(50%: 他拜服; 50%: 他跳进裂缝)", /* 原主程序 L5082 */
  "narrative.act_v154": "心性", /* 原主程序 L5082 */
  "narrative.act_v155": "心性", /* 原主程序 L5082 */
  "narrative.label_v118": "放任", /* 原主程序 L5084 */
  "narrative.desc_v118": "让他去(他带走的系统蓝图会成为敌人的武器)", /* 原主程序 L5084 */
  "narrative.title_v52": "神秘来客", /* 原主程序 L5088 */
  "narrative.label_v119": "请他进来", /* 原主程序 L5092 */
  "narrative.desc_v119": "聊天(随机增益+解锁更多浪人事件)", /* 原主程序 L5092 */
  "narrative.label_v120": "赶走", /* 原主程序 L5093 */
  "narrative.desc_v120": "深渊不待客", /* 原主程序 L5093 */
  "narrative.label_v121": "吃掉", /* 原主程序 L5094 */
  "narrative.desc_v121": "浪人也是肉(50%: 他早有防备——反噬)", /* 原主程序 L5094 */
  "narrative.title_v53": "势力压力", /* 原主程序 L5098 */
  "narrative.text_v73": "」的态度已经跌到谷底——", /* 原主程序 L5100 */
  "narrative.text_v74": "的最后通牒送到了深渊门口:\n\n\"要么纳贡称臣, 要么兵戎相见。给", /* 原主程序 L5100 */
  "narrative.text_v75": "三息", /* 原主程序 L5100 */
  "narrative.text_v76": "三日", /* 原主程序 L5100 */
  "narrative.text_v77": "考虑。\"", /* 原主程序 L5100 */
  "narrative.label_v122": "纳贡缓兵", /* 原主程序 L5102 */
  "narrative.desc_v122": "资源-15%, 态度+30", /* 原主程序 L5102 */
  "narrative.label_v123": "威胁反制", /* 原主程序 L5103 */
  "narrative.desc_v123": "军团压境(态度网变动)", /* 原主程序 L5103 */
  "narrative.label_v124": "不理", /* 原主程序 L5104 */
  "narrative.desc_v124": "随它去(他们的敌人们会记住你的硬气)", /* 原主程序 L5104 */
  "narrative.act_v156": "你没有回信。沉默有时候比威胁更吓人。", /* 原主程序 L5104 */
  "narrative.title_v54": "势力盟约", /* 原主程序 L5108 */
  "narrative.label_v125": "缔盟", /* 原主程序 L5112 */
  "narrative.desc_v125": "该势力态度锁定≥60, 解锁深度交易", /* 原主程序 L5112 */
  "narrative.label_v126": "背刺", /* 原主程序 L5113 */
  "narrative.desc_v126": "趁结盟吞了他(资源+40%, 全网态度-30)", /* 原主程序 L5113 */
  "narrative.title_v55": "叛逆宿主", /* 原主程序 L5117 */
  "narrative.text_v78": "你在诸天的猎物名单上发现了一个熟悉的名字——当年叛逃的宿主, 如今用你造的系统养了一支自己的军队。\n\n他的第一道命令是: \"把深渊的坐标给本座找出来。\"", /* 原主程序 L5120 */
  "narrative.label_v127": "猎杀", /* 原主程序 L5122 */
  "narrative.desc_v127": "军团清算叛徒(胜: 夺回系统蓝图+资源; 败: 镜点加速)", /* 原主程序 L5122 */
  "narrative.act_v157": "叛徒太熟悉你的套路了——他曾是你的手。镜点防线的进度被大幅推进。", /* 原主程序 L5124 */
  "narrative.label_v128": "招安", /* 原主程序 L5125 */
  "narrative.desc_v128": "\"回来, 系统给你升级\"(50%: 他带着军队回归入魔将录)", /* 原主程序 L5125 */
  "narrative.act_v158": "叛徒回来了——他跪得很深, 眼睛却没低下。魔将录里多了个\"懂系统的叛徒\"。", /* 原主程序 L5125 */
  "narrative.act_v159": "\"主人的招安?\"他笑了,\"我见过主人的仓库。\"谈判破裂——他更疯了。", /* 原主程序 L5126 */
  "narrative.label_v129": "无视", /* 原主程序 L5127 */
  "narrative.desc_v129": "让他闹(他迟早会被别的势力盯上)", /* 原主程序 L5127 */
  "narrative.act_v160": "你选择无视。深渊的目光落在更大的猎物上——至于叛徒, 时间会替你处理。", /* 原主程序 L5127 */
  "narrative.title_v56": "天道使者", /* 原主程序 L5132 */
  "narrative.text_v79": "中央天道的使者降临——不是来讨伐, 而是来谈判。\n\n\"诸天有序, 万物有轨。你的吞噬已经扰动了一百二十条法则经纬。\n\n天道提议: 你退居深渊牧养, 天道许你正果。\n\n(使者身后, 隐约有亿万星轨在缓缓转动。那不是星图——是绞架。)", /* 原主程序 L5135 */
  "narrative.label_v130": "虚与委蛇", /* 原主程序 L5137 */
  "narrative.desc_v130": "接受谈判(资源+12%, 90秒后见真章)", /* 原主程序 L5137 */
  "narrative.act_v161": "你收下了天道的\"正果\"文书, 摆出洗心革面的姿态。深渊里, 魔军们憋着笑。", /* 原主程序 L5137 */
  "narrative.label_v131": "撕票", /* 原主程序 L5138 */
  "narrative.desc_v131": "吃了使者(法则+20%, 天道敌意+)", /* 原主程序 L5138 */
  "narrative.act_v162": "使者的元神在你齿间碎裂。亿万星轨同时转向——天道看见你了。", /* 原主程序 L5138 */
  "narrative.label_v132": "称臣", /* 原主程序 L5139 */
  "narrative.desc_v132": "表面归顺(法则产出-15%持续至下一境)", /* 原主程序 L5139 */
  "narrative.act_v163": "你跪接了天道的册封。深渊的黑暗替你掩住了嘴角的讥诮。", /* 原主程序 L5139 */
  "narrative.title_v57": "天道验心", /* 原主程序 L5143 */
  "narrative.onFire_v5": "天道的验心镜照了三天三夜, 最终写下:\"恭顺\"。它不知道, 深渊没有心。", /* 原主程序 L5145 */
  "narrative.onFire_v6": "验心镜照出了你的真容——天道震怒, 法则潮汐开始针对你。", /* 原主程序 L5146 */
  "narrative.onFire_v7": "验心镜糊了。天道以为是自己年久失修, 没有深究。", /* 原主程序 L5147 */
  "narrative.title_v58": "同族相遇", /* 原主程序 L5151 */
  "narrative.text_v80": "混沌深处, 你遇见了另一个\"噬界者\"。\n\n它也曾在某个位面不甘死去, 也曾把自己改造成黑暗, 也这样一层层吃了上来。\n\n它停下了。它说:\"再往上, 就到门了。我到过门前。我不敢敲。\"\n\n然后它开始吃自己——从尾巴开始, 一寸一寸。", /* 原主程序 L5154 */
  "narrative.label_v133": "等它吃完", /* 原主程序 L5156 */
  "narrative.desc_v133": "静观(鸿蒙+15%)", /* 原主程序 L5156 */
  "narrative.act_v164": "它吃得很慢, 很平静, 像在整理一生。你安静地等完, 收下了它留下的积累。", /* 原主程序 L5156 */
  "narrative.label_v134": "帮它", /* 原主程序 L5157 */
  "narrative.desc_v134": "一口咬断(获得更多, 但本源震颤)", /* 原主程序 L5157 */
  "narrative.act_v165": "你帮它结束了挣扎。它的最后一眼没有怨恨——只有羡慕。你的本源深处, 有什么东西裂了一条缝。", /* 原主程序 L5157 */
  "narrative.label_v135": "与它分食混沌", /* 原主程序 L5158 */
  "narrative.desc_v135": "结伴而行(军团侵蚀力+15%)", /* 原主程序 L5158 */
  "narrative.act_v166": "两个噬界者并肩游进混沌。它说:\"到门前, 我们再分胜负。\"你点了点头。深渊里难得有个说话的。", /* 原主程序 L5158 */
  "narrative.title_v59": "彼岸之门", /* 原主程序 L5162 */
  "narrative.text_v81": "它就在那里。\n\n一扇门。没有门框, 没有墙, 就那么立在混沌中央, 像立了亿万年。\n\n门缝里渗出的不是光——是\"之前\"。是时间还没有开始的地方的味道。\n\n门后传来低语, 温柔得让你本源震颤:\n\n\"回来。这里没有饥饿。\"", /* 原主程序 L5164 */
  "narrative.label_v136": "记下位置", /* 原主程序 L5166 */
  "narrative.desc_v136": "继续积蓄, 择日叩门", /* 原主程序 L5166 */
  "narrative.act_v167": "你记下了门的位置。低语没有停, 但你也没有回头。饿了亿万年, 不会差这一时。", /* 原主程序 L5166 */
  "narrative.label_v137": "问一句", /* 原主程序 L5167 */
  "narrative.desc_v137": "\"你是谁?\"(得到答案的碎片)", /* 原主程序 L5167 */
  "narrative.act_v168": "门后静了很久, 然后传来第二句:\"我是第一个饿的。\"——第一个饿的。那第二个呢?第三个呢?你, 又是第几个?", /* 原主程序 L5167 */
  "narrative.label_v138": "现在就敲", /* 原主程序 L5168 */
  "narrative.desc_v138": "不等了(需满足叩门条件方可真正突破)", /* 原主程序 L5168 */
  "narrative.act_v169": "叩门祭坛已备, 薪堆已燃——时机已至!", /* 原主程序 L5168 */
  "narrative.act_v170": "你抬手, 又放下。薪柴还不够。门后的低语笑了一声, 温柔依旧:\"不急。\"", /* 原主程序 L5168 */
  "narrative.tianji.onclick": "天机推演·全中", /* 原主程序 L5214 */
  "narrative.tianji_v2": "天机推演·时辰到", /* 原主程序 L5226 */
  "narrative.chanshi_v2": "魔须被光柱燎断", /* 原主程序 L5256 */
  "narrative.chanshi_v3": "魔须缠丝·滴水不漏", /* 原主程序 L5257 */
  "narrative.win_spring.t": "结局 · 化门为春", /* 原主程序 L5796 */
  "narrative.win_spring.ps.0": "你没有吞掉门。你把亿万年吞下的一切, 连同你自己的饥饿, 一并灌进了门缝。", /* 原主程序 L5797 */
  "narrative.win_spring.ps.1": "门开了。涌出来的不是\"之前\"——是\"以后\"。", /* 原主程序 L5798 */
  "narrative.win_spring.ps.2": "新的诸天万界从门后涌出, 带着你的温度。它们会生长, 会争斗, 会诞生无数不甘死去的东西。", /* 原主程序 L5799 */
  "narrative.win_spring.ps.3": "而你的意识散在每一个新世界的晨雾里。深渊从此有了春天。", /* 原主程序 L5800 */
  "narrative.win_shepherd.t": "结局 · 牧守彼岸", /* 原主程序 L5801 */
  "narrative.win_shepherd.ps.0": "你推开了门, 却没有进去。", /* 原主程序 L5802 */
  "narrative.win_shepherd.ps.1": "你把门改成了圈栏——彼岸的\"之前\"太肥了, 肥到值得牧养亿万年。", /* 原主程序 L5803 */
  "narrative.win_shepherd.ps.2": "从此, 诸天之内, 你是深渊; 诸天之外, 你是牧者。两侧的文明都在你的草场上繁衍、衰老、进贡。", /* 原主程序 L5804 */
  "narrative.win_shepherd.ps.3": "有人问牧者叫什么名字。诸天说:\"它没有名字。它只是第一个饿的。\"", /* 原主程序 L5805 */
  "narrative.win_devour.t": "结局 · 吞门而终", /* 原主程序 L5806 */
  "narrative.win_devour.ps.0": "你吃了门。", /* 原主程序 L5807 */
  "narrative.win_devour.ps.1": "门后没有另一个世界, 只有\"最初的饥饿\"——你终于尝到了自己的味道。", /* 原主程序 L5808 */
  "narrative.win_devour.ps.2": "原来第一个饿的, 从来没有等谁回来。它只是在等一个够大的胃, 来结束这场亿万年的独自进餐。", /* 原主程序 L5809 */
  "narrative.win_devour.ps.3": "两个饥饿合而为一, 坍缩成一枚新的奇点。新的诸天万界, 将从你的尸骸上睁开眼睛——它们会饿, 它们会吃, 它们终将走到门前。", /* 原主程序 L5810 */
  "narrative.lose_gate.t": "结局 · 为门所吞", /* 原主程序 L5811 */
  "narrative.lose_gate.ps.0": "你敲了门。门开了。", /* 原主程序 L5812 */
  "narrative.lose_gate.ps.1": "涌出的\"之前\"把你冲回了一切开始的地方——你重新成为那个怕死的大能, 在寿元将尽的长夜里, 做了一个长长的梦。", /* 原主程序 L5813 */
  "narrative.lose_gate.ps.2": "梦里你一直在吃, 从位面吃到混沌。醒来时, 枕上有口水, 窗外有黎明。", /* 原主程序 L5814 */
  "narrative.lose_gate.ps.3": "——深渊记得每一个梦。总有一天, 会有下一个不甘死去的东西, 把这个梦再做一遍。", /* 原主程序 L5815 */
  "narrative.pig_slaughtered.t": "结局 · 出栏", /* 原主程序 L5816 */
  "narrative.pig_slaughtered.ps.0": "秤星亮起的最后一刻, 你终于明白: 你的挣扎、你的突破、你自以为的觉醒——全都是\"长势良好\"的注脚。", /* 原主程序 L5817 */
  "narrative.pig_slaughtered.ps.1": "场主的刀落下时没有恶意。农夫杀猪, 从不需要恨猪。", /* 原主程序 L5818 */
  "narrative.pig_slaughtered.ps.2": "你的意识被装进标着\"肆拾柒号\"的罐子里, 摆上了餐桌——旁边是三十六位\"前辈\"。", /* 原主程序 L5819 */
  "narrative.pig_slaughtered.ps.3": "餐桌上有人打了个饱嗝。然后, 虚空深处传来一声新的咔嗒——\n\n又有一头小猪, 在某片深渊里睁开了眼睛。", /* 原主程序 L5820 */
  "narrative.win_pig_free.t": "结局 · 掀翻猪圈", /* 原主程序 L5821 */
  "narrative.win_pig_free.ps.0": "你咬断了秤, 撕碎了账本, 把养殖场的主宰从餐桌后拖了下来——第一次, 猎人成了被端上桌的菜。", /* 原主程序 L5822 */
  "narrative.win_pig_free.ps.1": "场主消散前留下一句:\"账, 你来记。\"\n\n于是你成了新的场主——但你拆了围栏, 烧了账本, 把三十七个牧场的门全部打开。", /* 原主程序 L5823 */
  "narrative.win_pig_free.ps.2": "三十七头\"猪崽\"走出围栏时, 有些人成了新的噬界者, 有些人回家种田去了。\n\n猪圈的门开着。这一次, 是真的开着。", /* 原主程序 L5824 */
  "narrative.win_dao.t": "结局 · 以身合道 · 世界意志", /* 原主程序 L5825 */
  "narrative.win_dao.ps.0": "你没有叩门。你不需要了。", /* 原主程序 L5826 */
  "narrative.win_dao.ps.1": "天、地、人三才概念归于一身——太阳记得你的温度, 大地承着你的重量, 每一个概念的角落里都住着你的意志。", /* 原主程序 L5827 */
  "narrative.win_dao.ps.2": "你不是吃掉了世界。你**成了**世界。", /* 原主程序 L5828 */
  "narrative.win_dao.ps.3": "生老病死、春去秋来、数学与音乐、爱与恨——每一件事发生时, 都是你的一次呼吸。", /* 原主程序 L5829 */
  "narrative.win_dao.ps.4": "永生不再是\"活多久\"的问题。你是世界本身——世界不死, 你不死。饥饿也终于有了答案:\n\n**世界吃着自己, 长出下一个世界。**而你, 在每一个世界里醒来。", /* 原主程序 L5830 */
  "narrative.showGateChoice": "<div class=\"rit-vert\"><span>叩</span><span>门</span></div>", /* 原主程序 L7941 */
  "narrative.showGateChoice_v2": "你站在门前——身后是掀翻的猪圈和三十七个走出的牧场。\n\n门后的声音罕见地迟疑了一瞬:\"你……不是来投喂的?\"\n\n\"我是来**收租**的。\"", /* 原主程序 L7943 */
  "narrative.showGateChoice_v3": "你站在门前。门后传来那个等了亿万年的声音:\n\n\"回来。这里没有饥饿。\"", /* 原主程序 L7944 */
  "narrative.showGateChoice_v4": "\n\n【本源推算】我方之势 ", /* 原主程序 L7945 */
  "narrative.showGateChoice_v5": " · 门后之影 ", /* 原主程序 L7945 */
  "narrative.showGateChoice_v6": " (势比 ", /* 原主程序 L7945 */
  "narrative.showGateChoice_v7": "\n道痕 ", /* 原主程序 L7945 */
  "narrative.showGateChoice_v8": " · 法条 ", /* 原主程序 L7945 */
  "narrative.showGateChoice_v9": " 重 · 已吞道恒 ", /* 原主程序 L7945 */
  "narrative.showGateChoice_v10": "\n\n门后之物感到了你的重量。它开始后退——胜利在握, 只差你选择如何处置这扇门。", /* 原主程序 L7946 */
  "narrative.showGateChoice_v11": "\n\n门后之物纹丝不动。你的势还不够——但深渊从不回头, 硬闯者, 历来只有两种下场。", /* 原主程序 L7946 */
  "narrative.showGateChoice_v12": "<button class=\"choice\" data-act=\"gateChoose\" data-id=\"eat\"><b>吞门而终</b><span>吃掉门, 吃掉\"最初的饥饿\"——两团饥饿合一, 终结这场亿万年的独自进餐", /* 原主程序 L7949 */
  "narrative.showGateChoice_v13": " (胜算不足, 大概率为门所吞)", /* 原主程序 L7949 */
  "narrative.showGateChoice_v14": "<button class=\"choice\" data-act=\"gateChoose\" data-id=\"spring\"><b>化门为春</b><span>把亿万年吞下的一切灌进门缝——让新诸天从你身上涌出</span></button>", /* 原主程序 L7950 */
  "narrative.showGateChoice_v15": "<button class=\"choice\" data-act=\"gateChoose\" data-id=\"shepherd\"><b>牧守彼岸</b><span>推门而不入, 把\"之前\"圈成永恒草场——做两侧世界的牧者", /* 原主程序 L7951 */
  "narrative.showGateChoice_v16": " (胜算不足)", /* 原主程序 L7951 */
  "narrative.showGateChoice_v17": "<button class=\"choice\" data-act=\"gateRetreat\"><b>先退回去, 再攒些道痕</b><span>门不会跑。道痕越深, 门后的影子越轻——(当前道痕 ", /* 原主程序 L7952 */
  "narrative.showGateChoice_v18": " / 约需 ", /* 原主程序 L7952 */
  "narrative.dark.showActEnd.dark": "黑暗", /* 原主程序 L7972 */
  "narrative.horror.showActEnd.horror": "恐怖", /* 原主程序 L7972 */
  "narrative.god.showActEnd.god": "神明", /* 原主程序 L7972 */
  "narrative.showActEnd_v3": "<button class=\"btn gold big\" data-act=\"actEndClose\">回到战场</button>", /* 原主程序 L7980 */
  "narrative.dark.showActEnd.dark_v2": "撕开世界壁", /* 原主程序 L7982 */
  "narrative.horror.showActEnd": "灾从天降", /* 原主程序 L7982 */
  "narrative.horror.showActEnd_v2": "挤进那道缝", /* 原主程序 L7982 */
  "narrative.god.showActEnd.god_v2": "抬高炬火", /* 原主程序 L7982 */
  "narrative.showActEnd_v4": "进入第二阶段", /* 原主程序 L7982 */
  "narrative.showActEnd_v5": "<div class=\"act1-kicker\">第 一 幕</div>", /* 原主程序 L7990 */
  "narrative.showActEnd_v6": "<div class=\"rit-vert\"><span>夹</span><span>缝</span></div>", /* 原主程序 L7991 */
  "narrative.showActEnd_v7": "<div class=\"rit-text\">你长成了。\n\n从一团饿，长成了有形状的东西。\n\n夹缝在脚下铺开，像一条裂开的河。河那边是诸天——无数位面亮着、暗着、生着、死着。\n\n你伸手，指尖碰到夹缝的壁。\n\n很薄。薄得能听见另一边的呼吸。\n\n再往前，就得撕开它了。", /* 原主程序 L7992 */
  "narrative.showActEnd_v8": "第二幕 · 已经撕开。", /* 原主程序 L7993 */
  "narrative.showActEnd_v9": "第二幕 · 撕开夹缝——时候到了。", /* 原主程序 L7993 */
  "narrative.showActEnd_v10": "第二幕 · 撕开夹缝——你还没有准备好。", /* 原主程序 L7993 */
  "narrative.showActEnd_v11": "<div><label>走到这里</label><b>", /* 原主程序 L7995 */
  "narrative.showActEnd_v12": "<div><label>吞下的口数</label><b>", /* 原主程序 L7996 */
  "narrative.showActEnd_v13": "线 · 想透</label><b>", /* 原主程序 L7997 */
  "narrative.showActEnd_v14": " 件事</b></div>", /* 原主程序 L7997 */
  "narrative.showActEnd_v15": "<div><label>长成</label><b>", /* 原主程序 L7998 */
  "narrative.showActEnd_v16": " 处</b></div>", /* 原主程序 L7998 */
  "narrative.showEnding": "<div><label>存续时长</label><b>", /* 原主程序 L8045 */
  "narrative.showEnding_v2": "<div><label>道痕</label><b>", /* 原主程序 L8046 */
  "narrative.showEnding_v3": "<div><label>总积累</label><b>", /* 原主程序 L8047 */
  "narrative.showEnding_v4": "<div><label>位面/千界/大千/神魔</label><b>", /* 原主程序 L8048 */
  "narrative.showEnding_v5": "<div><label>军团</label><b>", /* 原主程序 L8049 */
  "narrative.showEnding_v6": "支·第", /* 原主程序 L8049 */
  "narrative.showEnding_v7": "代</b></div>", /* 原主程序 L8049 */
  "narrative.showEnding_v8": "<div><label>起源</label><b>", /* 原主程序 L8050 */
  "narrative.showEnding_v9": "无名", /* 原主程序 L8050 */
  "narrative.showEnding_v10": "</div><button class=\"btn primary big\" data-act=\"restart\">再入轮回</button></div>", /* 原主程序 L8051 */
  "narrative.showEnding_title": "终局", /* 结局兜底标题：endingDef 认不出的旧结局 id 用它 ｜ 指向 UI.showEnding() */
  "narrative.weep_low.name": "1号候选位面", /* 原主程序 L9182 */
  "narrative.weep_low.desc": "", /* 原主程序 L9182 */
  "narrative.sick_low.name": "2号候选位面", /* 原主程序 L9183 */
  "narrative.sick_low.desc": "你们要相信，我们没有生病，那些都是谎言", /* 原主程序 L9183 */
  "narrative.war_low.name": "3号候选位面", /* 原主程序 L9184 */
  "narrative.war_low.desc": "边境无战事", /* 原主程序 L9184 */
  "narrative.early.0": "「这里的小孩会对着流星许愿。我告诉他们，流星只是石头。」", /* 原主程序 L9189 */
  "narrative.early.1": "「我今天救了一只困在陷阱里的鹿。它的眼睛让我想起基石上的某个灵魂。」", /* 原主程序 L9190 */
  "narrative.early.2": "「当地的老祭司问我从哪里来。我没有说。他给我一个面包。」", /* 原主程序 L9191 */
  "narrative.early.3": "「这里的哭声没有少，但至少今晚有人睡着的时候不再皱眉。」", /* 原主程序 L9192 */
  "narrative.middle.0": "「他们开始叫我『大人』。我请他们叫我名字。他们不肯。」", /* 原主程序 L9195 */
  "narrative.middle.1": "「有一户人家的孩子病了。我用了一点你给我的力量。他今天能下床了。」", /* 原主程序 L9196 */
  "narrative.middle.2": "「当地贵族要抽走一村的粮。我去跟他谈了。他哭了。我没动手。」", /* 原主程序 L9197 */
  "narrative.middle.3": "「有人问我，可不可以让这个位面不再打仗。我说我会想办法。」", /* 原主程序 L9198 */
  "narrative.late.0": "「他们又请我去裁决一桩纠纷。我判了。但两边都不太满意。」", /* 原主程序 L9201 */
  "narrative.late.1": "「他们希望我立一些规矩。我暂时没立。怕立错了。」", /* 原主程序 L9202 */
  "narrative.late.2": "「那位贵族又来求我。我……让他回去了。没忍心罚他。」", /* 原主程序 L9203 */
  "narrative.late.3": "「孩子们在我的屋外唱歌。歌词里全是我的名字。」", /* 原主程序 L9204 */
  "narrative.late.4": "「今天有个小偷。我没抓他。他家有病人。」", /* 原主程序 L9205 */
  "narrative.late.5": "「他们问我能不能当王。我说让我再想想。」", /* 原主程序 L9206 */
  "narrative.dark.showAct2End.dark": "黑暗", /* 原主程序 L9345 */
  "narrative.horror.showAct2End.horror": "恐怖", /* 原主程序 L9345 */
  "narrative.god.showAct2End.god": "神明", /* 原主程序 L9345 */
  "narrative.dark_take.t.showAct2End.t": "你带上了他们", /* 原主程序 L9349 */
  "narrative.dark_leave.t.showAct2End.t": "你把他们留下了", /* 原主程序 L9351 */
  "narrative.dark_leave.d.showAct2End.d": "他们跪在被你吃得千疮百孔的位面上。你听见身后的哭声、骂声、跪地声混在一起。你没有回头。军团将在第三阶段解锁。", /* 原主程序 L9351 */
  "narrative.dark_leave.t.showAct2End.t_v2": "你独自离开", /* 原主程序 L9352 */
  "narrative.dark_leave.d.showAct2End.d_v2": "没有追随者跟到这里，你把这个位面留在身后。军团将在第三阶段解锁。", /* 原主程序 L9352 */
  "narrative.dark_spare.t.showAct2End.t": "你留下了一座城", /* 原主程序 L9353 */
  "narrative.dark_spare.d.showAct2End": "隐藏结局。破败的位面只余下一座城市，它还能撑多久呢？", /* 原主程序 L9353 */
  "narrative.dark_spare.d.showAct2End_v2": "活下来的蛀虫跟你离开，军团已解锁。", /* 原主程序 L9353 */
  "narrative.dark_spare.d.showAct2End_v3": "没有追随者跟你离开，军团将在第三阶段解锁。", /* 原主程序 L9353 */
  "narrative.horror_taken.t.showAct2End.t": "你顺手带走了教派", /* 原主程序 L9354 */
  "narrative.horror_taken.d.showAct2End.d": "这群人已经死去了，在他们看到你的那一刻，现在不过是在遵循本能，他们跟着你，你毫不在意，顺手的事而已。位面牧场 + 军团已解锁。", /* 原主程序 L9354 */
  "narrative.horror_left.t.showAct2End.t": "你没有带走他们", /* 原主程序 L9355 */
  "narrative.horror_left.d.showAct2End.d": "位面牧场开始运转。教派作为位面牧场运转的第1批燃料缓缓的化作了飞灰。军团将在第三阶段解锁。", /* 原主程序 L9355 */
  "narrative.god_paradise.t.showAct2End.t": "你把这里变成了乐园", /* 原主程序 L9356 */
  "narrative.god_paradise.d.showAct2End.d": "新的秩序在烈火中被铸就，肮脏的虫豸被清理干净，一切回归平静，而神圣军团还没有停下来，他们已经做好准备，要将光明扩散到诸天万界", /* 原主程序 L9356 */
  "narrative.t.showAct2End.t": "第二阶段结束", /* 原主程序 L9358 */
  "narrative.showAct2End": "<div class=\"act1-kicker\">第 二 幕 · 完</div>", /* 原主程序 L9360 */
  "narrative.showAct2End_v2": "</span><span>幕</span></div>", /* 原主程序 L9361 */
  "narrative.showAct2End_v3": "\n\n下一个位面，下一场圣战，下一口饭。\n\n——第三阶段见。</div>", /* 原主程序 L9362 */
  "narrative.showAct2End_v4": "<div><label>本局耗时</label><b>", /* 原主程序 L9364 */
  "narrative.showAct2End_v5": "线</label><b>第二阶段 完</b></div>", /* 原主程序 L9365 */
  "narrative.showAct2End_v6": "<div><label>军团</label><b>", /* 原主程序 L9366 */
  "narrative.showAct2End_v7": "已解锁", /* 原主程序 L9366 */
  "narrative.showAct2End_v8": "推迟到第三阶段", /* 原主程序 L9366 */
  "narrative.showAct2End_v9": "<div><label>寿元</label><b>", /* 原主程序 L9367 */
  "narrative.showAct2End_v10": "<button class=\"btn gold big\" data-act=\"act2EndClose\">回到游戏</button>", /* 原主程序 L9369 */
  "cutscenes.dark.0.text": "你饿了。\n不是那种吃一口就能压下去的饿。\n是那种，几个位面同时在你面前晃、你全都想要的饿。", /* 原主程序 L9435 */
  "cutscenes.dark.1.text": "你伸出触手。\n不止一根。\n全都伸了出去。", /* 原主程序 L9436 */
  "cutscenes.dark.2.text": "帷幕被同时撕开了好几道口子。\n瑰丽的美味位面……\n当你正准备大展拳脚之际", /* 原主程序 L9437 */
  "cutscenes.dark.3.text": "下一秒——\n莫大的痛苦引得你意识嚎叫\n那些美味的食物竟然跳起来攻击你了", /* 原主程序 L9438 */
  "cutscenes.dark.4.text": "只剩最后一道裂缝还张着。\n你把自己整个塞了进去。\n其余的触手被甩在虚空海里，朝着不同的方向漂。\n它们没死。\n它们会回来的。\n等你把这边吃得差不多了，它们会循着味道找回来。", /* 原主程序 L9439 */
  "cutscenes.dark.5.text": "第二阶段", /* 原主程序 L9440 */
  "cutscenes.horror_watch.0.text": "你们没有动。\n你们只是看着。", /* 原主程序 L9443 */
  "cutscenes.horror_watch.1.text": "天文塔的顶，夜很深。\n伯特莱姆仰头看着星图，笔尖在纸上轻轻点。", /* 原主程序 L9444 */
  "cutscenes.horror_watch.2.text": "星图上又多了一颗不该存在的星。\n他像是预知到什么，把笔放下了。", /* 原主程序 L9445 */
  "cutscenes.horror_watch.3.text": "他忽然笑了。\n笑得很轻，很短。", /* 原主程序 L9446 */
  "cutscenes.horror_watch.4.text": "「终究还是来了吗」\n他喃喃自语。\n「我原本以为，没有这么快的\n也许，我那晚上如果不发现的话……还能死得比较好一点」", /* 原主程序 L9447 */
  "cutscenes.horror_watch.5.text": "他伸手推开了窗。\n让夜风灌进来。\n让你们看得更清楚一点。", /* 原主程序 L9448 */
  "cutscenes.horror_watch.6.text": "第二阶段", /* 原主程序 L9449 */
  "cutscenes.horror_descend.0.text": "你们动了。\n位面壁轰然破碎，世界意志在哀鸣", /* 原主程序 L9452 */
  "cutscenes.horror_descend.1.text": "天文塔的顶，伯特莱姆，望着星空。\n他听见了世界在哭泣。", /* 原主程序 L9453 */
  "cutscenes.horror_descend.2.text": "漆黑的夜空中轰然爆发出五道强烈的光芒向地面坠来", /* 原主程序 L9454 */
  "cutscenes.horror_descend.3.text": "伯特莱姆不自觉的用手挡住那刺眼的光\n他的心已经死了", /* 原主程序 L9455 */
  "cutscenes.horror_descend.4.text": "塔身晃了一下。\n他跌坐在地上。\n该说的我已经说了，该做的我已经做了……", /* 原主程序 L9456 */
  "cutscenes.horror_descend.5.text": "他重新从地上爬起来\n拍拍凌乱的衣服\n他很茫然\n他清楚的知道这个世界马上就要完蛋了。", /* 原主程序 L9457 */
  "cutscenes.horror_descend.6.text": "原来……那些马上要走向死亡的感觉是这样子的呀", /* 原主程序 L9458 */
  "cutscenes.horror_descend.7.text": "第二阶段", /* 原主程序 L9459 */
  "cutscenes.god.0.text": "你站在自己的神国边缘。\n身后是十块基石，和伏在基石上的、安静下来的灵魂。", /* 原主程序 L9462 */
  "cutscenes.god.1.text": "虚空海在你脚下起伏。\n无数位面在海里浮浮沉沉。\n有的亮着，有的暗着，有的正在死去。", /* 原主程序 L9463 */
  "cutscenes.god.2.text": "你想起那个爬到你手心的灵魂。\n想起它递给你的那幅画：\n一个哭声很多的位面。\n一个正在慢慢死掉的位面。", /* 原主程序 L9464 */
  "cutscenes.god.3.text": "你明白了一件事。\n要护住一些东西，就必须先撕开一些东西。\n要让一些哭声停下，就必须让另一些声音先响起来。\n这就是必要的恶。", /* 原主程序 L9465 */
  "cutscenes.god.4.text": "你抬起手。\n掌心亮起一点光。\n那一点光越烧越亮，照到了很远的地方。", /* 原主程序 L9466 */
  "cutscenes.god.5.text": "「我去去就回。」\n你对身后的灵魂们说。\n「这一次，我把哭声接回来。」", /* 原主程序 L9467 */
  "cutscenes.god.6.text": "第二阶段", /* 原主程序 L9468 */
  "narrative.playAct2Cutscene": "</div><div class=\"cs-skip\" data-cs-skip>跳 过 ›</div>", /* 原主程序 L9529 */
};

/* =================================================================
 * v13 · 第三~第八阶段 · 三线剧情全量重写
 * 由 docs/story-v13 片段合并；改剧情只改片段后重跑 build_events.js。
 * ================================================================= */

/* ---------- dark · a_s3_s4.js ---------- */
/* 噬界者·诸天纪 v13 · 黑暗线 · 第三、第四阶段 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['dark'] = R['dark'] || { events:{}, cutscenes:{}, endings:{} };
  var E = d.events;

  function flags(){ return S.flags || {}; }
  function planes(){ return (S.stats && S.stats.w3Planes) || 0; }
  function devoured(i){ return (S.devoured && S.devoured[i]) || 0; }

  Object.assign(E, {

        /* ============ 第三阶段 · 诸天舞台 ============ */

    s3_enter_dark: {
      title: '第一页航海日志',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var e = f.act2Ending;
        var lines = [
          '先把眼下的家当说清楚。你有一艘船，叫捞魂船，能撕开位面的边，把一整座城卷走。',
          '船长叫老鸦，跟了你很久，说话直，命硬。船上还有一本账，记你吃过的每一个位面；写账的人叫录事，是刚从白鹭洲捡回来的。',
          '老鸦的船回来得比预计早。船底烧穿一个洞，他用一块碑堵上，碑上还留着半个“奠”字。',
          '他跪在桌前报数。跟去一船人，回来的也是那么些。少掉的那几个，他没报，反正报了你也不一定记得。'
        ];
        if(e === 'dark_take'){
          lines.push('你问少的人呢。他说喂了。说完把航海日志推过来，手上还有没洗干净的黑渣。');
        }else if(e === 'dark_spare'){
          lines.push('你问少的人呢。他说留在那边看园子。日志最后一页画了三道杠，没有名字。');
        }else{
          lines.push('你问少的人呢。他说没带。船上位置一直空着，他每天照旧擦一遍。');
        }
        return lines.concat([
          '日志摊开。第一页只有五行字，字写得很挤：',
          '「帷幕后头是一张桌子。桌面没铺布，木纹里嵌着黑渣。桌上摆着位面，一层压一层，摆到看不见的地方。」',
          '「桌布底下压着一张账单。名字后面画横，横上又画横，最后一栏空着。」',
          '「账单底下还有一把椅子。椅面是温的。椅背搭着一件外套，袖口绣秤，秤盘里刻着编号：零七。」',
          '「大人，桌子对面坐过东西。它刚走，或者还没走。」',
          '老鸦在最后一行画了个圈，圈里写：请批。'
        ]);
      },
      choices: [
        { label: '坐下吃', desc: '桌子够大，够吃很久。 · 解锁「位面」',
          act: function(){
            Stage.flag('s3_dark_seat', 'sit');
            Stage.open('planes');
            Stage.open('events');
            Stage.open('log');
            Stage.grant(0.5);
            log('event', '你在桌边坐下。桌子晃了一下。老鸦在日志末尾补：大人坐了，桌子怕。');
            UI.dirty.add('all');
          } },
        { label: '先查那把椅子', desc: '有人刚走，或者还没走。 · 解锁「位面」',
          act: function(){
            Stage.flag('s3_dark_seat', 'chair');
            Stage.open('planes');
            Stage.open('events');
            Stage.open('log');
            Stage.grant(0.5);
            log('event', '你让老鸦去摸椅背。他回来报：温的，秤盘里刻着零七，刻痕很新。');
            UI.dirty.add('all');
          } }
      ]
    },

    s3_m1_dark: {
      title: '报告三号：白鹭洲',
      when: function(){
        return stageOf() === 3 && planes() >= BAL('stage.v13.s3.m1');
      },
      get text(){
        var lines = [
          '战报夹在一截烧焦的旗杆里送上来。旗杆上还挂着半面旗，旗角绣着一只白鹭。',
          '白鹭洲有好些城，一条大河，一套用了许多年的礼仪。国王最后站在城头，穿最重的礼服，勋章挂到领口歪了。',
          '「让我们死得体面些。」他说完，替王后理了理领口。',
          '船把整座城卷走。钟楼最后塌，钟还响了一声。',
          '瓦砾里爬出一个抱笔的人。他说他记事。名字、数目、谁先谁后，他都记。',
          '「记这些做什么。」老鸦问他。',
          '「您吃得快，总得有人写。不然吃过的就白吃了。」',
          '老鸦没吃他，把他塞进船舱，给了他一册空账。说白了，船上缺个会写字的。他上船第一件事，是数自己的手指。数完，在账本第一页写下自己的名字：录事。'
        ];
        if(S.legion2 && S.legion2.members && S.legion2.members.length){
          lines.push('船上的人第一次看见位面被吃掉。有人当场吐了，剩下的一边吐一边算自己能分多少。录事把那一笔的番号写得很小。');
        } else {
          lines.push('吃剩的人里有几个没跑。老鸦把军团的位置指给他们，他们看了半天，才明白那不是坟。');
          lines.push('他们跪得很快，跪完先商量怎么分。你没听。你只记住了一双没跪的腿。');
        }
        return lines;
      },
      choices: [
        { label: '发军饷', desc: '从你手里领钱的人，欠你一条命。 · 解锁「围猎」',
          act: function(){
            Stage.flag('s3_dark_wage', 'pay');
            Stage.open('hunts');
            Stage.grant(0.5);
            log('event', '第一笔军饷发下去。领钱的人跪得整齐，跪完把钱贴在胸口。录事把这一笔记在第一页。');
            UI.dirty.add('all');
          } },
        { label: '让他们自己捞', desc: '省一笔。账上多几个敢动手的。 · 解锁「围猎」',
          act: function(){
            Stage.flag('s3_dark_wage', 'loot');
            Stage.open('hunts');
            Stage.grant(0.8);
            log('war', '你没发军饷。他们去吃过境残位面，捞多了你也没问。录事没记这一笔。');
            UI.dirty.add('all');
          } }
      ]
    },

    s3_m2_dark: {
      title: '通缉令抄件',
      when: function(){
        return stageOf() === 3 && planes() >= BAL('stage.v13.s3.m2');
      },
      get text(){
        return [
          '又一份报告只有一张纸。纸是通缉令，边角还软着，像刚从人身上揭下来。老鸦在旁边补了批注。',
          '送令来的人自己报了身份：天枢院是诸天里管秩序的衙门，巡猎使是它放出来猎杀越界者的刀。他叫谢无咎。',
          '令上画一团黑，旁边两个字：变量。墨很新，画的人手很稳。',
          '「天枢院，巡猎使，谢无咎。」他报名字的时候在看你的牙，不看你的眼。',
          '「打得过才动手。打不过，就记账。」',
          '他又铺开一张图。一颗星球，磨成镜面，海和云都冻住了。图角压着玉片，玉片上刻着“镜点”。',
          '「天枢院能发牌照。名单上的世界，你吃；名单外的，别碰。」',
          '老鸦问谁定名单。他说上卿。老鸦又问，上卿饿过吗。他没答，退了三步。',
          '「下次我带够人。」',
          '老鸦在纸角写：他没拔剑，说明他也没把握。',
          '纸背面还有一行小字，不是老鸦的笔迹：零七已接手镜点评估。'
        ];
      },
      choices: [
        { label: '吃掉队尾那个', desc: '尝一口巡猎者。通缉令上的价会涨。 · 解锁「军团」',
          act: function(){
            Stage.flag('s3_dark_hunter', 'eat');
            Stage.open('legion');
            Stage.grant(0.5);
            log('war', '你卷走队尾一个人。谢无咎没回头，脚步没乱。老鸦在报告里写：他在记你张嘴的时辰。');
            UI.dirty.add('all');
          } },
        { label: '把纸折好', desc: '收下战书。让他们先记账。 · 解锁「军团」',
          act: function(){
            Stage.flag('s3_dark_hunter', 'take');
            Stage.open('legion');
            Stage.grant(0.3);
            log('event', '你把通缉令折好，夹进账本第一页。纸很硬，硌手。录事在旁边补了一句：零七是谁。');
            UI.dirty.add('all');
          } }
      ]
    },

    s3_m3_dark: {
      title: '契书第九条',
      when: function(){
        return stageOf() === 3 && planes() >= BAL('stage.v13.s3.m3');
      },
      get text(){
        return [
          '计掌柜是万藏楼的人。万藏楼在诸天做买卖，位面、人口、消息都卖，谁给钱就替谁办事。',
          '他没带兵。他带一张桌子、两把椅子、一壶温茶。茶倒进杯里，杯口有个缺口。',
          '契书摊开，第九条写着：位面如树，不可连根拔。留一季，利滚利；拔一次，树死，地也死。',
          '「您这样吃，糟蹋。」他说，「还有一位买主，出价比您高，问的是同一批世界。」',
          '「谁。」',
          '「没留名。只留编号。零七。」',
          '零七是个买主，没人见过脸。你桌上那把温椅子的编号，也是零七。',
          '他把货册翻到最后一页。那一页没有货，只贴着一张便签。便签上写：镜点交割前，勿动白鹭洲余脉。',
          '「万藏楼不站队。今天卖您，明天卖他们。买主换命，货不换。」',
          '他把笔推过来，笔尖上有旧墨。'
        ];
      },
      choices: [
        { label: '圈养', desc: '留下种。慢，一茬接一茬。 · 解锁「魔将」',
          act: function(){
            Stage.flag('s3_dark_how', 'farm');
            Stage.open('generals');
            Stage.grant(1);
            log('event', '你留下了种。诸天的第一块田有了颜色。计掌柜把这一条抄进契书，抄得很慢。');
            UI.dirty.add('all');
          } },
        { label: '吃净', desc: '一口不留。快，下一顿自己找。 · 解锁「魔将」',
          act: function(){
            Stage.flag('s3_dark_how', 'clean');
            Stage.open('generals');
            Stage.grant(1.2);
            log('event', '你连着吃净了几片位面，连核都没吐。计掌柜合上契书，说：那第九条就当没写。');
            UI.dirty.add('all');
          } },
        { label: '引祸', desc: '把天枢院的路线递过去，换他的库。 · 解锁「魔将」',
          act: function(){
            Stage.flag('s3_dark_how', 'trap');
            Stage.open('generals');
            Stage.grant(0.8);
            log('event', '你把谢无咎的路线图推过去。计掌柜收下时，手很稳。他回赠你一页库房清单，第一行写着：镜点，勿碰。');
            UI.dirty.add('all');
          } }
      ]
    },

    s3_m4_dark: {
      title: '降表附页',
      when: function(){
        return stageOf() === 3 && planes() >= BAL('stage.v13.s3.m4');
      },
      get text(){
        return [
          '又一片位面自己把降表送来。使者跪在桌前，双手举过头顶，袖口磨得发白。',
          '降表列了人口、田亩、矿脉，连井都数了。井那栏后面注了一句：大半早干了。',
          '附页换了。祖庙图没了，贴着一张转卖契：人口、矿脉、祖庙，已售予万有引力，编号零七，交割日未定。',
          '万有引力是挂在零七名下的一家商号。它做的生意很简单：把还活着的世界拆开，按件卖。',
          '「你们已经卖过一次了。」',
          '使者没抬头：「卖的是空的。矿早挖完了。他们买的是名单。」',
          '「什么名单。」',
          '「还活着的人。」',
          '他手里攥着一块祖庙的瓦，瓦上有个指印。录事在旁边翻账本，翻到白鹭洲那一页，停住了。'
        ];
      },
      choices: [
        { label: '留皮', desc: '收一个属国。年年上供，年年记得你。 · 解锁「主神空间」',
          act: function(){
            Stage.flag('s3_dark_skin', 'keep');
            Stage.open('god');
            Stage.grant(0.8);
            log('event', '你把降表按了印，转卖契也一起按了。使者磕三个头，起来时腿是软的。录事把这一页折了个角。');
            UI.dirty.add('all');
          } },
        { label: '连皮吃', desc: '一口清。祖庙的梁一起咽。 · 解锁「主神空间」',
          act: function(){
            Stage.flag('s3_dark_skin', 'burn');
            Stage.open('god');
            Stage.grant(1.1);
            log('war', '你连祖庙一起吃了。梁上的名字烧得很慢，烧到最后才断。那张转卖契也一起烧了。录事没拦。');
            UI.dirty.add('all');
          } }
      ]
    },

    s3_m5_dark: {
      title: '日志最后一页',
      when: function(){
        return stageOf() === 3 && planes() >= BAL('stage.v13.s3.m5');
      },
      get text(){
        return [
          '老鸦的最后一页写得很短，字比平时大。',
          '「这一片位面没有兵。城门口两排孩子，旗是纸的，旗杆是筷子。个子刚到我膝盖。」',
          '「最小的走到我脚边，举着半块饼。饼上有牙印。他说，娘说客人来了要分饼。」',
          '「军团在后面咽口水。我没让他们动。」',
          '「城外坡上站着一个人。穿干净外套，不饿，拿一本薄册子，低头写。他看我的眼神像在估价。」',
          '「大人，这饼我吃不下。请批。」',
          '日志到这里断了。最后一页夹着半块饼，已经硬了。饼旁边有一张卡片，上面印着零七。',
          '这个编号你在白鹭洲的账单上见过，在计掌柜的货册上见过。现在它站在坡上，手里拿着册子。'
        ];
      },
      choices: [
        { label: '分席', desc: '把这一桌交给军团。他们替你吃，也替你背。',
          act: function(){
            Stage.flag('s3_dark_table', 'share');
            Stage.grant(0.8);
            log('event', '你把桌子往军团那边推了推。他们站着没动，站了很久，才有人上前。坡上那个人合上册子，走了。');
            UI.dirty.add('all');
          } },
        { label: '独食', desc: '一个人吃。不留见证，也不留话。',
          act: function(){
            Stage.flag('s3_dark_table', 'alone');
            Stage.grant(1.2);
            log('event', '你一个人吃完那一桌。录事合上账本，那一页是空的。坡上没有人了，卡片还在，边角被风掀起。');
            UI.dirty.add('all');
          } }
      ]
    },

    s3_clear_dark: {
      title: '回港清单',
      when: function(){ return false; },
      get text(){
        return [
          '报告归档。老鸦在清单末尾写：吃下的位面堆起来，胃里起了一层台阶。',
          '第一层浅，装得下人。第二层宽，边上有栏杆。第三层没有边。第四层还没显形，压在底下，沉。',
          '捞魂船靠岸。船底拖着虚空海的水，水在甲板上烧出小洞。舱里第一批魂问这是哪儿。',
          '「库房。」',
          '它们安静了。安静下来，像一仓刚收的谷子。',
          '录事抱着账本站在台阶上，问记在哪一层。',
          '「最上面那层。」',
          '他往下走，走到第三级停住：「主上，孩子城那些名字，我没记。」',
          '「为什么不记。」',
          '「记了，就成粮了。」',
          '下面那层在等。它也在饿。'
        ];
      },
      choices: [
        { label: '往下走', desc: '洞天境在下面。',
          act: function(){
            Stage.flag('s3_dark_down', true);
            Stage.grant(0.6);
            log('break', '你踏下第一层台阶。下面是洞天。');
            Stage.toast('<b>第四阶段 · 啖界境</b>', 'sys', 3200);
            UI.dirty.add('all');
          } }
      ]
    },

/* ============ 第四阶段 · 洞天境 ============ */

    s4_enter_dark: {
      title: '洞天',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var how = f.s3_dark_how;
        var wage = f.s3_dark_wage;
        var lines = [
          '古书把这一层写作洞天。你们给它起的名，叫啖界境。天很低，云压着屋檐，抬手就能碰到云底，云底是湿的。',
          '你的胃有了名字。它不再是一个洞，是一层天，天底下有地，地是黑的，捏一把能出水。',
          '地上能种东西。你让第一层先铺田，别的往后放。田埂是拿骨头垒的，垒得很直。',
          '粮道是一条链。上一层吃下一层的剩饭，剩饭也是饭。链子从你胃里一直垂到看不见的地方。',
          '大道墙还没亮。砖一块一块码在墙根，码了半人高，一块也没砌上去。砖是吞位面时拣回来的图纸、星轨、炉灰压的，你舍不得吃，就留了下来。要等第一茬收完，才顾得上看它。',
          '录事抱着账本进来，站在阶下，不敢抬头。他的鞋上全是泥，泥里有半截指甲。',
          '「主上，属下有个主意。」他把账本举高，举到眼睛的位置，又放低一点。',
          '「您吃得太快了。位面有季。这一季全摘了，下一季没得摘。人饿急了会吃种，吃了种，就断根。」',
          '「养着。养肥再收。收得慢，能一直收。」他把账本翻到画着田垄的一页，指头压着一条线。',
          '你看着田垄。垄边标着年份，标得很细，细到月。有一格是空的，空格里画了个圈。',
          '这个史官连种田都算过。他算的时候，把自己也算了进去。他把自己画在田角，画得很小。'
        ];
        if(how === 'farm'){
          lines.push('上阶段留下的种已经下地。第一片田里有人犁地，犁到一半为收成打起来，打赢的那个接着犁。');
        } else if(how === 'clean'){
          lines.push('田是空的。你想养，手上没种。空田比荒地难看。荒地里至少还有草。');
        } else if(how === 'trap'){
          lines.push('万藏楼的货册对你关了。计掌柜捎话：上回那笔账，还没结。捎话的人说完就跑。');
        } else {
          lines.push('田是空的。诸天里没有什么是白给的，除了饿。');
        }
        if(wage === 'pay'){
          lines.push('军饷发得及时。军团没人抱怨，只嫌饭少，饭勺在锅底刮得很响。');
        } else if(wage === 'loot'){
          lines.push('军团自己捞得不少。账上的数比往常多，他们没提，你也没问。');
        }
        return lines.concat([
          '洞天里立起三样东西。头一样是立法台：一张桌，四条腿，台上空着，等一条法。你不动笔，那里就一直是空的。',
          '第二样是大道演化：四面墙立在那儿，空着。墙不亮，字也不长，要等第一茬收完，才顾得上开。',
          '第三样是研究院：几张桌子，几个被掳来的学者。他们不问你吃谁，只问实验还能不能做下去。',
          '你站起身。洞天很小，一眼看到尽头。尽头外面是什么，你不急着知道。你还饿着，饿了这么多年，也没饿死。'
        ]);
      },
      choices: [
        { label: '去看田', desc: '经营第一层。 · 解锁「境界」',
          act: function(){
            Stage.flag('s4_dark_open', true);
            Stage.open('realm');
            Stage.flag('acadOpen', true);
            Stage.flag('daoEvoOpen', true);
            Stage.panel('realm');
            log('event', '你走下台阶。田垄在脚边延伸出去，尽头还是田。');
            UI.dirty.add('all');
          } }
      ]
    },

    s4_m1_dark: {
      title: '第一茬',
      when: function(){
        return stageOf() === 4 && devoured(0) >= BAL('stage.v13.s4.m1');
      },
      get text(){
        var how = flags().s3_dark_how;
        var lines = [
          '第一茬熟了。熟得比预期早，吃起来比想的淡。田里没有风，稻穗却一齐朝你这边弯。',
          '粮道通了。田里的东西排着队往你嘴里走，像一条很长的河，河面上浮着草屑和鞋。',
          '你在河边坐着。第一次觉得吃也可以不急。你甚至数了数，这一茬够吃几天。',
          '计掌柜又来了。这回带的不是货册，是契书。契书用两层油纸包着，拆开时还带着潮气。',
          '「入股。您的田，我们出人出力，您出嘴。收成四六分，您六。」他说完，把笔递过来，笔尖朝自己。',
          '「你们不怕我把你们种进田里？」「怕。」他说，「可怕挡不住赚钱。种进田里，至少账还在。」',
          '「您得有人看账。录事一个人，看不过来。他夜里数名字，数到天亮，眼睛都花了。」'
        ];
        if(how === 'farm'){
          lines.push('第一茬成色比想的好。田里长出了自己的规矩，比人定的还严。收割那天没人哭，他们已经知道自己是庄稼。');
        } else if(how === 'clean'){
          lines.push('田是土生的，第一茬只够塞牙。你把牙缝里的东西咽下去，还是饿。');
        } else if(how === 'trap'){
          lines.push('万藏楼不肯入股。契书递过来时，他的手在抖。他们把自己那份写得很薄，薄得像赔罪。');
        } else {
          lines.push('第一茬不多，胜在自己长。你第一次吃到不反抗的东西。');
        }
        return lines.concat([
          '契书上的手印位空着，红印泥还是湿的。你按下去，纸上会留下一个坑。一个手印换一条粮道，这买卖你不亏。只是往后替你记账的人多坐一桌，账越厚，有些名字就越看不见。',
          '第一茬入账。大道墙那边响了一声，最底下一块砖亮了。',
          '砌墙的砖都是这些日子从位面里拣出来的：图纸、星轨、炉火的火候。吞下去的都进了肚子，这些不能吃的，你一张张码在了墙根。今天总算有空，把它们砌上去。'
        ]);
      },
      choices: [
        { label: '按手印', desc: '粮道上多一本别人的账。 · 解锁「大道演化」',
          act: function(){
            Stage.flag('s4_dark_bond', 'deal');
            Stage.open('dao');
            Stage.grant(0.5);
            log('event', '你按下手印。计掌柜把契书收进袖子，笑得像捡了钱。');
            UI.dirty.add('all');
          } },
        { label: '埋进田里', desc: '人做肥料。契书照他们自己写的分。 · 解锁「大道演化」',
          act: function(){
            Stage.flag('s4_dark_bond', 'fertilizer');
            Stage.open('dao');
            Stage.grant(0.5);
            log('war', '计掌柜带来的人全进了田。契书留着，按他们写的那份分成。');
            UI.dirty.add('all');
          } }
      ]
    },

    s4_m2_dark: {
      title: '补墙',
      when: function(){
        return stageOf() === 4 && devoured(0) >= BAL('stage.v13.s4.m2');
      },
      get text(){
        var hunter = flags().s3_dark_hunter;
        var lines = [
          '大道墙裂了一道口子，不大，漏风。你吃一条路，墙就得破一次。这次破在名字那一格。',
          '录事跪在墙下补。一块砖抹三遍灰，抹完吹一吹，吹完把耳朵贴上去听。',
          '他的手在抖，抖得灰抹不匀。灰落在他的袖口，他也不拍。',
          '「你冷？」「回主上，属下不冷。」他把手往袖子里缩，缩进去又伸出来。',
          '「属下来的时候，那个位面还剩多少人？」他停了一下，灰刀悬在半空，灰往下掉。',
          '「满城的人，属下都数过了。」他说，「您吃的时候，属下在数，一直数到最后。数到最后一个，手就抖了。」',
          '他把最后一块砖按进墙里。裂缝合上，墙上多了一道浅白的印。「补好了。」他把这三个字说得很轻，像怕吵醒墙里的人。'
        ];
        if(hunter === 'eat'){
          lines.push('墙脚钉着新通缉令。价码比你吃掉的那条命贵得多，旁边一行小字：食巡猎者，不受降。');
        } else if(hunter === 'take'){
          lines.push('通缉令换了新的，落款多一个私章：谢无咎。章盖得很正，他把名字压在这张纸上。');
        } else {
          lines.push('墙脚钉着通缉令，纸角被风磨烂了，价码改过一道又一道。');
        }
        return lines.concat([
          '你把纸揭下来递给录事。「收好，别丢了。」他叠好，夹进账本最厚那页，那一页已经夹不下别的纸了。'
        ]);
      },
      choices: [
        { label: '听他说完', desc: '让他把没数完的名字讲完。',
          act: function(){
            Stage.flag('s4_dark_scribe', 'listen');
            log('event', '你听他讲完那个位面的事。他讲完，跪下磕了一个头。');
            UI.dirty.add('all');
          } },
        { label: '砌进墙里', desc: '把名字刻在砖背。墙比从前厚。',
          act: function(){
            Stage.flag('s4_dark_scribe', 'mortar');
            log('event', '你让他把没数完的名字刻在砖背。墙补好了，墙里有人。');
            UI.dirty.add('all');
          } },
        { label: '吃了他', desc: '账本掉在地上，自己翻到最后一页。',
          act: function(){
            Stage.flag('s4_dark_scribe', 'eat');
            log('event', '你把他吃了。账本没人接，掉在地上，自己翻到最后一页。');
            UI.dirty.add('all');
          } }
      ]
    },

    s4_m3_dark: {
      title: '等收节',
      when: function(){
        return stageOf() === 4 && devoured(0) >= BAL('stage.v13.s4.m3');
      },
      get text(){
        return [
          '粮道尽头又停住一个位面。它很肥，肥到你不舍得一口吞，站在它边上，能听见里面的人在唱戏。',
          '录事摊开三份账，三种死法：圈养、吃净、混养。三份账的封皮一个颜色，只有绳结不一样。',
          '第一份留着定期收。第二份现在吃，一口清。第三份一半田一半嘴，界线画在账上，画了三遍才画直。',
          '「主上，那个位面的国王来信了。」录事把信举过头顶。信封上盖着火漆，火漆是一只蜷着的兽。',
          '「问什么？」「问您什么时候收割。信使在外头等回话，等到现在，水都没喝一口。」',
          '信看了两遍。字端正，落款盖三个章。他们在自己家里办了个节，叫等收节。',
          '年年办，越办越大。有人靠这个发财，卖收割保险，赔率写得很诚实，诚实到没人买。',
          '「他们还问能不能预支。」你让他回两个字：不能。录事写完，把笔搁下，笔滚了一圈。',
          '你拿起笔，在账上勾了一个。笔尖停了一瞬，墨迹洇开一个小点。你听见远处有人在敲锣，敲得很起劲。'
        ];
      },
      choices: [
        { label: '圈养', desc: '留种，定期收。粮道长稳。',
          act: function(){
            Stage.flag('s4_dark_field', 'farm');
            Stage.grant(1);
            log('event', '你留下了这一片的种。明年的等收节，还要办。');
            UI.dirty.add('all');
          } },
        { label: '吃净', desc: '一口清。粮道空一阵。',
          act: function(){
            Stage.flag('s4_dark_field', 'clean');
            Stage.grant(1.2);
            log('event', '你一口吃了它。等收节没办成，保险也没人赔。');
            UI.dirty.add('all');
          } },
        { label: '混养', desc: '田里养，田外吃。人心自己会算。',
          act: function(){
            Stage.flag('s4_dark_field', 'mix');
            Stage.grant(1);
            log('event', '你划了一条线。线里养着，线外随便。线两边的人都开始算自己站在哪边。');
            UI.dirty.add('all');
          } }
      ]
    },

    s4_m4_dark: {
      title: '祭',
      when: function(){
        return stageOf() === 4 && devoured(0) >= BAL('stage.v13.s4.m4');
      },
      get text(){
        return [
          '又一个位面没跑。它把城门全开了，城墙上挂满白布，白布一直垂到护城河里。',
          '城中央搭起一座台。台上摆着供品：粮食、布匹，还有一个穿红衣的女人。',
          '使者说，这是他们推出来的祭。吃了她，全城认你作天。「推」这个字，他说得很轻。',
          '女人自己走上台。她走得很稳，裙角扫过台阶。她在台边脱了鞋，摆得很正。',
          '「我死了，他们能活多久？」她问。没人答她。台下的人低着头，有人捂着孩子的眼睛。',
          '录事翻账本，翻到这一页停住。他抬头看你，又低下头，把这一页折了个角。',
          '你看着她。她也看着你，眼睛很干。她的手上有一层薄茧，是常年做活磨出来的。',
          '台下有人开始哭。哭得很轻，像怕被你听见。有人把孩子往身后藏。',
          '你看见台角放着一双鞋。鞋很小，是那女人的。她把鞋摆得很正，鞋尖朝着城外的方向。'
        ];
      },
      choices: [
        { label: '留她', desc: '退回去。让全城记这份没吃的情。',
          act: function(){
            Stage.flag('s4_dark_mercy', 'spare');
            Stage.grant(0.3);
            log('event', '你退了。台上那座供桌一直摆着，摆到布烂。');
            UI.dirty.add('all');
          } },
        { label: '吃祭', desc: '吃了她。全城跪下喊天。',
          act: function(){
            Stage.flag('s4_dark_mercy', 'eat');
            Stage.grant(1.2);
            log('war', '你吃了台上那个女人。全城跪下来，喊声很齐。');
            UI.dirty.add('all');
          } }
      ]
    },

    s4_m5_dark: {
      title: '装不下',
      when: function(){
        return stageOf() === 4 && devoured(0) >= BAL('stage.v13.s4.m5');
      },
      get text(){
        return [
          '咽到后来，洞天开始顶你的肋骨。每喘一口气，肋骨就往外撑开一点。',
          '田垄挤在一起，粮道打结。仓里的东西堆到梁上，压塌了几根柱子，还砸死了看仓的人。',
          '你走到田尽头。再往前，是洞天的边。边上没有栏，只有一道贴着地面的白线。',
          '白线外面有缝，缝外有风。风里有水声，还有很多张嘴一起嚼的声音，嚼得很整齐。',
          '你伸手摸缝。缝很薄，像一层没长好的皮。指头按下去，皮那边有东西顶了回来。',
          '录事在身后说：装不下了。声音很小，怕惊着那道缝。他手里捧着一本新账，封面还是白的。',
          '你把手按在缝上。缝没有破，也没有撑住。它只是软下去一点，软到能塞进一根手指。',
          '缝里透出来的风带着水汽，水汽里有盐。你舔了舔嘴唇，嘴唇是干的。',
          '你想起洞天刚开的时候，第一层也这么薄。薄的东西总是先破。'
        ];
      },
      choices: [
        { label: '亲手撕', desc: '自己撕开。疼，但知道撕到哪儿。',
          act: function(){
            Stage.flag('s4_dark_hand', 'hand');
            Stage.grant(0.8);
            log('break', '你自己撕开那道缝。指头先破，然后才是天。');
            UI.dirty.add('all');
          } },
        { label: '让军团撕', desc: '让他们动手。省力，裂缝不听你的。',
          act: function(){
            Stage.flag('s4_dark_hand', 'let');
            Stage.grant(1);
            log('war', '军团一起上手。裂缝开了，开得比你想要的大。');
            UI.dirty.add('all');
          } }
      ]
    },

    s4_clear_dark: {
      title: '染天',
      when: function(){ return false; },
      get text(){
        var field = flags().s4_dark_field;
        var lines = [
          '洞天境，圆满了。圆得没有缝，连风都找不到进来的路。',
          '你的胃成了诸天里的一个洞。洞有边，边就是天。天不高，抬手能摸到，摸到一手湿。',
          '掉进来的东西都顺着边滑下去，滑到最底下，不见了。滑的时候没有声音。',
          '你站在洞口往下看。下面黑，黑里有点潮，潮气里混着一股铁味。',
          '下面是第二层。千界。名字就告诉你，它装得比你多。多的东西，总比少的难咽。',
          '你伸手进去，摸到一层膜。膜软，像没长好的皮。皮下面有水在走，走得很慢。',
          '膜很薄，薄得能感觉到对面的水在动，动的节奏跟你嚼东西时一个样。',
          '你按下去。膜没撑住，也没破。它只是鼓起来一块，鼓成一个巴掌大的包。'
        ];
        if(field === 'farm'){
          lines.push('洞底有田。田里的东西长得整整齐齐，等的就是掉下来那天。');
        } else if(field === 'clean'){
          lines.push('洞底是空的。空得很干净，干净得有点吵。');
        } else if(field === 'mix'){
          lines.push('洞底一半是田，一半是牙印。田里的人不敢往牙印那边看。');
        } else {
          lines.push('洞底什么都没有。你说不清是没来得及放，还是本来就该空着。');
        }
        return lines.concat([
          '整层洞天抖了一下。第一块砖裂了。不是坏，是破。破境的名字刻在裂口边：染天。字很浅，得凑近看。你把手收回来，指尖沾着第二层的东西，黏，热，饿，还带一点香。'
        ]);
      },
      choices: [
        { label: '往下', desc: '千界境在下面。',
          act: function(){
            log('break', '你撕开洞天。第二层的风灌上来，带着道基的味道。');
            Stage.toast('<b>第五阶段 · 万噬境</b>', 'sys', 3200);
            UI.dirty.add('all');
          } }
      ]
    }

  });

  Object.assign(d.cutscenes, {
    '3': { dark: [
      { t:'帷幕碎成两半。\n往两边退，退成一块桌布。', fx:'rift3' },
      { t:'桌上摆着位面。\n一层压一层。', fx:'starsMany' },
      { t:'你的手搭上桌沿。', fx:'shake' },
      { t:'桌腿底下压着骨头。', fx:'orbs' },
      { t:'第三阶段 · 诸天舞台', stage:true }
    ] },
    '4': { dark: [
      { t:'你的胃里开出一层天。', fx:'stars' },
      { t:'天底下有地。地上有田。' },
      { t:'田里有人弯腰。', fx:'orbs' },
      { t:'他们种的，是自己。' },
      { t:'第四阶段 · 啖界境', stage:true }
    ] }
  });
})();

/* v13.1 · 暗线番外：诸天势力、旧档与洪荒来客 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['dark'] = R['dark'] || { events:{}, cutscenes:{}, endings:{} };
  function planes(){ return (S.stats && S.stats.w3Planes) || 0; }
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function darkLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'dark'; }

  Object.assign(d.events, {

    s3_fa_dark: {
      title: '旧档·肆拾柒号',
      when: function(){
        return darkLine() && stageOf() === 3 && planes() >= 3 && !seen('s3_fa_dark');
      },
      get text(){
        return [
          '老鸦从一片被吃空的牧场里拖回一只铜箱。箱子没有锁，箱底长了八条小腿，走起来一颠一颠。',
          '箱盖掀开，里面坐着一个干瘦老头，自称守藏史。他说他替历代噬界者看了几万年仓库，谁死了，留下的账都归他。',
          '他翻出一册旧档，纸边卷成筒。档上画着三十七个方框，每个方框里睡着一团黑。',
          '「这是牧场。」他说，「三十七个。你们想吃哪个，得先看看自己那个格子还剩几斤。」',
          '他把手指点到最下面一格。格子边写着编号：肆拾柒。',
          '「这是你。」',
          '老鸦在旁边咽了口唾沫，没敢看你。'
        ];
      },
      choices: [
        { label: '认下编号', desc: '认了，才知道自己排在哪。', act: function(){
          Stage.flag('s4_dark_pen','know');
          Stage.grant(1);
          log('event','你把那页旧档收下。守藏史合上箱子，说：认了就好，认了才睡得着。');
          UI.dirty.add('all');
        } },
        { label: '把档烧了', desc: '不认这三十七格里的任何一格。', act: function(){
          Stage.flag('s4_dark_pen','burn');
          Stage.grant(0.6);
          log('event','你烧了那一页。火很旺，纸上三十七个方框一起亮了一下，像三十七张嘴同时张了张。');
          UI.dirty.add('all');
        } }
      ]
    },

    s3_fb_dark: {
      title: '照夜盟的灯',
      when: function(){
        return darkLine() && stageOf() === 3 && planes() >= 5 && !seen('s3_fb_dark');
      },
      get text(){
        return [
          '又一个位面没长兵，长灯。',
          '城头、山口、河湾，全是灯。灯下站人，人不拿刀，拿火。',
          '带头的白眉老头自称陆沉舟。他站在灯山最高处，看见老鸦的船，先低头行了个礼。',
          '「我师父也是吃位面的。」他说，「后来他被更大的嘴吃了。我给他点灯，也给所有吃位面的点灯，看谁先回头认人。」',
          '老鸦问他要什么。他说不要什么，只要一句话：吃了这么多年，还认不认得人的脸。',
          '灯山后面站着一片残修，每人肩上一盏灯。灯油是他们的寿元，烧一夜，老一分。'
        ];
      },
      choices: [
        { label: '留灯', desc: '让灯照着，看看自己吃的是什么。', act: function(){
          Stage.flag('s3_dark_lamp','keep');
          Stage.grant(0.8);
          log('event','你没有吹灯。灯山亮了一夜。第二天，灯下的人少了一半，剩下的把灯挪得更近。');
          UI.dirty.add('all');
        } },
        { label: '吹灯', desc: '把火河一起吃了。', act: function(){
          Stage.flag('s3_dark_lamp','blow');
          Stage.grant(1.4);
          log('war','你一口气吹过去。三千盏灯同时灭。灯火入腹，烫了一下，很快凉了。');
          var d2=facState('dao'); d2.att=Math.max(0,d2.att-10);
          log('event','灯灭的那一瞬，诸天的秤杆动了一下。有人把这一笔记进了账，记在“扰序”那一栏。');
          UI.dirty.add('all');
        } }
      ]
    },

    s3_fc_dark: {
      title: '万界同盟',
      when: function(){
        return darkLine() && stageOf() === 3 && planes() >= 6 && !seen('s3_fc_dark');
      },
      get text(){
        return [
          '又一个位面吃到一半，诸天的另一边亮了。',
          '不是一颗星亮，是一排。一排排舰，舰首磨成镜面，镜面朝着你们。',
          '四方联合政府签了协约。旗是新的，字是旧的：共享，共建，共讨。',
          '他们没有先动手。他们派了一个探子，站在你们吃剩的世界壁上，看你们吃。',
          '你当着他的面，把一个中千世界连根卷起来。血从世界壁上往下淌，淌成一条河。河上漂着舰。',
          '探子没有跑。他记完最后一笔才转身。走前他说：同盟开会要些日子，你们还能再吃几个。',
          '老鸦在报告末尾写：他们不像要赢，像要记账。'
        ];
      },
      choices: [
        { label: '撕旗', desc: '把同盟的旗扯下来，挂在自己桌上。', act: function(){
          Stage.flag('s3_dark_league','tear');
          Stage.grant(1.2);
          log('war','你伸手过界，把同盟的旗连旗杆一起拔了。旗面落地前，已经被血浸透。');
          var a=facState('alliance'); a.att=Math.max(0,a.att-15);
          log('event','同盟的会议提前散了。散会之后，他们把那面旗的残片分给了每一个联合政府。');
          UI.dirty.add('all');
        } },
        { label: '留一个活口', desc: '让他回去说：桌子还在。', act: function(){
          Stage.flag('s3_dark_league','spare');
          Stage.grant(0.9);
          log('event','你放走了探子。他走得很快，没回头。老鸦说，他回去以后，同盟会多开三天会。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_fa_dark: {
      title: '祖巫敲门',
      when: function(){
        return darkLine() && stageOf() === 4 && dev(0) >= BAL('stage.v13.s4.m1') && !seen('s4_fa_dark');
      },
      get text(){
        return [
          '洞天刚铺到第三层，门被敲了。',
          '敲门的不是人，是一条胳膊。胳膊比位面还粗，青色的筋在皮下走，走得像河。',
          '十二祖巫之一。他不报名，只说一句：盘古的血，不能拿来喂桌子。',
          '他一拳砸下来，洞天的边塌了一角。掉下去的田连人一起掉，掉进黑里，没有回声。',
          '老鸦把军团压上去。祖巫不躲，任魔须扎进身上，血喷出来，浇得半层洞天发红。',
          '他笑，说这点血不算什么，他生来就是血做的。'
        ];
      },
      choices: [
        { label: '迎战', desc: '把他的血也收进粮道。', act: function(){
          Stage.flag('s4_dark_zu','fight');
          Stage.grant(1.5);
          log('war','你跟他换了一夜的命。天亮时他退了三步，脚下全是自己的血。血渗进洞天，田长得比哪一年都好。');
          var h=facState('honghuang'); h.att=Math.max(0,h.att-15);
          log('event','祖巫走时留下一句话：盘古的血，你喝了一口，就得记住这个味。洪荒那边，从此多了一个记你账的人。');
          UI.dirty.add('all');
        } },
        { label: '请他喝酒', desc: '先问一句：盘古的血，想换什么。', act: function(){
          Stage.flag('s4_dark_zu','wine');
          Stage.grant(1);
          log('event','你摆了一桌酒。祖巫喝到第三坛才开口：换你一句实话，吃到最后，你认不认得自己。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_fb_dark: {
      title: '混沌猎场的悬赏',
      when: function(){
        return darkLine() && stageOf() === 4 && dev(0) >= BAL('stage.v13.s4.m2') && !seen('s4_fb_dark');
      },
      get text(){
        return [
          '混沌猎场贴出新的悬赏令。通缉的是你。',
          '画像画得很像，像一个饿。赏格鸿蒙十粒，活捉双倍。下面加了一行小字：它肚子里至少囤着三个纪元。',
          '第一批猎队来得很快。带头的背七把剑，自称七剑山庄。他说他师弟许多年前死在你这种嘴里，这回要讨回去。',
          '老鸦问要不要打。你说先看看价。',
          '价还在涨。每吃一个位面，告示就换一张，纸越换越硬。'
        ];
      },
      choices: [
        { label: '反杀猎队', desc: '把赏金猎人变成赏金。', act: function(){
          Stage.flag('s4_dark_bounty','kill');
          Stage.grant(1.3);
          log('war','你把猎队吃了个干净。七把剑落在桌上，你留了一把，插在账本旁边。');
          var g=facState('guild'); g.att=Math.max(0,g.att-10);
          log('event','悬赏没有撤，价又涨了一格。猎场把你的名字挪到了最上面，旁边画了一颗星。');
          UI.dirty.add('all');
        } },
        { label: '买通画师', desc: '把画像改成慈眉善目。', act: function(){
          Stage.flag('s4_dark_bounty','paint');
          Stage.grant(0.7);
          log('event','新告示贴出来，画上的你手捧莲花，眉眼和善。猎人们对着画像站了好几天，谁也没认出来。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_fc_dark: {
      title: '天道的第一张罚单',
      when: function(){
        return darkLine() && stageOf() === 4 && dev(0) >= BAL('stage.v13.s4.m4') && !seen('s4_fc_dark');
      },
      get text(){
        return [
          '你还没走到法则境，罚单先到了。',
          '一张金色的令贴在深渊入口，字是刻的，刻得很深。',
          '「查：深渊里那张嘴，未经许可，吃掉了不该吃的东西。判：吐出来，再赔。」',
          '落款只有两个字：天道。',
          '老鸦把令揭下来，纸很沉。他说这不是兵，这是衙门。衙门比兵难缠。',
          '令的背面还有一行小字：如不服，可上诉。上诉期不长。'
        ];
      },
      choices: [
        { label: '交罚金', desc: '破财消灾，但它还会再来。', act: function(){
          Stage.flag('s4_dark_tiandao','pay');
          Stage.grant(0.5);
          log('event','你按它开的数交了钱。天道收了钱，揭了令，临走还留了一张纸条。纸条上盖着秤星的印。');
          UI.dirty.add('all');
        } },
        { label: '上诉', desc: '找天道的上级，按它的规矩顶回去。', act: function(){
          Stage.flag('s4_dark_tiandao','appeal');
          Stage.grant(1);
          log('event','你把那份异议递了上去。回话来得很快，说前头办错了，令收回。末尾添了一句：下回别再这样。');
          UI.dirty.add('all');
        } },
        { label: '撕令', desc: '把衙门也当成一顿饭。', act: function(){
          Stage.flag('s4_dark_tiandao','tear');
          Stage.grant(1.4);
          log('war','你把那张令撕了。金粉落在魔须上，天道那边把你的名字挪进了一栏，栏边画着刀。');
          UI.dirty.add('all');
        } }
      ]
    }

  });
})();

/* v13.1 · 暗线第五阶段番外：妖庭与旧朝 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['dark'] = R['dark'] || { events:{}, cutscenes:{}, endings:{} };
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function darkLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'dark'; }

  Object.assign(d.events, {
    s5_fa_dark: {
      title: '妖庭的税',
      when: function(){
        return darkLine() && stageOf() === 5 && dev(1) >= BAL('stage.v13.s5.m1') && !seen('s5_fa_dark');
      },
      get text(){
        return [
          '第五层还没铺满，门口来了一队穿旧朝服的妖。',
          '领头的是个没有影子的男人，自称太一旧部。他说妖族天庭还在，只是搬了家。',
          '「诸天有主，主得纳税。」他递上一卷旧账，「妖庭税，按吃掉的位面算。不交也行，同盟那边正缺一个带路的。」',
          '老鸦算了算，这税不重。重的是交税这个动作。交了一次，就等于认了还有比你大的。',
          '那队妖站在门外，站得笔直，像等一个早已定好的答复。'
        ];
      },
      choices: [
        { label: '交税', desc: '花钱买个名分，先稳住旧朝。', act: function(){
          Stage.flag('s5_dark_yao','pay');
          Stage.grant(0.9);
          log('event','你交了税。妖庭的账上多了一笔，你的名字被写进旧朝的册子，写在很后面。');
          UI.dirty.add('all');
        } },
        { label: '吃使者', desc: '税不交，连收税的也一起收。', act: function(){
          Stage.flag('s5_dark_yao','eat');
          Stage.grant(1.5);
          log('war','你把那队妖吃了个干净。旧朝的册子落在地上，翻开的那页写着：欠税者，诸天共讨。');
          UI.dirty.add('all');
        } },
        { label: '反收税', desc: '妖庭还活着，就该给你交租。', act: function(){
          Stage.flag('s5_dark_yao','tax');
          Stage.grant(1.2);
          log('event','你把旧账推了回去，另开一册。妖庭的使者看了很久，最后在下面按了印。');
          UI.dirty.add('all');
        } }
      ]
    }
  });
})();

/* v13.1 · 暗线 s5-s6 势力站队分叉 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['dark'] = R['dark'] || { events:{}, cutscenes:{}, endings:{} };
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function darkLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'dark'; }

  Object.assign(d.events, {

    s5_fb_dark: {
      title: '四方落座',
      when: function(){
        return darkLine() && stageOf() === 5 && dev(1) >= BAL('stage.v13.s5.m2') && !seen('s5_fb_dark');
      },
      get text(){
        var a = facState('alliance').att;
        var y = facState('yaoting').att;
        var lines = [
          '第五层吃到一半，桌上多了三把椅子。',
          '第一把坐着万界同盟的代表，袖口磨白，手里攥着一份停战书。第二把坐着妖庭旧部，穿旧朝服，脚不沾地。第三把空着，椅背上搭一件外套，袖口绣秤。',
          '「坐哪边，」同盟的代表说，「您给一句。给了，我们好回去写战报。」',
          '妖庭的人不催。他把一枚旧印放在桌角，印面朝上，刻着四个字：诸天有主。',
          '老鸦在你身后小声说，三边都不像好东西。'
        ];
        if(a < 0){
          lines.push('同盟的代表换了口风。停战书底下压着一张纸，纸上画着白鹭洲那座城，连城墙的缺口都描了出来。');
        }
        if(y < 0){
          lines.push('妖庭没带旧印，带了一队收税的车。车辕上挂着你，画像画得比真人胖，旁边标了价。');
        }
        lines.push('你把椅子拉开。坐哪边，以后诸天就按哪边的规矩记你。');
        return lines;
      },
      choices: [
        { label: '坐同盟', desc: '跟怕你的人签一份停战书。',
          when: function(){ return facState('alliance').att >= 0; },
          act: function(){
          Stage.flag('s5_dark_camp','league');
          Stage.grant(0.9);
          log('event','你在同盟那把椅子上坐下。代表把停战书推过来，手在抖。纸上第一条写着：互不吞噬。');
          var a=facState('alliance'); a.att=Math.min(200,a.att+25);
          var d2=facState('dao'); d2.att=Math.min(200,d2.att+5);
          var y=facState('yaoting'); y.att=Math.max(0,y.att-10);
          UI.dirty.add('all');
        } },
        { label: '坐同盟，先还债', desc: '债不清，椅子坐不稳。',
          when: function(){ return facState('alliance').att < 0; },
          act: function(){
          Stage.flag('s5_dark_camp','league');
          Stage.grant(0.3);
          log('event','你把那张纸接过来，先按了印。同盟的代表收起纸，才把停战书推过来。纸上第一条还是那句：互不吞噬。');
          var a=facState('alliance'); a.att=Math.min(200,a.att+15);
          var d2=facState('dao'); d2.att=Math.min(200,d2.att+5);
          var y=facState('yaoting'); y.att=Math.max(0,y.att-10);
          UI.dirty.add('all');
        } },
        { label: '坐妖庭', desc: '认旧朝的名分，按旧规矩吃。', act: function(){
          Stage.flag('s5_dark_camp','court');
          Stage.grant(1.1);
          log('event','你在妖庭那把椅子上坐下。旧印被推到你手边，印面朝下，压住了停战书的一角。');
          var y=facState('yaoting'); y.att=Math.min(200,y.att+30);
          var h=facState('honghuang'); h.att=Math.max(0,h.att-20);
          var a=facState('alliance'); a.att=Math.max(0,a.att-15);
          UI.dirty.add('all');
        } },
        { label: '三把都吃', desc: '不结盟。椅子也是肉。', act: function(){
          Stage.flag('s5_dark_camp','alone');
          Stage.grant(1.4);
          log('war','你把三把椅子连人一起卷了进去。桌子空出来一大块，正好够你一个人坐。');
          var a=facState('alliance'); a.att=Math.max(0,a.att-20);
          var y=facState('yaoting'); y.att=Math.max(0,y.att-20);
          var h=facState('honghuang'); h.att=Math.max(0,h.att-10);
          UI.dirty.add('all');
        } }
      ]
    },

    s6_fa_dark: {
      title: '牧场账',
      when: function(){
        return darkLine() && stageOf() === 6 && dev(2) >= BAL('stage.v13.s6.m2') && !seen('s6_fa_dark');
      },
      get text(){
        var g = facState('guild').att;
        var lines = [
          '法则境刚立起来，守藏史的铜箱又自己走进来。',
          '这一次他没带旧档，带了一张新纸。纸上画着三十七格，每一格旁边都多了一栏：出栏日。',
          '「日子快到了。」他说，「你们这一格，长得最好。」',
          '他把笔递过来。笔尖朝着两个方向：一个写你的名字，一个写收购人的名字。',
          '老鸦问，收购人是谁。守藏史说，写谁，谁就是。'
        ];
        if(g < 0){
          lines.push('他把纸翻过来。背面是一张欠条，利息写了三行，最后一行写着：本息同吃。');
        }
        lines.push('你把笔接过来。纸很薄，笔很沉。');
        return lines;
      },
      choices: [
        { label: '掀栏', desc: '写自己的名，把三十七格全拆了。', act: function(){
          Stage.flag('s6_dark_creed','pen');
          Stage.grant(1.3);
          log('war','你在收购人那一栏写了自己的名字。守藏史看了很久，说：这一栏，空了很多年，没人敢落笔。');
          UI.dirty.add('all');
        } },
        { label: '收下牧场', desc: '写自己的名，连牧场一起收。', act: function(){
          Stage.flag('s6_dark_creed','own');
          var g = facState('guild').att;
          Stage.grant(g < 0 ? 0.7 : 1.2);
          if(g < 0){
            log('event','你在出栏日那一栏画了个叉。守藏史没走，把欠条摊在叉上：牧场归你，债也归你。');
          }else{
            log('event','你在出栏日那一栏画了个叉。守藏史合上纸，说：牧场归你了，栏里的东西也归你。');
          }
          UI.dirty.add('all');
        } },
        { label: '装作没看见', desc: '把笔放下，继续长肉。', act: function(){
          Stage.flag('s6_dark_creed','grow');
          Stage.grant(1.5);
          log('event','你把笔放回桌上，没有写。守藏史收起纸，临走前说：长得最肥的，往往最后才知道自己是哪一盘菜。');
          UI.dirty.add('all');
        } }
      ]
    }

  });
})();

/* v13.1 · 暗线续：诸天联军与旧账 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['dark'] = R['dark'] || { events:{}, cutscenes:{}, endings:{} };
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function darkLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'dark'; }

  Object.assign(d.events, {

    s5_fc_dark: {
      title: '诸天联军',
      when: function(){
        return darkLine() && stageOf() === 5 && dev(1) >= BAL('stage.v13.s5.m3') && !seen('s5_fc_dark');
      },
      get text(){
        return [
          '三家的旗第一次挂到同一根杆上。',
          '万界同盟出舰，妖庭出妖，洪荒出人。星海帝国的铁舰排在最外圈，炮口朝里。',
          '他们不再派探子。他们把整片星域围成一口锅，锅底烧着法则潮汐。',
          '联军先喊话。喊话的人嗓子是哑的：把吃进去的吐出来，吐一半，留你一半。',
          '老鸦看了眼锅底的潮汐，说这锅烧的是别人的纪元，烧得起。',
          '洞天的边开始发烫。田里的东西往上爬，爬到一半被烫回去。'
        ];
      },
      choices: [
        { label: '迎战', desc: '锅烧得起，你也吃得下。', act: function(){
          Stage.flag('s5_dark_war','fight');
          Stage.grant(1.6);
          var a=facState('alliance'); a.att=Math.max(0,a.att-30);
          var h=facState('honghuang'); h.att=Math.max(0,h.att-20);
          log('war','你把锅掀了。血从洞天边往下淌，淌成一条河。河上漂着三家的旗，旗面全朝下。');
          UI.dirty.add('all');
        } },
        { label: '分而治之', desc: '买通一家，让联军自己散。', act: function(){
          Stage.flag('s5_dark_war','split');
          Stage.grant(1);
          var y=facState('yaoting'); y.att=Math.min(200,y.att+20);
          var a=facState('alliance'); a.att=Math.max(0,a.att-10);
          log('event','你给妖庭递了一句话，又给同盟递了一句话。三天后，联军还在，锅底的火灭了。');
          UI.dirty.add('all');
        } },
        { label: '退入洞天', desc: '把门关上，让他们在门外烧。', act: function(){
          Stage.flag('s5_dark_war','hide');
          Stage.grant(0.6);
          log('event','你把洞天收拢。联军在门外烧了七天，烧掉三颗无主的星，走了。');
          UI.dirty.add('all');
        } }
      ]
    },

    s6_fb_dark: {
      title: '旧账·气运金龙',
      when: function(){
        return darkLine() && stageOf() === 6 && dev(2) >= BAL('stage.v13.s6.m3') && !seen('s6_fb_dark');
      },
      get text(){
        return [
          '守藏史又来了一趟，带了一条龙。',
          '那龙只有筷子长，盘在他掌心里，鳞是金的，眼睛闭着。',
          '「万界同盟的国运。」他说，「它把整族的运气都长在身上。同盟养了它许多年，现在押给我了。」',
          '他把龙往前一递：「抵你欠的那笔旧账。收了，同盟从此没运气可借。」',
          '龙睁开一只眼，看了你一下，又闭上。',
          '老鸦小声说，这种东西吞下去，会替它背因果。'
        ];
      },
      choices: [
        { label: '吞龙', desc: '连运气一起吃。', act: function(){
          Stage.flag('s6_dark_dragon','eat');
          Stage.grant(1.5);
          var a=facState('alliance'); a.att=Math.max(0,a.att-30);
          log('war','你把龙吞了。同盟那边，当天有三颗星自己灭了灯。');
          UI.dirty.add('all');
        } },
        { label: '记账', desc: '不吞。把龙记成同盟欠你的。', act: function(){
          Stage.flag('s6_dark_dragon','ledger');
          Stage.grant(1.1);
          log('event','你把龙收进账本夹层，记了一笔。守藏史点头，说这样利息更长久。');
          UI.dirty.add('all');
        } },
        { label: '还他', desc: '把龙退回商会，换一个人情。', act: function(){
          Stage.flag('s6_dark_dragon','return');
          Stage.grant(0.9);
          var g=facState('guild'); g.att=Math.min(200,g.att+15);
          log('event','你把龙推回去。守藏史收了，说：肯把东西推回来的，才配谈人情。');
          UI.dirty.add('all');
        } }
      ]
    }

  });
})();

/* v13.1 · 暗线洪荒正面戏：三清的账与紫霄宫的位子 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['dark'] = R['dark'] || { events:{}, cutscenes:{}, endings:{} };
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function darkLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'dark'; }

  Object.assign(d.events, {

    s6_fc_dark: {
      title: '三清的账',
      when: function(){
        return darkLine() && stageOf() === 6 && dev(2) >= BAL('stage.v13.s6.m4') && !seen('s6_fc_dark');
      },
      get text(){
        return [
          '三清来的时候，没有带兵，带了三本账。',
          '太清坐左边，玉清坐中间，上清坐右边。三本账摊开，一本写你吃了多少，一本写你坏了多少法则，一本空白。',
          '「第三本，」太清说，「写你打算怎么还。」',
          '上清不看你，只看你的牙，说这牙不合规矩。玉清把笔推过来，笔杆上刻着两个字：自首。',
          '老鸦在后面点了点，说就这么三张脸，不是千军万马。',
          '「三张脸够了。」太清说，「我们是来记账的，不是来打的。」'
        ];
      },
      choices: [
        { label: '在第三本上写数', desc: '写明还多少，落笔就作数。', act: function(){
          Stage.flag('s6_dark_three','pay');
          Stage.grant(1);
          var d2=facState('dao'); d2.att=Math.min(200,d2.att+25);
          log('event','你在第三本上写了一行数。太清看了一眼，点头，把三本账一起收了。');
          UI.dirty.add('all');
        } },
        { label: '把三本账吃了', desc: '账也是纸，纸也是粮。', act: function(){
          Stage.flag('s6_dark_three','eat');
          Stage.grant(1.6);
          var d2=facState('dao'); d2.att=Math.max(0,d2.att-30);
          var h=facState('honghuang'); h.att=Math.max(0,h.att-20);
          log('war','你把三本账连桌一起吃了。三清没动，只是各自退了一步，退完就不见了。');
          UI.dirty.add('all');
        } },
        { label: '请他们先吃', desc: '把第三本递给上清，看他怎么填。', act: function(){
          Stage.flag('s6_dark_three','invite');
          Stage.grant(1.1);
          var h=facState('honghuang'); h.att=Math.min(200,h.att+15);
          log('event','你把空账推给上清。上清盯着看了很久，最后写下一个字：等。');
          UI.dirty.add('all');
        } }
      ]
    },

    s7_fc_dark: {
      title: '紫霄宫最后一课',
      when: function(){
        return darkLine() && stageOf() === 7 && dev(3) >= BAL('stage.v13.s7.m2') && !seen('s7_fc_dark');
      },
      get text(){
        return [
          '紫霄宫的门开在虚空海最上面。门里只有一张蒲团，一个童子。',
          '童子说，鸿钧给你留了个位子。坐上去，诸天就认你是天道的一部分。',
          '「坐上去，就不能再吃了。」他说，「天道不吃天道。」',
          '蒲团很旧，边上磨出一个人形。像有人坐过很久，又走了。',
          '老鸦问，上一个坐的人呢。童子说，上一个坐的人，就是现在这张桌子。'
        ];
      },
      choices: [
        { label: '坐上去', desc: '不再吃，换一个名分。', act: function(){
          Stage.flag('s7_dark_ziwei','sit');
          Stage.grant(1.2);
          var d2=facState('dao'); d2.att=Math.min(200,d2.att+40);
          log('event','你在蒲团上坐下。坐下去的一瞬，胃里那层天安静了，安静得像别人的。');
          UI.dirty.add('all');
        } },
        { label: '不坐', desc: '位子留着，饭照吃。', act: function(){
          Stage.flag('s7_dark_ziwei','no');
          Stage.grant(1);
          log('event','你没有坐。童子也不劝，只把蒲团往里挪了挪，像给下一个人腾地方。');
          UI.dirty.add('all');
        } },
        { label: '把蒲团吃了', desc: '紫霄宫的位子，也是肉。', act: function(){
          Stage.flag('s7_dark_ziwei','eat');
          Stage.grant(1.7);
          var d2=facState('dao'); d2.att=Math.max(0,d2.att-40);
          log('war','你把蒲团吃了。紫霄宫的门晃了一下，童子站在原地，薄成一张纸。');
          UI.dirty.add('all');
        } }
      ]
    }

  });
})();



/* ---------- dark · b_s5_s6.js ---------- */
/* 噬界者·诸天纪 v13 · 黑暗线 · 第五、第六阶段 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['dark'] = R['dark'] || { events:{}, cutscenes:{}, endings:{} };
  var E = d.events;

  function flags(){ return S.flags || {}; }
  function devoured(i){ return (S.devoured && S.devoured[i]) || 0; }

  Object.assign(E, {

    /* ============ 第五阶段 · 千界境 ============ */

    s5_enter_dark: {
      title: '千界',
      when: function(){ return false; },
      get text(){
        var field = flags().s4_dark_field;
        var lines = [
          '古书把这一层写作千界境。你们叫它万噬境。三个字落进胃里，第一层洞天正好填满，填得严丝合缝，连一点风都挤不进去。',
          '一个胃不够用。你长出很多个入口，每个入口后面挂着一个位面，像一串晾在绳上的果子。',
          '好几张嘴在同一个时辰里嚼。有甜有腥，有苦得发涩的。嚼到一半，有一张嘴咬到了自己的舌头。',
          '门牌换了。诸天轮回总司，字是新刻的，比旧的那块硬。钉眼是新的，木屑还挂在钉头上。',
          '钉子也比旧的多。这一回它不打算再搬。搬家搬多了，门牌上的字会磨平。',
          '立法台亮了，台上空着，等一条法。谁写，谁先站上去。台面有一道缝，缝里塞着旧纸。',
          '四方各坐一边：一边卖货，一边管秩序，一边点灯，还有一方只敲钟。敲钟的那方一直没说话。',
          '你坐中间。中间没人，椅子倒是一直擦得很干净。干净得像刚给谁送走。'
        ];
        if(field === 'farm'){
          lines.push('粮道养得稳。每层有存粮，账上没见过红字。这一回你醒来，不是饿醒的。四周没有动静，你反倒不习惯。');
        } else if(field === 'clean'){
          lines.push('粮道空得快。入口多，田少，上一季撑不到下一季。你开始吃邻层的剩饭，剩饭要排很久的队。');
        } else if(field === 'mix'){
          lines.push('一半田一半嘴。田里的人替你省牙口，田外的人替你练牙口。两边都觉得自己占便宜。');
        } else {
          lines.push('粮道没铺满，入口先长出来。入口比田多，不是好事。进来得多，出去得少。');
        }
        return lines.concat([
          '录事来报：仓里不够了。他头埋得很低，手里的账本翻开着，最后几页是空的。',
          '「买。」「万藏楼的价涨了。」「那就抢。」录事没动，像等你把话咽回去。他的喉结动了一下。',
          '「抢了，以后没人卖了。」你看他一眼。这一眼里没有火，只有账。他低头：「属下多嘴。」',
          '他退进阴影。你翻开棋局边角，看见一个新名字，旁边画一盏灯：照夜盟。灯画得很小，火苗却画得很仔细。',
          '你把那一页折起来，塞进袖子。袖子很旧，线头开了，磨得手腕发痒。'
        ]);
      },
      choices: [
        { label: '先买', desc: '付钱。盘子还在，价是别人的。 · 解锁「势力」',
          act: function(){
            Stage.flag('s5_dark_supply', 'buy');
            Stage.open('fac');
            Stage.panel('fac');
            Stage.grant(0.4);
            log('event', '你付了钱。万藏楼的价，比从前贵了一截。');
            UI.dirty.add('all');
          } },
        { label: '先抢', desc: '省一笔。盘子砸了，以后没人开门。 · 解锁「势力」',
          act: function(){
            Stage.flag('s5_dark_supply', 'raid');
            Stage.open('fac');
            Stage.panel('fac');
            Stage.grant(0.9);
            log('war', '你抢了万藏楼几条货船。计掌柜没来，只送来一张新价目表，价没涨。');
            UI.dirty.add('all');
          } }
      ]
    },

    s5_m1_dark: {
      title: '宿主',
      when: function(){
        return stageOf() === 5 && devoured(1) >= BAL('stage.v13.s5.m1');
      },
      get text(){
        return [
          '轮回总司开张第一批货，从池子里挑。池子刚灌满，水面浮着一层没散尽的怨气，白得像油。',
          '几十万条命，大多太软，一碰就碎。剩下的才轮得到挑。挑的时候，池边站了一排捧册子的人。',
          '挑出一个读书人。他死在牢里，为一场很蠢的官司，尸首没人认，卷宗上写着「病故」。',
          '死时手里攥着半张状纸，字被血泡开一半。泡开的那些字，拼起来像一个人的名字。',
          '你给他一个系统、一套说辞、一个落点。落点是个仙朝，规矩上面压着规矩，最上面叫祖宗。',
          '几年下来，他从童生做到首辅。再往后有一年，他把系统关了，关得很平静，像关一盏不用的灯。',
          '你去看他。他站在大殿上，穿得比皇帝还稳。殿下的官跪了一片，没人敢抬头看他。',
          '「我爬到这里，是我自己爬的，还是你给的？」他问，声音不高，殿里每个人都听见了。',
          '「系统是你给的。官是我自己爬的。这道题，你别替我答。」他把烧掉的系统灰捧在手里，灰里还有一点红。'
        ];
      },
      choices: [
        { label: '吃掉他', desc: '连系统一起收回。账面最干净。',
          act: function(){
            Stage.flag('s5_dark_host', 'eat');
            Stage.grant(0.5);
            log('event', '你吃了他。他最后说了一句：多谢您这些年。');
            UI.dirty.add('all');
          } },
        { label: '抽走系统', desc: '留他一个凡人。他摔下大殿。',
          act: function(){
            Stage.flag('s5_dark_host', 'free');
            Stage.grant(0.5);
            log('event', '你抽走系统。他从大殿上跌下来，摔成一个凡人，没喊疼。');
            UI.dirty.add('all');
          } },
        { label: '放长线', desc: '让他以为自由了。等他养肥再收。',
          act: function(){
            Stage.flag('s5_dark_host', 'line');
            Stage.grant(0.5);
            log('event', '你收回手。他以为自己赢了。你记下了他的位面坐标。');
            UI.dirty.add('all');
          } }
      ]
    },

    s5_m2_dark: {
      title: '灯',
      when: function(){
        return stageOf() === 5 && devoured(1) >= BAL('stage.v13.s5.m2');
      },
      get text(){
        var e = flags().act2Ending;
        var mercy = flags().s4_dark_mercy;
        var lines = [
          '又一个位面吃到一半，来了一群不请自来的客人。没列阵，没举旗。',
          '他们提灯。灯旧，油少，虚空海的风里一盏没灭。走近了才看见，灯罩上刻满了小字。',
          '为首是个女人。她把灯举高，照你的触手，照得很慢，像在点数。数到一根分叉，她停了一下。',
          '「照夜盟。掌灯人，姜烛。」她报了名字，没伸手，也没退。',
          '「你不是来打我的。」「打不过。我来送东西，送完就走，不耽误您吃饭。」她说得很客气。',
          '她放下一本册子。册子上是你吃过的位面，一个名字一盏灯。有的灯画得亮，有的只画了灯座。',
          '「我不求您把名字还回来。只求您念一遍。念一遍，就算他们死得有名字。」她把册子往前推。'
        ];
        if(e === 'dark_spare'){
          lines.push('她翻到最后一页。页上画着一座城，城头亮着灯。「您当年没动它。我们那一族，就是从那座城里走出来的。」');
        } else if(e === 'dark_take'){
          lines.push('她翻到最后一页。页上是个空位，旁边写：被您带走的人。「里面有我的曾祖父。他在您军团里活到最后一口气。」');
        } else {
          lines.push('她翻到最后一页。页上画着一面破旗。「您走那天，我们跪在城墙下，跪了很久。后来我们爬起来，点了第一盏灯。」');
        }
        if(mercy === 'spare'){
          lines.push('她灯绳上系着一小截红布。「台上那个女人，后来点了三年灯。她点灯的时候不说话。」');
        }
        return lines;
      },
      choices: [
        { label: '吹灯', desc: '灭盟。斩草，不收灯油。',
          act: function(){
            Stage.flag('s5_dark_lamp', 'kill');
            Stage.grant(0.5);
            log('war', '你卷走了灯。虚空里暗了一下，又亮起来，亮的是别处的灯。');
            UI.dirty.add('all');
          } },
        { label: '不理', desc: '绕过去。灯自己会灭。',
          act: function(){
            Stage.flag('s5_dark_lamp', 'bypass');
            Stage.grant(0.5);
            log('event', '你从灯群里穿过去，没有停。身后有人在念名字。');
            UI.dirty.add('all');
          } },
        { label: '收编', desc: '把照夜盟收成守夜人，替你看粮仓。',
          act: function(){
            Stage.flag('s5_dark_lamp', 'use');
            Stage.grant(0.5);
            log('event', '你收下了灯。照夜盟成了你的守夜人，头一夜就抓住几个偷粮的。');
            UI.dirty.add('all');
          } }
      ]
    },

    s5_m3_dark: {
      title: '立法',
      when: function(){
        return stageOf() === 5 && devoured(1) >= BAL('stage.v13.s5.m3');
      },
      get text(){
        var supply = flags().s5_dark_supply;
        var lines = [
          '立法台立起来，你才发现它像一张桌子。桌上四个人：录事、计掌柜、一个从军团挑出的魔将、你自己。'
        ];
        if(supply === 'buy'){
          lines.push('计掌柜坐得稳。价目表折好放在袖子里，像第二本账。他坐下前，先把椅子擦了擦。');
        } else if(supply === 'raid'){
          lines.push('计掌柜坐最远那头，身后两个护卫。他脸上没有气，只有价目表。价目表的边角被他捏软了。');
        } else {
          lines.push('计掌柜坐末席。他带来的茶是凉的，没人替他续。他自己续了半杯。');
        }
        return lines.concat([
          '「第一条，」录事念，「能吃者生存。」他念得很慢，像怕念快了就成真。念完，他把法条推到桌子中间。',
          '「第二条，被吃者不得申诉。」念完，他自己先皱眉。笔在他手里转了一圈。',
          '计掌柜举手：「第二条，加个原则上。」「为什么？」「留着后门，好卖。」他笑得很和气，和气里带着算盘声。',
          '军团那个魔将一直没说话。他座位比别人矮，脚够不着地，脚尖在地上蹭出一个小坑。',
          '「你来说。」你把笔推过去。他站起又坐下，椅子刮出一声。他看了一眼计掌柜，又看了一眼你。',
          '「主上，属下也是被吃的。按这条法，属下不该坐在这里。」他说完，把两只手放在膝上，等。',
          '全场安静。计掌柜打圆场：「法嘛，可以写例外。」「例外怎么写？」「看谁买得起。」你没答。桌上那杯茶凉透了，浮着一层油皮。'
        ]);
      },
      choices: [
        { label: '只立一条', desc: '能吃者生存。不留后门。',
          act: function(){
            Stage.flag('s5_dark_law', 'pure');
            Stage.grant(1);
            log('event', '台上只刻了一条法。那个魔将没再说话。');
            UI.dirty.add('all');
          } },
        { label: '加一条上诉', desc: '被吃者可上诉。上诉费按位面算。',
          act: function(){
            Stage.flag('s5_dark_law', 'fee');
            Stage.grant(1);
            log('event', '上诉窗口开了。头一天来递状子的位面排到门外，收费的箱子换了两个。');
            UI.dirty.add('all');
          } },
        { label: '把立法权写进去', desc: '法出你口，你也在法里。',
          act: function(){
            Stage.flag('s5_dark_law', 'self');
            Stage.grant(1);
            log('event', '你把自己的名字刻在第一条下面。诸天看着，你也看着。');
            UI.dirty.add('all');
          } }
      ]
    },

    s5_m4_dark: {
      title: '欠条',
      when: function(){
        return stageOf() === 5 && devoured(1) >= BAL('stage.v13.s5.m4');
      },
      get text(){
        var bond = flags().s4_dark_bond;
        var skin = flags().s3_dark_skin;
        var lines = [
          '桌上又空出一个位面，计掌柜来了，没带货册。他空着手，袖口比往常干净。',
          '他带来一张欠条。上回入股的分成，连本带利，写在最下面。字是新的，墨还没干透。',
          '「该结了。」他身后没带人，只带一只空箱子。箱子放在桌上，桌腿沉了一下。',
          '你把欠条看了一遍。数目清清楚楚，连利息的利息都算了。算到最后，零头抹掉了，抹得很体面。',
          '「我不赖账。」他点头，把空箱子往前推了推。他的手很稳，稳得像早就练过。',
          '「那就装。装不满，我这掌柜的位子就坐不住了。」',
          '计掌柜看着空箱子，看了很久。他的手指在箱盖上敲了几下，停住。',
          '「还有一件事。」他说，「天枢院买了我半仓货。买主是谁，我不能说。您自己猜。」'
        ];
        if(bond === 'deal'){
          lines.push('他入股那天笑得很像捡了钱。现在他不笑了，他在算还能不能全身而退。');
        } else if(bond === 'fertilizer'){
          lines.push('他的人埋在你田里。欠条上的手印是他的，人已经不在了。空箱子还是那只。');
        } else if(skin === 'keep'){
          lines.push('你收的属国供了三年，供品里有一半被他转手卖了出去。他没瞒，账上写着。');
        } else {
          lines.push('空箱子放在桌上。箱底刻着一行小字：本店概不赊欠。字刻得很深。');
        }
        return lines;
      },
      choices: [
        { label: '清账', desc: '装满了给他。粮道空一截。',
          act: function(){
            Stage.flag('s5_dark_debt', 'pay');
            Stage.grant(0.3);
            log('event', '箱子装满了。计掌柜合上箱盖，鞠了一躬，走得很快。');
            UI.dirty.add('all');
          } },
        { label: '退回空箱', desc: '空箱子退回去。门关，价断。',
          act: function(){
            Stage.flag('s5_dark_debt', 'default');
            Stage.grant(1.1);
            log('war', '你把空箱子推回去。计掌柜看了很久，合上盖子，没说话。');
            UI.dirty.add('all');
          } }
      ]
    },

    s5_m5_dark: {
      title: '灯油',
      when: function(){
        return stageOf() === 5 && devoured(1) >= BAL('stage.v13.s5.m5');
      },
      get text(){
        var lamp = flags().s5_dark_lamp;
        var debt = flags().s5_dark_debt;
        var lines = [
          '又一个位面吃到一半，姜烛又来了。她一个人来，灯提在左手，右手空着。',
          '她的灯暗了一圈。灯芯短了，火苗贴着灯壁，照不亮她的脸，只照亮她的下巴。',
          '「灯油没了。照夜盟的灯，烧的是死人最后一点念想。念想烧完了，灯就是一块铁。」',
          '「你吃了这么多位面。念想有的是，就是没人收。收的时候手要轻，重了就散了。」',
          '她把一只空灯递过来。「您给一点，我们替您把名字照住。照不住名字，吃下去的东西，连渣都认不出。」',
          '「您要是不给，我也不抢。」她说，「我就在这儿站着，站到灯灭。灯灭了，名字就散了。」',
          '她把灯放在桌角，灯焰朝着你，像一只不肯闭的眼。'
        ];
        if(lamp === 'kill'){
          lines.push('她身后那片虚空还是暗的。你吹灭的灯，后来有人重新点了，点灯的换了个更小的孩子。');
        } else if(lamp === 'bypass'){
          lines.push('她记得你从灯群里穿过去，没停。她没提，只把灯举得更低。');
        } else if(lamp === 'use'){
          lines.push('照夜盟现在是你的守夜人。她替你看粮仓，看得比军团仔细，连老鼠都记在册上。');
        }
        if(debt === 'default'){
          lines.push('她补了一句：万藏楼的门关了，往后灯油只能从你这里讨。她说完，看了你一眼。');
        }
        return lines;
      },
      choices: [
        { label: '给灯油', desc: '割一份念想。粮仓少一层魂。',
          act: function(){
            Stage.flag('s5_dark_oil', 'oil');
            Stage.grant(0.6);
            log('event', '你割了一份念想倒进灯里。灯亮起来，照亮一排名字。');
            UI.dirty.add('all');
          } },
        { label: '留着灯', desc: '灯归你。照夜盟摸黑走。',
          act: function(){
            Stage.flag('s5_dark_oil', 'keep');
            Stage.grant(0.9);
            log('event', '你把灯收进袖子。姜烛站着没动，站到灯油烧完。');
            UI.dirty.add('all');
          } }
      ]
    },

    s5_clear_dark: {
      title: '道化',
      when: function(){ return false; },
      get text(){
        var law = flags().s5_dark_law;
        var lines = [
          '千界境，圆满了。你听不见自己的嚼声。嚼声太密，密成一片，像下雨。',
          '你数不清有多少张嘴。它们一起吃，嚼声叠成一场下不完的雨，雨里全是骨头渣。',
          '破境那天，你吃了第三条法则。吃完，诸天轻了一点。轻下去的那一点，是从所有位面身上刮下来的。',
          '那条法则叫：不能被吃。它立在最硬的墙上，墙上刻满名字，名字底下刻着「永不被食」。',
          '它很硬。你咬了很久，牙床被硌出一道槽，槽里全是铁腥味。血咽下去，也是铁味。',
          '最后是它先松的。松口那刻，整面墙在响。响声传出去，传了很远，传到一些还没被吃的位面。'
        ];
        if(law === 'pure'){
          lines.push('你立的法还在台上。诸天按它活，活得比从前快。快到最后，没人在乎自己哪天被吃，只在乎排在别人后面。');
        } else if(law === 'fee'){
          lines.push('上诉台前排着队。有人为了不被吃，把整个位面卖了。你收诉讼费，手都没停。');
        } else if(law === 'self'){
          lines.push('你的名字刻在第一条下面。连你自己也得按字面办事。有时你想吃一个位面，得先翻自己写的法。');
        } else {
          lines.push('立法台上空着。诸天还按老规矩活，老规矩护不住谁，连它自己都护不住。');
        }
        return lines.concat([
          '法则从地上浮起来，绕着你转。破境的名字烧在边墙上：道化。边缘发黑，像被火舔过。',
          '天枢院的战书送到时，你正吃第四条。战书只有一句：你要吃到什么时候？字是银的，刻得很深。',
          '你让录事回信：吃到没有下一口。信送出后，第一片镜点裂了，裂缝很细，细得像一根头发。'
        ]);
      },
      choices: [
        { label: '迈进', desc: '法则境在等你。',
          act: function(){
            log('break', '你迈过门槛。身后的诸天一起转身，看着你的背影。');
            Stage.toast('<b>第六阶段 · 碾法境</b>', 'sys', 3200);
            UI.dirty.add('all');
          } }
      ]
    },

    /* ============ 第六阶段 · 法则境 ============ */

    s6_enter_dark: {
      title: '法则',
      when: function(){ return false; },
      get text(){
        var law = flags().s5_dark_law;
        var lines = [
          '古书把这一层写作法则境。你们叫它碾法境。这里的风都是硬的。风刮过脸，像有人拿砂纸在你脸上磨。',
          '以前你吃位面。现在你吃位面必须遵守的东西。吃法则要慢，快了会噎。',
          '引力、因果、名字、时辰。一样一样进账，账本厚得能压塌桌子。压塌的那张桌子，是计掌柜送的。',
          '轮回总司满了，塞不进一颗魂。门口排着队，队伍从门里排到门外，排到虚空里。',
          '魂网从诸天这头铺到那头，网眼里全是人。你伸手碰网，网上的人都在忙自己的事，没人抬头。',
          '你第一次看见所有活人同时亮着。有的亮得久，有的刚亮就灭。灭的地方，网自己补上，补得没有声音。',
          '概念墙上多了一个词。墙太高，多一个词看不出来。得退到很远的地方，才看得见墙上多了一小块凸起。',
          '「饥饿」。它没有解释，也没有价，只挂在那里等你。字的颜色比别的字深，深得发黑。',
          '天枢院一天送来好几封战书。万藏楼一天来一趟消息，都是坏消息。送消息的人一天比一天瘦。'
        ];
        if(law === 'pure'){
          lines.push('诸天按你的法活得很快。你看着法条，忽然想给自己也留一条。');
        } else if(law === 'fee'){
          lines.push('上诉费收到手软。手软的时候，你也没少收一分。');
        } else if(law === 'self'){
          lines.push('你的名字在第一条上。有时候你张嘴前，得先看看自己写的那条允不允许。');
        } else {
          lines.push('台上空着。没人立法，诸天就按最老的那条活：大的吃小的。');
        }
        return lines.concat([
          '你站在概念墙下。墙上的字比你高。你踮脚，也够不到。墙根下堆着一些够不到的人留下的鞋。',
          '你伸手。'
        ]);
      },
      choices: [
        { label: '先看墙', desc: '概念墙开了。饥饿在墙上等你。 · 解锁「概念」',
          act: function(){
            Stage.flag('s6_dark_first', 'wall');
            Stage.open('concept');
            Stage.panel('concept');
            Stage.grant(0.4);
            log('event', '你把手按在概念墙上。墙是热的，像活物的皮。');
            UI.dirty.add('all');
          } },
        { label: '先打完仗', desc: '天枢院在等你。墙不会跑。 · 解锁「概念」',
          act: function(){
            Stage.flag('s6_dark_first', 'war');
            Stage.open('concept');
            Stage.panel('concept');
            Stage.grant(0.6);
            log('war', '你先接了战书。天枢院的灵舟在镜点后面排成一线，望不到头。');
            UI.dirty.add('all');
          } }
      ]
    },

    s6_m1_dark: {
      title: '饥饿',
      when: function(){
        return stageOf() === 6 && devoured(2) >= BAL('stage.v13.s6.m1');
      },
      get text(){
        var first = flags().s6_dark_first;
        var lines = [
          '第一个被吃的法则，叫「不可吞噬」。它在一个很小的位面里，位面只有一座山那么大。',
          '那个位面全靠它活着，离了它，转眼就散。山上的东西不准吃别的东西，连草都只喝露水。',
          '你吃它的时候，位面没有反抗。它不知道该怎么反抗，也没人教过。山上的草看着你，一动不动。',
          '吃完，你回到概念墙下。嘴里还留着那条法则的味，涩，像嚼了一口生柿子。',
          '「饥饿」还挂着。你看它，它也在看你。你们互相看了一会儿，谁也没先动。',
          '你伸手碰它。它没躲。墙里有个东西也伸手，指头贴着你的指头，隔着一层墙，指头是热的。',
          '它跟你一样饿。它比你饿得久，饿得不敢张嘴。张嘴就得吃，吃了就停不下来。',
          '你把它摘下来。墙身轻了一下，留下一块白印。魂网上有个点闪了闪，像一粒米。你没去接。'
        ];
        if(first === 'war'){
          lines.push('天枢院的舰队已越过第一片镜点。你把墙上的东西揣进怀里，转身去接。');
        } else if(first === 'wall'){
          lines.push('你把「饥饿」攥了一会儿。手心里有汗。你没有手汗，这一点你记得。');
        }
        return lines;
      },
      choices: [
        { label: '收下', desc: '把「饥饿」收进怀里。合道的路开了一条。',
          act: function(){
            Stage.flag('s6_dark_hunger', 'take');
            Stage.grant(0.5);
            log('event', '你把「饥饿」收进怀里。它很轻，轻得像没有。');
            UI.dirty.add('all');
          } },
        { label: '先挂着', desc: '打完仗再说。它在墙上看着你。',
          act: function(){
            Stage.flag('s6_dark_hunger', 'leave');
            Stage.grant(0.5);
            log('event', '你把「饥饿」留在墙上。它看着你走远。');
            UI.dirty.add('all');
          } }
      ]
    },

    s6_m2_dark: {
      title: '上卿',
      when: function(){
        return stageOf() === 6 && devoured(2) >= BAL('stage.v13.s6.m2');
      },
      get text(){
        var hunter = flags().s3_dark_hunter;
        var lines = [
          '天枢院亮出了底牌。底牌不止一张。镜点不是一颗硬糖，是一整条防线，磨了很多年，磨得像镜面，镜面上照得出你的牙。',
          '你撞上去，第一次尝到疼。疼得很新鲜。新鲜的东西，你很多年没尝过了。',
          '谢无咎站在镜面上。他比上次老了很多，头发白了一半，白得很整齐。',
          '「我说过，下次带够人。」他身后的人往前站了一步。那一步很齐，像练过很多遍。'
        ];
        if(hunter === 'eat'){
          lines.push('他的左袖是空的。你上次吃掉的那只手，没有长回来。袖口缝得很仔细。');
        } else if(hunter === 'take'){
          lines.push('他手里还拿着那张通缉令。纸角磨烂了，他还留着，留着做什么，他没说。');
        } else {
          lines.push('他看着你，像看一本迟早要烧掉的账。他的眼睛很干。');
        }
        return lines.concat([
          '天枢上卿来了。他从战场另一头踱过来，没人敢拦。他经过的地方，两边的人自动让开。',
          '他没穿甲。走得像在巡视自己的院子。院子是他的，诸天也是他的。他脚上的鞋很旧，鞋底磨偏了一边。',
          '「你吃完了，秩序怎么办？秩序是我编的。你一口一口啃，我一根一根补。我补不动了。」他停了一下。',
          '「所以我问你。你吃完了，谁替我看住剩下的？」他问完，把双手背到身后，等。'
        ]);
      },
      choices: [
        { label: '你来看', desc: '把秩序还给他。你只收账。',
          act: function(){
            Stage.flag('s6_dark_answer', 'order');
            log('war', '「你来看。」你说。上卿愣了很久，久到镜面上落了一层灰。');
            UI.dirty.add('all');
          } },
        { label: '我的法看', desc: '用你立的法接住诸天的秩序。',
          act: function(){
            Stage.flag('s6_dark_answer', 'law');
            log('war', '「法比人活得久。」你说。上卿低头看了看自己的手。');
            UI.dirty.add('all');
          } },
        { label: '不关我事', desc: '你不接这笔账。',
          act: function(){
            Stage.flag('s6_dark_answer', 'none');
            log('war', '「秩序是你的事。」你说。上卿闭上了眼。');
            UI.dirty.add('all');
          } }
      ]
    },

    s6_m3_dark: {
      title: '合道',
      when: function(){
        return stageOf() === 6 && devoured(2) >= BAL('stage.v13.s6.m3');
      },
      get text(){
        var hunger = flags().s6_dark_hunger;
        var lines = [
          '决战打到后来，和尚又来了。这回他走到你胃边。刀砍在他身上，像砍进雾里，雾散开又合上。',
          '「你吃完了，要留下什么？」他等了一会儿，等到你胃里的东西又翻了一遍。',
          '「你缺一个名字。」他说，「名字不要多，一个就够。多了，压不住。」',
          '「有了名字，就不是饿了。饿是没有名字的东西。」',
          '你看着他。他没有眼睛，可你知道他在看。他看的地方，是你胸口偏左一点。',
          '你想起很多年前在夹缝里睁眼，什么都不知道，只知道饿。那时你没有名字，也没有嘴。',
          '你差一点听进去。差一点，就被那句话钩住。钩子很细，细得看不见。',
          '你转身，走向概念墙。墙上三个词在发光：饥饿、秩序、门。光不一样，照在人脸上的颜色也不一样。'
        ];
        if(hunger === 'take'){
          lines.push('怀里那团东西动了一下。红字亮得更凶，亮得墙皮起了一层泡。');
        } else if(hunger === 'leave'){
          lines.push('墙上那个词还在等。你走过去，它跟着你转了半圈，墙上的灰落下一层。');
        }
        return lines;
      },
      choices: [
        { label: '合饥饿', desc: '你还是那个饿。更饿，也更纯。',
          act: function(){
            Stage.flag('s6_dark_dao', 'hunger');
            Stage.grant(1);
            log('event', '你把手按在红字上。它烫，烫得你笑了一下。');
            UI.dirty.add('all');
          } },
        { label: '合秩序', desc: '你成了诸天的规矩。人再也算不过你。',
          act: function(){
            Stage.flag('s6_dark_dao', 'order');
            Stage.grant(1);
            log('event', '你把手按在白字上。格子收拢，把你关在里面。');
            UI.dirty.add('all');
          } },
        { label: '合门', desc: '你成了回家的路。门后的东西认得你。',
          act: function(){
            Stage.flag('s6_dark_dao', 'door');
            Stage.grant(1);
            log('event', '你把手按在黑字上。手心是空的，门缝里有人笑了一声。');
            UI.dirty.add('all');
          } }
      ]
    },

    s6_m4_dark: {
      title: '镜面',
      when: function(){
        return stageOf() === 6 && devoured(2) >= BAL('stage.v13.s6.m4');
      },
      get text(){
        var hunter = flags().s3_dark_hunter;
        var lines = [
          '又一个位面，你挑中一颗镜点。硬的，圆的，没有缝。它悬在那里，像一颗不肯化的糖。',
          '你咬第一口，牙滑开。咬第二口，镜面上留下一道白。白印很浅，得侧着光才看得见。',
          '镜点里有人。隔着镜面，他们排着队，一个一个往外看。队伍排得很长，最前面的那个贴着镜面。',
          '谢无咎站在最前面。他没喊，只把手按在镜面上，跟你的牙对着。他的掌心有一道旧疤。',
          '你听见镜子里在数数。一、二、三……数到半截，停。停得很整齐，像有人挥了一下手。',
          '你退开半步。镜面上那道白，像一道还没长好的伤。伤里渗出来的东西，是冷的。',
          '镜点后面有人在敲镜面。敲得很轻，一下一下，像敲门。',
          '你没应。你把牙收回去，退到三步外。镜面上那道白收拢，合到只剩一条线。'
        ];
        if(hunter === 'eat'){
          lines.push('镜点后面挂着一只手的画像，画得很像。画下面写着两个字：代价。');
        } else if(hunter === 'take'){
          lines.push('他没挂画像。他挂的是那张通缉令，纸角已经磨烂。');
        } else {
          lines.push('镜点后面什么都没有。空的，比挂着东西还难看。');
        }
        return lines;
      },
      choices: [
        { label: '破镜', desc: '现在就咬碎它。碎一面，少一面。',
          act: function(){
            Stage.flag('s6_dark_mirror', 'break');
            Stage.grant(0.8);
            log('war', '你咬碎镜点。碎片飞出去，割伤了很多没来得及躲的人。');
            UI.dirty.add('all');
          } },
        { label: '绕开', desc: '留着它。硬东西留到最后吃。',
          act: function(){
            Stage.flag('s6_dark_mirror', 'go');
            Stage.grant(1);
            log('event', '你绕开镜点。它在你身后亮着，像一只睁着的眼。');
            UI.dirty.add('all');
          } }
      ]
    },

    s6_m5_dark: {
      title: '旧印',
      when: function(){
        return stageOf() === 6 && devoured(2) >= BAL('stage.v13.s6.m5');
      },
      get text(){
        var answer = flags().s6_dark_answer;
        var lines = [
          '桌边又空出一块地方，天枢上卿坐在那儿。他自己来的，没带兵。坐下时，椅子响了一声。',
          '「我补不动了。」他说，「剩下的，你接不接？」他说话时看着桌面，不看你。',
          '他把一枚印放在桌上。印很旧，边角磨圆。印纽上缠着一圈褪色的绳。',
          '「接了，你就得替他们看住秩序。不接，我死在这儿，诸天自己乱。乱了，吃的比现在多。」',
          '你看着那枚印。印上刻着四个字，字被摸得看不清。你伸手，指尖碰到印，印是凉的。',
          '「你算得比我清。」上卿说，「我算了半辈子，算出一个死局。你算了多少年？」',
          '你没答。他也没等。他把手从膝上拿开，指节上有一层薄茧，是握笔磨的。'
        ];
        if(answer === 'order'){
          lines.push('上回你说「你来看」。他看了你很久，久到镜面落灰。');
        } else if(answer === 'law'){
          lines.push('上回你说「法比人活得久」。他低头看自己的手，没再问。');
        } else if(answer === 'none'){
          lines.push('上回你说不关你事。他把这句话带回去，想了很久。');
        } else {
          lines.push('他没有再问第二遍。他等，等得像一块石头。');
        }
        return lines.concat([
          '上卿闭上眼，手放在膝上，很稳。他等你的回答。他等过很多人，各人等的法子不一样，他不催。'
        ]);
      },
      choices: [
        { label: '接印', desc: '收下印。诸天的秩序落在你手里。',
          act: function(){
            Stage.flag('s6_dark_reckoning', 'take');
            Stage.grant(0.6);
            log('event', '你拿起印。它比看上去沉。上卿站起来，走了，没回头。');
            UI.dirty.add('all');
          } },
        { label: '不接', desc: '让他带着印走。你只吃，不管。',
          act: function(){
            Stage.flag('s6_dark_reckoning', 'refuse');
            Stage.grant(0.9);
            log('war', '你把印推回去。上卿收好印，站起来时扶了一下桌子。');
            UI.dirty.add('all');
          } }
      ]
    },

    s6_clear_dark: {
      title: '超脱',
      when: function(){ return false; },
      get text(){
        var mirror = flags().s6_dark_mirror;
        var lines = [
          '法则境，圆满了。规矩在你胃里排队，排得很整齐，谁也不插队。',
          '你吃掉「不能被吃」最后一个字。诸天顿了一下，连风都停。停的那一瞬，很多人在抬头。',
          '然后所有法则一起往后退半步。退得很整齐，退完站定，谁也不敢先动。',
          '它们在给你让路。让得整齐，也怕。怕的东西不会跑，怕的东西只会让。',
          '破境的名字从墙上浮出来：超脱。浮出来时，墙掉了一层皮，皮落在地上，化成灰。',
          '你往上走。上面是混沌。混沌里没有光，只有门缝漏出一点白。白很薄，像一层霜。',
          '混沌没有路。你走进去，路自己铺出来。铺得很平，平得不像路，像一张摊开的纸。',
          '铺到一半，路前面出现一扇门，路自己停了。停得很突然，你差点撞上去。',
          '没有门框，没有墙。就一扇门，立在混沌中间。门缝里渗出来的东西，你看不懂。看不懂的东西才贵。'
        ];
        if(mirror === 'break'){
          lines.push('身后传来碎裂声。镜点在一片一片地掉，掉进虚空海，沉底。');
        } else if(mirror === 'go'){
          lines.push('那颗镜点还在。你绕开它的时候，它没有追。它在等别的。');
        }
        return lines;
      },
      choices: [
        { label: '继续走', desc: '混沌境在门的后面。',
          act: function(){
            log('break', '你走进混沌。门在你身后，不近不远地跟着。');
            Stage.toast('<b>第七阶段 · 归墟境</b>', 'sys', 3200);
            UI.dirty.add('all');
          } }
      ]
    }

  });

  Object.assign(d.cutscenes, {
    '5': { dark: [
      { t:'一个入口不够。', fx:'rift' },
      { t:'你开了很多个。', fx:'starsMany' },
      { t:'每个入口后面都有人在吃饭。' },
      { t:'从今天起，他们吃自己，你吃他们。', fx:'shake' },
      { t:'第五阶段 · 万噬境', stage:true }
    ] },
    '6': { dark: [
      { t:'你把一条法则从诸天里抽出来。', fx:'shake' },
      { t:'它连着所有位面的脖子。' },
      { t:'你咬断了它。', fx:'rift' },
      { t:'诸天没有塌。\n你在上面。', fx:'starsMany' },
      { t:'第六阶段 · 碾法境', stage:true }
    ] }
  });
})();


/* ---------- dark · c_s7_s8.js ---------- */
/* 噬界者·诸天纪 v13 · 黑暗线 · 第七、第八阶段与结局 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['dark'] = R['dark'] || { events:{}, cutscenes:{}, endings:{} };
  var E = d.events;

  function flags(){ return S.flags || {}; }
  function devoured(i){ return (S.devoured && S.devoured[i]) || 0; }
  function trials(){
    return (S.endgame && S.endgame.trials) || [];
  }
  function lawCount(){
    var n = 0, k;
    var L = S.laws || {};
    for(k in L){ if(L[k] > 0) n++; }
    return n;
  }
  function conceptCount(){
    var n = 0, k;
    var C = S.concepts || {};
    for(k in C){ if(C[k] && C[k].done) n++; }
    return n;
  }
  function generalCount(){
    var n = 0, k;
    var G = S.generals || {};
    for(k in G){ n++; }
    return n;
  }
  function legionCount(){ return (S.legion && S.legion.count) || 0; }
  function storyDone(id){ return !!(S.story && S.story[id]); }

  Object.assign(E, {

    /* ============ 第七阶段 · 混沌境 ============ */

    s7_enter_dark: {
      title: '混沌',
      when: function(){ return false; },
      get text(){
        var dao = flags().s6_dark_dao;
        var lines = [
          '古书把这一层写作混沌境。你们叫它归墟境。这一层比诸天老，比法则硬，也比虚空海少动静。站在这儿，能听见自己胃里的响。',
          '这里是诸天没定下来时留下的那一层。进来的人，很少走出去。走出去的，也很少还是原来的样子。',
          '你分不清上下。一进来，身子就往一个方向歪，站都站不直，只能侧着走。',
          '门的方向。',
          '潜意识开了。它不睡，也不吃，只干活，干得比谁都干净。干净到你看不出它动过手。',
          '它替你吃，替你买，替你算。你终于不用张嘴。嘴还在，只是用不上了。',
          '内阁搭起来。首席坐着录事，他把诸天分成几块，分得很匀。匀到每一块都觉得自己吃了亏。',
          '一根线从你胸口连到门上，线的这头还热着。热的地方，皮是红的。',
          '门在你胸腔里浮出一个形状。边上的刻度在倒数，你看不懂，只知道数在往下走。'
        ];
        if(dao === 'hunger'){
          lines.push('门缝亮了一下。它闻到你身上的味，跟你闻位面时一个样。');
        } else if(dao === 'order'){
          lines.push('门在你眼里换了个样子。它不是门，是一个入口登记处。');
        } else if(dao === 'door'){
          lines.push('你认得它。像一个走远的人，认出自己家的门，连门框上的划痕都认得。');
        } else {
          lines.push('门在你胸口烫了一下。它在催。');
        }
        return lines.concat([
          '潜意识在背后小声问：今天吃几个？它问得很轻，像怕吵着你。',
          '「先不吃了。」这句话说出来，你自己愣了一下。它没有愣住的功能，可它愣完把自己重启了一遍。',
          '你走上前。门没动。「回来。」门后那个声音说。很轻，像怕吓着谁。「这里没有饥饿。」',
          '你没答。你把手贴在门上，门把手的凉一直凉到骨头里。'
        ]);
      },
      choices: [
        { label: '伸手', desc: '碰到门。门记住你，你也记住门。 · 解锁「潜意识」',
          act: function(){
            Stage.flag('s7_dark_touch', true);
            Stage.flag('doorMarkSeen', true);
            Stage.open('sub');
            Stage.panel('sub');
            Stage.grant(0.4);
            log('event', '你碰到门。门上没有温度，你手上也没有。');
            UI.dirty.add('all');
          } }
      ]
    },

    s7_m1_dark: {
      title: '闲',
      when: function(){
        return stageOf() === 7 && devoured(3) >= BAL('stage.v13.s7.m1');
      },
      get text(){
        var scribe = flags().s4_dark_scribe;
        var lines = [
          '你什么都不用做。潜意识醒着，诸天在转，转得比你亲手转的时候还稳。',
          '它替你决定哪个位面先吃，哪个留种，哪个太硬先绕开。它做决定很快，快到不需要理由。',
          '内阁每天送一张单子。字越来越小，事越来越细，细到某条粮道少了几车，某口井的水发苦。',
          '你看了一上午，签一个字。然后发现，你没有别的事。笔搁在桌上，墨在笔尖上干住了。',
          '你走到粮道尽头坐下。田里的东西熟了一茬又一茬，没人叫你。风把稻穗吹向同一个方向。',
          '昨天的饭是什么味，你想不起来。前天的，更想不起来。你只记得自己吃过。',
          '「今天吃的什么？」「三号、七号、十一号。有两个是昨天的剩菜。」它报得很流利，像在念菜名。',
          '「味道呢？」「没记。」答得很快，像早就准备好。它补了一句：「记味道，费地方。」'
        ];
        if(scribe === 'listen'){
          lines.push('录事把内阁单子放你手边。他老了很多，背弯着，手却不抖了。');
        } else if(scribe === 'mortar'){
          lines.push('录事在墙上。内阁的位子空着，一个魔将替他坐。');
        } else if(scribe === 'eat'){
          lines.push('内阁首席换了人。新来的很能干，只是不敢在你面前提账本。');
        } else {
          lines.push('内阁首席每天换一个坐。没人坐得久。');
        }
        return lines;
      },
      choices: [
        { label: '让潜意识吃', desc: '你继续闲。账越来越看不懂。',
          act: function(){
            Stage.flag('s7_dark_hand', 'auto');
            Stage.grant(0.5);
            log('event', '你把今天也交给了潜意识。');
            UI.dirty.add('all');
          } },
        { label: '亲手吃一口', desc: '把最后一口的痛快留给自己。',
          act: function(){
            Stage.flag('s7_dark_hand', 'hand');
            Stage.grant(0.5);
            log('event', '你自己咬了一口。味道回来了，只有一口。');
            UI.dirty.add('all');
          } },
        { label: '把内阁也吃了', desc: '连替你管事的人一起咽。账归你，字不归你。',
          act: function(){
            Stage.flag('s7_dark_hand', 'eat');
            Stage.grant(0.5);
            log('event', '你把内阁吃了一半。剩下的一半学会了不说话。');
            UI.dirty.add('all');
          } }
      ]
    },

    s7_m2_dark: {
      title: '姒',
      when: function(){
        return stageOf() === 7 && devoured(3) >= BAL('stage.v13.s7.m2');
      },
      get text(){
        var auto = flags().s7_dark_hand;
        var lines = [
          '混沌里游过来一个东西。它很大，也很旧，身上挂着很多年的伤。伤的边上长着厚壳。',
          '它停在离你三步远的地方，凑近闻了闻。「门的味儿。你也是弃子？」它往后退一步，退得不快。',
          '它叫姒。门扔出来的东西，都有名字。名字是门随口给的，给完就忘。',
          '姒蹲在门背面，像一只等食的兽。等得身上的旧伤都长成花纹。花纹一圈套一圈，数不清。',
          '「门收的不是弃子。门收的是饿到能吃掉门的。」它说这话时，牙露出来一点，又收回去。',
          '「我试过。到门口，我闻了闻，没敢张嘴。那时候我还不够饿，差一口。就差一口。」',
          '它抬起尾巴。尾巴短了一截，断口很旧，没有血。「回来以后，我开始吃自己。从尾巴起，一寸一寸。」',
          '「吃到不饿了就停。我试过，停不下来。后来我学会只咬一小口，咬完等一等。」'
        ];
        if(auto === 'auto'){
          lines.push('潜意识在你身后把这一层最后几个位面收了，你连头都没回。');
        } else if(auto === 'hand'){
          lines.push('你自己咬的那口还在嘴里，味很淡，淡得你怀疑是不是记错了。');
        } else if(auto === 'eat'){
          lines.push('内阁剩下的一半学会不说话。你说什么，他们都点头。');
        }
        return lines;
      },
      choices: [
        { label: '问门后是谁', desc: '问一句。门后有自己的规矩。',
          act: function(){
            Stage.flag('s7_dark_ask', 'who');
            Stage.flag('doorMarkSeen', true);
            log('event', '「你是谁？」你问。门后静了很久，只回了两个字：「第一个。」');
            UI.dirty.add('all');
          } },
        { label: '问姒饿不饿', desc: '问问这只吃过自己的东西。',
          act: function(){
            Stage.flag('s7_dark_ask', 'hungry');
            Stage.flag('doorMarkSeen', true);
            log('event', '「你饿不饿？」你问。姒笑了，牙齿很干净。');
            UI.dirty.add('all');
          } },
        { label: '不问', desc: '有些答案，问出来就不值钱了。',
          act: function(){
            Stage.flag('s7_dark_ask', 'none');
            Stage.flag('doorMarkSeen', true);
            log('event', '你没问。门后那个声音等了一会儿，自己停了。');
            UI.dirty.add('all');
          } }
      ]
    },

    s7_m3_dark: {
      title: '应门',
      when: function(){
        return stageOf() === 7 && devoured(3) >= BAL('stage.v13.s7.m3');
      },
      get text(){
        var ask = flags().s7_dark_ask;
        var lines = [
          '又一个位面吃完，门前没了动静。只剩一点回音，回音是你自己的，慢半拍。',
          '潜意识停在你身后。内阁停在更后面，连脚步都收了。收得干干净净。',
          '诸天的账翻到最后一页，只剩一样没动：门。那一页的格子比别页大，格子里空着。',
          '门在三步远。三步，走了一辈子。第一步迈出去，脚底是软的。',
          '门后的声音没再催。它有的是时间，比你多。多到它可以等你先老。',
          '姒趴在脚边，尾巴卷着，像一根收起的绳子。绳子的一头磨得发白。',
          '「想好了？」姒问，没抬头。它的耳朵动了一下。',
          '「你要是进去，我就把门吃了。饿起来，我什么都吃得下。吃了门，我就再也出不去了。」'
        ];
        if(ask === 'who'){
          lines.push('门后给过你答案：第一个。这两个字在你耳朵里，越嚼越硬。');
        } else if(ask === 'hungry'){
          lines.push('姒没答饿不饿，只把尾巴收得更紧。它的尾巴是你见过最旧的东西。');
        } else if(ask === 'none'){
          lines.push('你什么也没问。问出来的答案，你向来不信。');
        }
        return lines;
      },
      choices: [
        { label: '应门', desc: '推门进去。回家。',
          act: function(){
            Stage.flag('s7_dark_door', 'answer');
            Stage.flag('doorMarkSeen', true);
            Stage.grant(1);
            log('event', '你推开门。门后没有风，也没有光。');
            UI.dirty.add('all');
          } },
        { label: '不应', desc: '站着不动。让门等着。',
          act: function(){
            Stage.flag('s7_dark_door', 'refuse');
            Stage.flag('doorMarkSeen', true);
            Stage.grant(1);
            log('event', '你站着。门等了很久。最后是你先走开的。');
            UI.dirty.add('all');
          } },
        { label: '把门当菜', desc: '门也是饭。咬一口就回不了头。',
          act: function(){
            Stage.flag('s7_dark_door', 'dish');
            Stage.flag('doorMarkSeen', true);
            Stage.grant(1);
            log('event', '你张嘴，咬在门框上。牙疼了一下，很新鲜。');
            UI.dirty.add('all');
          } }
      ]
    },

    s7_m4_dark: {
      title: '尾巴',
      when: function(){
        return stageOf() === 7 && devoured(3) >= BAL('stage.v13.s7.m4');
      },
      get text(){
        return [
          '又一个位面吃完，姒不见了。你顺着回音找，找到门的背面。',
          '它蹲在那里，尾巴含在嘴里。咬得很轻，像在咬一块舍不得吃完的糖。',
          '「我饿了。」它说，牙从尾巴上松开。「你吃了我吧。你吃，比我吃划算。」',
          '它把尾巴递过来。断口对着你，边缘光滑。「吃了，你就多一口。不吃，我就自己吃。」',
          '你看着它。它眼睛很干，跟你见过的那些等死的人不一样。那些人眼里有水，它眼里只有门。',
          '门在你身后，没出声。它在看，看你怎么分这一口。',
          '你伸手。手停在它尾巴上方，停了很久。久到它把眼睛闭上了。',
          '它的呼吸淡下去，淡到你以为它睡着了。可它的尾巴一直没从你嘴边拿开。',
          '你想起很久以前，也有人这样把东西递到你嘴边。那时候你还没有牙。'
        ];
      },
      choices: [
        { label: '喂它', desc: '割自己的肉喂它。它欠你一次。',
          act: function(){
            Stage.flag('s7_dark_kin', 'feed');
            Stage.grant(0.4);
            log('event', '你割下一块喂它。它吃完，舔了舔你的手，趴下了。');
            UI.dirty.add('all');
          } },
        { label: '吃它', desc: '连它的旧伤一起咽。多一口，少一个说话的。',
          act: function(){
            Stage.flag('s7_dark_kin', 'eat');
            Stage.grant(1.2);
            log('war', '你把它吃了。它没跑，也没喊，只把尾巴往你嘴边送了送。');
            UI.dirty.add('all');
          } }
      ]
    },

    s7_m5_dark: {
      title: '带什么',
      when: function(){
        return stageOf() === 7 && devoured(3) >= BAL('stage.v13.s7.m5');
      },
      get text(){
        var table = flags().s3_dark_table;
        var kin = flags().s7_dark_kin;
        var lines = [
          '又空了一个位面，诸天没了动静。像一张桌子，桌上什么也没摆。',
          '潜意识问你：走的时候，带不带东西？它问完，把一张空单子递到你面前。',
          '桌上还剩几样：账本、旗、灯、一枚旧印。都是这些年攒的。每一样都磨出了手印。',
          '录事站在桌边。军团站在门外。照夜盟的灯在远处亮着，亮得比从前小。',
          '「带了，路重。不带，回来时认不出自己。」潜意识说。它说得很平，像在念一条旧规矩。',
          '你伸手，又停住。你的手在账本上方停了一会儿，账本的边角翘起来。',
          '门在等你。它没催。它知道你会带点什么，也知道你会留下点什么。'
        ];
        if(table === 'share'){
          lines.push('那一桌孩子你没吃。军团替你吃了，他们从没提过那顿。');
        } else if(table === 'alone'){
          lines.push('那一桌你一个人吃了。没人见证，账本上那一页空着。');
        }
        if(kin === 'feed'){
          lines.push('姒趴在桌脚，尾巴上多了一道新疤。它没问你要不要带它。');
        } else if(kin === 'eat'){
          lines.push('桌脚空着。姒的味道很淡，淡得像没吃过。');
        }
        return lines;
      },
      choices: [
        { label: '带上', desc: '账本、旗、灯、印，都带上。',
          act: function(){
            Stage.flag('s7_dark_carry', 'carry');
            Stage.grant(0.7);
            log('event', '你把桌上的东西一样一样收进怀里。收得很仔细，像在清点自己。');
            UI.dirty.add('all');
          } },
        { label: '留下', desc: '空手去。轻，快，回来时别怪没人认你。',
          act: function(){
            Stage.flag('s7_dark_carry', 'leave');
            Stage.grant(1);
            log('event', '你空着手走。身后那盏灯亮了一夜，第二天灭了。');
            UI.dirty.add('all');
          } }
      ]
    },

    s7_clear_dark: {
      title: '叩门',
      when: function(){ return false; },
      get text(){
        var door = flags().s7_dark_door;
        var lines = [
          '混沌境，圆满了。四境的地基在脚下合成一块。一起合成的，还有你这辈子的账。',
          '最后才在墙上显出来的，是破境的名字：叩门。显出来时，门也看了你一眼。它看得很短，像在认人。',
          '叩，或者不叩。两个字，你嚼了很久，嚼不出味。',
          '你站在门下。门很大，你很小，小到门缝都比你宽。门缝里有风，风是温的。',
          '这种事很多年前发生过一次。那次你连话都不会说。那次门是敞开的，你被扔出来，摔在虚空里。',
          '这次你站在门口，手里还拎着一桌菜。菜是热的，热气往上走，糊住了门上的字。',
          '潜意识问：要不要我替您敲？它问得很轻。它已经把手抬起来了。',
          '「这次不用。」你把它的手按下去。它没有反抗，只是把手收回袖子里。'
        ];
        if(door === 'answer'){
          lines.push('你推门的姿势还留在门上。门没开，可它记住了那个姿势。');
        } else if(door === 'refuse'){
          lines.push('你没推，门没催。你们站成两件旧家具，谁也不肯先动。');
        } else if(door === 'dish'){
          lines.push('门框上那道牙印还在。你摸了摸，刻得很浅，像留个记号。');
        }
        return lines.concat([
          '门后没有一点声音。像一张空桌子，桌上还留着碗印。你忽然想起第一口。那时候你还不知道自己能吃这么多。那口很粗，很急，连什么味道都没尝出来。'
        ]);
      },
      choices: [
        { label: '把手放下', desc: '四道试炼在门后等你。',
          act: function(){
            log('break', '你把手放下，笑了一下。门看着你，没有催。');
            Stage.toast('<b>第八阶段 · 彼岸</b>', 'sys', 3200);
            UI.dirty.add('all');
          } }
      ]
    },

    /* ============ 第八阶段 · 彼岸 ============ */

    s8_enter_dark: {
      title: '彼岸',
      when: function(){ return false; },
      get text(){
        var door = flags().s7_dark_door;
        var dao = flags().s6_dark_dao;
        var lines = [
          '四境合一。你踩上去，脚下是实的。实得让你想起很早以前踩过的地。',
          '你站在门下。门还是那扇门。你身后的东西都到齐了。',
          '卷宗、旗、立法台、概念墙、魂网，一样一样铺开，铺成一条路。路很宽，宽得能并排走很多人。',
          '路两边站着你养出来的东西：魔将、宿主、内阁、潜意识。它们不说话，等你先走。',
          '门后那个声音说：「想吃我，先把你吃的东西数一遍。数清楚了再进来，数不清，就留在外头。」',
          '门吐出一道门框，框上四道刻痕。刻痕很深，深得能塞进一根手指。',
          '第一道，名字。吃过的每一个位面，都要叫得出名。叫错一个，刻痕就亮一次。',
          '第二道，旗。军团交出去，让它们自己决定吃谁。它们吃什么，你都不能插手。',
          '第三道，法。给自己立一条，管得住你。管不住的法，不算法。',
          '第四道，账。把总司里的宿主全放走，看谁回来。回来的那个，才是账。',
          '姒说：「门不收弃子。门收的是，吃完了还能算清账的。」它说完，往门后退了半步。',
          '你低头看第一道刻痕。刻痕里有东西在动，像一条很细的虫。'
        ];
        if(door === 'answer'){
          lines.push('你推过这扇门。门没开，它说还不到时候。');
        } else if(door === 'refuse'){
          lines.push('你在这扇门前站了很久。门一直等，等到门框上落了灰。');
        } else if(door === 'dish'){
          lines.push('门框上还留着你的牙印。很浅。门没打算还你这一口。');
        }
        if(dao === 'hunger'){
          lines.push('你身上的饥饿已经比你大。你带它来，是要它吃门。');
        } else if(dao === 'order'){
          lines.push('你合的是秩序。门在你心里已经开始排队。');
        } else if(dao === 'door'){
          lines.push('你合的是门。门在你身上开了一个小岔口，风从那儿漏进来。');
        }
        return lines;
      },
      choices: [
        { label: '开始', desc: '四道试炼。门不收弃子。 · 解锁「终局」',
          act: function(){
            Stage.flag('s8_dark_start', true);
            Stage.open('endgame');
            Stage.panel('endgame');
            Stage.grant(0.5);
            log('event', '你把手按在第一道刻痕上。刻痕很凉，像死人的门把手。');
            UI.dirty.add('all');
          } }
      ]
    },

    s8_m1_dark: {
      title: '第一痕 · 名',
      when: function(){
        return stageOf() === 8 && (S.stats && S.stats.conquered || 0) >= BAL('stage.v13.s8.conquered');
      },
      get text(){
        var scribe = flags().s4_dark_scribe;
        var lines = [
          '第一道刻痕灭了。灭得没有声音。门框上留下一个浅坑。',
          '你叫出了所有名字。一个一个叫，像点名。每叫一个，脚下就亮一下。',
          '叫到一半卡住。有些位面你只记得味道，不记得名字。味道是甜的，名字怎么想也想不起来。'
        ];
        if(scribe === 'listen'){
          lines.push('录事替你念完。他念完最后一个，跪下磕头：「这次数完了。」');
        } else if(scribe === 'mortar'){
          lines.push('墙上的名字自己念。一块砖一个名字，念到天亮。');
        } else if(scribe === 'eat'){
          lines.push('新来的魔将替你念。他念错几个音，你没纠正。');
        } else {
          lines.push('内阁替你念。单子上有名字，名字下面没有别的。');
        }
        return lines.concat([
          '天枢院最后一个人站在门外。他没拦你，只把手里那张通缉令撕了。一条一条撕开。',
          '纸屑落在地上，一片一片，像下雪。雪落在门槛上，没化。',
          '「名字念完了？」他问。「念完了。」「那就进去。里面的人，也都有名字。」',
          '他退开一步。你从他身边走过去。他没看你，只看着地上的纸屑。'
        ]);
      },
      choices: [
        { label: '念完', desc: '把名字一个一个念完。慢，但清楚。',
          act: function(){
            Stage.flag('s8_dark_names', 'read');
            Stage.grant(0.5);
            log('event', '你念完了。念到最后一个，门外那个人替你应了一声。');
            UI.dirty.add('all');
          } },
        { label: '烧账', desc: '把账本烧了。名字跟着烟走。',
          act: function(){
            Stage.flag('s8_dark_names', 'burn');
            Stage.grant(0.6);
            log('war', '你烧了账本。火很干净，烧完只剩一小撮灰。');
            UI.dirty.add('all');
          } }
      ]
    },

    s8_m2_dark: {
      title: '第二痕 · 旗',
      when: function(){
        if(stageOf() !== 8 || !storyDone('s8_m1_dark')) return false;
        var needLegion = BAL('stage.v13.s8.legion');
        var needGenerals = BAL('stage.v13.s8.generals');
        var ok = legionCount() >= needLegion && generalCount() >= needGenerals;
        return ok || !!trials()[3];
      },
      get text(){
        var wage = flags().s3_dark_wage;
        var lines = [
          '第二道刻痕灭了。你把军团交出去，让它们自己决定吃谁。',
          '它们犹豫了一阵，然后吃了一个位面。吃得比你费劲，一边吃一边看你的脸色。',
          '吃的时候没等你。你看着它们吃，觉得有点饿，饿得新鲜。这种饿，你很久没有过了。',
          '魔将们分了那块地，分得很匀，匀到没人吵架。分完，他们各自回营，营门关得很早。',
          '吃完，他们回头看你。等你说话。你看见他们的牙缝里塞着东西。',
          '你没说话。旗还插在原地，旗上的字被血糊住一半。风把旗吹得往一边倒。',
          '军团第一次不请示你。他们等了很久，没等到，就自己散了。散得很有秩序。'
        ];
        if(wage === 'pay'){
          lines.push('领过军饷的人跪得整齐。他们散的时候，把军饷袋留在原地。');
        } else if(wage === 'loot'){
          lines.push('抢惯了的人不跪。他们走时带走了能带的，包括旗。');
        }
        return lines.concat([
          '门框上第二道刻痕暗下去。暗的时候，远处传来一声号角，吹到一半断了。'
        ]);
      },
      choices: [
        { label: '让他们走', desc: '旗留下，人散了。你一个人吃。',
          act: function(){
            Stage.flag('s8_dark_banner', 'give');
            Stage.grant(0.6);
            log('event', '军团走了。旗你没拔，让它插在那儿，插到褪色。');
            UI.dirty.add('all');
          } },
        { label: '收旗', desc: '把旗拔回来。人走了，旗还是你的。',
          act: function(){
            Stage.flag('s8_dark_banner', 'keep');
            Stage.grant(0.5);
            log('event', '你拔了旗，卷好，夹在腋下。旗上的血蹭了你一身。');
            UI.dirty.add('all');
          } }
      ]
    },

    s8_m3_dark: {
      title: '第三痕 · 法',
      when: function(){
        if(stageOf() !== 8 || !storyDone('s8_m2_dark')) return false;
        var ok = lawCount() >= BAL('stage.v13.s8.laws') || conceptCount() >= BAL('stage.v13.s8.concepts');
        return ok || !!trials()[2];
      },
      get text(){
        var law = flags().s5_dark_law;
        var lines = [
          '第三道刻痕灭了。你给自己立一条法。法要短，短得能记住，短得能在嘴里过一遍。',
          '录事把笔递过来。他的手已经不抖了。笔杆上有一道裂纹，用线缠着。',
          '「写什么？」他问。他问的时候，眼睛看着纸，不看你。'
        ];
        if(law === 'pure'){
          lines.push('「写：我也得吃饭。谁不让我吃，我就吃谁。」');
        } else if(law === 'fee'){
          lines.push('「写：我吃的时候，不给上诉。谁上诉，先吃谁。」');
        } else if(law === 'self'){
          lines.push('「写：我自己写的法，我自己也认。」');
        } else {
          lines.push('「写：先吃完这一顿。下一顿再说。」');
        }
        return lines.concat([
          '你写完，法条自己烧起来，烧成一枚印。火是白的，没有烟。',
          '印落在你手心，很轻。轻得像一片干叶子。',
          '门外有个人在笑。笑得很轻，像看见一件早就料到的事。你没回头。',
          '你把印按在第三道刻痕上。刻痕灭了。印陷进去，陷得很深。',
          '从今往后，你张嘴前，要先看一眼这条法。看一眼，有时候就不想张了。'
        ]);
      },
      choices: [
        { label: '立己法', desc: '法管别人，也管你。',
          act: function(){
            Stage.flag('s8_dark_law', 'bind');
            Stage.grant(0.7);
            log('event', '你把印按进掌心。掌心烫了一下，印没了。');
            UI.dirty.add('all');
          } },
        { label: '废法', desc: '不立。诸天按牙口说话。',
          act: function(){
            Stage.flag('s8_dark_law', 'none');
            Stage.grant(0.9);
            log('war', '你把笔折了。录事看着断笔，没捡。');
            UI.dirty.add('all');
          } }
      ]
    },

    s8_m4_dark: {
      title: '第四痕 · 账',
      when: function(){
        if(stageOf() !== 8 || !storyDone('s8_m3_dark')) return false;
        var g = S.godS || {};
        var ok = (Number(g.stage) || 0) >= BAL('stage.v13.s8.spaceStage');
        return ok || !!trials()[0];
      },
      get text(){
        var host = flags().s5_dark_host;
        var lines = [
          '第四道刻痕灭了。你把总司里的宿主全放走。魂池空了，网空了。',
          '走的时候，没人回头。他们跑得很快，像怕你改主意。有一个人跑掉了一只鞋，没回来捡。',
          '过了些日子，有一个人回来了。他站在门外，身上没有灰。',
          '「外面没有饭吃。」他说。他说话时低着头，看着自己的脚。',
          '你看着他。他抬起头，又低下去。他的手在抖，抖得袖口一直在动。'
        ];
        if(host === 'eat'){
          lines.push('你想不起他叫什么。你吃过的宿主太多，名字都没记。');
        } else if(host === 'free'){
          lines.push('周砚没回来。他成了凡人，在某个位面活到很老，没再提你。');
        } else if(host === 'line'){
          lines.push('周砚回来了。他摘了官帽：「我还是想问，那些年是不是我的。」');
        } else {
          lines.push('回来的不是周砚。是一个你从没见过的生面孔。');
        }
        return lines.concat([
          '你没答。门在他身后合上，把他留在门外。门缝合到一半，停住，像在犹豫。',
          '门外没有声音。过了很久，才有一点动静，像有人坐下了。',
          '第四道刻痕暗下去。四道全暗，门框像一块烧尽的炭。'
        ]);
      },
      choices: [
        { label: '留下他', desc: '门外多一个人。桌上少一道菜。',
          act: function(){
            Stage.flag('s8_dark_ledger', 'keep');
            Stage.grant(0.4);
            log('event', '你让他留下。他在门外坐下，坐下就没再起来。');
            UI.dirty.add('all');
          } },
        { label: '吃掉他', desc: '回来的东西，也是东西。',
          act: function(){
            Stage.flag('s8_dark_ledger', 'eat');
            Stage.grant(1);
            log('war', '你吃了他。他到最后都没抬头。');
            UI.dirty.add('all');
          } }
      ]
    },

    s8_m5_dark: {
      title: '四痕',
      when: function(){
        if(stageOf() !== 8 || !storyDone('s8_m4_dark')) return false;
        var t = trials();
        return t.length === 4 && t[0] && t[1] && t[2] && t[3];
      },
      get text(){
        var banner = flags().s8_dark_banner;
        var lines = [
          '四道刻痕全灭了。门框暗下去，像一块烧尽的炭。炭上还有一点红，亮一下，暗一下。',
          '门往前挪了一步。它第一次动。挪的时候没有声音，地上的灰却往两边分开。',
          '你身后的东西都退开了。军团、内阁、潜意识，退到看不见的地方。退的时候，没人说话。',
          '只有姒还跟着。它尾巴卷着，一步一停。它走到你脚边，停下。',
          '「到这儿了。我不进去了。我进去，只会被当成菜。」它说，「我已经被当成过一次了。」',
          '它把尾巴尖上最后一截咬下来，放在你脚边。「路上吃。别一口吃完。」',
          '它转身，走进混沌，没回头。它的背影很小，小得像一只普通的兽。'
        ];
        if(banner === 'give'){
          lines.push('那面旗还插在远处的地上，风一吹，旗面翻过来，露出背面一片空白。');
        } else if(banner === 'keep'){
          lines.push('旗在你腋下。旗角磨着你的肋骨，磨出一道红。');
        }
        return lines.concat([
          '门后那个声音说：「现在，你可以进来了。」它说得很轻，轻得像怕惊着谁。'
        ]);
      },
      choices: [
        { label: '走到门前', desc: '最后一口在门后。',
          act: function(){
            Stage.flag('s8_dark_ready', true);
            Stage.grant(1);
            Stage.panel('endgame');
            log('event', '你走到门前。门缝里有东西在动，像一张嘴在嚼。');
            UI.dirty.add('all');
          } }
      ]
    },

    s8_final_dark: {
      title: '最后一口',
      when: function(){ return false; },
      get text(){
        var dao = flags().s6_dark_dao;
        var door = flags().s7_dark_door;
        var camp = flags().s5_dark_camp;
        var creed = flags().s6_dark_creed;
        var lines = [
          '门在你面前。比记忆里小一点，比记忆里旧一点。门板上有一道裂缝，裂缝里长着一点白毛，白毛在动。',
          '三样东西在你手边：你的牙、你的账、你的名字。三样都不重，加在一起压手。',
          '名字是和尚留下的。你一直没捡，也没扔。它放在那里，像一件别人寄错了的包裹，地址写得很模糊。',
          '账是你自己记的。翻到最后一页，全是空行，空得整整齐齐。空行比有字的地方多，多得多。',
          '牙是你自己的。用了很多年，磨得很平，啃什么都钝。钝牙吃东西，靠的是嘴大，不是牙快。',
          '门后安静。安静里有很远的潮声。潮声一下一下，像有人在很远的地方翻账本，翻一页，停一停。',
          '「回来。」那个声音说。「这里没有饥饿。」它说这句话时，最后一个字抖了一下。',
          '你想起第一口。那口是偷来的。偷的时候，你连自己在偷都不知道，只知道嘴里突然有了东西。',
          '那天你连嘴都没有，饿得快死。现在你有很多张嘴。这么多张嘴一起饿，比一张嘴还难熬。',
          '你没想过秩序，没想过诸天，没想过回家。你只想吃一口。一口之后，又想一口，想得停不下来。',
          '现在门说，进去就永远不饿。永远不饿，就是永远不用再张嘴，永远不用再看见食物。',
          '你笑了。不饿，那就没得吃了。这个道理，门不懂。门后面那个东西，大概也不懂。',
          '你翻开账本，从第一页翻到最后一页。每一笔都清楚，每一个名字都模糊。有的名字只剩一个偏旁。',
          '你把账本合上。门在你面前，像一张终于轮到你的菜单。菜单上没有价，只有名字，名字没有排序。',
          '门后那个声音没有再说话。它在等。它等过很多个你，等到后来，它学会了不问，只等。',
          '你身后的路已经收起来了。桌面在你脚下，桌腿顶着虚空。你站着，像一根钉子，钉在自己的桌子上。',
          '你抬起手。手停在门与嘴之间。这一停，停了很多年那么长，长得你听见自己的骨头在响。',
          '门缝里的白渗出来，落在你的手背上。它是凉的，凉得像水，可它不湿，也不流。',
          '你把手翻过来。白落在掌心，聚成一小片，像一枚没有字的印，印纽是空的。',
          '你想起录事的账本。账本最后一页是空的，空行一直排到纸边，纸边被手指磨得起毛。',
          '你想起那些被你留下的东西：旗、灯、印，还有一桌没吃完的菜。菜凉了，没人热。',
          '你想起那些被你带走的东西：名字、味道，还有很多张没来得及看清的脸。脸都朝着你。',
          '门在你面前，不催。它知道你会算，算完才张嘴。它比你更懂等待，因为它等的时间比你长。',
          '你听见自己的肚子响了一声。很轻，像很远的地方有人在敲门，敲了一下就停。',
          '你忽然明白，门后那个东西也在算。它算的是你，算了很久，算到门框上落了灰。',
          '你们隔着一道门，各算各的账。谁先算完，谁先张嘴。谁先张嘴，谁就输。',
          '你把牙磨了磨。牙很钝，可你还记得怎么咬。咬这件事，不用牙，用心。',
          '你想起自己吃过的一桌又一桌。吃到后来，桌子比人记得清楚。桌子记得每一道菜的位置。',
          '门缝里的白又渗出来一点。这一次，它落在你的牙上。白在牙上停了一会儿，没有化。',
          '门后没有风。你把耳朵贴在门上，听见里面有人在嚼东西，嚼一下，停很久。',
          '你直起身。门的高度到你胸口，你得低头才能进去。',
          '你想起姒说的话：门收的是饿到能吃掉门的。你现在够饿了吗？',
          '你不知道。饿这件事，从来没有够的时候。',
          '你张开嘴。门没有退。',
          '你停住。嘴张着，没有咬下去。这个动作，你练了很多年，第一次停。',
          '门后那个声音也不催。它知道停下来的东西，比冲上去的东西难对付。',
          '你想起桌子。桌子还在你身后，桌腿压着骨头，桌面上还有没擦干净的汤渍。',
          '你想起那些坐在桌边的人。他们有的吃，有的被吃，有的只是坐着，看别人吃。',
          '你忽然想，如果桌子空了，谁来擦桌子？',
          '没有人擦。桌子会一直脏下去，脏到看不出原来的颜色。',
          '你把嘴合上。牙碰了一下，发出很轻的一声。',
          '门后那个声音问：不吃？',
          '你说：吃。但要按我的吃法。',
          '门没有答。门缝里的白缩了回去，缩成一条线。',
          '你伸手，握住门框。门框是热的，热得像刚出锅的东西。',
          '你把它往里推。门开了半寸，门后是黑的，黑里有东西在动。',
          '你闻了闻。是饿的味道，很浓，浓得跟你身上的一样。',
          '你笑了。原来门后那个东西，也饿。',
          '你松开门框，退后一步。门又自己合上了半寸。',
          '你们都不急。饿的人最不缺的，就是时间。',
          '你把账本重新翻开。这一次，你从最后一页往前翻。',
          '账本上第一个名字，是你自己的。字很新，墨还没干。',
          '你盯着那三个字看。看了很久，久到墨迹发暗。',
          '你合上账本。门在你面前，比刚才矮了一点。',
          '门后那盏灯还亮着。灯光从门缝里漏出来，落在你的脚背上。',
          '你没有动。你在等一个更好的吃法。',
          '门后那个声音也没有动。它也在等。',
          '两样等着的东西，隔着一道门，谁也没有先开口。',
          '你把账本夹在腋下。账本很沉，沉得像另一扇门。',
          '你抬起脚，又放下。鞋底在门槛上蹭了一下，蹭掉一层灰。',
          '门缝里的灯光晃了一下，像有人在里面挪了挪身子。',
          '你抬起头。门上没有门牌，也没有名字。'
        ];
        if(dao === 'hunger'){
          lines.push('你合的是饥饿。饥饿不会进一扇不饿的门，它只会把门啃了。');
        } else if(dao === 'order'){
          lines.push('你合的是秩序。秩序里，门也是一道要登记的入口。');
        } else if(dao === 'door'){
          lines.push('你合的是门。你早就进去过一次，是门把你扔出来的。扔你出来的时候，门还热着。');
        }
        if(door === 'answer'){
          lines.push('你推过它一次。它说不到时候。现在到时候了。');
        } else if(door === 'refuse'){
          lines.push('你站过很久。站着很冷。你不喜欢冷，你喜欢热的东西。');
        } else if(door === 'dish'){
          lines.push('你咬过它一口。它还记着。你的牙也记着。');
        }
        if(camp === 'league'){
          lines.push('同盟的停战书还在你口袋里。纸被血浸过，硬得像一块板。');
        } else if(camp === 'court'){
          lines.push('妖庭的旧印压在你账本底下。印面朝下，压着四个字：诸天有主。');
        } else if(camp === 'alone'){
          lines.push('三把椅子都空了。你把它们摆成一排，像摆三副碗筷。');
        }
        if(creed === 'pen'){
          lines.push('牧场那张纸在你怀里。出栏日那一栏，还空着。');
        } else if(creed === 'own'){
          lines.push('牧场归了你。栏里的东西还在栏里，等你决定什么时候开。');
        } else if(creed === 'grow'){
          lines.push('你什么都没有写。守藏史说对了：长得最肥的，往往最后才知道自己是哪一盘菜。');
        }
        return lines;
      },
      choices: [
        { label: '连门吃了', desc: '吞噬诸天。黑暗线结局。',
          act: function(){
            Stage.flag('s8_dark_last', 'devour');
            log('event', '你张开嘴。门第一次往后退了半步。');
            Stage.end('beyond_devour');
            UI.dirty.add('all');
          } },
        { label: '推门进去', desc: '门后的东西，你还没吃过。',
          when: function(){ return !!(S.flags && S.flags.doorMarkSeen); },
          act: function(){
            Stage.flag('s8_dark_last', 'walk');
            log('event', '你推开门。门后很远，远得像另一个开始。');
            Stage.end('beyond_devour_quiet');
            UI.dirty.add('all');
          } },
        { label: '坐上桌子', desc: '不吃了。把桌子留给还饿的。',
          when: function(){
            var f = S.flags || {};
            return f.s7_dark_carry === 'carry' || f.s3_dark_table === 'share';
          },
          act: function(){
            Stage.flag('s8_dark_last', 'sit');
            log('event', '你把椅子拉开，坐下。桌子晃了一下，稳住了。');
            Stage.end('beyond_devour_stay');
            UI.dirty.add('all');
          } },
        { label: '掀翻牧场', desc: '把三十七格的栏，一格一格拆了。',
          when: function(){
            var f = S.flags || {};
            return f.s6_dark_creed === 'pen';
          },
          act: function(){
            Stage.flag('s8_dark_last', 'pen');
            log('event', '你走到第一格栏前，把手按上去。栏没有响，弯了下去。');
            Stage.end('beyond_devour_pen');
            UI.dirty.add('all');
          } },
        { label: '合上账本', desc: '你什么都不吃了。',
          act: function(){
            Stage.flag('s8_dark_last', 'close');
            log('event', '你合上账本。门在你面前站了很久，淡了下去。');
            Stage.end('beyond_ruin');
            UI.dirty.add('all');
          } }
      ]
    }

  });

  Object.assign(d.cutscenes, {
    '7': { dark: [
      { t:'混沌里没有上下。', fx:'starsMany' },
      { t:'只有一扇门。', fx:'riftClose' },
      { t:'门缝里渗出来的不是光。' },
      { t:'是「之前」。' },
      { t:'第七阶段 · 归墟境', stage:true }
    ] },
    '8': { dark: [
      { t:'四境在你脚下合成一层。', fx:'starsMany' },
      { t:'账本翻到最后一页。' },
      { t:'最后一页是空的。' },
      { t:'门外是门。', fx:'riftClose' },
      { t:'第八阶段 · 彼岸', stage:true }
    ] }
  });

  Object.assign(d.endings, {
    beyond_devour: {
      t: '吞噬诸天',
      tone: 'purple',
      get ps(){
        var f = flags();
        var dao = f.s6_dark_dao;
        var how = f.s3_dark_how;
        var scribe = f.s4_dark_scribe;
        var lamp = f.s5_dark_lamp;
        var lines = [
          '你把门吃了。门没有挣扎，只是在你嘴里软下去，像一块放了很久的糖，甜味早就散了。',
          '从门缝开始，一点一点，把门连同门后那一声「回来」一起咽下去。咽到最后，那一声断了。',
          '诸天卷起来，像一张吃空的桌布。桌布上只剩下碗印，一个挨一个，有的深，有的浅。',
          '军团、总司、立法台、魂网，一样一样跟着下去。下去的时候没有声音，像雪落进水里。',
          '胃里很满。第一次这么满。满到肋骨往外撑，撑得你不得不站直，站直了还是胀。',
          '满到最底下，你嚼到一点熟悉的东西。它很小，很硬，卡在牙缝里，吞不下去，也吐不出来。',
          '它在牙缝里化开。你尝出来了。这东西不咸不甜，只空，空得像一间很多年没人住的屋子。',
          '这个东西叫「饿」。你养了它很多年，它也养了你很多年，谁也说不清谁是谁的。',
          '你把它咽下去，肚子还在响。响了很久，响到最后也没停。你知道它不会停了。',
          '桌上空了。你坐在桌边等下一道菜。这一次可以等很久，久到桌面长毛，久到骨头化成灰。',
          '门外没有风。门外什么都没有。你把椅子往里挪了挪，给自己腾出一块地方。',
          '你想起自己第一次张嘴。那时候没有牙，也没有名字。你只是饿，饿得连哭都不会。'
        ];
        if(how === 'farm'){
          lines.push('你想起那些留种的田。最后一茬自己熟了，熟得没人收，谷子落在地上，长出新的谷子。');
        } else if(how === 'clean'){
          lines.push('你想不起田是什么样。你吃得太快，连季都没分清，只记得土是腥的。');
        } else if(how === 'trap'){
          lines.push('你想起计掌柜。他把坐标库给你那天，手很稳。后来他再没出现过，他的九家分号也没了。');
        }
        if(scribe === 'listen'){
          lines.push('录事把账本念完。念到最后一个名字，声音停住。他这次没抖。');
        } else if(scribe === 'mortar'){
          lines.push('墙里的名字跟着一起下去，念得很整齐，像一支队伍。');
        } else if(scribe === 'eat'){
          lines.push('账本自己翻，翻到最后一页，那一页没有字。');
        }
        if(lamp === 'kill'){
          lines.push('灯全灭了。灭得很干净，没有一盏自己亮回来。');
        } else if(lamp === 'use'){
          lines.push('守夜人举着灯，替你照最后一段路，照到门边就停下。');
        } else if(lamp === 'bypass'){
          lines.push('有一盏灯一直亮在你身后，走到诸天尽头也没灭。');
        }
        if(dao === 'order'){
          lines.push('你给空桌子立了最后一条法：诸天之内，不得再有下一个饿的。');
          lines.push('法立完你才发现，第一个不合法的，是你自己。');
        } else if(dao === 'door'){
          lines.push('门后那个东西也一起下来了。它跟你一样饿。从此再没有谁把谁扔出去。');
        } else if(dao === 'hunger'){
          lines.push('饥饿吃完了诸天，回头看你。它张了张嘴，没有牙。');
        }
        if(f.s8_dark_law === 'bind'){
          lines.push('你给诸天立的最后一条法还贴在桌上。风一吹，纸角翻起来，露出背面一行小字：我也饿。');
        }
        return lines;
      }
    },

    beyond_devour_quiet: {
      t: '门里的人',
      tone: 'cyan',
      get ps(){
        var f = flags();
        var door = f.s7_dark_door;
        var dao = f.s6_dark_dao;
        var names = f.s8_dark_names;
        var lines = [
          '你推开那扇门。门轴没有响，门后也没有风，像有人把一张纸抽走，连声音一起抽走了。',
          '门后没有光，没有饿，没有桌子。你站了一会儿，等饥饿来。',
          '它没来。你又等了一会儿，还是没有来。你开始觉得这事有点不对。',
          '你回头。门在你身后合上，没有声音，像有人替你关了一扇不想关的门。',
          '桌上的位面还在，一层压一层，没人动。你看见最上面那一层，边缘已经卷了。',
          '你伸手去够最近的一层。手穿过去了。',
          '你又伸一次。还是穿过去。你看着自己的手，手是好的，指节也在。',
          '门后的人不用吃。这个道理你现在才懂。懂了以后，你反而不急了。',
          '你坐下来。桌子很大，桌边只有你一个，椅子摆得整整齐齐。',
          '这一次，你不是食客，也不是菜。你是一个坐在桌边的东西。',
          '门外有人敲门。敲了很久，一下一下，很有耐心。',
          '你没去开。你听着，听到敲门声自己也累了。',
          '后来门外没声了。你低头看桌子，桌面映出你的脸，脸上没有嘴。',
          '你抬手摸了摸脸。摸到嘴的位置，皮肤是平的，像一块补过的布。'
        ];
        if(door === 'answer'){
          lines.push('你推门的姿势留在门外，像一张没人撕的旧纸。路过的人照着学，学不像。');
        } else if(door === 'dish'){
          lines.push('门框上那道牙印长平了。你摸过很多次，后来摸不到了。');
        } else if(door === 'refuse'){
          lines.push('你站过的那块地方，后来长出一小片青苔。青苔不饿。');
        }
        if(names === 'read'){
          lines.push('你念过的那些名字落在桌上，一个挨一个，像一层薄灰。');
        } else if(names === 'burn'){
          lines.push('你烧掉的账本，灰还粘在袖口。你没拍。');
        }
        if(dao === 'order'){
          lines.push('门里不用排队。你还是排了，排在第一个，前面没有人。');
        } else if(dao === 'door'){
          lines.push('你认得门里的每一条缝。缝里没有东西，你看得很仔细。');
        }
        if(f.s8_dark_ledger === 'keep'){
          lines.push('门外那个人还坐着。门里没有他的位置，门外也没有他的饭。');
        }
        return lines;
      }
    },

    beyond_devour_stay: {
      t: '守桌',
      tone: 'gold',
      get ps(){
        var f = flags();
        var table = f.s3_dark_table;
        var carry = f.s7_dark_carry;
        var oil = f.s5_dark_oil;
        var kin = f.s7_dark_kin;
        var lines = [
          '你没吃门。你坐下了。椅子比从前矮，坐下去，膝盖高过桌面。',
          '桌子还是那张桌子，桌腿底下还是那几根骨头。骨头被磨得发亮。',
          '你把账本摊开，压住一角。风从门缝里来，掀不动它，只让纸角一响一响。',
          '你把旗插在桌边。旗上的字被血糊住，看不清番号，只看得出一个「食」字的半边。',
          '你把灯放在桌子中央。灯还亮着，油只够一夜，火苗贴着灯壁。',
          '你把那枚旧印垫在灯下。印上的字，还是看不清，摸上去有一道一道的凹。',
          '门在你面前，不远。它没催。它像一件摆了很久的家具，已经不太像门了。',
          '你给自己倒了一杯茶。茶是凉的，杯口有一道缺口。',
          '第一个来的是个孩子。他站在桌边，问能不能坐。他的个子刚到桌沿。',
          '你把椅子推给他。他坐下，把半块饼放在桌上，饼上有一圈小小的牙印。',
          '后来又来了孩子，一个接一个。桌子一直够大，椅子却总是不够。',
          '门后那个声音问：你不进来了？你说：这里也有人饿。',
          '它没再问。门缝里的白暗下去一点，像一盏灯被人拧小了。',
          '桌上多了一双筷子。你数不清是谁放的，也没问。'
        ];
        if(table === 'share'){
          lines.push('那一桌孩子，军团替你吃了。后来他们再没提过那顿，你也没提。');
        } else if(table === 'alone'){
          lines.push('那一桌你一个人吃过。账本上那一页空着，空了很多年。');
        }
        if(carry === 'carry'){
          lines.push('你带来的东西都还在桌上。账本、旗、灯、印，一样没少。');
        } else if(carry === 'leave'){
          lines.push('你空着手来的。桌上的东西，都是后来别人放的。');
        }
        if(oil === 'oil'){
          lines.push('灯油是你割的念想。烧到最后一滴，灯芯还亮着。');
        } else if(oil === 'keep'){
          lines.push('这盏灯本来是你的。你把它放在桌上，没人再收回去。');
        }
        if(kin === 'feed'){
          lines.push('姒没进来。它蹲在门外，尾巴上那道新疤结了壳。');
        } else if(kin === 'eat'){
          lines.push('姒的味道早散了。有时候你还会朝门外看一眼。');
        }
        return lines;
      }
    },

    beyond_devour_pen: {
      t: '掀栏',
      tone: 'red',
      get ps(){
        var f = flags();
        var pen = f.s4_dark_pen;
        var camp = f.s5_dark_camp;
        var ps = [
          '你没有进门，也没有坐下。',
          '你转身，朝牧场走。门在你身后叫了一声，声音很短，像没料到你会往那边去。',
          '三十七格栏，一格一格排开。栏里的东西都醒着，醒着，不敢动。',
          '你走到第一格，把手按上去。栏是热的，热得像活物。',
          '你用力。栏弯了，弯出一个口子。口子那边的东西探出头，先看你，再看外面。',
          '你没有吃它。你只是把口子撕大了一点。',
          '一格，又一格。撕到后来，手不够用，你把牙也用上。牙啃栏，啃得比啃世界还费劲。',
          '栏后面不是草地，是更多的栏。一格套一格，套到看不见的地方。',
          '你一直撕。撕到某一格，里面坐着一个和你一样的东西，也在撕栏。',
          '它看见你，停了一下，问：你也是被养的？',
          '你说：是。',
          '它问：那你撕它做什么。',
          '你说：我饿。饿的人，见不得栏。',
          '它笑了一声，低下头，继续撕。',
          '诸天在你的手底下响。响的不是塌，是裂。裂开的地方，有新的东西往外爬。'
        ];
        if(pen === 'know'){
          ps.push('你早就认过那个编号。肆拾柒。现在你把编号连纸一起撕了。');
        }else{
          ps.push('你烧过那页档。烧掉的编号，这会儿又一格一格长回来。');
        }
        if(camp === 'league'){
          ps.push('同盟的人没有来。他们站在很远的地方看，看栏倒，谁也没有上前。');
        }else if(camp === 'court'){
          ps.push('妖庭的旧印在你脚下碎成两半。旧朝的主子，从此少了一个收税的。');
        }else{
          ps.push('你一个人撕。撕到后面，三十七格里爬出来的东西，跟在你身后一起撕。');
        }
        return ps;
      }
    },
    beyond_ruin: {
      t: '空席',
      tone: 'red',
      get ps(){
        var f = flags();
        var field = f.s4_dark_field;
        var how = f.s3_dark_how;
        var last = f.s8_dark_last;
        var lines = [
          '你合上账本。账本很厚，合上的时候，里面响了一声，闷闷的。',
          '门在你面前站了很久，淡得只剩轮廓。再后来，只剩一个门的形状，像墙上的水印。',
          '诸天没有塌。它只是不再看你。它转过去，背对你，像不愿意见到你。',
          '你回到桌边坐下。桌上还剩几个位面，冷着，边上凝了一层白。',
          '你没有再吃。它们也没有再长。冷的东西不会长，只会一点点缩。',
          '粮道一截一截断，田一垄一垄荒。荒到后来，连草都不长，只剩土。',
          '军团散了。散之前，他们把旗叠好，放在桌上，叠得很整齐。',
          '内阁散了。走的时候，没人来告辞，连一句多嘴的话都没有。',
          '潜意识最后走。它问：今天吃几个？它问完，自己先愣了一下。',
          '你说：不吃了。它站在原地，把自己重启了一遍又一遍，才转身。',
          '门彻底没了。门原来的地方，留着一块白，白得很干净，像从来没放过东西。',
          '你坐在白旁边，坐了很久。久到桌上落了灰，久到灰上又落了灰。',
          '后来有人路过，看见一张空桌子，桌边坐着一个不吃东西的东西。',
          '他们绕开走。走远了才敢回头。回头的时候，桌子还在，人不见了。',
          '再后来，连路也没了。那块白还在，白里坐着一个影子。',
          '影子不动。有人从白边走过，影子会转一下头，停一停，像在闻。'
        ];
        if(how === 'farm' || field === 'farm'){
          lines.push('有块田自己长了很多年。长到最后，田里的人都忘了自己是庄稼。');
        } else if(how === 'clean' || field === 'clean'){
          lines.push('没有田。你走以后，那片地空着，风一吹就起灰。');
        }
        if(last === 'close'){
          lines.push('账本在你手里。很轻。你翻了一次，又合上。');
        }
        return lines;
      }
    }
  });
})();


/* ---------- horror · a_s3_s4.js ---------- */
/* 噬界者·诸天纪 v13 · 恐怖线 · 第三阶段 / 第四阶段
 * 依 CONTRACT 第2节 IIFE + Object.assign 结构。
 * 只写 window.__STAGETEXT['horror']，不碰主程序、不写 STORY_EVENTS。
 * 事件对象先收进 E，再用 Object.assign 并入，保证 get text() 不被提前求值。 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['horror'] = R['horror'] || { events:{}, cutscenes:{}, endings:{} };

  var E = {

        /* ============================================================
       第三阶段 · 诸天舞台
       ============================================================ */

    s3_enter_horror: {
      title: '观测记录·第零次',
      when: function(){ return false; },
      get text(){
        var descended = !!(S.flags && S.flags.horrorDescend);
        var taken = !!(S.flags && S.flags.act2Ending === 'horror_taken');
        var lines = [];
        if(descended){
          lines.push('你们来过一次。那个位面的天裂开，又合上。住在裂缝底下的人，到现在走路还先抬头。');
        }else{
          lines.push('你们没有来。那片天只多出一颗星，不落，也不动。隔着世界壁跪拜的人，望了一辈子，也没望清你们的样子。');
        }
        if(taken){
          lines.push('献上世界的教派，你们带走了。他们走在队伍最后，一边走一边念你们的名字，念得很齐，像怕念错。');
        }else{
          lines.push('献上世界的教派，你们没有带走。牧场起火那一夜，他们跪在火里，嘴里念的还是你们的名字。');
        }
        return lines.concat([
          '瞽回来了。他空着眼窝，怀里抱着一卷录音。',
          '开头一大段杂音，像指甲刮过铁皮。杂音后面才是他的声音，平得听不出喘气：',
          '「表在响。不是纸响，是格子在响。一格一格，里面全是哭声；大的鼓起来，小的凹下去。」',
          '「我摸到桌沿。桌沿是木的，木纹里嵌着黑渣。桌布底下压着东西，摸着像纸。我没有抽。」',
          '「对面有一把椅子。我摸了一把，是温的。椅背搭着外套，袖口绣一杆秤，秤盘里刻着零七。」',
          '「还有一只手按着纸角。我听见指甲收回去，收了三次，纸上就多出三道折痕。」',
          '「大人，纸上有一栏，写着已观看次数。数填到一半，空着。不是我填的。」',
          '录音到这里断了。最后半秒，他补了一句：「它晓得我在听。」'
        ]);
      },
      choices: [
        { label: '先看', desc: '先弄清是谁在回看 · 解锁「位面」', act: function(){
          Stage.flag('s3_horror_firstlook','look');
          Stage.open('planes');
          Stage.open('events'); Stage.open('log');
          log('event','你们把眼睛分成两拨：一拨看路，一拨盯着表的外面。');
          UI.dirty.add('all');
        } },
        { label: '先吃', desc: '把眼前那几个坐标吞下去 · 解锁「位面」', act: function(){
          Stage.flag('s3_horror_firstlook','eat');
          Stage.open('planes');
          Stage.open('events'); Stage.open('log');
          log('event','你们先吃。看的事，往后放一放。');
          UI.dirty.add('all');
        } }
      ]
    },

    s3_m1_horror: {
      title: '梦日志·伊莱',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 3) return false;
        var n = (S.stats && S.stats.w3Planes) || 0;
        return n >= BAL('stage.v13.s3.m1') && !(S.story && S.story['s3_m1_horror']);
      },
      get text(){
        var lookFirst = !!(S.flags && S.flags.s3_horror_firstlook === 'look');
        var left = !!(S.flags && S.flags.act2Ending === 'horror_left');
        var lines = [
          '又一片位面落进袋里，没有响动。军团压住四角，你们凑上去，一层一层往里剥。最后一层膜自己破了，像是被看得太久，撑不住。',
          '梦日志是从天文台塌下来的梁柱底下翻出来的。一本小学生作业本，字写得斗大，横格压不住。',
          '「我叫伊莱。今天老师让我们写，宇宙的外面是什么。」',
          '「我写：外面有一张桌子。桌子上有很多盘子，盘子里是我们。」',
          '「爸爸说不对。他说外面什么都没有。可是晚上我听见有人在数盘子。数到我们这一格，停了。」',
          '「我爬起来看屏幕。屏幕里全是眼睛。它们不眨。我数，它们也数。」',
          '「我朝它们招手。它们没有手，可是屏幕外面响了一下，像有人在敲玻璃。」',
          '「老师说明天要考试。我可能不去了。」',
          '作业本最后一页画着一张桌子。桌子画得太大，画到了纸外面。桌边一把椅子，椅背上搭着一件外套。'
        ];
        if(lookFirst){
          lines.push('日志背面有一行大人写的批注：它们先看了我们，才动手。日子对得上。');
        }else{
          lines.push('日志背面有一行大人写的批注：它们先把那一片位面吃空，才回头看一眼。孩子比我们晚了一夜。');
        }
        if(left){
          lines.push('天文台活下来的孩子编进了队伍，走在军团最前面。伊莱自己抱着那本作业本。');
        }else{
          lines.push('带路的教派抄了一份，贴在队伍最前面。他们念伊莱的名字，念了几遍。');
        }
        return lines;
      },
      choices: [
        { label: '看回去', desc: '让他知道你们看见了他 · 解锁「围猎」', act: function(){
          Stage.flag('s3_horror_watcher','back');
          Stage.open('hunts');
          log('event','你们把所有的眼睛一起转过去。他没有躲，翻开本子开始写。');
          UI.dirty.add('all');
        } },
        { label: '让他看', desc: '把视线移开一点，让他看够 · 解锁「围猎」', act: function(){
          Stage.flag('s3_horror_watcher','let');
          Stage.open('hunts');
          log('event','你们把眼睛挪开一点。他画下来的每一样东西，都像他自己。');
          UI.dirty.add('all');
        } }
      ]
    },

    s3_m2_horror: {
      title: '静默档案·缝眼人',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 3) return false;
        var n = (S.stats && S.stats.w3Planes) || 0;
        return n >= BAL('stage.v13.s3.m2') && !(S.story && S.story['s3_m2_horror']);
      },
      text: [
        '报告送来时裹着一册档案，封皮缝了黑线。线脚很密，看得出拆过，又缝上。',
        '天枢院最深的那间档案室。卷宗编号：缝眼。',
        '「目标：灾厄之目。处置：缝眼。执行人：巡猎使谢无咎。」',
        '「起初有人自愿。后来轮到不肯自愿的。再后来，动手的人自己把眼剜了。」',
        '「结论：看不见目标，目标也看不见你。代价：永远看不见别的东西。」',
        '档案末尾贴一张名单，每一个名字都用线缝住。最上面一行四个字：灾厄之目。',
        '名单背面有一行新墨：镜子的防线已经排好，零七号在盯着。它们要是越界，先缝眼，再缝天。',
        '随档案送来的还有一只铁盒。盒盖上钻了许多孔，摇一摇，里面的东西跟着晃，撞得盒壁发闷响。'
      ],
      choices: [
        { label: '眨一只眼', desc: '把一只眼闭上，看他们能走到哪 · 解锁「军团」', act: function(){
          Stage.flag('s3_horror_tianshu','blink');
          Stage.open('legion');
          log('event','你们闭上一只眼。那排人的脚步慢了一瞬，又继续走。');
          UI.dirty.add('all');
        } },
        { label: '都睁着', desc: '所有眼睛都不闭，看他走进来 · 解锁「军团」', act: function(){
          Stage.flag('s3_horror_tianshu','stare');
          Stage.open('legion');
          log('event','你们把每一只眼睛都睁到最大。领头的人停了一下，抬手摸了摸自己的眼皮。');
          UI.dirty.add('all');
        } }
      ]
    },

    s3_m3_horror: {
      title: '祷文·布眼教派',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 3) return false;
        var n = (S.stats && S.stats.w3Planes) || 0;
        return n >= BAL('stage.v13.s3.m3') && !(S.story && S.story['s3_m3_horror']);
      },
      text: [
        '这一片位面静得出奇，不像正被吃着。世界壁上糊满了布，布上绣着眼睛，针脚很粗，有的地方还露着线头。',
        '教派的祷文抄在一匹白布上，布角全是眼睛。',
        '「至高之眼，请看我们。」',
        '「我们闭眼，是为了让您睁眼。」',
        '「我们不看彼此，是为了让您看见我们。」',
        '「看一眼就好。看完，把我们吃掉。」',
        '祭司在布尾补了一行小字：排队的人已经排到城外。过了些日子，有人不肯闭眼了。不肯闭的，我们先替他们闭上。',
        '随祷文送来的还有一筐布眼。眼睛缝得很粗，背面写着名字。有一个名字被划掉了。',
        '军团里有人走上来。是瞽。他自己把眼睛挖掉了，名字是你们替他起的。他侧着头听了一会儿，说：「他们不求您吃。他们求您看。看比吃还狠。」'
      ],
      choices: [
        { label: '亲自降临', desc: '放一具身体下去，让他们真的看见 · 解锁「魔将」', act: function(){
          Stage.flag('s3_horror_gaze','descend');
          Stage.open('generals');
          log('event','你们挑了一个最虔诚的位面，把一小半意识放下去，长成一具能站起来的形状。');
          UI.dirty.add('all');
        } },
        { label: '继续旁观', desc: '只从外面看，谁都不落地 · 解锁「魔将」', act: function(){
          Stage.flag('s3_horror_gaze','watch');
          Stage.open('generals');
          log('event','你们没有动。诸天从你们眼前一阵一阵过去，你们只是看。');
          UI.dirty.add('all');
        } },
        { label: '互相看', desc: '把注视转过去，让他们彼此看见 · 解锁「魔将」', act: function(){
          Stage.flag('s3_horror_gaze','mirror');
          Stage.open('generals');
          log('event','你们把一面镜子转过去。两个位面同时看见对方头顶上的眼睛，同时开始备战。');
          UI.dirty.add('all');
        } }
      ]
    },

    s3_m4_horror: {
      title: '目录残页',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 3) return false;
        var n = (S.stats && S.stats.w3Planes) || 0;
        return n >= BAL('stage.v13.s3.m4') && !(S.story && S.story['s3_m4_horror']);
      },
      get text(){
        var gaze = (S.flags && S.flags.s3_horror_gaze) || 'watch';
        var watcher = (S.flags && S.flags.s3_horror_watcher) || 'back';
        var lines = [
          '又一面镜收进眼底时，掉出一页纸。纸很薄，边缘烧焦，一碰就掉渣。',
          '页首是一张目录。第一章，吃。第二章，看。第三章，镜子。',
          '第四章的标题涂掉了，涂得很黑，纸都磨破。'
        ];
        if(watcher === 'back'){
          lines.push('目录下面有一行小字：读者现在读到第三阶段。笔迹和天文台那个孩子一样。');
        }else{
          lines.push('目录下面有一行小字：读者现在读到第三阶段。字是倒着写的，像从纸背面透过来。');
        }
        if(gaze === 'descend'){
          lines.push('纸背面还有一句：你们放下去的那具身体，已经开始自己眨眼了。');
        }else if(gaze === 'mirror'){
          lines.push('纸背面还有一句：互相看的两个位面，已经忘了自己原来在看什么。');
        }else{
          lines.push('纸背面还有一句：你们一直没落地。天上的人越来越多了。');
        }
        lines.push('最后一行是刚显出来的：「别翻到最后一页。」');
        return lines;
      },
      choices: [
        { label: '收眼', desc: '把镜子连同里面的人一起收进眼底 · 解锁「主神空间」', act: function(){
          Stage.open('god');
          log('event','你们把镜子按进眼底。镜面凉了一下，随后成了你们的一部分。目录那页烧了一下，末行只剩半句话。');
          UI.dirty.add('all');
        } }
      ]
    },

    s3_m5_horror: {
      title: '多出来的坐标',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 3) return false;
        var n = (S.stats && S.stats.w3Planes) || 0;
        return n >= BAL('stage.v13.s3.m5') && !(S.story && S.story['s3_m5_horror']);
      },
      get text(){
        var firstlook = (S.flags && S.flags.s3_horror_firstlook) || 'look';
        var lines = [
          '又一片位面的名字刻上木牌那天，牌子自己翻了面。',
          '正面是一排名字。背面是一行坐标，笔迹是你们的。',
          '你们没写过。你们只是朝那个方向看了一眼。'
        ];
        if(firstlook === 'look'){
          lines.push('那个方向的天文台上，屏还亮着。屏前的人换了一个，又换了一个，灯一直没熄。');
        }else{
          lines.push('那个方向的天文台黑过一阵，后来又亮了。没有人添油，灯自己亮起来。');
        }
        lines.push('最后一片，就是天文台所在的世界。你们吃了一圈，最后吃回它。');
        lines.push('诸天在脚下薄了一层。薄到能看见下面四层叠着的东西，最上面那层还在动。');
        lines.push('教派把木牌重新挂好。风一吹，牌又翻了。');
        return lines;
      },
      choices: [
        { label: '看下一层', desc: '把眼睛贴到最上面那层皮上', act: function(){
          log('event','你们把眼睛贴上去。那层皮里有水声，像很多人在同时翻身。');
          UI.dirty.add('all');
        } }
      ]
    },

    s3_clear_horror: {
      title: '四层眼皮',
      when: function(){ return false; },
      get text(){
        var gaze = (S.flags && S.flags.s3_horror_gaze) || 'watch';
        var lines = [
          '又一片位面落进眼睛里，没有声音。',
          '你们站在诸天中间，脚下有了底。四个境的地基从底下浮上来，一层压一层，最上面那层还在动。',
          '每一层里都有一只眼，还没睁。你们把手按下去，第一层颤了一下。',
          '四层眼皮叠在一起，叠出一道缝。缝朝上。',
          '第一层里有水声。你们摊开手掌，指缝里沾着湿，很快干了，只剩盐。',
          '四境的第一层，叫洞天。'
        ];
        if(gaze === 'descend'){
          lines.push('你们降临过的那一个位面，成了第一层眼皮上的一道疤。疤很浅，信众每天来摸一遍。');
        }else if(gaze === 'mirror'){
          lines.push('互相看过的那两个位面，从此只朝同一个方向看。他们的孩子生下来先学抬头，路还走不稳。');
        }else{
          lines.push('你们始终没有落地。诸天开始习惯头顶上有东西，抬头的人越来越多。');
        }
        lines.push('身后那扇门里，诸天系统总司捞起第一个灵魂。网兜拖过虚空，留下一道白印。');
        lines.push('那个灵魂隔着镜面看你们，忽然看回来。');
        lines.push('又一个会看的。你们把它留下。');
        return lines;
      },
      choices: [
        { label: '睁开', desc: '第四阶段 · 窥梦境', act: function(){
          log('event','你们睁着眼，走进第一层梦。');
          UI.dirty.add('all');
        } }
      ]
    },

/* ============================================================
       第四阶段 · 洞天境
       ============================================================ */

    s4_enter_horror: {
      title: '第一层梦',
      when: function(){ return false; },
      get text(){
        var gaze = (S.flags && S.flags.s3_horror_gaze) || 'watch';
        var lines = [];
        lines.push('洞天境不是一个地方，是一层皮。教派叫它窥梦境，古书写作洞天。你们把最先收下的那个位面养在皮底下。');
        if(gaze === 'descend'){
          lines.push('你们把一小半意识放进一个位面，长成一具能站起来的形状。他们给它修殿，每天来给它擦眼睛。');
        }else if(gaze === 'mirror'){
          lines.push('那两个互相看过的位面，把眼睛刻在旗上，替你们打了很多年。打到最后，旗上只剩眼睛，没有人。');
        }else{
          lines.push('你们没有落地。洞天里的梦替你们落了地。');
        }
        lines.push('第一层里开始长东西。不是房子，是胃壁上一颗一颗的结节，每一颗都在做梦，梦里长出能吃的东西。');
        lines.push('你们管它叫产业。教派管它叫圣迹。');
        lines.push('一条暗河从洞天最底下流上来，一直流到你们够不着的地方。河面很静，静得能照见上面几层的眼睛。');
        lines.push('那是粮道。断一层，上面就饿。粮道不认人，只认层数。');
        lines.push('外面，诸天的文明也有一堵墙。他们把自己能理解的东西钉在墙上，一格一格，晾得整整齐齐。');
        lines.push('其中一格钉着「机道」。钉它的是一群会造机器的位面。');
        lines.push('你们伸手，把那格扯了下来。扯下来的时候，墙里面有什么东西叫了一声。墙没有塌，只是那一格后面，露出一个洞。');
        lines.push('洞里有一只眼睛，正在往外看。它看了你们很久，没有眨。');
        lines.push('你们没有把它挖出来。你们把它留在那里，让它替墙守门。从那天起，凡是研究机道的位面，抬头都会看见墙上有格空白。');
        lines.push('教派跟着你们，分不清梦和神迹，也分不清你们有几张脸。祭坛上坐着的那个人，很多年前在一座天文台上画过你们。');
        lines.push('洞天里也立起三样东西。立法台是一张空桌，四条腿，等一条法；你们不写，它就空着，教派每天来擦一遍。');
        lines.push('大道演化是四面墙，四个卷。墙上的字还没亮，要等第一茬梦粮收完，你们才顾得上点它。');
        lines.push('研究院在最里层，几张桌子，几个掳来的学者。他们不祷告，只问实验还能不能做。你们点头，他们就开始记录。');
        return lines;
      },
      choices: [
        { label: '先做梦粮', desc: '让梦先结出能吃的东西 · 解锁「境界」', act: function(){
          Stage.flag('s4_horror_start','dream');
          Stage.open('realm');
          Stage.flag('acadOpen', true); Stage.flag('daoEvoOpen', true);
          log('event','你们把梦往厚里养。第一层洞天里，结节一颗一颗亮起来。');
          UI.dirty.add('all');
        } },
        { label: '先通粮道', desc: '把暗河先修到上面去 · 解锁「境界」', act: function(){
          Stage.flag('s4_horror_start','road');
          Stage.open('realm');
          Stage.flag('acadOpen', true); Stage.flag('daoEvoOpen', true);
          log('event','你们先把粮道打通。暗河翻上来的时候，整层洞天都在发烫。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_m1_horror: {
      title: '第一个圣人',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 4) return false;
        var n = (S.devoured && S.devoured[0]) || 0;
        return n >= BAL('stage.v13.s4.m1') && !(S.story && S.story['s4_m1_horror']);
      },
      get text(){
        var start = (S.flags && S.flags.s4_horror_start) || 'dream';
        var watcher = (S.flags && S.flags.s3_horror_watcher) || 'back';
        var lines = [];
        if(start === 'road'){
          lines.push('粮道先通了。暗河从洞天底下冒上来，带着一股热气。教派说那是神的口水。');
        }else{
          lines.push('梦粮先熟了。第一颗结节裂开，里面掉出一小把发亮的米。教派跪了一地。');
        }
        lines.push('那个坐在祭坛上的人，坐了很久，不吃不睡。后来他睁开眼，说他听见了你们的沉默。');
        lines.push('他说沉默有边，边是热的。教派疯了，满城敲钟，敲裂了几口。剩下最后一口，没有人敢碰。');
        lines.push('他们把他住过的每一间屋子上的名字刮掉，把他读过的每一本书上的署名涂黑。他们管他叫第一圣人。祭坛上从此不点灯。');
        lines.push('你们记得他叫什么。每个字都记得。伊莱。这个名字没有第二个人念。');
        if(watcher === 'let'){
          lines.push('他画过很多张你们。教派把画挂在祭坛上，没有一张像你们。他说不要紧。');
        }else{
          lines.push('他眼窝里有一圈洗不掉的墨。那年他画你们，笔画太重。');
        }
        lines.push('教派每抹掉一次他的名字，你们就在所有信众的梦里写一遍。信众醒来，只记得牙疼。牙医查不出缘由。');
        lines.push('伊莱说他知道，他梦里看得最清楚。他问你们：是不是真的听见了。所有的梦静了一下，静里有很多只眼睛，同时转过来。他没有躲，把手摊开，掌心朝上。');
        lines.push('那些从吞掉的位面里拣回来的东西，你们一直留着。图纸、刻度、烧了一半的炉子。教派问为什么不吃，你们说，这些不能吃。');
        lines.push('大道演化那四面墙这时候亮了。字顺着墙往上爬，爬到哪一卷，哪一卷就厚一分。');
        return lines;
      },
      choices: [
        { label: '应他一声', desc: '让所有眼睛同时眨一下 · 解锁「大道演化」', act: function(){
          Stage.flag('s4_horror_saint','answer');
          Stage.open('dao');
          log('event','你们让所有眼睛同时眨了一下。伊莱在祭坛上笑出了声，笑着笑着就哭了。');
          UI.dirty.add('all');
        } },
        { label: '不应', desc: '让沉默保持它本来的样子 · 解锁「大道演化」', act: function(){
          Stage.flag('s4_horror_saint','silence');
          Stage.open('dao');
          log('event','你们没有应他。祭坛上的沉默压了很久，压成一屋子的灰。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_m2_horror: {
      title: '借一只眼',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 4) return false;
        var n = (S.devoured && S.devoured[0]) || 0;
        return n >= BAL('stage.v13.s4.m2') && !(S.story && S.story['s4_m2_horror']);
      },
      text: [
        '第二层梦裂开的时候，瞽来了。他身上带着外面的风，闻起来有烧过的铜味。他跪得比上次更低。',
        '他摊开手掌，掌心里托着一小截还在跳的灯芯。灯芯也在看你们。它看人的时候不眨，只是越烧越短。',
        '「这是天枢院巡猎人的眼睛。他们缝上眼皮之前，会先把眼睛挖出来，埋在自己造的镜子底下。镜子吃这个。」',
        '瞽把头低下去。「属下剜掉眼睛，是为了让您看属下，属下不看您。可属下要替您领路，就得认路。」',
        '「属下看不见，只能听。听了很多年，耳朵快磨破了。您能不能，借属下一只眼睛？」',
        '你们沉默了很久。瞽没有催，他跪着，背脊沉下去，梦粮在旁边噼啪地响。',
        '你们把一只很小的眼睛放进他的眼窝。瞳孔是你们的，眨不眨，由你们。',
        '瞽站起来，走了两步，又跪下去。「看见了。」他说，「属下看见了。」他说话时，声音在抖。',
        '同一天，诸天系统总司从镜子里捞起第一个魂。你们把它放进一个远得看不见的位面，配给它一双手。它在那头睁眼，看见自己的手，把手举起来，对着光看了很久。'
      ],
      choices: [
        { label: '给他一只', desc: '只借他一只眼睛', act: function(){
          Stage.flag('s4_horror_blind','one');
          log('event','一只眼睛进了瞽的眼窝。他走路的时候，头还是侧着，像在听。');
          UI.dirty.add('all');
        } },
        { label: '给他一双', desc: '让他看得比从前更清楚', act: function(){
          Stage.flag('s4_horror_blind','two');
          log('event','两只眼睛进了瞽的眼窝。他站在原地看了很久，然后说，原来您一直长这样。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_m3_horror: {
      title: '梦怎么养',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 4) return false;
        var n = (S.devoured && S.devoured[0]) || 0;
        return n >= BAL('stage.v13.s4.m3') && !(S.story && S.story['s4_m3_horror']);
      },
      get text(){
        var gaze = (S.flags && S.flags.s3_horror_gaze) || 'watch';
        var lines = [
          '洞天境快满了。满得走一步都挤。你们开始觉得不够。',
          '一个位面一个位面地记，太慢。梦粮一颗一颗地熟，圣人一天一天地老。瞽的眼窝里，那只借来的眼睛转得比你们还勤。'
        ];
        if(gaze === 'descend'){
          lines.push('把梦翻过来看，里面养着那个最虔诚的位面。信众还在给那具身体擦眼睛。');
        }else if(gaze === 'mirror'){
          lines.push('把梦翻过来看，里面两个位面还在互相看，看了很多年，谁也没先眨眼。');
        }else{
          lines.push('把梦翻过来看，里面没有位面，只有你们自己的眼睛。');
        }
        lines.push('梦有三种养法。教派替三种养法都想好了名字，抄在布上，挂在祭坛四面。');
        lines.push('养大了，能结粮。养瘦了，只够长一只眼睛。养醒了，所有意识都会睁开，一起看。');
        lines.push('三种养法，长出来的东西不一样。瞽在梦外等着。他没有眼睛，但他知道你们在看哪一边。');
        lines.push('伊莱坐在祭坛上，手里捏着一小撮梦粮。他把梦粮举起来，对着你们的方向。');
        lines.push('诸天等着你们选。你们选得越迟，梦粮熟得越快。教派把选的日子定在了月圆。');
        return lines;
      },
      choices: [
        { label: '做成梦粮', desc: '让梦结更多粮，产业长得更快', act: function(){
          Stage.flag('s4_horror_choice','grain');
          log('event','你们把梦往厚里养。洞天的胃壁上，结节一层压一层。');
          UI.dirty.add('all');
        } },
        { label: '只留一只', desc: '把所有眼睛收成一只，看得更远', act: function(){
          Stage.flag('s4_horror_choice','one_eye');
          log('event','你们把所有眼睛收成一只。它比诸天还大，也比诸天还静。');
          UI.dirty.add('all');
        } },
        { label: '全都醒来', desc: '让每一个意识都睁着，不再轮换', act: function(){
          Stage.flag('s4_horror_choice','all_awake');
          log('event','你们让每一个意识都睁着。从今往后，没有谁替谁睡。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_m4_horror: {
      title: '粮道断',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 4) return false;
        var n = (S.devoured && S.devoured[0]) || 0;
        return n >= BAL('stage.v13.s4.m4') && !(S.story && S.story['s4_m4_horror']);
      },
      get text(){
        var pick = (S.flags && S.flags.s4_horror_choice) || 'grain';
        var lines = [
          '月圆过后，粮道断了一次。',
          '断在第三层。上面两层饿了一夜，下面那层没有人知道。',
          '教派把断口糊上，用梦粮的壳。壳是空的，糊不住，第二天又开出新的口子。',
          '军团里开始有人做同一个梦：自己站在一条河边，河干了，河底全是没闭上的眼。'
        ];
        if(pick === 'grain'){
          lines.push('粮越多，饿得越快。洞天里堆着的梦粮自己少下去，像有谁夜里来吃。');
        }else if(pick === 'one_eye'){
          lines.push('你们只留了一只眼看洞天。别处出的事，要等它走进你们的视野，你们才知道。');
        }else{
          lines.push('所有意识都醒着。没有谁替谁睡，你们在梦里自己把梦粮吃掉，吃完也没有谁记得。');
        }
        lines.push('瞽来说，有人想下去看断口。他问准不准。');
        lines.push('你们看着断口。断口很整齐，像被什么咬过，一口咬断。');
        lines.push('你们没有立刻答。断口在下面，越裂越宽。');
        return lines;
      },
      choices: [
        { label: '放人下去', desc: '让瞽带人去看断口后面是什么', act: function(){
          Stage.flag('s4_horror_road','down');
          log('event','瞽带人下去。队伍走到一半，声音就断了。回来的人少了一半，谁也说不出少了谁。');
          UI.dirty.add('all');
        } },
        { label: '封死断口', desc: '把断口和下面那层一起封起来', act: function(){
          Stage.flag('s4_horror_road','seal');
          log('event','你们把断口封死。下面那层没有声音，封完以后，上面两层也不再觉得饿。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_m5_horror: {
      title: '洞天将满',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 4) return false;
        var n = (S.devoured && S.devoured[0]) || 0;
        return n >= BAL('stage.v13.s4.m5') && !(S.story && S.story['s4_m5_horror']);
      },
      get text(){
        var start = (S.flags && S.flags.s4_horror_start) || 'dream';
        var road = (S.flags && S.flags.s4_horror_road) || 'down';
        var lines = [
          '洞天满了。最后一颗结节裂开，掉出一把发亮的米。',
          '米落在胃壁上，胃壁合拢，把它吞了。',
          '你们把手贴在壁上。壁很薄，能摸到下一层的心跳。心跳很慢，慢得像别人的。'
        ];
        if(start === 'dream'){
          lines.push('梦粮堆成了山。教派数了很久，没数完，索性把山推平，盖了一座仓。');
        }else{
          lines.push('粮道修到了尽头。尽头是一堵墙，墙上没有门，只有一层薄薄的水汽。');
        }
        if(road === 'down'){
          lines.push('下去过的人里，有一个回来了。他不肯说断口后面是什么，只说自己在那底下看见了自己的背。');
        }else{
          lines.push('封死的断口再没开过。夜里偶尔有人听见封口下面有指甲刮的声音，刮一阵，停一阵。');
        }
        lines.push('瞽说，上面有人在等，等你们把这一层翻过去。');
        lines.push('你们抬头。上一层有光，光里有窗，窗后面有人在走动。');
        return lines;
      },
      choices: [
        { label: '翻过去', desc: '把第一层梦合上', act: function(){
          log('event','你们把第一层梦合上。合的时候，洞天里所有灯都朝上歪了一点。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_clear_horror: {
      title: '洞天圆满',
      when: function(){ return false; },
      get text(){
        var pick = (S.flags && S.flags.s4_horror_choice) || 'grain';
        var lines = [
          '洞天圆满的那一天，你们做了一个很长的梦。梦长到你们忘了自己在做梦。',
          '梦里你们是那个被吃掉的位面。你们在里面长大，成家，生小孩，看着天上多出一个洞。',
          '洞里有一只眼，低头看你们。你们在梦里抬头，对它笑了笑。',
          '然后梦醒了。你们醒的时候，嘴角有一点甜。',
          '洞天的胃壁合拢，把最后一颗梦粮吞了进去。吞得很慢。',
          '你们把手贴在胃壁上。壁很薄，能摸到下一层的心跳。心跳一下一下，像别人的。'
        ];
        if(pick === 'one_eye'){
          lines.push('你们把所有眼睛收成了一只。它比诸天还大，也比诸天还静。它看洞天的时候，洞天只剩一个。');
        }else if(pick === 'all_awake'){
          lines.push('每一个意识都醒着。教派说，神在所有人脑子里同时说话，说的不是同一句。');
        }else{
          lines.push('梦粮堆成了山。教派把第一颗梦粮的空壳供在最中间，每天往里面添一点香。');
        }
        lines.push('千界境的门槛在前面。千界里能同时养很多界，你们得学会同时看。');
        lines.push('在学会之前，先得决定：哪一层先醒。教派替你们想了很多个名字，最后一个也没说出来。');
        return lines;
      },
      choices: [
        { label: '往上看', desc: '第五阶段 · 千瞳境', act: function(){
          log('event','你们一层一层往上看。千界在梦上面排开，像一千扇没关紧的窗。');
          UI.dirty.add('all');
        } }
      ]
    }

  };

  Object.assign(d.events, E);

})();

/* v13.1 · 恐怖线番外：诸天里的其他眼睛与洪荒来客 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['horror'] = R['horror'] || { events:{}, cutscenes:{}, endings:{} };
  function planes(){ return (S.stats && S.stats.w3Planes) || 0; }
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function horrorLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'horror'; }

  Object.assign(d.events, {

    s3_fa_horror: {
      title: '另一双眼睛',
      when: function(){
        return horrorLine() && stageOf() === 3 && planes() >= 3 && !seen('s3_fa_horror');
      },
      get text(){
        return [
          '又一片位面还没入口，你们先看见了别的眼睛。',
          '不是你们的。它们趴在世界壁外面，一排一排，比你们小，也比你们密。',
          '瞽贴着壁听了一会儿，说那边也在数。数法跟你们不一样，数到一半会停下来，等一等。',
          '你们把视线挪过去。那边立刻挪开，像两只手在同一张桌上抢同一副牌。',
          '旧档上记过这种东西：同为观测者，先看见的吃世界，后看见的吃先看见的。',
          '你们面前那个世界，还不晓得有两拨人在看它。它照常天亮，照常有人出门。'
        ];
      },
      choices: [
        { label: '对视', desc: '看回去，看谁先眨眼。', act: function(){
          Stage.flag('s3_horror_other','stare');
          Stage.grant(1);
          log('event','你们一起转过去。那边的眼睛没有退，反而又多了一层。看你们的，比你们看见的多。');
          UI.dirty.add('all');
        } },
        { label: '让开', desc: '把这一格让出去，换一处没人看的。', act: function(){
          Stage.flag('s3_horror_other','yield');
          Stage.grant(0.6);
          log('event','你们把视线挪开。那排眼睛立刻伏下去，伏得很快，像早就等着这一格。');
          UI.dirty.add('all');
        } }
      ]
    },

    s3_fb_horror: {
      title: '白塔的信',
      when: function(){
        return horrorLine() && stageOf() === 3 && planes() >= 5 && !seen('s3_fb_horror');
      },
      get text(){
        return [
          '信是从世界壁的缝里塞进来的。信封没有邮戳，只写着你们的名字。',
          '你们没有名字。可信上写得很准，一个字不多。',
          '拆开，里面是一张白纸。纸自己念了起来，念的是你们吃过的第一个位面的方言。',
          '念完，纸背浮出几枚印章。白塔巫师会。七个握着真名的人。',
          '信末只有一句：名字在我们手上，来不来，随你。',
          '瞽问要不要烧。他看不见，但他闻得到纸上的墨，说墨是陈的，写了很久。'
        ];
      },
      choices: [
        { label: '拆到底', desc: '看看七枚印章后面还压着什么。', act: function(){
          Stage.flag('s3_horror_white','open');
          Stage.grant(0.9);
          log('event','你把信拆到底。最后一层纸里包着一根白发，发梢系着一个死结。瞽摸了半天，说这是真名。');
          UI.dirty.add('all');
        } },
        { label: '烧掉', desc: '不接这个名字。', act: function(){
          Stage.flag('s3_horror_white','burn');
          Stage.grant(0.6);
          log('event','你把信烧了。火里有人念了一遍你们的名字，念到一半断了，像被谁捂住了嘴。');
          UI.dirty.add('all');
        } }
      ]
    },

    s3_fc_horror: {
      title: '旧档·牧场',
      when: function(){
        return horrorLine() && stageOf() === 3 && planes() >= 6 && !seen('s3_fc_horror');
      },
      get text(){
        return [
          '又一片位面吃完，旧档从它核里掉出来。',
          '档上画着一片草原，划成许多格，一格挨着一格。每格睡着一团黑，旁边标着斤两。',
          '你们的格子压在最下面，长势一栏写着良好。',
          '再往后一页是空的，只印着两个栏：出栏日，收购人。',
          '瞽听完，很久没说话。他说，原来我们不是在看诸天，是诸天在看我们长肉。',
          '他把档折好，塞进自己空着的眼窝里，说这样看得清一点。'
        ];
      },
      choices: [
        { label: '记下这两栏', desc: '把出栏日和收购人空着，等它自己填。', act: function(){
          Stage.flag('s3_horror_pasture','remember');
          Stage.grant(1);
          log('event','你把两栏抄进名册。抄完，名册自己多出一页，页首只有两个字：待宰。');
          UI.dirty.add('all');
        } },
        { label: '把档吞了', desc: '连那些格子一起咽下去，谁也别看。', act: function(){
          Stage.flag('s3_horror_pasture','eat');
          Stage.grant(1.3);
          log('event','你把旧档吞了。吞下去以后，洞天里静了几日。后来，你们的胃里开始有人数数。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_fa_horror: {
      title: '祖巫的梦',
      when: function(){
        return horrorLine() && stageOf() === 4 && dev(0) >= BAL('stage.v13.s4.m1') && !seen('s4_fa_horror');
      },
      get text(){
        return [
          '洞天里开始下血。',
          '血是从梦里渗进来的。梦本来只有梦粮，这几天粮壳上全是红点。',
          '十二祖巫里有人不信低语。他不闭眼，也不睡，他把血滴进别人的梦，看谁敢接。',
          '教派的人接了。接完那一夜，全教派做同一个梦：一个没有脸的巨人站在洞口，问，你们看的那个东西，敢不敢让我看。',
          '你们没有答。梦里的巨人就自己往里走。走一步，洞天的壁薄一分。',
          '瞽说，他不怕看。他怕的是被看。'
        ];
      },
      choices: [
        { label: '放进来', desc: '让不怕低语的人，也听一听。', act: function(){
          Stage.flag('s4_horror_zu','in');
          Stage.grant(1.2);
          log('event','你把梦门开了。巨人走进来，走了几步，停住。他说，这里太静了。静得比我还不像活的。');
          UI.dirty.add('all');
        } },
        { label: '把梦关上', desc: '血不许进门。', act: function(){
          Stage.flag('s4_horror_zu','shut');
          Stage.grant(0.8);
          log('event','你把梦关上。门合拢的时候，巨人没有拦。他只说了一句：你关得住梦，关不住血。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_fb_horror: {
      title: '收容者的名录',
      when: function(){
        return horrorLine() && stageOf() === 4 && dev(0) >= BAL('stage.v13.s4.m2') && !seen('s4_fb_horror');
      },
      get text(){
        return [
          '名录是随一批梦粮一起送来的。封皮上印着一间病房的门。',
          '零号病房。收容者。',
          '名录第一页写着：收容物，编号未定。特征：会看人，看完不走。建议：收容。',
          '第二页是空白的，只等填一个名字。',
          '随名录附了一张便条：你我都是收东西的。你收世界，我收你这样的东西。先签个名，日后好认。',
          '瞽把名录举到你们面前。他的眼窝里那只借来的眼睛，一直盯着那页空白。'
        ];
      },
      choices: [
        { label: '签收', desc: '在空白页上写下自己的编号。', act: function(){
          Stage.flag('s4_horror_ward','sign');
          Stage.grant(1);
          log('event','你在空白页上写下了自己的编号。写完，纸上的门开了一条缝，缝里有灯，灯下有人排队。');
          UI.dirty.add('all');
        } },
        { label: '退回', desc: '把名录原样塞回梦粮里。', act: function(){
          Stage.flag('s4_horror_ward','return');
          Stage.grant(0.7);
          log('event','你把名录退回去。第二天梦粮少了一袋，袋口整齐，像有人来取走了自己的东西。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_fc_horror: {
      title: '星海档案',
      when: function(){
        return horrorLine() && stageOf() === 4 && dev(0) >= BAL('stage.v13.s4.m4') && !seen('s4_fc_horror');
      },
      get text(){
        return [
          '一队舰从虚空海的暗处开过来。舰身是铁的，没有神像，只有编号。',
          '星海帝国。他们不信神，信档案。每到一个世界，先建档案，再开炮。',
          '他们给你们建了一个编号，编在自然现象类。档案第一句：目标不具备意志，仅表现为持续注视。',
          '第二句：建议以无人舰持续观测，禁止近距离接触。',
          '瞽听完，笑了一声。他说，他们把我们写成天气了。',
          '舰没有开炮。它们只是排成一行，把镜头对准你们，然后开始记。'
        ];
      },
      choices: [
        { label: '让舰沉', desc: '把铁壳子拖进眼底。', act: function(){
          Stage.flag('s4_horror_star','sink');
          Stage.grant(1.3);
          log('war','你把那排舰拖进眼底。铁壳子在里面撞了很久，最后安静下来。档案没有断，还在自己记。');
          UI.dirty.add('all');
        } },
        { label: '让他们记', desc: '看看他们能记到第几页。', act: function(){
          Stage.flag('s4_horror_star','record');
          Stage.grant(0.9);
          log('event','你没有动。舰队记了很久，册子堆到舱顶。最新那本第一页写着：观测者开始反过来观测观测者。');
          UI.dirty.add('all');
        } }
      ]
    }

  });
})();

/* v13.1 · 恐怖线第五阶段番外：血海 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['horror'] = R['horror'] || { events:{}, cutscenes:{}, endings:{} };
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function horrorLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'horror'; }

  Object.assign(d.events, {
    s5_fa_horror: {
      title: '血海的路',
      when: function(){
        return horrorLine() && stageOf() === 5 && dev(1) >= BAL('stage.v13.s5.m1') && !seen('s5_fa_horror');
      },
      get text(){
        return [
          '冥河的信是一小瓶血。瓶塞一拔，血自己铺成一条路，路的尽头是海。',
          '血海里泡着很多人。他们没死，也没活，眼睛都睁着，眼珠跟着一个看不见的方向转。',
          '冥河的声音从水里传上来：这些人都是被看疯的。你把诸天看疯了，我替你收着。',
          '「路可以借你走。」他说，「价钱不高：每走一次，留一双眼睛在我海里。」',
          '瞽摸着瓶口，说这血是热的。热的血，说明底下还有东西在动。'
        ];
      },
      choices: [
        { label: '买路', desc: '留一双眼睛，换一条近路。', act: function(){
          Stage.flag('s5_horror_blood','buy');
          Stage.grant(1);
          log('event','你留了一双眼睛在血海里。路通了，近了很多。那双眼在水里一直睁着，朝你们的方向。');
          UI.dirty.add('all');
        } },
        { label: '抢路', desc: '海也是诸天的一部分，凭什么买。', act: function(){
          Stage.flag('s5_horror_blood','rob');
          Stage.grant(1.4);
          log('war','你把血海撕开一条口子。冥河没有拦，只在水底笑：抢路的，最后都要还路。');
          UI.dirty.add('all');
        } }
      ]
    }
  });
})();

/* v13.1 · 恐怖线 s5-s6 势力站队分叉 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['horror'] = R['horror'] || { events:{}, cutscenes:{}, endings:{} };
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function horrorLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'horror'; }

  Object.assign(d.events, {

    s5_fb_horror: {
      title: '白塔的约',
      when: function(){
        return horrorLine() && stageOf() === 5 && dev(1) >= BAL('stage.v13.s5.m2') && !seen('s5_fb_horror');
      },
      get text(){
        var g = facState('guild').att;
        var w = facState('ward').att;
        var lines = [
          '白塔的信来了第二次。这回不是纸，是一只白鸟，落在瞽的肩上。',
          '鸟嘴里衔着三样东西：一枚白塔的印、一张零号病房的收容单、一根没有系结的白发。',
          '三样东西摆开，就是三条路。',
          '白塔说，签了印，他们替你们把真名锁住，诸天再没人能叫你们。',
          '收容者说，签了单，他们替你们把看人的东西收起来，包括你们自己。',
          '那根白发什么都没说。它只是躺在桌上，一点一点伸直。'
        ];
        if(g < 0){
          lines.push('白鸟的爪子上系着一条黑线。白塔不是来信，是来取上回的东西：锁名那一次，他们没把东西给全。');
        }
        if(w < 0){
          lines.push('收容单背面多出一行。零号病房说，上回那只柜子已经腾出来了，这回不挑，什么都收。');
        }
        lines.push('瞽说，三样他都摸过了。他说，第三样最轻。');
        return lines;
      },
      choices: [
        { label: '签白塔', desc: '让七个真名持有者替你们锁名。',
          when: function(){ return facState('guild').att >= 0; },
          act: function(){
          Stage.flag('s5_horror_camp','tower');
          Stage.grant(1);
          log('event','你在白塔的印上按了一下。按下去的时候，诸天里所有叫你们名字的声音，同时哑了半拍。');
          var g=facState('guild'); g.att=Math.min(200,g.att+15);
          var t=facState('tianshu'); t.att=Math.min(200,t.att+10);
          var d2=facState('dao'); d2.att=Math.max(0,d2.att-10);
          UI.dirty.add('all');
        } },
        { label: '签白塔，先还东西', desc: '东西不还，名字锁不牢。',
          when: function(){ return facState('guild').att < 0; },
          act: function(){
          Stage.flag('s5_horror_camp','tower');
          Stage.grant(0.4);
          log('event','你先把欠的东西还了。白鸟收下，才把印放下。按印的时候，诸天里叫你们名字的声音哑了半拍，比上回短。');
          var g=facState('guild'); g.att=Math.min(200,g.att+10);
          var t=facState('tianshu'); t.att=Math.min(200,t.att+10);
          var d2=facState('dao'); d2.att=Math.max(0,d2.att-10);
          UI.dirty.add('all');
        } },
        { label: '签收容单', desc: '让零号病房把看人的东西收起来。', act: function(){
          Stage.flag('s5_horror_camp','ward');
          var w = facState('ward').att;
          Stage.grant(w < 0 ? 0.6 : 1.1);
          if(w < 0){
            log('event','你在收容单上按了手印。院长先收走一样东西，才把单子收进抽屉：收容物入柜后，不再观测，也不再被观测。');
          }else{
            log('event','你在收容单上按了手印。单子背面印着一行小字：收容物入柜后，不再观测，也不再被观测。');
          }
          var wf=facState('ward'); wf.att=Math.min(200,wf.att+35);
          var g=facState('guild'); g.att=Math.max(0,g.att-5);
          UI.dirty.add('all');
        } },
        { label: '什么都不签', desc: '名字、眼睛、路，都自己拿着。', act: function(){
          Stage.flag('s5_horror_camp','none');
          Stage.grant(0.8);
          log('event','你把三样东西推了回去。白鸟叼起它们飞走，飞到半空，那根白发自己断了。');
          var w=facState('ward'); w.att=Math.max(0,w.att-15);
          var g=facState('guild'); g.att=Math.max(0,g.att-5);
          UI.dirty.add('all');
        } }
      ]
    },

    s6_fa_horror: {
      title: '封眼之法',
      when: function(){
        return horrorLine() && stageOf() === 6 && dev(2) >= BAL('stage.v13.s6.m2') && !seen('s6_fa_horror');
      },
      get text(){
        var w = facState('ward').att;
        var lines = [
          '法则境里，你们头一回能给自己的眼睛立法。',
          '教派把三种法写在三面布上：封、分、留。',
          '封：把所有眼睛封死，连自己的名字一起封进去。诸天从此没有观测者。',
          '分：把眼睛分给诸天，谁抬头，谁就替你们看。',
          '留：什么都不做，继续看。看到最后，看的人和被看的人一起老。',
          '伊莱站在布前，问了一句：你们怕的，是没有眼睛，还是没有人看你们。'
        ];
        if(w < 0){
          lines.push('布后面站着几个穿白褂的人。他们不写字，只说一句：柜子到期了，封眼之前，先把上回留下的东西交出来。');
        }
        lines.push('瞽没有答。他把那只借来的眼睛按在封字上，按了很久。');
        return lines;
      },
      choices: [
        { label: '封', desc: '把眼睛和名字一起封死。', act: function(){
          Stage.flag('s6_horror_creed','seal');
          var w = facState('ward').att;
          Stage.grant(w < 0 ? 0.6 : 1.2);
          if(w < 0){
            log('event','你选了封。零号病房先在这条法上按了印，才腾出一只柜。封字自己卷了起来，瞽把线收进眼窝，说他先去探路。');
          }else{
            log('event','你选了封。布上的封字自己卷了起来，卷成一根线。瞽把线收进眼窝，说他先去探路。');
          }
          UI.dirty.add('all');
        } },
        { label: '分', desc: '把眼睛分给诸天，让所有人替你们看。', act: function(){
          Stage.flag('s6_horror_creed','share');
          Stage.grant(1.3);
          log('event','你选了分。那天夜里，诸天里头一回有这么多人在同一时刻抬头。');
          UI.dirty.add('all');
        } },
        { label: '留', desc: '什么都不做，继续看。', act: function(){
          Stage.flag('s6_horror_creed','watch');
          Stage.grant(1);
          log('event','你选了留。三面布一起落下来，盖住祭坛。从今往后，看这件事不再需要理由。');
          UI.dirty.add('all');
        } }
      ]
    }

  });
})();

/* v13.1 · 恐怖线续：野生穿越者与律贼 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['horror'] = R['horror'] || { events:{}, cutscenes:{}, endings:{} };
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function horrorLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'horror'; }

  Object.assign(d.events, {

    s3_fd_horror: {
      title: '照夜盟的灯',
      when: function(){
        if(!horrorLine()) return false;
        if(stageOf() !== 3) return false;
        var n = (S.stats && S.stats.w3Planes) || 0;
        return n >= BAL('stage.v13.s3.m4') && !seen('s3_fd_horror');
      },
      get text(){
        return [
          '第四面布挂上去那天，教派在诸天边上捡到一盏灯。',
          '灯是自己走来的。灯罩上有一道裂纹，用金线箍着，灯下跟着一个白眉老头，走一步，灯晃一下。',
          '他自称陆沉舟，照夜盟的掌灯人。他说他师父也吃位面，后来被更大的嘴吃了。他给所有吃位面的点灯，看谁先回头认人。',
          '「你们不吃饭。」他说，「你们只看。看和吃，哪个更像回头。」',
          '他身后停着一条船，船身刷着万界同盟的编号。舱里挤满从烧掉的位面撤出来的人，同盟撤人，不撤灯。',
          '瞽摸了摸灯罩，说灯油是冷的。冷的灯，烧的是别人最后一点念想。'
        ];
      },
      choices: [
        { label: '借灯照路', desc: '让灯替你们照一段黑。', act: function(){
          Stage.flag('s3_horror_lamp','lend');
          Stage.grant(0.7);
          log('event','陆沉舟把灯递过来。灯照到的地方，梦壁薄了一层，底下的人抬起头，正好对上你们。');
          var a=facState('alliance'); a.att=Math.min(200,a.att+10);
          var g=facState('guild'); g.att=Math.min(200,g.att+5);
          UI.dirty.add('all');
        } },
        { label: '收灯入梦', desc: '灯也是念想，念想也能吃。', act: function(){
          Stage.flag('s3_horror_lamp','take');
          Stage.grant(1.2);
          log('war','你们把灯收进梦里。陆沉舟没有拦，只说：吃了灯，就没人替你们回头了。同盟的船连夜开走，灯一盏也没留下。');
          var a=facState('alliance'); a.att=Math.max(0,a.att-10);
          UI.dirty.add('all');
        } },
        { label: '还他灯', desc: '不借，也不吃，看他自己走到哪。', act: function(){
          Stage.flag('s3_horror_lamp','free');
          Stage.grant(0.9);
          log('event','你们把灯还回去。陆沉舟提着灯往黑暗里走，走很远，灯还亮着。');
          var a=facState('alliance'); a.att=Math.min(200,a.att+5);
          UI.dirty.add('all');
        } }
      ]
    },

    s5_fc_horror: {
      title: '野生穿越者',
      when: function(){
        return horrorLine() && stageOf() === 5 && dev(1) >= BAL('stage.v13.s5.m3') && !seen('s5_fc_horror');
      },
      get text(){
        return [
          '教派抓回来一个人。他没有系统，也没有神谕，只有一本写满字的笔记。',
          '他说他来自一个没有神秘的世界，读过一本叫《诸天》的书。书里写你们会来，写到第几章，你们就该吃哪一个位面。',
          '「我知道下一章。」他说，「放我走，我把下一章背给你听。」',
          '瞽把笔记翻了一遍，说字是真的，墨是旧的，像写了很多年。',
          '笔记最后一页画着你们。画得很准，准到连眼窝里那只借来的眼睛都画上了。',
          '他说他画了很多遍。前面都画错，最后一遍才画对。'
        ];
      },
      choices: [
        { label: '用他', desc: '让他把下一章背完，再决定。', act: function(){
          Stage.flag('s5_horror_seer','use');
          Stage.grant(1.2);
          log('event','他背了几页。再往下，他停住，说这一页书里没有，是他自己写的。');
          UI.dirty.add('all');
        } },
        { label: '吃他', desc: '会预知的人，留着太吵。', act: function(){
          Stage.flag('s5_horror_seer','eat');
          Stage.grant(1.4);
          log('war','你把他吃了。那本笔记落在地上，自己翻到了最后一页。');
          var d2=facState('dao'); d2.att=Math.max(0,d2.att-10);
          log('event','笔记最后一页写着八个字：你们会吃，也会被吃。天道那边把这一页收了去，当作证词。');
          UI.dirty.add('all');
        } },
        { label: '放他', desc: '让他带着最后一遍画走。', act: function(){
          Stage.flag('s5_horror_seer','free');
          Stage.grant(0.8);
          log('event','你放他走。他走到门口，回头说：书里没写你们会放人。这一页，也是我加的。');
          UI.dirty.add('all');
        } }
      ]
    },

    s6_fb_horror: {
      title: '律贼',
      when: function(){
        return horrorLine() && stageOf() === 6 && dev(2) >= BAL('stage.v13.s6.m3') && !seen('s6_fb_horror');
      },
      get text(){
        return [
          '法则境丢了一条法则。',
          '不是被吃，是被偷。偷得很干净，连痕迹都带走了。',
          '贼留下一张名片，名片是半透明的，上面写着：律贼，专偷不该有的东西。',
          '他在名片背面加了一行：你的眼睛，我借一只。过几天就还。',
          '过了几天，你们少了一只眼睛。那只眼睛在诸天里到处走，替律贼看各处法则的锁。',
          '瞽摸着自己的空眼窝，说这贼有规矩，偷了会还。可他还回来的，未必是原来那只。'
        ];
      },
      choices: [
        { label: '抓他', desc: '偷到你们头上，就得留下点什么。', act: function(){
          Stage.flag('s6_horror_thief','catch');
          Stage.grant(1.3);
          log('war','你顺着那只眼睛找过去，把律贼堵在一条法则的缝里。他笑，说你这双眼睛比我偷过的都好。');
          var g=facState('guild'); g.att=Math.max(0,g.att-10);
          log('event','你们堵住律贼的消息传得很快。白塔把你们的真名又誊了一遍，誊在更厚的一页上。');
          UI.dirty.add('all');
        } },
        { label: '跟他换', desc: '一只眼睛，换一条法则的锁。', act: function(){
          Stage.flag('s6_horror_thief','trade');
          Stage.grant(1.1);
          log('event','你把眼睛送给他，换回一把没有孔的锁。锁握在手里，什么也锁不住，什么也开不了。');
          UI.dirty.add('all');
        } },
        { label: '由他去', desc: '反正他会还。', act: function(){
          Stage.flag('s6_horror_thief','let');
          Stage.grant(0.9);
          log('event','你没有追。后来，眼睛回来了，颜色不对，看东西也偏了一点。');
          UI.dirty.add('all');
        } }
      ]
    }

  });
})();

/* v13.1 · 恐怖线洪荒正面戏：圣人闭眼与天道无眼 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['horror'] = R['horror'] || { events:{}, cutscenes:{}, endings:{} };
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function horrorLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'horror'; }

  Object.assign(d.events, {

    s6_fc_horror: {
      title: '圣人闭眼',
      when: function(){
        return horrorLine() && stageOf() === 6 && dev(2) >= BAL('stage.v13.s6.m4') && !seen('s6_fc_horror');
      },
      get text(){
        return [
          '女娲来的时候，先闭了所有人的眼。',
          '她没有弄瞎谁。她让诸天同时闭眼。那一刻，你们看不见任何东西。',
          '「你们靠看吃饭。」她的声音在闭着的世界里响，「我让你们看不见，你们还吃什么。」',
          '瞽摸黑站起来，说他还听得见。女娲说，听得见更好，听着。',
          '黑暗里有三清在数法则，一声一声，像敲木鱼。',
          '你们的眼窝开始发烫。那不叫疼。眼窝在催你们睁。'
        ];
      },
      choices: [
        { label: '硬睁', desc: '把闭上的眼一只只撑开。', act: function(){
          Stage.flag('s6_horror_saint','force');
          Stage.grant(1.4);
          var h=facState('honghuang'); h.att=Math.max(0,h.att-25);
          log('war','你把眼睛硬撑开。诸天跟着一起睁开，睁开时，天上多了一道血口子。');
          UI.dirty.add('all');
        } },
        { label: '顺着闭', desc: '闭着听，听她们怎么数。', act: function(){
          Stage.flag('s6_horror_saint','close');
          Stage.grant(1.1);
          var h=facState('honghuang'); h.att=Math.min(200,h.att+15);
          log('event','你闭上眼。三清数到某处，停了。女娲说：听见了就好。黑退了。');
          UI.dirty.add('all');
        } },
        { label: '换一双耳', desc: '不要眼睛了，把耳朵换成新的。', act: function(){
          Stage.flag('s6_horror_saint','ear');
          Stage.grant(1.2);
          log('event','你把眼睛摘下来，换了一双耳。从此诸天在你这里没有了光，只剩下响。');
          UI.dirty.add('all');
        } }
      ]
    },

    s7_fc_horror: {
      title: '天道无眼',
      when: function(){
        return horrorLine() && stageOf() === 7 && dev(3) >= BAL('stage.v13.s7.m2') && !seen('s7_fc_horror');
      },
      get text(){
        return [
          '中央天道没有眼睛。',
          '它站在彼岸门口，是一片没有边的白。白里什么都没有，所以你们看不见它，它也看不见你们。',
          '「你们吃的是被看见的东西。」它的声音从白里出来，「看不见的，你们吃不动。」',
          '你们试着看。白把视线吞了。你们试着低语，白把声音也吞了。',
          '瞽说，它跟你们一样，都是靠吞东西活着。只是它吞的是看。',
          '白往前挪了一寸。你们头一回觉得，自己才是被看的那一个。'
        ];
      },
      choices: [
        { label: '用触觉', desc: '看不见，就伸手摸它的边。', act: function(){
          Stage.flag('s7_horror_dao','touch');
          Stage.grant(1.2);
          log('event','你伸手摸白。白有边，边是软的，摸上去像摸一张闭着的眼皮。');
          UI.dirty.add('all');
        } },
        { label: '用名字', desc: '叫它的名字，让它自己睁开。', act: function(){
          Stage.flag('s7_horror_dao','name');
          Stage.grant(1.4);
          var d2=facState('dao'); d2.att=Math.max(0,d2.att-20);
          log('war','你叫了天道的名字。白里裂开一道缝，缝里全是没闭上的眼。');
          UI.dirty.add('all');
        } },
        { label: '退', desc: '这一局不进。', act: function(){
          Stage.flag('s7_horror_dao','back');
          Stage.grant(0.9);
          log('event','你退回门里。白没有追，只在门口站了很久，像在替谁守夜。');
          UI.dirty.add('all');
        } }
      ]
    }

  });
})();


/* ---------- horror · b_s5_s6.js ---------- */
/* 噬界者·诸天纪 v13 · 恐怖线 · 第五阶段 / 第六阶段
 * 依 CONTRACT 第2节 IIFE + Object.assign 结构。
 * 只写 window.__STAGETEXT['horror']，不碰主程序、不写 STORY_EVENTS。 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['horror'] = R['horror'] || { events:{}, cutscenes:{}, endings:{} };

  var E = {

    /* ============================================================
       第五阶段 · 千界境
       ============================================================ */

    s5_enter_horror: {
      title: '千界',
      when: function(){ return false; },
      get text(){
        var begin = (S.flags && S.flags.s5_horror_begin) || 'planes';
        var pick = (S.flags && S.flags.s4_horror_choice) || 'grain';
        var lines = [
          '千界境是一层楼。楼很高，望不见顶，也望不见底。你们站在楼梯口，听见上面和下面同时有人走动，脚步声叠在一起，分不清哪一层是活人。',
          '一层楼里塞着一千个界。界与界之间只隔一层薄雾，雾后面有东西在喘。',
          '你们可以同时看很多个位面。它们挂在那里，像一千扇没关紧的窗。窗后面都有人在走动，有人抬头，正好和你们对上。'
        ];
        if(begin === 'cult'){
          lines.push('你们先看教派。教派比诸天吵，祷告声撞在楼壁上，撞回来，又撞出去。');
        }else{
          lines.push('你们先看诸天。诸天比教派大，大到你们看了很久，才想起下面还有人在等。');
        }
        lines.push('身后那扇门换了一块匾：诸天轮回总司。匾是新的，边上的漆还没干。');
        lines.push('门里不再一个一个捞魂。它把梦编成网，网眼里全是眼睛。网是从海底往天上编的。');
        lines.push('你们开始批量投放眼。一个位面放一双，一颗心放一只。放出去的眼会累，会在半夜自己闭上。闭上的，你们就换一只。');
        lines.push('律法也要立了。立之前，得先有人念出来。你们得先定义，什么叫真的。这件事比吃难。');
        lines.push('四方势力的名帖送到门下。天枢院。万藏楼。无相寺。混沌神魔。');
        lines.push('第四张帖子上没有字，只有一截尾巴印。你们把四张名帖按顺序摆好，第四张摆在最上面。摆好之后，你们发现第四张比别的都重。');
        if(pick === 'one_eye'){
          lines.push('千界里只挂着一只眼睛。看千界时，千界也只剩一个。');
        }else if(pick === 'all_awake'){
          lines.push('每一个意识都醒着。千界里到处是你们在说话，说着说着就撞在一起，谁也不肯停。');
        }else{
          lines.push('千界里已经铺满梦粮田。田里的人低着头，没有人抬起来。');
        }
        lines.push('教派里的人越来越多。人多的地方，话就多。');
        return lines;
      },
      choices: [
        { label: '看诸天', desc: '先看窗外那一千个界 · 解锁「势力」', act: function(){
          Stage.flag('s5_horror_begin','planes');
          Stage.open('fac');
          log('event','你们先看窗外。窗外一千个界同时亮了一下，又同时暗下去。');
          UI.dirty.add('all');
        } },
        { label: '看教派', desc: '先看门里那一群人 · 解锁「势力」', act: function(){
          Stage.flag('s5_horror_begin','cult');
          Stage.open('fac');
          log('event','你们先看门里。教派跪了满殿，祷告声撞在一起，听不清在求什么。');
          UI.dirty.add('all');
        } }
      ]
    },

    s5_m1_horror: {
      title: '教派分裂',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 5) return false;
        var n = (S.devoured && S.devoured[1]) || 0;
        return n >= BAL('stage.v13.s5.m1') && !(S.story && S.story['s5_m1_horror']);
      },
      get text(){
        var begin = (S.flags && S.flags.s5_horror_begin) || 'planes';
        var saint = (S.flags && S.flags.s4_horror_saint) || 'silence';
        var lines = [];
        if(begin === 'cult'){
          lines.push('你们先看教派。他们的祷告吵成一片。');
        }else{
          lines.push('你们先看诸天。看了一圈，再把视线收回来。');
        }
        lines.push('教派分成三片。分得很快，边角先散开，散开的地方露出底下的人。');
        lines.push('一片说你们是神。他们在广场上立像，像没有脸，披上金袍，金袍下面什么也没有。');
        lines.push('一片说你们是灾。他们把你们的名字刻在灾年的木牌上，年年烧。烧完的灰，他们拌进饭里吃。');
        lines.push('第三片人最少，也最安静。他们跪在旷野里，不说话，只等天上有东西落下来。他们等的是再看一眼。等不到，就等下一眼。');
        if(saint === 'answer'){
          lines.push('灾派说，第一圣人真的听见了。可神只跟一个人说话，剩下的人算什么。');
        }else{
          lines.push('灾派说，第一圣人听见的是他自己的回声。神从来没有说过话。');
        }
        lines.push('神派把灾派的祭坛砸了，灾派把神派的像泼了粪。第三片人还是跪着。');
        lines.push('你们看见三片人的影子，在同一个地方叠着。叠出来的形状有点眼熟。立法还悬在天上，你们得决定，先听谁说完。');
        return lines;
      },
      choices: [
        { label: '让圣人说', desc: '听神派把话说完', act: function(){
          Stage.flag('s5_horror_voice','saint');
          log('event','你们让第一圣人开口。他一开口，广场上就静了。');
          UI.dirty.add('all');
        } },
        { label: '让灾派说', desc: '听听骂你们的那一套', act: function(){
          Stage.flag('s5_horror_voice','ruin');
          log('event','你们让灾派开口。他们骂得很响，骂着骂着，自己也跪下了。');
          UI.dirty.add('all');
        } }
      ]
    },

    s5_m2_horror: {
      title: '四方来客',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 5) return false;
        var n = (S.devoured && S.devoured[1]) || 0;
        return n >= BAL('stage.v13.s5.m2') && !(S.story && S.story['s5_m2_horror']);
      },
      get text(){
        var tian = (S.flags && S.flags.s3_horror_tianshu) || 'stare';
        var lines = [
          '第二层梦结出来的时候，门下坐了四位客人。',
          '天枢院来的是一位执笔官，白袍，身后背着七面小镜子。他走路时，镜子互相碰，响得很轻。他落座时，七面镜子一起转向你们。镜子里全是白的。'
        ];
        if(tian === 'blink'){
          lines.push('「当年你们对我们眨过一只眼。」他说，「我们记着。」');
        }else{
          lines.push('「当年你们一只眼都不闭。」他说，「我们挖了更多的眼来记。」');
        }
        lines.push('万藏楼来的一个算盘不离手的胖子。他连行礼都在算。算盘珠子响一下，他眼皮就跳一下。「诸天有个价。你们要不要听？」');
        lines.push('无相寺来的是一个老和尚。他不坐，站在桌边，手里捏着一串断了的念珠。念珠缺了几颗，缺口磨得很亮。');
        lines.push('第四个位子空着。桌下一截尾巴在摇，没有人去看，只有尾巴尖在桌腿上蹭了一下。');
        lines.push('你们在他们面前立法。诸天的经线上，你们刻下第一条法案：「凡我所视，即为真实。」');
        lines.push('刻完，整张桌子静了一下。桌上有茶，茶面一直没动。执笔官把小镜子一面一面收起来：「那我们就有的打了。」胖子问：「这条法，卖不卖？」老和尚问：「看不见的呢？」');
        lines.push('立法成了。四位客人走的时候，桌上多了一小堆灰。灰自己动了一下。');
        return lines;
      },
      choices: [
        { label: '当众刻', desc: '让四方都看着这条法刻下去', act: function(){
          Stage.flag('s5_horror_law','open');
          log('event','你们当着四方的面把法案刻进经线。刻刀划过的地方，诸天亮了很久。');
          UI.dirty.add('all');
        } },
        { label: '自己现', desc: '不刻，让法案自己在诸天显出来', act: function(){
          Stage.flag('s5_horror_law','quiet');
          log('event','你们没有动刀。那天夜里，所有位面的梦里都多了一行字。');
          UI.dirty.add('all');
        } }
      ]
    },

    s5_m3_horror: {
      title: '信谁',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 5) return false;
        var n = (S.devoured && S.devoured[1]) || 0;
        return n >= BAL('stage.v13.s5.m3') && !(S.story && S.story['s5_m3_horror']);
      },
      get text(){
        var voice = (S.flags && S.flags.s5_horror_voice) || 'saint';
        var lines = [
          '三片人越吵越凶。吵到最后，连你们的眼睛都开始分不清谁在说话。',
          '有人在台下喊：让我们看看神。神派把旷野烧了，灾派把圣人的祭坛砸了。第三片人还是跪着，膝盖底下全是灰。'
        ];
        if(voice === 'ruin'){
          lines.push('灾派的头领站到了最前面。他指着天说：「看啊，它不说话。」');
        }else{
          lines.push('第一圣人站到了最前面。他只说了一句：「都闭嘴。」');
        }
        lines.push('低语军团夹在中间。他们一边走一边念，念的已经不是同一句话。军团里有一半人不会好好说话了，只在念，念得很整齐。');
        lines.push('瞽站在军团后面，没有睁眼。他眼窝里那只眼睛在等你们说话。天上有第一条法案悬着。');
        lines.push('你们得选一个信法。信法不同，教派长出来的样子就不同。');
        lines.push('统一了，教派只剩一张嘴。一张嘴说不了两件事。让他们打，教派会烧成三堆灰。告诉一个人，教派会裂得最慢，最深。');
        lines.push('你们看着伊莱。他坐在最高的那级台阶上，闭着眼，像在等一句只给他听的话。他手里捏着一根针，针尖朝上，穿着一条看不见的线。');
        lines.push('你们看着下面。下面的人都在等，等你们伸手，或者等你们转开眼睛。你们不伸手，他们也不走。没有人低头。');
        return lines;
      },
      choices: [
        { label: '统一教派', desc: '让所有人念同一句话', act: function(){
          Stage.flag('s5_horror_cult','unite');
          log('event','你们把三片人的话削成一句。从那天起，教派只用一个调子说话。');
          UI.dirty.add('all');
        } },
        { label: '让他们打', desc: '把注视分给每一派，看他们互相烧', act: function(){
          Stage.flag('s5_horror_cult','war');
          log('event','你们把眼睛分给三片人。他们各自看见了一点不同的东西，然后开始互相烧。');
          UI.dirty.add('all');
        } },
        { label: '告诉一人', desc: '把真相放进一个人的梦里', act: function(){
          Stage.flag('s5_horror_cult','truth');
          log('event','你们把真相放进了伊莱的梦里。他醒来以后，一夜没睡。');
          UI.dirty.add('all');
        } }
      ]
    },

    s5_m4_horror: {
      title: '烧剩下的',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 5) return false;
        var n = (S.devoured && S.devoured[1]) || 0;
        return n >= BAL('stage.v13.s5.m4') && !(S.story && S.story['s5_m4_horror']);
      },
      get text(){
        var cult = (S.flags && S.flags.s5_horror_cult) || 'unite';
        var lines = [
          '灰落下来，把广场铺白了一层。',
          '军团从灰里走过，脚印很浅。有人在灰里找自己的名字，找了很久，没有找到。'
        ];
        if(cult === 'war'){
          lines.push('三座祭坛都空了。烧剩的骨头堆在坛脚，没有人收。孩子坐在骨堆旁边，替死人开会。');
        }else if(cult === 'truth'){
          lines.push('伊莱还在祭坛上。他把那根针别进袖子，袖口立刻透出一点红。他说，要把一句话缝进所有人的眼皮里。');
        }else{
          lines.push('教派只剩一张嘴。这张嘴每天只说一句，说完就闭上，等第二天再说。');
        }
        lines.push('瞽说，教派里有人开始问：神到底在不在看。');
        lines.push('你们在看。你们一直看着。问的人不知道。');
        lines.push('有人把眼睛挖了，说不看就不疼。他挖得很稳，像做过很多次。');
        lines.push('你们让所有眼睛一起眨了一下。挖眼的人抬头，空眼窝对着天，笑了一下。');
        lines.push('广场上的灰被风吹起来，又落下，落回原地。');
        return lines;
      },
      choices: [
        { label: '应他', desc: '让挖眼的人知道你们看见了他', act: function(){
          Stage.flag('s5_horror_ash','answer');
          log('event','你们把自己的一只眼睛放进他的空眼窝。他没有道谢，只是不再笑了。');
          UI.dirty.add('all');
        } },
        { label: '不应', desc: '让他一直对着天', act: function(){
          Stage.flag('s5_horror_ash','silent');
          log('event','你们没有动。他对着天站了一夜，天亮时倒下去，脸上还挂着那点笑。');
          UI.dirty.add('all');
        } }
      ]
    },

    s5_m5_horror: {
      title: '千界将满',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 5) return false;
        var n = (S.devoured && S.devoured[1]) || 0;
        return n >= BAL('stage.v13.s5.m5') && !(S.story && S.story['s5_m5_horror']);
      },
      get text(){
        var cult = (S.flags && S.flags.s5_horror_cult) || 'unite';
        var lines = [
          '千界快满了。一千个界在你们梦里挤着，边角互相磨。',
          '磨出声音，很低，像有人在很远的地方磨牙。',
          '你们把千界翻过来看。背面是一层皮，皮上全是针脚，针脚很密，缝的方向朝上。',
          '顺着针脚摸上去，摸到网眼。网眼里忽然出现一只眼睛，不是你们放的。它转了一下，也看向你们。',
          '你们也没有眨。你们把它记下来。记的位置在网的边上，离混沌最近。'
        ];
        if(cult === 'war'){
          lines.push('记的时候，三座空祭坛的方向同时传来一声轻响，像有人在数还剩几座。');
        }else if(cult === 'truth'){
          lines.push('记的时候，伊莱袖口那点红透了出来，洇在皮上，像一个小小的门。');
        }else{
          lines.push('记的时候，教派那一张嘴同时闭上，闭上以后，千界安静了一瞬。');
        }
        lines.push('网动了一下。法则境的门槛在后面，再往上，法则会开始学你们。');
        return lines;
      },
      choices: [
        { label: '记下它', desc: '把网眼里的眼睛画在网边', act: function(){
          log('event','你们把它画在网的边上，画得很小。画完，又在旁边画了一扇门。');
          UI.dirty.add('all');
        } }
      ]
    },

    s5_fd_horror: {
      title: '天道清算',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 5) return false;
        var n = (S.devoured && S.devoured[1]) || 0;
        return n >= BAL('stage.v13.s5.m4') && !(S.story && S.story['s5_fd_horror']);
      },
      get text(){
        return [
          '一张硬纸落在祭坛上。边角裁得齐整，纸上压着一杆秤的印。',
          '中央天道的字像是刻进去的：说你们擅看，说诸天的镜面被你们搅得对不上号，说教派借你们的名看人，看疯了一整片地方。',
          '纸的下方只画着一只伸开的手，掌心朝上。没有名字，只有一个压出来的印。',
          '瞽把纸翻过来。背面还有一行小字：看的人不进轮回。你们的名字，天道已经勾掉了。',
          '教派跪了一地，没有人敢抬头看那张纸。',
          '你们听见很远的地方有钟响，一声，一声，像在数日子。'
        ];
      },
      choices: [
        { label: '照单办', desc: '把手伸过去，再看下去。', act: function(){
          Stage.flag('s5_horror_dao','pay');
          Stage.grant(0.5);
          log('event','你们把手按在纸上。字一个挨一个褪掉，最后只剩那杆秤。天道没有再来，教派的祷告声轻了一些。');
          var d2=facState('dao'); d2.att=Math.min(200,d2.att+15);
          var w=facState('ward'); w.att=Math.max(0,w.att-5);
          UI.dirty.add('all');
        } },
        { label: '硬扛', desc: '名字已经勾了，这张纸不认。', act: function(){
          Stage.flag('s5_horror_dao','defy');
          Stage.flag('s5_horror_dao_due', true);
          Stage.grant(1.1);
          log('war','你们把纸折起来，压在祭坛底下。钟声响了一夜。天亮时，诸天边上多出一圈眼睛。');
          var d2=facState('dao'); d2.att=Math.max(0,d2.att-20);
          var g=facState('guild'); g.att=Math.min(200,g.att+5);
          UI.dirty.add('all');
        } }
      ]
    },

    s5_clear_horror: {
      title: '千界圆满',
      when: function(){ return false; },
      get text(){
        var cult = (S.flags && S.flags.s5_horror_cult) || 'unite';
        var begin = (S.flags && S.flags.s5_horror_begin) || 'planes';
        var lines = [
          '千界圆满的时候，一千个界在你们梦里同时睡着。睡得很沉，没有谁翻身。',
          '梦里有山，有海，有孩子第一次睁眼。每一场梦的顶上，都有一只眼睛在转；转得不快，梦里的人以为那是月亮。'
        ];
        if(cult === 'war'){
          lines.push('教派烧剩三座空祭坛。祭坛上还积着没烧完的骨头，风一过，骨头响。');
        }else if(cult === 'truth'){
          lines.push('伊莱在祭坛上整夜没睡，手里捏着那根针。你们没有问他缝什么。');
        }else{
          lines.push('教派只剩一张嘴。他们说同一句话，念同一个方向。');
        }
        lines.push('轮回总司的网已经铺到诸天边上。你们把千界翻过来，摸到网眼。');
        lines.push('网眼里那只眼睛还在。它在等，等你们先开口。');
        lines.push('法则境的门槛在后面。再往上走，法则会开始学你们。');
        lines.push('在那之前，你们得先知道：学你们的东西，到底站在哪一边。');
        if(begin === 'cult'){
          lines.push('你们先看了教派，才看诸天。教派那一张嘴在网眼里闭着，闭得像在学你们。');
        }else{
          lines.push('你们先看了诸天，才看教派。诸天那一千扇窗在网眼里亮着，亮得像在学你们。');
        }
        lines.push('你们把那只眼睛画在网的边上，画得很小。画完，又在旁边画了一扇门。');
        return lines;
      },
      choices: [
        { label: '往上走', desc: '第六阶段 · 低语境', act: function(){
          log('event','你们往网上走。网眼里那只眼睛一直跟着你们，跟到法则境的门口才停。');
          UI.dirty.add('all');
        } }
      ]
    },

    /* ============================================================
       第六阶段 · 法则境
       ============================================================ */

    s6_enter_horror: {
      title: '法则',
      when: function(){ return false; },
      get text(){
        var begin = (S.flags && S.flags.s6_horror_begin) || 'concept';
        var cult = (S.flags && S.flags.s5_horror_cult) || 'unite';
        var lines = [
          '法则境里，看与被看开始反过来。',
          '你们看一个位面。位面也开始看你们。它没有眼睛，它用它的规矩看：风朝你们吹，雨落在你们身上，所有人的梦朝同一个方向偏。',
          '你们把雨接在手里。雨是热的，带一点咸。'
        ];
        if(cult === 'truth'){
          lines.push('千界里，伊莱那根针还没有缝下去。针尖朝上，线绷得很紧。');
        }else if(cult === 'war'){
          lines.push('千界里，到处是没烧完的空祭坛。坛脚的骨头被雨水泡白，白得发亮。');
        }else{
          lines.push('千界里只剩一句祷告，念得整整齐齐。念到一半，会停一下，像在等谁接。');
        }
        lines.push('诸天有一面概念墙。墙很高，望不到头。墙上挂着人想过的一切：梦。虚无。眼。');
        lines.push('三样都在朝你们看。你们站在墙下，影子朝墙上爬，爬得很长。墙上因此多出三个凹槽。');
        lines.push('轮回镜终于圆了。它不捞魂了，它就是你们的梦。镜子里的人在替你们做梦，也在做你们。');
        lines.push('有时候你们分不清，是你们在做梦，还是梦在做一个能看的东西。');
        if(begin === 'law'){
          lines.push('你们先看诸天。诸天里到处是回看的目光，看到后来，连石头都在看你们。');
        }else{
          lines.push('你们先看概念墙。墙上的三样东西已经等得不耐烦，影子在墙上自己动。');
        }
        lines.push('你们得先选一样，合进去。你们把手伸进镜子，镜子里的手也伸出来，和你们对上。两只手一接触，镜面就凉了。');
        lines.push('镜子里很凉，凉得像水。水里有东西在游，游到你们手边，停住。');
        return lines;
      },
      choices: [
        { label: '看概念', desc: '先弄清那三样东西 · 解锁「概念」', act: function(){
          Stage.flag('s6_horror_begin','concept');
          Stage.open('concept');
          log('event','你们先看概念墙。梦、虚无、眼，三样东西各自转了一下。');
          UI.dirty.add('all');
        } },
        { label: '看诸天', desc: '先看谁在用法则回看 · 解锁「概念」', act: function(){
          Stage.flag('s6_horror_begin','law');
          Stage.open('concept');
          log('event','你们先看诸天。诸天里到处有东西在回看，看得你们有点不耐烦。');
          UI.dirty.add('all');
        } }
      ]
    },

    s6_m1_horror: {
      title: '合道',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 6) return false;
        var n = (S.devoured && S.devoured[2]) || 0;
        return n >= BAL('stage.v13.s6.m1') && !(S.story && S.story['s6_m1_horror']);
      },
      get text(){
        var begin = (S.flags && S.flags.s6_horror_begin) || 'concept';
        var lines = [];
        if(begin === 'law'){
          lines.push('你们先看诸天。诸天里到处是回看的目光，回看得比你们还勤。');
        }else{
          lines.push('你们先看概念墙。墙上的三样东西已经等得不耐烦。');
        }
        lines.push('你们吃下第一个法则位面。它的法则在牙缝里响。');
        lines.push('它不像位面，像一本合上的书。书脊上有一道旧折痕，翻过很多次。');
        lines.push('你们翻开它。书里每一页都在写你们。写你们的笔迹，你们认得。');
        lines.push('概念墙上的三样东西落下来，站在你们面前。');
        lines.push('梦先开口。它说，你们一直就在它里面。它说话的时候，周围的东西都慢了一拍。');
        lines.push('虚无不说话。它只是让周围的东西一样一样淡下去。淡下去的东西，连影子也没留下。');
        lines.push('眼最安静。它把瞳孔转向你们，然后不动了。合一样东西，就是把那样东西穿在身上。穿久了，会忘记自己本来的样子。');
        return lines;
      },
      choices: [
        { label: '合梦', desc: '从此诸天在你们的梦里', act: function(){
          Stage.flag('s6_horror_concept','dream');
          log('event','你们合了梦。诸天在你们身上打了个哈欠，然后睡着了。');
          UI.dirty.add('all');
        } },
        { label: '合虚无', desc: '让看过的和没看过的一样轻', act: function(){
          Stage.flag('s6_horror_concept','void');
          log('event','你们合了虚无。看过的位面一个一个变淡，淡得像没有存在过。');
          UI.dirty.add('all');
        } },
        { label: '合眼', desc: '只做看的那一边', act: function(){
          Stage.flag('s6_horror_concept','eye');
          log('event','你们合了眼。从今往后，你们只剩下看这一件事。');
          UI.dirty.add('all');
        } }
      ]
    },

    s6_m2_horror: {
      title: '无相问心',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 6) return false;
        var n = (S.devoured && S.devoured[2]) || 0;
        return n >= BAL('stage.v13.s6.m2') && !(S.story && S.story['s6_m2_horror']);
      },
      get text(){
        var concept = (S.flags && S.flags.s6_horror_concept) || 'eye';
        var lines = [
          '第二个法则位面落进你们身体的时候，天枢院的镜子立满了诸天。镜子里没有你们，镜面白得发空。',
          '镜子把你们这些年看过的所有东西，一样一样照了一遍。照到一半，镜面停了一下，像有一样东西它不敢照。',
          '一个很高的人从镜子后面走出来。他走出来时，镜子没有碎，只是向两边让开。他没有脸，脸上只有一层很薄的光，光里有很多张脸的轮廓，一张也看不清。',
          '「秩序不容第二种看法。」他说。'
        ];
        if(concept === 'dream'){
          lines.push('他说完，周围的梦先替他点了点头。梦比人先认同他。');
        }else if(concept === 'void'){
          lines.push('他说完，周围的东西淡了一层。他站在淡下去的地方，反而更清楚。');
        }else{
          lines.push('他说完，你们只剩看这一件事，看他，也看镜子里没有你们的空白。');
        }
        lines.push('老和尚是从镜子的缝里挤进来的。他的僧袍上全是碎镜片，走路有响声，每走一步，就有一块镜片掉下来，化成一小摊水。');
        lines.push('他走到你们面前，坐下，不合十。「你看了这么多年，」他问，「可曾看见自己？」');
        lines.push('你们把眼睛转过来，看向自己。无数只眼睛，一层叠一层，每一层都在看下一层。最外面那层闭着，最里面那层睁着。最里面什么也没有。');
        lines.push('老和尚等着，等得很耐心。「看不见也没关系。贫僧也看不见。贫僧只是想知道，你有没有在找。」他把断了的念珠放在地上，推到你们脚边。你们可以说一句，也可以不说。他把耳朵侧过来一点。他侧过来的时候，镜子里的老和尚没有动。');
        return lines;
      },
      choices: [
        { label: '回答他', desc: '让一只眼睛开口', act: function(){
          Stage.flag('s6_horror_answer','answer');
          log('event','你们让一只眼睛开口。老和尚听完，点了点头，又摇了摇头。');
          UI.dirty.add('all');
        } },
        { label: '不答', desc: '所有眼睛一起沉默', act: function(){
          Stage.flag('s6_horror_answer','silence');
          log('event','你们没有开口。老和尚坐到天黑，自己走了。');
          UI.dirty.add('all');
        } }
      ]
    },

    s6_m3_horror: {
      title: '闭上眼',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 6) return false;
        var n = (S.devoured && S.devoured[2]) || 0;
        return n >= BAL('stage.v13.s6.m3') && !(S.story && S.story['s6_m3_horror']);
      },
      get text(){
        var law = (S.flags && S.flags.s5_horror_law) || 'open';
        var blind = (S.flags && S.flags.s4_horror_blind) || 'one';
        var lines = [
          '第三个法则位面吃下去以后，决战的号角响了。',
          '天枢院把所有镜子推上来。镜子下面安着轮子，轮子碾过虚空，留下一道白痕。',
          '每一面镜子里都站着一个你们看过的人。那些人死了很久。镜里是他们最后看见的东西：一扇窗，或天花板上的一道裂缝。',
          '一面镜子里是科纳文明的天文台，一面是那个排队等你们看的位面，还有一面是伊莱的本子。',
          '天枢上卿站在镜子中间。他的光把镜面照得很白，白到看不见东西。',
          '「你们不是灾。灾会过去。你们是一种看法。只要你们还在看，诸天就没有一种活法是安全的。所以秩序要挖掉你们的眼睛。全部。」'
        ];
        if(law === 'quiet'){
          lines.push('他说完，镜子自己裂了。裂缝里浮出你们那条法案的字，字从石头里长出来，带毛边。');
        }else{
          lines.push('他说完，你们立在诸天的第一条法案从云里落下来，砸在镜子上。镜面裂了一道。');
        }
        if(blind === 'two'){
          lines.push('瞽看得比你们还快。他领着军团，从镜子的缝里穿过去。');
        }else{
          lines.push('瞽站在军团后面，侧着头听。他听出哪一面镜子是空的。');
        }
        lines.push('你们和天枢院打到诸天边上。最后一面镜子碎了。上卿的光散在虚空里，散得很慢。碎镜很锋利，没有一片割到你们。每一片碎镜里都有一个你们，每一个都在看另一个你们。现在你们可以决定，怎么处置这双眼睛。');
        return lines;
      },
      choices: [
        { label: '闭上眼', desc: '让诸天歇一口气', act: function(){
          Stage.flag('s6_horror_choice','close');
          log('event','你们闭上所有的眼睛。诸天安静下来，安静得能听见有人在远处哭。');
          UI.dirty.add('all');
        } },
        { label: '睁着眼', desc: '谁也不闭，一直看下去', act: function(){
          Stage.flag('s6_horror_choice','open');
          log('event','你们不闭。碎镜里的所有眼睛都朝着你们看，你们一只也没躲。');
          UI.dirty.add('all');
        } },
        { label: '让他们看', desc: '把眼睛借给每一个活人', act: function(){
          Stage.flag('s6_horror_choice','all');
          log('event','你们把眼睛借出去。从那天起，诸天里每一个活人抬头，都能看见自己头顶上那一只。');
          UI.dirty.add('all');
        } }
      ]
    },

    s6_m4_horror: {
      title: '碎镜',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 6) return false;
        var n = (S.devoured && S.devoured[2]) || 0;
        return n >= BAL('stage.v13.s6.m4') && !(S.story && S.story['s6_m4_horror']);
      },
      get text(){
        var choice = (S.flags && S.flags.s6_horror_choice) || 'open';
        var lines = [];
        if(choice === 'close'){
          lines.push('你们闭着眼，碎镜摊在地上，每一片都映着你们闭着的脸。');
        }else if(choice === 'all'){
          lines.push('你们把眼睛借出去，碎镜里那些眼睛也跟着借了出去，落在别人的额头上。');
        }else{
          lines.push('你们睁着眼，碎镜里所有眼睛也睁着，睁得比你们还大。');
        }
        lines.push('碎镜没有割到你们。它们只是摊在地上，每一片都映着你们，映得比你们自己还清楚。');
        lines.push('有人把碎镜捡回去，嵌在祭坛上。教派门口立起最大的一块，天天有人来照。照过的人说，镜子里什么都不像。');
        lines.push('瞽也照了一次。他在镜子里站了很久，说看见了一个有眼睛的自己。');
        lines.push('你们问他，镜子里的人是谁。他说，是替你们看路的那一个。');
        lines.push('你们没有告诉他，镜子里的人也在看你们。');
        lines.push('碎镜里的眼睛一起眨了一下，然后暗下去。');
        return lines;
      },
      choices: [
        { label: '留着', desc: '让镜子留在教派门口', act: function(){
          Stage.flag('s6_horror_mirror','keep');
          log('event','你们让镜子留在门口。来照的人越来越多，镜子里的空白越来越少。');
          UI.dirty.add('all');
        } },
        { label: '埋了', desc: '把最大的那块埋进诸天底下', act: function(){
          Stage.flag('s6_horror_mirror','bury');
          log('event','你们把最大的那块埋进诸天底下。埋好以后，教派门口空出一块方形的地。');
          UI.dirty.add('all');
        } }
      ]
    },

    s6_m5_horror: {
      title: '法则将圆',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 6) return false;
        var n = (S.devoured && S.devoured[2]) || 0;
        return n >= BAL('stage.v13.s6.m5') && !(S.story && S.story['s6_m5_horror']);
      },
      get text(){
        var mirror = (S.flags && S.flags.s6_horror_mirror) || 'keep';
        var lines = [
          '法则境快圆了。诸天的规矩跟着你们的方式走：你们看过的东西会发亮，发亮的东西自己朝你们走。',
          '你们伸手，法则在指间绕了一圈，绕成一根柱子。柱子很细，一用力，就听见木头断裂前的响声。',
          '你们胸口出现了一道竖着的缝。缝很细，闭得很紧，缝里能听见门的声音。',
          '你们把手按在胸口。缝很凉。不是伤，是一只看不见的眼睛，闭着。'
        ];
        if(mirror === 'keep'){
          lines.push('教派门口那块镜子还在。夜里经过的人会看见自己胸口也有一道缝，闭上眼再看，缝就没了。');
        }else{
          lines.push('埋镜子的地方长出了一小片草。草叶都朝同一个方向弯，弯向你们胸口的缝。');
        }
        lines.push('再往上，是混沌。诸天在那里还没有形状。那里有门。');
        lines.push('门在等。你们还没有走到它面前，门缝里的白已经先照到了你们眼底。');
        return lines;
      },
      choices: [
        { label: '上混沌', desc: '第七阶段 · 沉眠境', act: function(){
          log('event','你们往混沌里走。胸口那道缝一直闭着，闭得像在等什么人。');
          UI.dirty.add('all');
        } }
      ]
    },

    s6_clear_horror: {
      title: '法则圆满',
      when: function(){ return false; },
      get text(){
        var choice = (S.flags && S.flags.s6_horror_choice) || 'open';
        var concept = (S.flags && S.flags.s6_horror_concept) || 'eye';
        var lines = [
          '法则境圆满的夜里，诸天安静下来。静得能听见法则在弯。',
          '所有位面同时做了一个梦。梦得很齐，连翻身的时间都一样。'
        ];
        if(choice === 'close'){
          lines.push('梦里没有天。所有人睡得头一回不用抬头。');
        }else if(choice === 'all'){
          lines.push('每个人的梦里都有你们。你们借他们的眼睛，看见他们梦见了什么。');
        }else{
          lines.push('每个梦的顶上，都有一只眼睛。谁抬头，谁就看见。');
        }
        if(concept === 'dream'){
          lines.push('你们合了梦。梦成了你们的皮，皮下面还压着一层没做完的。');
        }else if(concept === 'void'){
          lines.push('你们合了虚无。看过的和没看过的，在你们这里一样重。');
        }else{
          lines.push('你们合了眼。你们只剩看这一件事。');
        }
        lines.push('天枢院的镜子只剩碎片。各处的教派捡回去，嵌在祭坛上。最大的那块立在门口，天天有人来照。照过的人说，镜子里什么都不像。');
        lines.push('诸天的法则开始照你们的方式走。你们伸手，法则在指间绕成一圈，绕成一根柱子。柱子很细，一用力，就听见断裂前的响声。');
        lines.push('你们胸口那道竖缝还在。缝很凉，缝里能听见门的声音。');
        lines.push('再往上，是混沌。诸天在那里还没有形状。那里有门，门后有东西在动。');
        return lines;
      },
      choices: [
        { label: '上混沌', desc: '第七阶段 · 沉眠境', act: function(){
          log('event','你们往混沌里走。胸口那道缝一直闭着，闭得像在等什么人。');
          UI.dirty.add('all');
        } }
      ]
    }

  };

  Object.assign(d.events, E);

})();


/* ---------- horror · c_s7_s8.js ---------- */
/* 噬界者·诸天纪 v13 · 恐怖线 · 第七阶段 / 第八阶段 / 过场 / 结局
 * 依 CONTRACT 第2节 IIFE + Object.assign 结构。
 * 只写 window.__STAGETEXT['horror']，不碰主程序、不写 STORY_EVENTS。 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['horror'] = R['horror'] || { events:{}, cutscenes:{}, endings:{} };

  var E = {

    /* ============================================================
       第七阶段 · 混沌境
       ============================================================ */

    s7_enter_horror: {
      title: '混沌',
      when: function(){ return false; },
      get text(){
        var begin = (S.flags && S.flags.s7_horror_begin) || 'door';
        var choice = (S.flags && S.flags.s6_horror_choice) || 'open';
        var lines = [
          '混沌里没有上下，也没有远近。',
          '你们一进去就发现，方向还在。所有东西都朝一个地方偏，偏得很轻，你们每一个意识都感觉得到。',
          '那个地方立着一扇门。远远看，门只是一道竖着的白。走近了，白里全是黑的。',
          '你们试着闭一下眼。闭眼的那一瞬，梦自己动了起来：该看的看，该吃的吃，该分给谁看的分给谁看。',
          '醒来时，事情都做完了。你们记得自己做过，又好像没做过。你们只负责知道结果。',
          '教派和军团里选出几个人，坐到你们梦里的一张桌边。他们替你们商量事情。桌上有茶，茶一直是热的。谁添的水，没有人说。',
          '有时候商量完了才告诉你们，有时候不告诉。你们在桌边听见有人提起自己的名字，又放下。',
          '你们看了很久。看着看着，发现自己也坐在桌边。',
          '门离得很远，又很近。它在你们眼底留下一点白。'
        ];
        if(choice === 'close'){
          lines.push('你们闭过的那只眼，一直没有再睁开。门缝里的白，落在闭着的那只眼上，照不进去。');
        }else if(choice === 'all'){
          lines.push('所有借出去的眼睛，都在替你们盯着门。它们同时看见门，也同时看见彼此。');
        }else{
          lines.push('你们从来不闭眼。门缝里那点动静，你们看得很清楚。');
        }
        lines.push('门没有门框，没有墙，就那么立着。门缝很细，缝里有东西在动。');
        lines.push('缝里的东西比你们先眨眼。');
        return lines;
      },
      choices: [
        { label: '看门', desc: '先看门缝里的东西 · 解锁「潜意识」', act: function(){
          Stage.flag('s7_horror_begin','door');
          Stage.flag('doorMarkSeen', true);
          Stage.open('sub');
          log('event','你们先看门。门缝里的东西往里缩了一下，又贴回来。那道缝留在了眼底。');
          UI.dirty.add('all');
        } },
        { label: '看内阁', desc: '先看替你们做决定的人 · 解锁「潜意识」', act: function(){
          Stage.flag('s7_horror_begin','cabinet');
          Stage.flag('doorMarkSeen', true);
          Stage.open('sub');
          log('event','你们先看桌子。桌上的人正在商量，商量的是你们还没问的事。门在你们身后，一直没有走。');
          UI.dirty.add('all');
        } }
      ]
    },

    s7_m1_horror: {
      title: '首辅',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 7) return false;
        var n = (S.devoured && S.devoured[3]) || 0;
        return n >= BAL('stage.v13.s7.m1') && !(S.story && S.story['s7_m1_horror']);
      },
      get text(){
        var begin = (S.flags && S.flags.s7_horror_begin) || 'door';
        var blind = (S.flags && S.flags.s4_horror_blind) || 'one';
        var cult = (S.flags && S.flags.s5_horror_cult) || 'unite';
        var lines = [];
        if(begin === 'cabinet'){
          lines.push('你们先看桌子。桌上的人正在说话，没有人抬头看你们。');
        }else{
          lines.push('你们先看门。门没有变，它一直在那里，等了很久。');
        }
        lines.push('混沌境第一层吃下去的时候，你们没醒。是潜意识吃的。它没有告诉你们它饿了，也没有告诉你们它吃了什么。');
        lines.push('它替你们挑位面，替你们决定从哪一层看进去，替你们把最后那层膜看破。做完这些，它把自己的名字从记录里划掉了。');
        lines.push('你们醒来，桌边已经坐满了人。');
        if(blind === 'two'){
          lines.push('瞽坐在最前面。他看得比你们多。他的报告里开始有你们没注意到的东西，一条一条，记得很细。');
        }else{
          lines.push('瞽坐在最前面。他侧着头听，报告时把每一件事说得很慢，像在替死人留话。');
        }
        if(cult === 'war'){
          lines.push('教派的位置空着。一个孩子坐在那里，替死人开会。他面前的纸是空的，他一笔一笔地写。');
        }else if(cult === 'truth'){
          lines.push('伊莱坐在末位，手里还捏着那根针。针尖朝上，袖口有一点红。');
        }else{
          lines.push('圣人坐在他旁边，闭着眼。闭着的那只眼，和你们胸口那道缝一个方向。');
        }
        lines.push('瞽说，他们替你们做了一个决定。天枢院剩下的镜子，他们熔了，熔成一面，立在教派门口，让所有人都能看见自己。');
        lines.push('你们没让他们这么做。瞽说：「是，属下知道。属下觉得您会同意。」他一个字一个字往外放。');
        lines.push('桌边的人都在等你们说话。桌角压着一枚很旧的印，印旁有一滴没干透的墨。');
        return lines;
      },
      choices: [
        { label: '翻册子', desc: '看他们背着你做过什么', act: function(){
          Stage.flag('s7_horror_cabinet','review');
          log('event','你们翻内阁的册子。册子很厚，字很密，有一页折了角。');
          UI.dirty.add('all');
        } },
        { label: '不翻', desc: '他们做什么都行', act: function(){
          Stage.flag('s7_horror_cabinet','trust');
          log('event','你们没翻。桌边的人低着头，谁也没敢先松一口气。');
          UI.dirty.add('all');
        } }
      ]
    },

    s7_m2_horror: {
      title: '门在看',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 7) return false;
        var n = (S.devoured && S.devoured[3]) || 0;
        return n >= BAL('stage.v13.s7.m2') && !(S.story && S.story['s7_m2_horror']);
      },
      get text(){
        var answer = (S.flags && S.flags.s6_horror_answer) || 'silence';
        var lines = [
          '混沌第二层化开的时候，门边坐了一个人。',
          '她坐在门的影子里，尾巴从裙摆底下伸出来，摇着。她看见你们，先笑了。',
          '「又来了一个。」她说，「门扔出来的东西，都长一个样：饿，还爱看。」',
          '「问你个事。你觉得门是眼睛，还是嘴？」她没有等你们答，先自己说起来。「我猜是眼睛。它把你们扔出去，就为了看你们能长成什么样。」',
          '「我也猜是嘴。它把你们扔出去，是等你们长肥了自己回来。」她说完，自己先笑了，「我猜了很久很久，没猜出来。」',
          '你们朝门看过去。门没有回看，只是把缝开得更细了一点。再睁眼时，眼底多了一道刻痕。',
          '门缝里没有光，也没有黑，只有一种很旧的安静。像有什么东西贴着缝往里看。那东西没有形状，人若硬要给个名字，也只能说它不可名状。它没有呼吸。',
          '你们头一回起了躲的念头。把视线挪开半寸，又偷偷看回来。门后传来一声很轻的笑：「别躲。你们躲起来的样子，最好看。」'
        ];
        if(answer === 'answer'){
          lines.push('老和尚那句话忽然又响了一遍。它和门后的声音，用的是一个调子。');
        }else{
          lines.push('你们和门都不说话。两边的沉默一样长，你们分不清哪个是你们的。');
        }
        return lines;
      },
      choices: [
        { label: '问姒', desc: '问门收的是什么', act: function(){
          Stage.flag('s7_horror_she','ask');
          Stage.flag('doorMarkSeen', true);
          log('event','你们问姒，门收的是什么。姒想了很久，说，收的是还愿意回来的。');
          UI.dirty.add('all');
        } },
        { label: '不问', desc: '让她接着猜', act: function(){
          Stage.flag('s7_horror_she','silent');
          Stage.flag('doorMarkSeen', true);
          log('event','你们没有问。姒也不在意，尾巴一摇一摇，接着看门。');
          UI.dirty.add('all');
        } }
      ]
    },

    s7_m3_horror: {
      title: '门缝',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 7) return false;
        var n = (S.devoured && S.devoured[3]) || 0;
        return n >= BAL('stage.v13.s7.m3') && !(S.story && S.story['s7_m3_horror']);
      },
      text: [
        '混沌境最后一层化开。你们站在门前。',
        '门后那个声音又响了：「回来。这里没有饥饿。」',
        '你们头一回犹豫。',
        '门缝在门中间，门没有把手，也没有合页。缝很细，细得像一只闭着的眼睛，只留了一线眼白。',
        '门后有什么贴着那一线往外看。你们和它对了很久的眼。它先动了。',
        '钻进去，就是回到被扔出来之前。缝上，就是让门永远闭着。眨一下，就是告诉门后：我看见你了。',
        '姒在远处看着。她没有说话，也没有靠近。',
        '瞽在你们身后，把内阁的人赶远了。',
        '门没有催。它等你们，等了很久。门缝里那点白亮了一下，亮完就灭了。'
      ],
      choices: [
        { label: '钻门缝', desc: '回到被扔出来之前', act: function(){
          Stage.flag('s7_horror_choice','gap');
          log('event','你们把手伸进门缝。缝里伸出一只手来，握住你们，很暖。');
          UI.dirty.add('all');
        } },
        { label: '缝上', desc: '把门永远闭起来', act: function(){
          Stage.flag('s7_horror_choice','sew');
          log('event','你们扯下一根线，把门缝一针一针缝上。缝到最后一针，门后叹了口气。');
          UI.dirty.add('all');
        } },
        { label: '眨一下', desc: '告诉门后：我看见你了', act: function(){
          Stage.flag('s7_horror_choice','blink');
          log('event','你们朝门后眨了一下眼。门后安静了很久，然后也眨了一下。');
          UI.dirty.add('all');
        } }
      ]
    },

    s7_m4_horror: {
      title: '缝后',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 7) return false;
        var n = (S.devoured && S.devoured[3]) || 0;
        return n >= BAL('stage.v13.s7.m4') && !(S.story && S.story['s7_m4_horror']);
      },
      get text(){
        var choice = (S.flags && S.flags.s7_horror_choice) || 'blink';
        var lines = [];
        if(choice === 'gap'){
          lines.push('你们把手伸进门缝。那只手一直握着，没有松开。门后的暖顺着胳膊往上走，走到胸口就停了。');
        }else if(choice === 'sew'){
          lines.push('缝上以后，门变轻了。它不再往里看，只是立着，像一件旧家具。');
        }else{
          lines.push('门后眨了一下。很慢。你们也眨了一下，两边就都不动了。');
        }
        lines.push('教派在门外守了一夜。天亮时，门口的灰积了一层，没有人踩过。');
        lines.push('瞽说，内阁把门的事写了下来，写在一本新册子上。第一页只有一行：门闭上了。');
        lines.push('有人问，门还会不会开。没有人答。');
        lines.push('你们摸着胸口。那里什么也没有，只有一点凉。凉的形状，和门缝一样细。');
        lines.push('远处的混沌还在往门的方向偏，偏得很轻。偏得久了，地上的灰也朝那个方向堆。');
        return lines;
      },
      choices: [
        { label: '守着', desc: '让门一直闭着', act: function(){
          Stage.flag('s7_horror_gate','guard');
          log('event','你们在门口留了一队人。他们面朝门站着，背对诸天，一站就是很多年。');
          UI.dirty.add('all');
        } },
        { label: '留缝', desc: '在门上留一道能看见的缝', act: function(){
          Stage.flag('s7_horror_gate','open');
          log('event','你们在门上留了一线缝。缝里没有光，可夜里有人经过，会看见那线白。');
          UI.dirty.add('all');
        } }
      ]
    },

    s7_m5_horror: {
      title: '混沌将合',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 7) return false;
        var n = (S.devoured && S.devoured[3]) || 0;
        return n >= BAL('stage.v13.s7.m5') && !(S.story && S.story['s7_m5_horror']);
      },
      get text(){
        var gate = (S.flags && S.flags.s7_horror_gate) || 'guard';
        var lines = [
          '混沌快合上了。四境在你们脚下叠成一块。',
          '叠的时候很慢，像有人在收拾一张摊了太久的床。',
          '门看着比刚才更大。你们低下头，才明白缩进去的是自己，缩得刚好能钻进那条缝。',
          '门后那个声音没有再喊「回来」。它只是呼吸，呼得很轻。'
        ];
        if(gate === 'guard'){
          lines.push('守着门的那队人还站着。他们背对诸天，面朝门，谁也没有回头。');
        }else{
          lines.push('门上那线缝还在。夜里经过的人说，缝里能看见一点白，像有人在里面点着灯。');
        }
        lines.push('教派和军团在你们身后跪着。瞽在最前面，还是侧着头听。');
        lines.push('你们回头看了一眼诸天。诸天很小，小得能装进一只眼睛；可你们知道它很大，大到看了一辈子也没看完。');
        lines.push('门在你们身后一开一合，像在喘气。');
        return lines;
      },
      choices: [
        { label: '走过去', desc: '走到门那边', act: function(){
          log('event','你们朝门走。脚下的四境一块一块合上，合到最后一块，没有声音。');
          UI.dirty.add('all');
        } }
      ]
    },

    s7_clear_horror: {
      title: '混沌圆满',
      when: function(){ return false; },
      get text(){
        var choice = (S.flags && S.flags.s7_horror_choice) || 'blink';
        var cabinet = (S.flags && S.flags.s7_horror_cabinet) || 'trust';
        var she = (S.flags && S.flags.s7_horror_she) || 'silent';
        var lines = [
          '混沌归一的那一夜，门变大了。门变大的时候没有声音。',
          '不是它长，是你们变小了，小得刚好能塞进那道缝。'
        ];
        if(choice === 'gap'){
          lines.push('缝里伸出一只手来，握住你们。那只手很暖，暖得像从来没有被扔出来过。');
        }else if(choice === 'sew'){
          lines.push('缝在你们手里变成了一根线。你们把它别在胸口，线头朝下。');
        }else{
          lines.push('门后眨了一下。很慢。算是回礼。');
        }
        lines.push('四境在你们脚下合成一块，上面刻着四道痕。四道痕朝四个方向，谁也不挨着谁。彼岸在门那边。彼岸没有光。站在门口，能看见那边的地是软的。');
        lines.push('你们过去了。回头看了很久。诸天很小，小得能装进一只眼睛。');
        lines.push('可你们知道它很大。大到你们看了一辈子，也没看完。');
        if(cabinet === 'review'){
          lines.push('内阁在你们身后跪着。瞽在最前，还是侧着头听。你们翻过的册子，他一个字都没漏。');
        }else{
          lines.push('内阁在你们身后跪着。他们替你们做的最后一个决定，是把门擦干净了。');
        }
        if(she === 'ask'){
          lines.push('姒坐在门边，没有跟来。她朝你们摆了摆手：「选吧，我在这儿看着。」');
        }else{
          lines.push('门边只有一个尾巴印。姒没来。');
        }
        lines.push('教派在更远的地方，还在念你们的名字。诸天还亮着，像一盘没人收的灯。');
        lines.push('缝里透出一点光，照在你们的背面。你们没有回头再看。门在你们身后一开一合，像在喘气。');
        return lines;
      },
      choices: [
        { label: '踏过去', desc: '第八阶段 · 彼岸', act: function(){
          log('event','你们踏上门后的地。脚下没有地，但你们站住了。');
          UI.dirty.add('all');
        } }
      ]
    },

    /* ============================================================
       第八阶段 · 彼岸
       ============================================================ */

    s8_enter_horror: {
      title: '彼岸',
      when: function(){ return false; },
      get text(){
        var choice = (S.flags && S.flags.s7_horror_choice) || 'blink';
        var she = (S.flags && S.flags.s7_horror_she) || 'silent';
        var lines = [
          '四境归一。你们站在彼岸，脚下没有地，也没有风。什么都没有。',
          '门在你们面前。它就那么立着，背后空空的，比诸天还安静。安静得能听见你们自己眨眼。',
          '门里递出四样东西。它们一样一样落在你们脚边。',
          '第一样是一份很旧的名单。名单上是你们吃过的位面，一个一个，连顺序都记着。门说：数一遍。',
          '名单很沉。摊开的时候，纸边割破了你们的手。血滴在名单上，名字一个一个亮起来。',
          '第二样是一排空椅子。椅子有高有矮，有的腿上还挂着一截断掉的剑穗。门说：把他们叫来。',
          '剑穗还在晃。晃的方向，和门缝一样。',
          '第三样是一块薄薄的石板。石板上什么也没刻，只等着刻。门说：把你们的规矩写下来。',
          '第四样是一面很小的镜子。镜子照不出你们。门说：现在，闭眼。',
          '镜子很旧，镜面上有一道从前碎过的痕。',
          '四道试炼，四句问话。答完，门才会开一条缝。',
          '你们站在四样东西中间，忽然听见很远的哭声。哭声很齐，齐得像排练过。'
        ];
        if(choice === 'gap'){
          lines.push('你们的手先伸进了门缝。门缝认了你们。');
        }else if(choice === 'sew'){
          lines.push('胸口那根线紧了一下。');
        }else{
          lines.push('门后没有回应。你们不急。');
        }
        if(she === 'ask'){
          lines.push('姒跟来了。她坐在第一把椅子旁边，尾巴搭在椅背上。');
        }else{
          lines.push('姒没有来。门边只有一个尾巴印。');
        }
        return lines;
      },
      choices: [
        { label: '睁着进', desc: '睁着眼答这四道问话 · 解锁「终局」', act: function(){
          Stage.flag('s8_horror_enter','open');
          Stage.open('endgame');
          log('event','你们睁着眼走进试炼。四样东西同时亮了一下。');
          UI.dirty.add('all');
        } },
        { label: '闭着进', desc: '闭着眼答这四道问话 · 解锁「终局」', act: function(){
          Stage.flag('s8_horror_enter','closed');
          Stage.open('endgame');
          log('event','你们闭上眼，走进试炼。门缝里那点动静，在黑暗里听得很清楚。');
          UI.dirty.add('all');
        } }
      ]
    },

    s8_m1_horror: {
      title: '四道问话',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 8) return false;
        var t = S.endgame && S.endgame.trials;
        if(!t || t.length < 4 || !t.every(Boolean)) return false;
        return !(S.story && S.story['s8_m1_horror']);
      },
      get text(){
        var entered = (S.flags && S.flags.s8_horror_enter) || 'open';
        var law = (S.flags && S.flags.s5_horror_law) || 'open';
        var concept = (S.flags && S.flags.s6_horror_concept) || 'eye';
        var lines = ['四道问话，你们答完了。'];
        if(entered === 'closed'){
          lines.push('你们闭着眼，把四道问话答完了。');
        }else{
          lines.push('你们从头到尾没有闭眼。');
        }
        lines.push('名单数完了。每一个位面的名字念出来，都有回声。有的回声很长，有的只有半声。');
        lines.push('椅子坐满了。军团、魔将、教派的人，一个一个坐上去。坐上去的人，你们都在梦里看过。坐在最边上的人，一直没有抬头。');
        lines.push('石板刻满了。第一条法案在最上面，后面的字挤成一团。刻到最后，石板自己裂了一道。');
        if(law === 'quiet'){
          lines.push('字是从石头里面长出来的，带毛边。');
        }else{
          lines.push('字是火烧出来的，很亮。');
        }
        lines.push('镜子碎了。碎之前，你们在镜子里看了一眼。镜子里很暗，里面没有你们。镜子里是一扇门。门很小，小得只有指甲盖大。你们凑近，门里也有一只眼睛凑近来。');
        lines.push('你们看了很久。那扇门也在看你们。最后你们朝镜子里眨了一下眼。镜子里那扇门，也眨了一下。身后的诸天响了一声，像合上一本书。');
        if(concept === 'dream'){
          lines.push('你们合过梦。梦在这个时候替你们疼了一下。');
        }else if(concept === 'void'){
          lines.push('你们合过虚无。所以你们没有疼。');
        }else{
          lines.push('你们合过眼。所以你们看得很清楚。');
        }
        return lines;
      },
      choices: [
        { label: '收好镜子', desc: '把镜子收进袖子', act: function(){
          log('event','你们把镜子收进袖子。袖子里很黑。镜子里那扇门跟着你们一起黑了下去。');
          UI.dirty.add('all');
        } }
      ]
    },

    s8_m2_horror: {
      title: '数名',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 8) return false;
        var t = S.endgame && S.endgame.trials;
        if(!t || t.length < 4 || !t.every(Boolean)) return false;
        var n = (S.stats && S.stats.conquered) || 0;
        return n >= BAL('stage.v13.s8.conquered') && !(S.story && S.story['s8_m2_horror']);
      },
      get text(){
        var lines = [
          '名单摊在你们腿上，很长。',
          '你们从第一个念起。第一个位面的名字念出来，回声里有一面屏，屏是黑的。',
          '第二个名字有风声。再往下，一个名字里有一队人在排队，队很长，拐了两道弯。',
          '念到中间，你们发现有两个名字划在同一天。你们停了一下，把那两行看了很久。',
          '回声一段一段接上，像有人在很远的地方替你们数。数到后来，你们分不清是你们在念，还是名单在自己念。',
          '数到最后一个，名单自己卷起来，卷成一卷，落进你们袖子里。',
          '袖子里很黑。名单在黑里还在响。',
          '你们把手按在袖子上。响声停了，停得很整齐。'
        ];
        return lines;
      },
      choices: [
        { label: '合上名单', desc: '不再念了', act: function(){
          log('event','你们合上名单。回声没有马上停，过了一会儿，也停了。');
          UI.dirty.add('all');
        } }
      ]
    },

    s8_m3_horror: {
      title: '叫来',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 8) return false;
        var t = S.endgame && S.endgame.trials;
        if(!t || t.length < 4 || !t.every(Boolean)) return false;
        var laws = 0, cons = 0, k, c;
        for(k in (S.laws||{})){ if(S.laws[k] > 0) laws++; }
        for(c in (S.concepts||{})){ if(S.concepts[c] && S.concepts[c].done) cons++; }
        return (laws >= BAL('stage.v13.s8.laws') || cons >= BAL('stage.v13.s8.concepts'))
          && !(S.story && S.story['s8_m3_horror']);
      },
      get text(){
        var lines = [
          '空椅子排在那里，等你们叫名字。',
          '你们叫第一个。椅子腿上那截剑穗动了动，椅子坐满了一个人。他没有脸，只有一副旧甲。',
          '第二个坐上来的人，手里还捏着半截烧黑的册子。',
          '第三个是个孩子，坐下时脚够不到地，晃了两下，停住。',
          '椅子一把一把坐满。坐满的椅子，比空着的时候更安静。',
          '最边上的椅子一直空着。你们没有叫那个名字。',
          '瞽站在椅子后面，替你们数。他数到最后，停了一下，也没有叫。',
          '空椅子在那排椅子最边上，一直空着。'
        ];
        return lines;
      },
      choices: [
        { label: '不叫了', desc: '让最边上那把空着', act: function(){
          log('event','你们没有再叫。空椅子在最边上，谁也没有去坐。');
          UI.dirty.add('all');
        } }
      ]
    },

    s8_m4_horror: {
      title: '写规矩',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 8) return false;
        var t = S.endgame && S.endgame.trials;
        if(!t || t.length < 4 || !t.every(Boolean)) return false;
        var lg = (S.legion && S.legion.count) || 0;
        var gens = S.generals ? Object.keys(S.generals).length : 0;
        return lg >= BAL('stage.v13.s8.legion') && gens >= BAL('stage.v13.s8.generals')
          && !(S.story && S.story['s8_m4_horror']);
      },
      get text(){
        var lines = [
          '石板摊开，等你们刻字。',
          '第一条你们写：凡我所视，即为真实。刻完，石板亮了一下。',
          '第二条写：看过的东西，会自己走过来。刻到一半，石板下面有东西动了一下，停住。',
          '后面几条你们写得很快。字挤在一起，边角互相压着。',
          '刻到最后一行，你们停了。那一行只有一个字，写完，石板自己裂了一道。',
          '裂缝沿着那个字往下走，走到石板边缘，没有到底。',
          '教派把石板抬走，供在祭坛上。他们照裂缝的样子绣了一面旗。',
          '旗挂起来那天，风停了。'
        ];
        return lines;
      },
      choices: [
        { label: '收笔', desc: '把刻刀放下', act: function(){
          log('event','你们把刻刀放下。石板上那个字还热着，热了很久才凉。');
          UI.dirty.add('all');
        } }
      ]
    },

    s8_m5_horror: {
      title: '照镜子',
      when: function(){
        if(!S || !S.flags) return false;
        if((S.flags.bodyLine || S.flags.act1Line) !== 'horror') return false;
        if(stageOf() !== 8) return false;
        var t = S.endgame && S.endgame.trials;
        if(!t || t.length < 4 || !t.every(Boolean)) return false;
        var g = S.godS || {};
        var sp = Number(g.stage) || 0;
        var hosts = g.hosts ? Object.keys(g.hosts).length : 0;
        return (sp >= BAL('stage.v13.s8.spaceStage') || hosts >= BAL('stage.v13.s8.hosts'))
          && !(S.story && S.story['s8_m5_horror']);
      },
      get text(){
        var lines = [
          '最后一样是那面小镜子。',
          '镜子照不出你们。你们举着它，镜面里只有一片很暗的天。',
          '暗天里浮出一扇门。门很小，小得只有指甲盖大。',
          '你们凑近。门里也有一只眼睛凑近来。',
          '你们和它对了很久的眼。它没有眨。你们也没有。',
          '你们朝它眨了一下。它也眨了一下。',
          '镜子从里面裂开，裂成很细的纹。纹路和那道门缝一个方向。',
          '你们把碎片收进袖子。袖子里很黑。镜子里那扇门跟着你们一起黑了下去。'
        ];
        return lines;
      },
      choices: [
        { label: '收镜子', desc: '把碎片也收好', act: function(){
          log('event','你们把碎片收进袖子。碎片在袖子里碰了一下，像有人在里面眨眼。');
          UI.dirty.add('all');
        } }
      ]
    },

    s8_final_horror: {
      title: '长夜',
      when: function(){ return false; },
      get text(){
        var cabinet = (S.flags && S.flags.s7_horror_cabinet) || 'trust';
        var she = (S.flags && S.flags.s7_horror_she) || 'silent';
        var choice = (S.flags && S.flags.s7_horror_choice) || 'blink';
        var cult = (S.flags && S.flags.s5_horror_cult) || 'unite';
        var blind = (S.flags && S.flags.s4_horror_blind) || 'one';
        var camp = (S.flags && S.flags.s5_horror_camp) || 'none';
        var creed = (S.flags && S.flags.s6_horror_creed) || 'watch';
        var lines = [
          '门开了。开得没有声音。',
          '门后没有那个声音。门后连回声都没有。门后没有东西。',
          '门后是很长很长的一段没有人的地方。那段地方没有回声。',
          '你们站在门口。身后是诸天。诸天在门口收拢，收成一条窄窄的缝。',
          '你们看过的所有位面，所有看着你们的人，所有梦，所有还没睁开的眼睛。',
          '你们回头看了一眼。诸天在你们身后亮着，像一盘没人收的灯。每一盏灯下面，都有人抬着头。他们没有看见你们，他们只是习惯抬头。'
        ];
        if(blind === 'two'){
          lines.push('瞽在身后。他那双借来的眼睛，此刻都朝门的方向看着，一眨不眨。他看得比你们久，也比你们静。');
        }else{
          lines.push('瞽在身后。他那只借来的眼睛朝门的方向看着，另一只空着，空得像从来没被填过。');
        }
        if(cult === 'war'){
          lines.push('教派在更远处。三座空祭坛并排立着，坛脚的骨头被风扫得干干净净。没有人念你们的名字。');
        }else if(cult === 'truth'){
          lines.push('教派在更远处。伊莱站在最前面，袖口那点红已经干成了黑色。他没有念，只是看着门。');
        }else{
          lines.push('教派在更远处。他们念你们的名字，念得很齐。齐得像排练过。');
        }
        if(cabinet === 'review'){
          lines.push('内阁的人在身后跪着。你们翻过的册子，这会儿都在瞽的袖子里，一页也没少。');
        }else{
          lines.push('内阁的人在身后跪着。他们替你们做的最后一个决定，是把门擦干净了。');
        }
        if(she === 'ask'){
          lines.push('姒坐在门边，没有跟来。她朝你们摆了摆手：「选吧，我在这儿看着。」她把尾巴收回去，垫在自己身下。');
        }else{
          lines.push('门边只有一个尾巴印。姒没来。');
        }
        if(choice === 'gap'){
          lines.push('你们的手心还记得门缝里那只手的温度。那道温度一直没有散。');
        }else if(choice === 'sew'){
          lines.push('胸口那根线一直在。线头朝下，抵着心口，抵得很稳。');
        }else{
          lines.push('门后那双眼睛，一直没离开过你们。它没有催，也没有走。');
        }
        lines.push('门在等。它等的时间，比你们活过的所有时间加起来还长。');
        if(camp === 'tower'){
          lines.push('白塔的印还在瞽的袖子里。七个真名，锁着七个你们。');
        }else if(camp === 'ward'){
          lines.push('收容单别在瞽的衣襟上。单子背面那行小字，被汗浸得看不清了。');
        }else{
          lines.push('三样东西你们都退了。白鸟再没来过。');
        }
        if(creed === 'seal'){
          lines.push('封字卷成的那根线，还在瞽的眼窝里。线头朝下，抵着门。');
        }else if(creed === 'share'){
          lines.push('诸天里抬头的人越来越多了。他们不知道自己在替谁看。');
        }else{
          lines.push('三面布落下来盖住祭坛。看这件事，已经不需要理由。');
        }
        lines.push('门后的低语没有再说「回来」。它说的是：「你们想好了吗。」');
        return lines;
      },
      choices: [
        { label: '万世长夜', desc: '把诸天做成一场梦，梦里没有痛苦', when: function(){
          return !!(S && S.flags && (S.flags.bodyLine || S.flags.act1Line) === 'horror');
        }, act: function(){
          Stage.flag('horrorEnding','beyond_whisper');
          log('event','【终局】你们没有进门。你们把诸天收拢起来，闭上了所有的眼睛。');
          Stage.end('beyond_whisper');
          UI.dirty.add('all');
        } },
        { label: '留一盏灯', desc: '不睡，也不进门，只替诸天点一盏灯', when: function(){
          return !!(S && S.flags && (S.flags.bodyLine || S.flags.act1Line) === 'horror');
        }, act: function(){
          Stage.flag('horrorEnding','beyond_lamp');
          log('event','【终局】你们没有进门。你们在门口坐下，把最后一只眼睛睁着，替诸天守夜。');
          Stage.end('beyond_lamp');
          UI.dirty.add('all');
        } },
        { label: '推开门', desc: '走进门后', when: function(){
          return !!(S && S.flags && S.flags.doorMarkSeen);
        }, act: function(){
          Stage.flag('horrorEnding','beyond_door');
          log('event','【终局】你们推开了门。');
          Stage.end('beyond_door');
          UI.dirty.add('all');
        } },
        { label: '沉默', desc: '把眼睛、名字和门，一起收进零号病房。', when: function(){
          var f = S.flags || {};
          return f.s5_horror_camp === 'ward' && f.s6_horror_creed === 'seal';
        }, act: function(){
          Stage.flag('horrorEnding','beyond_silence');
          log('event','【终局】你们走进零号病房，把柜门从里面带上。');
          Stage.end('beyond_silence');
          UI.dirty.add('all');
        } },
        { label: '归墟', desc: '让一切回到没有之前', act: function(){
          Stage.flag('horrorEnding','beyond_ruin');
          log('event','【终局】你们看着门，什么也没有做。');
          Stage.end('beyond_ruin');
          UI.dirty.add('all');
        } }
      ]
    }

  };

  /* ============================================================
     过场 · 每段 5 帧，最后一帧为阶段标题
     ============================================================ */
  var C = {
    '3': { horror: [
      { t:'诸天摊开了。\n像一张写满坐标的皮。', fx:'stars' },
      { t:'你们看见很多位面。\n很多位面也看见你们。', fx:'eyesFew' },
      { t:'表的外面，有一只手按着纸角。\n它停了很久，才收回去。', fx:'shake' },
      { t:'你们所有的眼睛，同时眨了一下。\n不是你们眨的。', fx:'eyesMany' },
      { stage:true }
    ] },
    '4': { horror: [
      { t:'第一层梦落下来。\n它软，温热，会自己呼吸。', fx:'orbs' },
      { t:'梦壁上长出一颗颗结节。\n每一颗都在替你们吃。', fx:'orbs' },
      { t:'一条暗河从最底下流到最上面。\n那是粮道。', fx:'rift' },
      { t:'有人跪下来，说听见了你们的沉默。', fx:'eyesMany' },
      { stage:true }
    ] },
    '5': { horror: [
      { t:'千界在你们梦里排开。\n一层一层，像无数片眼皮。', fx:'starsMany' },
      { t:'轮回镜亮了。\n镜子把梦分给很多双眼睛。', fx:'orbs' },
      { t:'四方势力在桌上落座。\n第四个位子空着，桌下有一截尾巴。', fx:'shake' },
      { t:'你们第一次立法。\n一条很细的线，横在诸天中间。', fx:'stars' },
      { stage:true }
    ] },
    '6': { horror: [
      { t:'法则从你们身上流过去。\n它们开始学你们怎么看东西。', fx:'eyesFew' },
      { t:'概念墙上挂着三样东西：\n梦、虚无、一只眼睛。', fx:'orbs' },
      { t:'天枢院的镜子一面一面立起来。\n镜子里没有你们。', fx:'rift3' },
      { t:'你们闭上眼睛。\n诸天也跟着闭了一下。', fx:'eyesMany' },
      { stage:true }
    ] },
    '7': { horror: [
      { t:'混沌里没有上下。\n你们朝门的方向倾斜。', fx:'stars' },
      { t:'门立在那里。\n只有一道缝。', fx:'rift' },
      { t:'姒甩着尾巴坐在门边。\n她问：门是眼睛，还是嘴？', fx:'shake' },
      { t:'门缝里有什么，正贴着缝往外看。', fx:'eyesFew' },
      { stage:true }
    ] },
    '8': { horror: [
      { t:'四境归一。\n你们站在彼岸，脚下没有地。', fx:'starsMany' },
      { t:'四道试炼从门里递出来。\n每道试炼是一句问话。', fx:'orbs' },
      { t:'你们答完最后一道。\n门开了一条缝。', fx:'rift' },
      { t:'缝里没有光。\n缝里是还没开始的味道。', fx:'shake' },
      { stage:true }
    ] }
  };

  /* ============================================================
     结局 · 恐怖线专属
     ============================================================ */
  var N = {
    beyond_whisper: {
      t:'万世长夜', tone:'purple',
      get ps(){
        var blind = (S.flags && S.flags.s4_horror_blind) || 'one';
        var cult = (S.flags && S.flags.s5_horror_cult) || 'unite';
        var choice = (S.flags && S.flags.s6_horror_choice) || 'open';
        var gate = (S.flags && S.flags.s7_horror_gate) || 'guard';
        var ps = [
          '你们没有进门。',
          '你们把诸天收拢起来。它薄得能卷起来。收的时候，诸天响了一声，很轻，像纸。',
          '然后你们闭上所有的眼睛。',
          '在闭上之前，你们把梦分给每一个还醒着的人。梦里没有饿，没有疼，没有谁需要抬头看天。夜很软，所有人都睡得很好。',
          '门在梦外面立着。你们守着门。'
        ];
        if(blind === 'two'){
          ps.push('瞽在门边坐着。他借来的那双眼睛，一只看门，一只看梦。他说这样两边都不会漏。');
        }else{
          ps.push('瞽在门边坐着。他那只借来的眼睛只看门。梦那一侧，他靠听。');
        }
        if(cult === 'war'){
          ps.push('教派烧剩的三堆灰，被风一层一层盖住。梦里的孩子在那上面种了花。花不开，可也不枯。');
        }else if(cult === 'truth'){
          ps.push('伊莱在梦里缝了最后一针。针脚把所有人的眼皮连起来，连成一条很长的线。线头交给你们。');
        }else{
          ps.push('教派在梦里念你们的名字。念到后来，名字磨平了，他们还在念，念的是一段声音。');
        }
        if(choice === 'all'){
          ps.push('你们借出去的那些眼睛，散在每一个梦里。梦里的人看见它们，朝它们笑一下，翻个身，继续睡。');
        }else if(choice === 'close'){
          ps.push('梦里没有天。所有人睡得头一回不用抬头。你们把抬头这件事，替他们关掉了。');
        }else{
          ps.push('梦里偶尔有人看见一只眼睛。他们不怕那只眼睛。他们只是看一眼，再睡过去。');
        }
        if(gate === 'open'){
          ps.push('门上留了一线缝。缝里没有光，可梦的最深处，总有人朝那道缝走过去，走到跟前，又停下。');
        }else{
          ps.push('守门的那队人还面朝门站着。他们背对诸天，站成了梦里最安静的一圈影子。');
        }
        ps.push('万世很长。长夜里只有你们醒着。');
        ps.push('他们醒不过来。从此再没有谁看得见你们。');
        return ps;
      }
    },
    beyond_lamp: {
      t:'门口那盏灯', tone:'cyan',
      get ps(){
        var gaze = (S.flags && S.flags.s3_horror_gaze) || 'watch';
        var cult = (S.flags && S.flags.s5_horror_cult) || 'unite';
        var choice = (S.flags && S.flags.s7_horror_choice) || 'blink';
        var she = (S.flags && S.flags.s7_horror_she) || 'silent';
        var ps = [
          '你们没有进门。',
          '你们也没有把诸天收起来。你们在门口坐下，背对门，面朝诸天。',
          '你们留了一只眼睛醒着。只有一只。别的都闭上了。',
          '醒着的那只眼睛举得很高，像一盏灯。诸天里的人抬头，会看见一点白。'
        ];
        if(gaze === 'descend'){
          ps.push('你们降临过的那个位面，最早看见那点白。殿里那具身体抬起头，和它对上，然后不动了。');
        }else if(gaze === 'mirror'){
          ps.push('那两个互相看过许多年的位面，同时看见了那点白。他们停了手，一起抬头，头一回看同一个方向。');
        }else{
          ps.push('你们始终没有落地。诸天抬头的人越来越多，他们不知道那点白是什么，只是习惯了。');
        }
        if(cult === 'war'){
          ps.push('教派烧剩的人不多。他们在灰里抬头，看见那点白，谁也没有跪下，只是站着看。');
        }else if(cult === 'truth'){
          ps.push('伊莱在祭坛上抬头。他把那根针别回袖口，说，灯亮了，就不用再缝了。');
        }else{
          ps.push('教派抬头，念你们的名字。念到一半，他们发现那点白在动，像在回应。');
        }
        if(choice === 'gap'){
          ps.push('你们的手还记着门缝里那只手的温度。你们把手按在膝上，让那点温度散掉。');
        }else if(choice === 'sew'){
          ps.push('胸口那根线还别着。你们没有把它取下来。灯亮着，线也亮着。');
        }else{
          ps.push('门后那双眼睛没有再眨。你们守夜，它看着你们守夜。');
        }
        if(she === 'ask'){
          ps.push('姒没有走。她坐在灯下，尾巴一摇一摇，替你们数还有多少人抬头。');
        }else{
          ps.push('门边那个尾巴印还在。风把灰吹平了，印子还在。');
        }
        ps.push('夜很长。可这一次，诸天里有人醒着，也有人抬头。');
        ps.push('你们没有睡。你们只是把眼睛借出去，借给每一个还愿意看的人。');
        return ps;
      }
    },
    beyond_silence: {
      t:'沉默', tone:'purple',
      get ps(){
        var blind = (S.flags && S.flags.s4_horror_blind) || 'one';
        var cult = (S.flags && S.flags.s5_horror_cult) || 'unite';
        var ps = [
          '你们没有进门。',
          '你们把门缝合上，把眼睛收回来，把名字从诸天的嘴里一个个取出来。',
          '零号病房的柜子在最里面。柜子有很多层，每一层都空着，只等一件会看人的东西。',
          '你们把自己放进去。放的时候，柜门自己合上，合得很轻。',
          '教派还在外面念。念着念着，他们忘了念的是谁。再念下去，连念这件事本身也忘了。',
          '诸天里再没有人抬头。不是不敢，是想不起来要抬头。',
          '位面照常天亮。孩子哭，大人吵架，钟按时敲。没有人少，也没有人多。',
          '你们在柜子里，眼睛还睁着。睁着，但看不见外面。',
          '看不见，就不算看。不算看，就没有谁在看谁。',
          '白塔的印在柜门外。七个真名，一个也没有用上。',
          '收容单贴在柜门内侧。背面那行小字，被柜里的潮气浸开了，晕成一片。'
        ];
        if(blind === 'two'){
          ps.push('瞽的两只眼睛都留在外面。他答应替你们看最后一眼，看完就闭上。');
        }else{
          ps.push('瞽那只借来的眼睛留在了外面。他没说看见了什么，只说，天很黑。');
        }
        if(cult === 'war'){
          ps.push('教派没有散。他们在空祭坛上供了一样东西：一副没有眼睛的面具。');
        }else if(cult === 'truth'){
          ps.push('伊莱把你们的最后一页写完了。写完，他把笔折断，塞进柜缝。');
        }else{
          ps.push('教派把你们的名字刻在祭坛背面。刻完，他们自己也不认字了。');
        }
        ps.push('很久以后，有个孩子在柜子外面停下，问大人：这里面是什么。');
        ps.push('大人说：什么都没有。');
        ps.push('孩子听了，点点头，走了。他走的时候，没有抬头。');
        return ps;
      }
    }
  };

  Object.assign(d.events, E);
  Object.assign(d.cutscenes, C);
  Object.assign(d.endings, N);

})();


/* ---------- god · a_s3_s4.js ---------- */
/* 噬界者·诸天纪 v13 · 神明线 · 第三、第四阶段 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['god'] = R['god'] || { events:{}, cutscenes:{}, endings:{} };
  var E = d.events;

  function flags(){ return S.flags || {}; }
  function proxySaved(){
    var f = flags();
    return !!(f.proxySaved || (S.proxy && S.proxy.state === 'redeemed'));
  }
  function proxyLost(){
    if(proxySaved()) return false;
    return !!(S.proxy && (S.proxy.state === 'lost' || S.proxy.lost));
  }
  function road(){ return flags().s3_god_road || 'preach'; }
  function planes(){ return (S.stats && S.stats.w3Planes) || 0; }
  function devoured(i){ return (S.devoured && S.devoured[i]) || 0; }

  Object.assign(E, {

    /* ============ 第一阶段 · 提前打开的特殊主神空间 ============ */
    s1_god_space: {
      title: '第一间屋子',
      when: function(){
        if(!S.flags || S.flags.bodyLine !== 'god') return false;
        if(!S.flags.act1Done) return false;
        return !(S.story && S.story.s1_god_space);
      },
      get text(){
        return [
          '基石铺开的那晚，你从自己身上掰下一块光。位置靠下，不在心口，在胃的旁边。',
          '你把那块光捏成屋子。四面墙，一道门，屋顶压得很低，低到你站着要低头。',
          '第一个灵魂被放进去。它在门口站了很久，问这里是不是死后的地方。',
          '你说不是。它又问，那是什么。你说，是等的地方。',
          '屋子没有窗。窗会让虚空海的风进来。风里没有声音，只有重量。',
          '别的神把这样的屋子建在山上，建在云里，建在所有人都看得见的地方。你把它建在肋骨里面。',
          '每收一个灵魂，屋子就沉一点。你数着那份重量，像数一袋米。',
          '门朝里开。你伸手试了试，门轴很涩。你让它涩着。太顺的门，关不严。',
          '从这一天起，你身上多了一间能住人的屋子。屋子很小，装不下一个世界。装得下一个开始。'
        ];
      },
      choices: [
        { label: '留一道门', desc: '让他们能走出来，也能把风放进来。',
          act: function(){
            Stage.flag('s1_god_room', 'open');
            Stage.open('god');
            log('event', '你让门留着一条缝。夜里，有个灵魂从缝里伸出手，碰了碰外面的光。');
            UI.dirty.add('all');
          } },
        { label: '先把门封上', desc: '里面安全。安全的东西，长得慢。',
          act: function(){
            Stage.flag('s1_god_room', 'sealed');
            Stage.open('god');
            log('event', '你把门从里面顶住。屋子里安静下来。安静得能听见它们数自己的心跳。');
            UI.dirty.add('all');
          } }
      ]
    },

        /* ============ 第三阶段 · 诸天舞台 ============ */

    s3_enter_god: {
      title: '光铺诸天',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var lines = [
          '乐园升起来了。它从那个位面的废墟上拔出来，钉在虚空海上。钉得很深，海面凹下去一块。',
          '光从基石缝里漏下去，照着下面一片本来会死的海。海底有个东西翻了个身，又沉回去。',
          '你站在乐园边缘。脚下是一条条街，数不清的名字，几座还没有熄的炉子。',
          '诸天在你面前铺开。夹缝里那一小块只是最外面的门；门后面是全部，一层压着一层，亮着的，暗着的，还在哭的。',
          '以前你只听得见最近的那道哭声。现在每一道都隔着海传过来，叠在一起，像一场下不完的雨。',
          '每一颗亮着的东西都有一个坐标。你伸手，圈下第一颗。圈住的地方，光先亮了一分。',
          '门开了，图上多了一块能自己点的空地；围猎还在更里头，先学会自己吃。你不用再亲自挤进每一道世界壁，只要在图上指一个方向，军团会替你走完剩下的路。',
          '基石底下压着一块旧碑。碑是从别的神国废墟里捡来的，字被凿掉了，只剩一个凹下去的印。印是一杆秤。',
          '你用脚把碑踩平。碑没有碎，只是陷进土里，和基石齐了。',
          '军团该有名字，魔将也该有名字。名册是空的，等着第一行。',
          '你把网撒下去，从诸天里捞起第一批灵魂。网很沉。捞上来的每一个都在抖，不知道自己要去哪儿。你把它们放进基石最暖的那一层。'
        ];
        if(f.act2Ending && f.act2Ending !== 'god_paradise'){
          lines.push('第二幕收尾时，你只留下一块还烫着的地。你把它也带上了。烫的东西，捂久了也会凉。');
        }
        if(proxySaved()){
          lines = lines.concat([
            '安塞尔姆站在你身后，穿着那身新的裁决骑士甲。甲是新的。他从那张椅子上被拉回来以后，再没坐过任何一张椅子。',
            '「神。」他问，「我们还要救多少个世界？」你数了数那些还没灭的光，说「数不清」。他点头，没有再问，把手按在剑上。'
          ]);
        }else if(proxyLost()){
          lines = lines.concat([
            '光之军团的队伍最前面，立着一副空甲。甲是你替他备的。他没能走到这里，你也没有把它收起来。',
            '军团从空甲旁边走过时会低头。你站到队伍前面：「我先走，你们跟着光。」乐园最深处那一点残光动了动，应了一声。'
          ]);
        }else{
          lines = lines.concat([
            '你的军团里没有一个人真的走过一个世界。光把他们从水里捞起来，知道冷，不知道饿。',
            '所以第一场，你自己去。你把光压成一只手，落进最近的那个位面。哭声在手掌合拢之前先停了。回来时，基石上多了一层灰。'
          ]);
        }
        return lines.concat([
          '远处钟响了一声。那是别人家的神在敲钟，警告同类：有东西越界了。钟声在虚空海上滚了很远。',
          '你没有回头。'
        ]);
      },
      choices: [
        { label: '救最近的', desc: '近处的声音，等得最久。 · 解锁「位面」',
          act: function(){
            Stage.flag('s3_god_first', 'near');
            Stage.open('planes');
            Stage.open('events');
            Stage.open('log');
            Stage.grant(1);
            log('event', '你没有走远。光先落在了最近的那颗星上。');
            UI.dirty.add('all');
          } },
        { label: '先听哭声', desc: '哭得越响，说明还活着的人越多。 · 解锁「位面」',
          act: function(){
            Stage.flag('s3_god_first', 'loud');
            Stage.open('planes');
            Stage.open('events');
            Stage.open('log');
            Stage.grant(1);
            log('event', '你循着最响的那道哭声去了。光走了很远，一路被虚空海舔薄。');
            UI.dirty.add('all');
          } }
      ]
    },

    s3_m1_god: {
      title: '幸存者名册',
      when: function(){
        return stageOf() === 3 && planes() >= BAL('stage.v13.s3.m1') && !(S.story && S.story.s3_m1_god);
      },
      get text(){
        var f = flags();
        var first = f.s3_god_first === 'loud'
          ? '哭得最响的那个世界先到。它离得很远，落下来的时候，光已经被虚空海磨薄了一层，薄到能看见后面的黑。'
          : '近的世界先到。它离乐园只有三层虚空海，那点哭声传过来，一直很清楚。';
        var leader;
        if(proxySaved()){
          leader = '安塞尔姆最先落下。他没有拔剑，只是跪下来，把最后一个还跪着的人扶了起来。';
        }else if(proxyLost()){
          leader = '空甲最先落下。底下的人朝它跪了。没有人知道里面没有人。';
        }else{
          leader = '光落下去的时候，人群在往后退。退到墙根，退进地窖，退进没有光的地方。';
        }
        return [
          '报告只有一册名册，封面烧掉一半。安塞尔姆把它放在你桌上，没有先说话。',
          first,
          leader,
          '名册第一页：「幸存者，还有几百个。死者，成千。没找到的，谁也数不清。」',
          '「灯油是省下来的口粮熬的。最后一盏灯，点给死者。」',
          '「有个老兵会刻字。他说，名字刻深一点，烧的时候能多撑一会儿。」',
          '安塞尔姆在报告末尾写：「神，我们还能回去吗？」',
          '你翻到名册最后一页。最后一页是空白的，只有一行铅笔字：这里就是家。',
          '乐园里多了一面新墙，墙上要刻这个世界的名字。刻字的老兵站在墙下，手里握着凿子，等你说话。'
        ];
      },
      choices: [
        { label: '亲手刻深', desc: '墙是新的，名字要留得久。 · 解锁「围猎」',
          act: function(){
            Stage.flag('s3_god_name', 'god');
            Stage.open('hunts');
            Stage.grant(1);
            log('chain', '你亲手把那三个字刻深了一分。石屑落进光里，没有落地。老兵在旁边看着，没有伸手。');
            Stage.panel('planes');
            UI.dirty.add('all');
          } },
        { label: '让他们刻', desc: '名字是他们自己的。 · 解锁「围猎」',
          act: function(){
            Stage.flag('s3_god_name', 'their');
            Stage.open('hunts');
            Stage.grant(1);
            log('chain', '刻字的老兵把名字描了一遍。描得很慢，描完，手在抖。');
            Stage.panel('planes');
            UI.dirty.add('all');
          } }
      ]
    },

    s3_m2_god: {
      title: '天枢院来函',
      when: function(){
        return stageOf() === 3 && planes() >= BAL('stage.v13.s3.m2') && !(S.story && S.story.s3_m2_god);
      },
      get text(){
        return [
          '天枢院的信放在乐园门口，没有信封，只有一道院印。印是湿的。',
          '「新生的太阳：归附秩序，或者被秩序熄灭。」',
          '「诸天不需要第二个太阳。」',
          '信纸背面画着一杆秤，秤盘空着。',
          '使者没有进乐园。他站在光外面，把信举过头顶，等到日落。',
          '你让人把信抄了一份，钉在墙上。钉子留下几个孔，没人补。',
          '抄信的学者问你，为什么不烧。',
          '「留着。等他们来的时候，好还给他们。」',
          '学者把原件收进柜子，柜子上贴了一张新签：天枢院，未回。'
        ];
      },
      choices: [
        { label: '回一封信', desc: '让天枢院也读一读你的字。 · 解锁「军团」',
          act: function(){
            Stage.flag('s3_god_reply', 'letter');
            Stage.open('legion');
            log('event', '你回了一封信，只有一个字：来。送信的人把它揣进怀里，走得很快。');
            UI.dirty.add('all');
          } },
        { label: '不回了', desc: '不答，也是一种答。 · 解锁「军团」',
          act: function(){
            Stage.flag('s3_god_reply', 'silence');
            Stage.open('legion');
            log('event', '你把笔放下。门外再没有第二封信。');
            UI.dirty.add('all');
          } }
      ]
    },

    s3_m3_god: {
      title: '议事记录',
      when: function(){
        return stageOf() === 3 && planes() >= BAL('stage.v13.s3.m3') && !(S.story && S.story.s3_m3_god);
      },
      get text(){
        return [
          '又一片世界落进来，乐园开始装不下。光从基石缝里溢出去，在虚空海上淌成一条河。',
          '河下游站着一个和尚。他脚下的光最薄，薄得能看见虚空海。他没有合十，光从他身上穿过去，落在身后。',
          '议事厅里坐了三个人：安塞尔姆、石匠头坚石、那个和尚。',
          '和尚问：「你救他们，是为了他们，还是为了需要他们？」',
          '坚石先答：「墙修好了，人才住得下。」',
          '安塞尔姆说：「人住下了，墙才有用。」',
          '和尚摇头：「一个需要被需要的神，救不完人。他只会越救越饿。」',
          '光在他脚边停了一下，他的影子短了一截。',
          '远处还有世界在烧。哭声传到这里已经很轻，可它一直没断。',
          '会议记录到这里，下面是你的批注栏。'
        ];
      },
      choices: [
        { label: '传教', desc: '慢。每一寸光都记得你的名字。 · 解锁「魔将」',
          act: function(){
            Stage.flag('s3_god_road', 'preach');
            Stage.open('generals');
            Stage.grant(1);
            log('event', '你选了最长的那条路。光从一扇门走到另一扇门，走到哪里，哪里就有人跪下。');
            Stage.panel('planes');
            UI.dirty.add('all');
          } },
        { label: '圣战', desc: '快。血先流，光后到。 · 解锁「魔将」',
          act: function(){
            Stage.flag('s3_god_road', 'crusade');
            Stage.open('generals');
            Stage.grant(1);
            log('war', '你选了最近的那条路。光之军团在另一片世界落了地，落地的时候没有敲门。');
            Stage.panel('planes');
            UI.dirty.add('all');
          } },
        { label: '放手', desc: '慢到看不出来你在救。他们自己站起来。 · 解锁「魔将」',
          act: function(){
            Stage.flag('s3_god_road', 'release');
            Stage.open('generals');
            Stage.grant(1);
            log('event', '你把光收回来一半。剩下的那一半，只照亮路，不替他们走。');
            Stage.panel('planes');
            UI.dirty.add('all');
          } }
      ]
    },

    s3_m4_god: {
      title: '分光记录',
      when: function(){
        return stageOf() === 3 && planes() >= BAL('stage.v13.s3.m4') && !(S.story && S.story.s3_m4_god);
      },
      get text(){
        var who = proxySaved()
          ? '安塞尔姆把分光账推到你面前。他先指东边，又指西边，手指在两个点之间停了很久。'
          : proxyLost()
            ? '空甲站在分光账旁边。头盔先朝左边，又转回右边。'
            : '分光官跪在账前，把两边的人口报了一遍又一遍，后一遍比前一遍慢。';
        return [
          '那一片世界裂成两半。东边是海，海上漂着城；西边是陆，陆上还有一支没打完的军队。中间那道裂口里，白色的东西在往上爬。',
          '分光官把两条路写成账：',
          '「全给东边，活六成。全给西边，活四成。两边都给，光摊薄，谁都活不过冬天。」',
          who,
          '白色的东西爬上东岸。爬过的地方，草长得很齐，人不见了。',
          '和尚说：「另一个神国的光。有人比你先到。他救人的法子，是把人变成光。」',
          '西边的军旗上绣着一杆秤。秤盘里放着一小块白色的东西。',
          '分光官把笔递给你，笔尖悬在账上。'
        ];
      },
      choices: [
        { label: '救东边', desc: '六成。剩下的四成，记在账上。',
          act: function(){
            Stage.flag('s3_god_price', 'half');
            Stage.open('god');
            Stage.grant(1);
            log('event', '光落在海上。西边的军队打到最后一刻，没有等到天亮。分光官在账尾写：六成。');
            UI.dirty.add('all');
          } },
        { label: '两边都伸', desc: '慢。光不够，就用你的手去填。',
          act: function(){
            Stage.flag('s3_god_price', 'slow');
            Stage.open('god');
            Stage.grant(1);
            log('event', '光拉成一条细线。你把手伸进裂口，白色的东西咬住了你的指骨。');
            UI.dirty.add('all');
          } },
        { label: '收手', desc: '把光留给下一个世界。这里的人自己选。',
          act: function(){
            Stage.flag('s3_god_price', 'none');
            Stage.open('god');
            Stage.grant(1);
            log('event', '你把光收回来。海边的膝盖一个一个站起来，有人开始往西边走。分光官合上账，没有写数。');
            UI.dirty.add('all');
          } }
      ]
    },

    s3_m5_god: {
      title: '几百人的申请书',
      when: function(){
        return stageOf() === 3 && planes() >= BAL('stage.v13.s3.m5') && !(S.story && S.story.s3_m5_god);
      },
      get text(){
        var f = flags();
        var room = f.s1_god_room === 'sealed'
          ? '你身上那间屋子还封着。门轴上的涩劲没有松过。'
          : '你身上那间屋子的门缝里，一直有光漏出来。';
        return [
          '又一片世界很小，挂在颗死星的边上，像一颗没掉干净的牙。里面只剩几百个人。',
          '申请书是写在一块布上的，几百个名字挤在一起，字大小不一。',
          '「我们不要你救。我们要进去。」',
          '来人没有跪。他鞋底磨穿了，脚上裹着布。',
          '「进去以后，你们做什么。」',
          '「活着。替外面的人活着。」',
          room,
          '他解下包袱：一小袋种子，一本名册。名册上全是死人，名字比活人还多。',
          '「为什么给我看死人的名册。」',
          '「怕您以为我们白拿。」',
          '他说，他们去过另一个乐园。守门的人翻了一眼名册，说他们没有功德。守门的袖口绣着秤。',
          '申请书末尾，几百个名字下面，空着一行。'
        ];
      },
      choices: [
        { label: '接进来', desc: '几百个人，一人一份重量。',
          act: function(){
            Stage.flag('s3_god_last', 'take');
            Stage.grant(1);
            log('event', '你把那几百个人接进乐园。他们进门时，队伍很整齐，没有人先跑。');
            UI.dirty.add('all');
          } },
        { label: '留在原地', desc: '给他们光，不给他们门。',
          act: function(){
            Stage.flag('s3_god_last', 'stay');
            Stage.grant(1);
            log('event', '你在那颗死星边上留了一盏灯。几百个人站在灯下，目送你离开。');
            UI.dirty.add('all');
          } }
      ]
    },

    s3_clear_god: {
      title: '第一层骨头',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var roadLine = road() === 'crusade'
          ? '这一路走下来，许多世界是先跪下的。跪完，才亮的。'
          : road() === 'release'
            ? '这一路走下来，许多世界里到今天还有人不知道你救过他们。'
            : '这一路走下来，许多世界是自己走进光里来的。走了很久，走得心甘情愿。';
        var nameLine = f.s3_god_name === 'their'
          ? '墙上的名字是他们自己描的。你只在旁边看着，没有伸手。'
          : '墙上的名字是你刻的。刻得很深，深到拆墙的那天才会掉。';
        var priceLine = f.s3_god_price === 'half'
          ? '第五个世界，你只捞了六成。西边的灰到今天还压在基石底下，扫不干净。'
          : f.s3_god_price === 'slow'
            ? '第五个世界，你把手伸进了裂口。指骨上缺了一块，阴天会疼。'
            : '第五个世界，你收了手。后来有人从那边寄来一封信，信上只有一个字：活。';
        var lastLine = f.s3_god_last === 'take'
          ? '那几百个人住在乐园最东边。他们每天早起，把门前的光扫一遍。'
          : '那颗死星边上多了一盏灯。夜里，灯会朝乐园这边偏一偏。';
        return [
          '报告一份份归档。安塞尔姆在末尾写：乐园装下的世界越来越多，光不够了。',
          '你一份份数过去。数到最后一个，手停了一下。最后一个比前面的都安静。',
          '那些世界压成一块基石，在你体内张开。屋梁上新刻了一道花纹。',
          '屋子里已经住了人。有新来的站在门口，不敢往里走。',
          roadLine + nameLine,
          priceLine + lastLine,
          '屋子外面还有哭声，比屋里所有的声音加起来都响。你把门留着，没有关。',
          '从今往后，乐园不能只靠你身上的光活着。它得有自己的炉子，自己的田，还要有自己的账。',
          '你要给光砌一层骨头。',
          '「该盖房子了。」你说。基石应了一声，往下沉了寸许。'
        ];
      },
      choices: [
        { label: '下去', desc: '洞天境。',
          act: function(){
            Stage.grant(1);
            log('break', '你把那些世界压成一块基石，踩上去，往下走了一层。');
            Stage.panel('realm');
            UI.dirty.add('all');
          } }
      ]
    },

/* ============ 第四阶段 · 洞天境 ============ */

    s4_enter_god: {
      title: '洞天',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var lines = [
          '乐园境是一间屋子。古书把这第一层写作洞天，你们叫它乐园境。屋子有门，门朝着诸天开着。屋子很大，大到能装下许多世界剩下的空。',
          '你把它按进诸天的地基里。它落下去的时候，整座乐园响了一声。地基比你记得的更深。从这一天起，你不再只有光。你有了砖，有了瓦，有了一整个会喘气的家。',
          '你有石匠，有灯匠，有香客。他们的名字，你后来都记了下来。坚石一块一块垒上去，垒成墙，垒成台，垒成能站人的地方。',
          '引魂灯挂在每一道门口。灯里烧的东西很轻，是从很远的地方捞回来的，一直不肯散。灯芯一颤，整条街的影子就动一下。香火烧在乐园最高的地方，烟升上去，穿过虚空海，落回你手里。',
          '你的体内多了一条粮道。寿元从最下面那一层流上来，流进洞天，再流进乐园的每一盏灯里。',
          '学者们在研究院里把诸天的样子画在墙上。画到世界壁那一段，笔停住了。那卷画纸后来一直空着那一段。他们画不出来，他们没见过墙外面。',
          '你站在那面墙前看了一会儿。墙上的诸天是平的，平得像一个谎。你伸手，在空白处按了一个印。'
        ];
        if(road() === 'crusade'){
          lines = lines.concat([
            '乐园的门口还挂着上一场圣战的旗。旗下的人换了一批，旗没有换。',
            '这一层的铁匠铺比面包房多。你没有让人去改。'
          ]);
        }else if(road() === 'release'){
          lines = lines.concat([
            '这一层空得很。很多屋子没有住人，门开着，风从里面穿过去。',
            '你放手过一次。从那以后，来的人少，留下来的人都很稳。'
          ]);
        }else{
          lines = lines.concat([
            '这一层最热闹的地方是学堂。孩子们在里面认字，认的第一个词是你的名字。',
            '每面新墙落成，都有人问：神会来吗。你让人把灯点得亮些。'
          ]);
        }
        if(f.s3_god_price === 'slow'){
          lines = lines.concat(['你的右手一直不太灵活。端杯子的时候，小指会先松。']);
        }else if(f.s3_god_price === 'none'){
          lines = lines.concat(['你收过一次手。从那以后，乐园里的人求你时，都会先自己想一遍。']);
        }
        return lines.concat([
          '乐园正中立起立法台。一张桌，四条腿，台上空着。神的法不写下来，就只是别人嘴里的传说。',
          '墙根下另有四面墙，留着给大道演化。那四面墙还没亮，要等第一茬收完才顾得上。',
          '洞天境的第一层，就这样铺开了。接下来的路，得你自己走。'
        ]);
      },
      choices: [
        { label: '先砌墙', desc: '乐园得先站稳。 · 解锁「境界」',
          act: function(){
            Stage.flag('s4_god_start', 'wall');
            Stage.open('realm');
            Stage.flag('acadOpen', true); Stage.flag('daoEvoOpen', true);
            Stage.grant(1);
            log('sys', '第一层墙落成。石匠们在墙根刻了一行小字，刻完就埋进了土里。');
            Stage.panel('realm');
            UI.dirty.add('all');
          } },
        { label: '先看粮道', desc: '光也要吃饭。 · 解锁「境界」',
          act: function(){
            Stage.flag('s4_god_start', 'grain');
            Stage.open('realm');
            Stage.flag('acadOpen', true); Stage.flag('daoEvoOpen', true);
            Stage.grant(1);
            log('sys', '寿元从下层流上来，第一盏引魂灯亮了一夜。');
            Stage.panel('realm');
            UI.dirty.add('all');
          } }
      ]
    },

    s4_m1_god: {
      title: '墙角一块糖',
      when: function(){
        return stageOf() === 4 && devoured(0) >= BAL('stage.v13.s4.m1') && !(S.story && S.story.s4_m1_god);
      },
      get text(){
        var f = flags();
        var roomLine = f.s1_god_room === 'sealed'
          ? '那间屋子的门还封着。糖放在屋子外面的台阶上，离门有一臂远。'
          : '那间屋子的门缝一直开着。糖放在门缝旁边，像放给里面的谁。';
        return [
          '第一个世界搬进洞天的那天，乐园里来了一群孩子。他们是那个世界最后还活着的孩子。最大的到你的膝盖，最小的还不会走路。',
          '乐园给他们分了屋子。屋子朝南，墙是新的，床是软的。最小的那个孩子夜里把被子铺在地上睡，不敢上床。',
          '他们住了些日子，没有一个人说话。后来有一天，有人开始在院子里扫地。',
          '那天早上，你在乐园最里面的墙角看见一块糖。糖放在一块干净的石头上面，边角摆得很正。糖用纸包着，纸是从旧世界的书上撕下来的。糖是白的。',
          '你认得那块糖。糖纸上的折痕和你记得的一模一样。第一幕，你刚学会号令的时候，从寿元里抽出来的第一样东西，就是一块白糖。',
          '那时候没有人吃。你只是想尝尝甜。现在有人把它放在了你的墙角。',
          '你把糖拿起来。糖纸上有一行歪歪扭扭的字：谢谢。墨是用锅底灰调的，写得很淡。',
          '你站了很久。光从你手里淌过去，把糖纸上的字照得发亮。字迹被光照热，卷起一点。',
          roomLine + '你把糖放回原处。从这一天起，那个墙角每天都会多一样东西。一片叶子，一颗石子，一张画。都是小东西。你从来不收，你只是让光照着那里。石匠看见你在看，就在墙角多砌了一张小小的桌。',
          '墙根下堆着这些日子拣出来的东西：星图、祷词、别人烧了一半的炉子。吞位面的时候，这些不能吃，你就留下了。你把它们一张张钉在洞天最里面的墙上，钉到这一格，墙亮了。'
        ];
      },
      choices: [
        { label: '收进基石', desc: '这块糖，也算一个灵魂的重量。 · 解锁「大道演化」',
          act: function(){
            Stage.flag('s4_god_sugar', 'kept');
            Stage.open('dao');
            Stage.grant(1);
            log('event', '你把那块糖收进基石最里层。它很轻，轻得像没有。');
            UI.dirty.add('all');
          } },
        { label: '留在这儿', desc: '墙角的桌子，从此不搬。 · 解锁「大道演化」',
          act: function(){
            Stage.flag('s4_god_sugar', 'left');
            Stage.open('dao');
            Stage.grant(1);
            log('event', '你让石匠在墙角砌了一张小桌子。糖放在桌上，每天换一张纸。');
            UI.dirty.add('all');
          } }
      ]
    },

    s4_m2_god: {
      title: '世界壁裂了',
      when: function(){
        return stageOf() === 4 && devoured(0) >= BAL('stage.v13.s4.m2') && !(S.story && S.story.s4_m2_god);
      },
      get text(){
        var f = flags();
        var startLine = f.s4_god_start === 'wall'
          ? '你先砌了墙。墙挡住了第一阵风，只裂了一道缝。'
          : '你先看了粮道。灯亮着，墙还没有来得及加厚。风从三处同时挤了进来。';
        return [
          '第二个世界搬进来的时候，出了事。乐园外沿的世界壁裂了一道缝。缝很窄，只有一根手指宽。可虚空海的风会从任何一道缝里挤进来。风里没有声音，只有重量。',
          startLine,
          '风先扫到的人，当场化成了灰。灰没有落地，顺着风卷到墙上。你伸手，把裂缝按住。裂缝在你手底下往两边退了退。',
          '风割开你的手。金色的东西从伤口里流出来，流进裂缝，把缝填上。填上的地方比别处亮，亮得像结了一层痂。',
          '填上一次，别处又裂开一道。你按了很久。到后来，你的手已经看不出是手了。',
          '不知道过了多久，万藏楼的人来了。他们来得刚刚好。他们的船停在裂缝外面，舱里装的全是别人家世界壁的碎块。',
          '「便宜卖。」商队主事说，「反正那些位面也用不上了。」你看着他。他把手缩回袖子里，又伸出来，把价钱报了一遍。',
          '你付了。用寿元付的，很贵。主事收钱的时候，眼睛一直盯着你的手。',
          '碎块砌进墙里，墙不再裂了。墙面颜色深一块浅一块，像补过的旧衣裳。砌墙的石匠干完活，问了一句：「神，这些石头是从哪儿来的？」你没有答。那天夜里，你听见墙里有很轻的哭声。你把耳朵贴上去。'
        ];
      },
      choices: [
        { label: '记账', desc: '墙里的哭声，也算乐园的。',
          act: function(){
            Stage.flag('s4_god_wall', 'keep');
            Stage.grant(1);
            log('event', '你在账本上写了一行，写的是那面墙的来处。写完，把本子合上。');
            UI.dirty.add('all');
          } },
        { label: '拆墙还人', desc: '墙外的不哭了，墙里的就要裂。',
          act: function(){
            Stage.flag('s4_god_wall', 'return');
            Stage.grant(1);
            log('event', '你让石匠拆了那面墙。碎块送回虚空海里，哭声停了，乐园又裂了。');
            UI.dirty.add('all');
          } }
      ]
    },

    s4_m3_god: {
      title: '往哪边长',
      when: function(){
        return stageOf() === 4 && devoured(0) >= BAL('stage.v13.s4.m3') && !(S.story && S.story.s4_m3_god);
      },
      get text(){
        var f = flags();
        var crowd;
        if(road() === 'crusade'){
          crowd = '军团的人赞成往外长。他们说哭声还在外面，光之军团不该停在墙里数砖。';
        }else if(road() === 'release'){
          crowd = '这一层人少，说话的人也少。赞成让给凡人的占了多数，赞成往外长的只有几个老兵。';
        }else{
          crowd = '学堂里的孩子赞成让给凡人。他们问，神的乐园，为什么神说了算。';
        }
        return [
          '洞天装满第三层的时候，乐园不动了。连灯都不晃了。它长大了，大到光从一头照到另一头，要走很久。走到一半，光就淡了，要回头再取。',
          '学者们把三条路画在同一张纸上，举到你面前。纸是从旧世界的书页上裁下来的。第一条，往外长；诸天里还有很多黑着的地方，乐园可以再大一圈，再大一圈。第二条，往厚里长；世界壁还不够结实，每一道缝都要你亲手去补。第三条，把乐园让出去；让凡人来管，让他们自己决定光该怎么照。',
          '三条路都有人赞成。赞成的人各站一堆，谁也说服不了谁。石匠赞成第二条，他说神的血肉补不了所有的墙。香客赞成第一条，他们说哭声还在外面，听不见是罪过。',
          crowd,
          '你听着。光在你脚下转，转得很慢。你在纸上踱了许久，鞋底把三条路的墨迹磨起了毛。',
          '洞天只有一层。这一层往哪边长，上一层就是什么形状。',
          f.s4_god_wall === 'return' ? '那面拆过的墙还敞着，风从缺口里进来，吹得纸角一直响。' : '那面补过的墙立在那里，像是在等你先开口。',
          '你抬手，在纸上点了一下。指尖按下去的地方，墨化开了一个小洞。',
          '「就这条。」你说。'
        ];
      },
      choices: [
        { label: '往外长', desc: '乐园再大一圈，诸天再小一圈。',
          act: function(){
            Stage.flag('s4_god_choice', 'expand');
            Stage.grant(1);
            log('event', '乐园的边往外推了一整圈。新长出来的地上没有墙，只有光。');
            UI.dirty.add('all');
          } },
        { label: '把墙砌厚', desc: '先护住已经有的，再谈别的。',
          act: function(){
            Stage.flag('s4_god_choice', 'wall');
            Stage.grant(1);
            log('sys', '世界壁加厚了一层又一层。石匠们在新墙上刻下第一道防火线。');
            UI.dirty.add('all');
          } },
        { label: '让给凡人', desc: '神退到后面去，让光自己走。',
          act: function(){
            Stage.flag('s4_god_choice', 'yield');
            Stage.grant(1);
            log('event', '你把乐园的钥匙分成了很多份，交到很多只手里。没有人敢先接。');
            UI.dirty.add('all');
          } }
      ]
    },

    s4_m4_god: {
      title: '账不平',
      when: function(){
        return stageOf() === 4 && devoured(0) >= BAL('stage.v13.s4.m4') && !(S.story && S.story.s4_m4_god);
      },
      get text(){
        var f = flags();
        var shape;
        if(f.s4_god_choice === 'expand'){
          shape = '往外长出来的那片地还没有墙。第一场风就卷走了好些在田里干活的人，名字来不及刻。';
        }else if(f.s4_god_choice === 'yield'){
          shape = '凡人管了些日子，管出好几种税。最远的那条街为了省灯油，自己把引魂灯灭掉一片。';
        }else{
          shape = '墙厚了，光走得慢。外面的世界在哭的时候，乐园还在补最后一道缝。';
        }
        var wallLine = f.s4_god_wall === 'keep'
          ? '那面用碎块砌的墙里，哭声还在。很小，但每晚都有。'
          : '那面拆过的墙又裂过好几回。每次补上，你都少睡一夜。';
        return [
          '账房把这一季的册子送到你面前。册子很厚，边角磨得发亮。',
          shape,
          wallLine,
          '账房翻到最后一页。那一页只有两行数：救回来的人，和为了维持光而用掉的人。第一行比第二行少。少的那一截，账房没敢写出来。',
          '「神，」账房说，「这不是算错。是每次救一个世界，都要从另一个世界匀一点过来。」',
          '你看着那两行数。它们挨得很近，像两排牙齿。',
          '「以前为什么不报。」「以前世界少。」他低着头，「以前您还看得过来。」',
          '窗外，新的一批灵魂正在基石上排队。他们不知道自己在第几行。',
          '你可以把税加在活着的人身上，让他们多交一份信仰，多跪一次。也可以关掉边缘的灯，让最远的那几条街先黑下去。还可以向万藏楼借魂，借来的魂不用问来路。账房把笔递给你，笔尖上还沾着上一页的墨。'
        ];
      },
      choices: [
        { label: '加税', desc: '活着的人多交一点，账就平了。',
          act: function(){
            Stage.flag('s4_god_debt', 'tax');
            Stage.grant(1);
            log('event', '你把税加在活人身上。转天，每座城的门口都多了一块跪板。');
            UI.dirty.add('all');
          } },
        { label: '关掉边缘的灯', desc: '先保住中间。边缘的人自己会点灯。',
          act: function(){
            Stage.flag('s4_god_debt', 'dim');
            Stage.grant(1);
            log('event', '最远的好几排灯灭了。街上没有人说话，只听见有人在黑暗里摸索着走。');
            UI.dirty.add('all');
          } },
        { label: '向万藏楼借', desc: '借来的魂，不用问来路。',
          act: function(){
            Stage.flag('s4_god_debt', 'borrow');
            Stage.grant(1);
            log('event', '万藏楼的船靠了岸。舱门打开的时候，里面很安静，安静得像一舱空袋子。');
            UI.dirty.add('all');
          } }
      ]
    },

    s4_m5_god: {
      title: '第一场葬礼',
      when: function(){
        return stageOf() === 4 && devoured(0) >= BAL('stage.v13.s4.m5') && !(S.story && S.story.s4_m5_god);
      },
      get text(){
        var f = flags();
        var sugarLine = f.s4_god_sugar === 'kept'
          ? '墙角那块糖在你基石最里层。今天它比平时重了一点。'
          : '墙角那张小桌上今天没有新东西。放糖的孩子站在人群最后面。';
        return [
          '乐园里第一次有人自然死亡。是那个刻字的老兵。他活了很久，久到把许多世界的名字都刻完了。最后几天他躺在床上，手还在枕边比划凿子的角度。',
          '他走的时候没有叫你。守夜的人说，他最后一句话是问：墙朝哪边。',
          '你去了。屋子很小，窗开着，风把灯吹得很低。老兵的儿子跪在床边，问你，父亲该埋在哪里。',
          '乐园的地是从诸天底下抠出来的，埋人很快，也很干净。可是老兵一辈子刻的都是别人的世界名，自己的名字没有刻过。',
          sugarLine,
          '你可以把他埋进基石。他会变成墙的一部分，名字留得最久。',
          '也可以把他送回故土。那里已经是一个不再哭的世界，土是软的，回去要走很远。',
          '还可以把他烧成灯油。一罐灯油能让几条街亮一个冬天。',
          '老兵的儿子还在等。他的手放在膝盖上，指甲缝里有洗不掉的石灰。'
        ];
      },
      choices: [
        { label: '埋进基石', desc: '名字留在乐园里。',
          act: function(){
            Stage.flag('s4_god_grave', 'base');
            Stage.grant(1);
            log('event', '你亲手把老兵放进基石。墙上的名字没有多，也没有少。');
            UI.dirty.add('all');
          } },
        { label: '送回故土', desc: '走很远，但那是他刻过的世界。',
          act: function(){
            Stage.flag('s4_god_grave', 'home');
            Stage.grant(1);
            log('event', '一艘小船载着他走了。船走到虚空海中间，故土那边的灯亮了一排。');
            UI.dirty.add('all');
          } },
        { label: '烧成灯油', desc: '他还能照亮几条街。',
          act: function(){
            Stage.flag('s4_god_grave', 'oil');
            Stage.grant(1);
            log('event', '你把他烧成灯油。那天夜里，几条街的灯都比平时稳。');
            UI.dirty.add('all');
          } }
      ]
    },

    s4_clear_god: {
      title: '洞天圆满',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var choiceLine = f.s4_god_choice === 'expand'
          ? '洞天的边一直长到你看不见的地方。新地上还是只有光，墙还没有跟上。'
          : f.s4_god_choice === 'yield'
            ? '洞天现在有一半不归你管。凡人们把路修得很直，把灯管得很细。'
            : '洞天的墙厚得能挡住虚空海的风。风撞在墙上，声音传不进来。';
        var debtLine = f.s4_god_debt === 'borrow'
          ? '万藏楼的人每个月都来一趟，提醒你欠着的那笔还在长利息。'
          : f.s4_god_debt === 'dim'
            ? '边缘的灯一直没有重新点起来。那条街的人后来学会了自己点火。'
            : '门口的跪板磨薄了一层。跪的人多了，账房再没提过少的那一截。';
        var graveLine = f.s4_god_grave === 'oil'
          ? '老兵烧成的灯油还剩半罐。你把它放在最高那盏灯旁边，没有用。'
          : f.s4_god_grave === 'home'
            ? '老兵的船没有回来。故土那边托人带了一块土，土里混着凿子磨下来的石粉。'
            : '老兵的石头在基石里。每次下雨，那块石头都比别处干得慢。';
        return [
          '洞天圆满的那天，乐园下了一场雨。雨是寿元变的。落在基石上，基石长出新的纹路。纹路里有很多细小的脸，一闪就没了。',
          '你站在雨里，第一次觉得累。雨落在肩上，有重量。累得很轻，像背着一个睡着的人。',
          choiceLine,
          debtLine,
          graveLine,
          '第一层长成了。你可以往上走了，上面比这里冷。上一层是千界，千界很大，大到你的手伸出去，会同时碰到很多个世界的门。',
          '那些门后面都有哭声，也都有别的神。哭声隔着门板，闷闷的。',
          '你收拢光，把洞天压成一块基石。基石落进更深处，成为第二层的底。',
          '石匠们站在远处看着，没有人过来扶你。他们知道，这座乐园的每一层，都得你自己踩上去。',
          '你踩着它，往上走了一步。第二层的风从上面吹下来，带着千界特有的凉。'
        ];
      },
      choices: [
        { label: '往上一步', desc: '千界境。',
          act: function(){
            Stage.grant(1);
            log('break', '你踏上第二层。脚下的洞天没有塌，它成了千界的底。');
            Stage.panel('realm');
            UI.dirty.add('all');
          } }
      ]
    }
  });

  Object.assign(d.cutscenes, {
    '3': { god: [
      { t: '乐园从废墟上拔起来，钉进虚空海。\n钉子很深，海面凹下去一块。', fx: 'orbs' },
      { t: '诸天在脚下铺开。\n每一颗亮着的东西都有一个坐标。', fx: 'starsMany' },
      { t: '你圈下第一颗。\n光先亮了一分。', fx: 'stars' },
      { t: '远处有钟声。\n别人家的神在警告同类：有东西越界了。', fx: 'shake' },
      { t: '第三阶段 · 诸天舞台', stage: true }
    ] },
    '4': { god: [
      { t: '乐园落进你体内的第一重院落。\n洞天开了。光有了骨头。', fx: 'orbs' },
      { t: '石匠、灯匠、香客各占一角。\n他们用自己的手，替光添柴。', fx: 'torch' },
      { t: '世界壁裂了一道缝。\n你伸手按住，金色的东西从伤口里流出来。', fx: 'rift' },
      { t: '墙角多了一张小桌。\n桌上每天换一样东西。', fx: 'orbs' },
      { t: '洞天境', stage: true }
    ] }
  });
})();

/* v13.1 · 神明线番外：带神谕的穿越者、洪荒与列强 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['god'] = R['god'] || { events:{}, cutscenes:{}, endings:{} };
  function planes(){ return (S.stats && S.stats.w3Planes) || 0; }
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function godLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'god'; }

  Object.assign(d.events, {

    s3_fa_god: {
      title: '带神谕的人',
      when: function(){
        return godLine() && stageOf() === 3 && planes() >= 2 && !seen('s3_fa_god');
      },
      get text(){
        return [
          '第一个从光里落下来的人，落在门口，摆得很正，像谁特意放好的。',
          '他跪在乐园门口，先报了一个名字，又改口报了第二个。两个名字都对，都不是他的。',
          '他说他是穿越者，身上带着一尊神的意志。那尊神让他来诸天收信徒，收够了就回去。',
          '「可我不想收了。」他说，「我一收，祂就在我脑子里笑。祂一笑，我就不知道该听谁的。」',
          '他说话时忽然换了人称，用「吾」自称，眼睛也换了颜色。换回来以后，他抱着头蹲下去，说自己又忘了一段。',
          '安塞尔姆把手按在剑上。他问：现在说话的是你，还是祂。'
        ];
      },
      choices: [
        { label: '收编', desc: '把人和神一起收进光里，各坐一边。', act: function(){
          Stage.flag('s3_god_oracle','take');
          Stage.grant(1);
          log('event','你把那具身体收进光里。两尊神在同一副骨头里各坐一边，谁也不肯先让。');
          UI.dirty.add('all');
        } },
        { label: '剥神谕', desc: '把那尊神从他身体里剥出来。', act: function(){
          Stage.flag('s3_god_oracle','strip');
          Stage.grant(1.3);
          log('event','你伸手进去，把那枚神谕剥出来。他一直在叫，叫的不是疼，是别拿走，拿走我就不知道我是谁了。');
          UI.dirty.add('all');
        } },
        { label: '放走', desc: '让他带着两尊神自己走。', act: function(){
          Stage.flag('s3_god_oracle','free');
          Stage.grant(0.6);
          log('event','你让开路。他走了几步，回头说：祂记住你了。说完又改口：是我记住你了。');
          UI.dirty.add('all');
        } }
      ]
    },

    s3_fb_god: {
      title: '紫霄宫的童子',
      when: function(){
        return godLine() && stageOf() === 3 && planes() >= 4 && !seen('s3_fb_god');
      },
      get text(){
        return [
          '童子是踩着云来的，云边上还沾着紫气。',
          '他不行礼，也不跪，只把一卷话放下：紫霄宫问，你要吃到哪一步。',
          '「大势在你，名额有限。」他说，「天道那边还有几个位子。你要坐，就得先把手洗干净。」',
          '安塞尔姆问，洗给谁看。童子看了他一眼，说，洗给诸天看。诸天看着，就不算偷。',
          '他把话留下就走了。云散得很快，像怕被谁记住。'
        ];
      },
      choices: [
        { label: '应下', desc: '先把位子占住，洗不洗手以后再说。', act: function(){
          Stage.flag('s3_god_ziwei','yes');
          Stage.grant(1.1);
          log('event','你应下了。当天夜里，紫霄宫送来一只空盆，盆底刻着一个字：洗。');
          UI.dirty.add('all');
        } },
        { label: '不接', desc: '位子自己挣，不领别人的名额。', act: function(){
          Stage.flag('s3_god_ziwei','no');
          Stage.grant(0.7);
          log('event','你没有接话。童子等了很久，自己走了。走前他说：不接也好，接了的，最后都要还。');
          UI.dirty.add('all');
        } }
      ]
    },

    s3_fc_god: {
      title: '他们为什么骂我们',
      when: function(){
        return godLine() && stageOf() === 3 && planes() >= 6 && !seen('s3_fc_god');
      },
      get text(){
        return [
          '又一片位面的光刚铺下去，求救就来了。',
          '来求救的人跪在光里，一边磕头一边骂。骂得很脏，说你们吃人，说你们披着光吃。',
          '你们不明白。你们确实是来救的。光照到的地方，死人坐起来，断掉的田重新长苗。',
          '可他们还是骂。骂到后来，连跪都不跪了，站着骂。',
          '安塞尔姆站在旁边，没有替你们说话。他问：他们骂的时候，你心里在想什么。',
          '你想了想，想到的是这一颗星的光够不够亮，够不够照到下一颗。',
          '这句话你没说出口。'
        ];
      },
      choices: [
        { label: '救', desc: '骂归骂，光还是照下去。', act: function(){
          Stage.flag('s3_god_league','save');
          Stage.grant(1.2);
          log('event','光还是照了下去。骂声小了，人活了下来。活下来的人，名字淡了一分。');
          UI.dirty.add('all');
        } },
        { label: '只救一半', desc: '把光收窄，只照不骂的那一半。', act: function(){
          Stage.flag('s3_god_league','half');
          Stage.grant(0.9);
          log('event','你把光收窄。骂声停了，另一半人站在暗里，看着亮的那一半，没有说话。');
          UI.dirty.add('all');
        } },
        { label: '不救', desc: '让他们自己选，选完再说。', act: function(){
          Stage.flag('s3_god_league','no');
          Stage.grant(0.5);
          log('event','你把手收了回来。那一夜，位面里死了一半。活着的人天亮以后，开始给光磕头。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_fa_god: {
      title: '女娲的泥人',
      when: function(){
        return godLine() && stageOf() === 4 && dev(0) >= BAL('stage.v13.s4.m1') && !seen('s4_fa_god');
      },
      get text(){
        return [
          '洞天里来了一位不请自来的客人。她没有进门，站在门外，手里捏着一团泥。',
          '女娲。她捏一下，泥里长出一个小人；再捏一下，小人睁眼。',
          '「你救他们。」她说，「你救一个，我捏一个。你救得再快，也快不过我捏。」',
          '她把小人放在地上。小人朝你们爬过来，爬到一半，你们的光罩下去，它化在半路。',
          '女娲没有拦。她只是又捏了一个。',
          '「你吃的每一口，我都记得。」她说，「因为那团泥是我给的。」'
        ];
      },
      choices: [
        { label: '辩解', desc: '说清楚：你在救，不是在吃。', act: function(){
          Stage.flag('s4_god_nuwa','argue');
          Stage.grant(0.8);
          log('event','你说了很久。女娲听完，点了点头，说：我知道你在救。我心疼的是，救完的人，还是得管你叫神。');
          UI.dirty.add('all');
        } },
        { label: '沉默', desc: '不辩。把泥人接过来，自己养。', act: function(){
          Stage.flag('s4_god_nuwa','silent');
          Stage.grant(1.1);
          log('event','你没有说话。你把那个泥人接过来，放进乐园最暖的一层。女娲看着，没有再捏下一个。');
          UI.dirty.add('all');
        } },
        { label: '请她看名单', desc: '让她看看这些名字是谁救回来的。', act: function(){
          Stage.flag('s4_god_nuwa','list');
          Stage.grant(1);
          log('event','你把名册摊开。女娲一页一页看，看到最后，手停在一个被划掉的名字上。她没有说话，把泥收进了袖子。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_fb_god: {
      title: '西方教的渡船',
      when: function(){
        return godLine() && stageOf() === 4 && dev(0) >= BAL('stage.v13.s4.m2') && !seen('s4_fb_god');
      },
      get text(){
        return [
          '渡船来得比军队早。船头站着两个和尚，一个伸手，一个含笑。',
          '接引，准提。西方教。',
          '他们不抢位面，抢人。船一靠岸，岸上的人就自己走上船，走得没有声音，像回家。',
          '你们的光照过去，船上的人回头看了一眼，又转回去。那一船上的人，渡走了一半。',
          '安塞尔姆说，他们也在吃，吃法比我们体面。',
          '和尚隔着船板合十：同渡，同渡。先来后到，各凭本事。'
        ];
      },
      choices: [
        { label: '抢', desc: '把船连人一起拉进光里。', act: function(){
          Stage.flag('s4_god_west','grab');
          Stage.grant(1.3);
          log('war','你把渡船拉了过来。船上的和尚没有反抗，只是合十。人被抢回来一半，另一半已经跟着船走了。');
          UI.dirty.add('all');
        } },
        { label: '分', desc: '一人一半，各渡各的。', act: function(){
          Stage.flag('s4_god_west','split');
          Stage.grant(1);
          log('event','你和和尚分了这一船人。分完，和尚说：下次船更大。你说：下次光更亮。');
          UI.dirty.add('all');
        } },
        { label: '让', desc: '这一船让给他们，看他们渡去哪。', act: function(){
          Stage.flag('s4_god_west','yield');
          Stage.grant(0.6);
          log('event','你让开了。渡船走远，船上的人一直在笑。安塞尔姆问，他们去哪。你说，去一个不用还名字的地方。');
          UI.dirty.add('all');
        } }
      ]
    },

    s4_fc_god: {
      title: '光也会吃',
      when: function(){
        return godLine() && stageOf() === 4 && dev(0) >= BAL('stage.v13.s4.m4') && !seen('s4_fc_god');
      },
      get text(){
        return [
          '救回来的那个位面，最近开始褪色。',
          '先是名字。石碑上的字淡了，族谱上的行空了。人还在，可你叫他们，他们不应，像在等另一个称呼。',
          '你顺着光往回找，找到自己身上。光在吸。吸的不是寿元，是名字。',
          '在光里待得越久的人，名字越薄。薄到最后，只剩一个编号，编在乐园的名册上。',
          '那些骂你们的人，原来早就看见了。他们不是不知道你们在救，他们是知道救到最后，人还是你们的。',
          '安塞尔姆站在名册前，翻了一页，又翻回来。他没有说话。'
        ];
      },
      choices: [
        { label: '继续照', desc: '名字淡了，人还活着。划算。', act: function(){
          Stage.flag('s4_god_see','go');
          Stage.grant(1.2);
          log('event','光继续照。名册又厚了一页。你翻到那一页，发现自己的名字也在上面，编号在最前面。');
          UI.dirty.add('all');
        } },
        { label: '把光收回一点', desc: '让名字长回来，哪怕有人会死。', act: function(){
          Stage.flag('s4_god_see','retract');
          Stage.grant(0.8);
          log('event','你把光收回来一点。有的人死了，活下来的人重新有了名字。名册上那几行空着，你没有补。');
          UI.dirty.add('all');
        } }
      ]
    }

  });
})();

/* v13.1 · 神明线第五阶段番外：铁骸朝圣 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['god'] = R['god'] || { events:{}, cutscenes:{}, endings:{} };
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function godLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'god'; }

  Object.assign(d.events, {
    s5_fa_god: {
      title: '铁骸朝圣',
      when: function(){
        return godLine() && stageOf() === 5 && dev(1) >= BAL('stage.v13.s5.m1') && !seen('s5_fa_god');
      },
      get text(){
        return [
          '朝圣船是自己开来的。船上没有一个活人，全是铁。',
          '铁骸文明。他们把你们当成一台终极大处理器，认定让你们吞下，就是把自身写进更高级的程序。',
          '领队的铁壳跪下来，用生硬的官话念了一段祷文：请吞下我们，请把我们算进您的账。',
          '安塞尔姆按住剑，问：这算救，还是算吃。',
          '铁壳抬起头，脸上的灯一格一格亮：对我们来说，是一回事。'
        ];
      },
      choices: [
        { label: '收下', desc: '他们自愿，那就一并收下。', act: function(){
          Stage.flag('s5_god_iron','take');
          Stage.grant(1.3);
          log('event','你收下了那支船队。铁壳一块一块化进光里，最后剩下一枚芯片，上面刻着谢谢。');
          var d2=facState('dao'); d2.att=Math.max(0,d2.att-10);
          log('event','铁骸的朝圣船队排进了诸天的航道。天道的秤杆动了一下：未经许可，收编信众。');
          UI.dirty.add('all');
        } },
        { label: '拒绝', desc: '自愿的也不行。你们不是处理器。', act: function(){
          Stage.flag('s5_god_iron','refuse');
          Stage.grant(0.8);
          log('event','你把船队推了回去。铁壳们跪着不肯走，跪了很久，灯一盏一盏灭。');
          UI.dirty.add('all');
        } },
        { label: '让他们自己走', desc: '不救也不吃，路还给他们。', act: function(){
          Stage.flag('s5_god_iron','free');
          Stage.grant(1);
          log('event','你让开路。船队调了头，走了很远。领队的铁壳在船尾站了很久，灯一直亮着。');
          UI.dirty.add('all');
        } }
      ]
    }
  });
})();

/* v13.1 · 神明线 s5-s6 势力站队分叉 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['god'] = R['god'] || { events:{}, cutscenes:{}, endings:{} };
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function godLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'god'; }

  Object.assign(d.events, {

    s5_fb_god: {
      title: '第四个位子',
      when: function(){
        return godLine() && stageOf() === 5 && dev(1) >= BAL('stage.v13.s5.m2') && !seen('s5_fb_god');
      },
      get text(){
        var d0 = facState('dao').att;
        var h0 = facState('honghuang').att;
        var lines = [
          '四方来朝的那天，桌上多了一个位子。',
          '西方教的和尚坐左边，紫霄宫的童子站右边，万界同盟的代表跪在下首。',
          '第四个位子空着，椅背上有一道旧印，印是一扇门。',
          '和尚先开口：同渡。童子接着说：名额。同盟代表什么都没说，只把求救书往前推了推。',
          '安塞尔姆在你身后低声问：这四个位子，您坐哪个。'
        ];
        if(d0 < 0){
          lines.push('紫霄宫的童子递话时多递了一张纸。纸是罚单，抬头写着你的名字，事由一栏空着，留给今天。');
        }
        if(h0 < 0){
          lines.push('童子说，洪荒不替越界的人说话。他把名额收了回去，袖口里露出半截旧卷，卷上是你的账。');
        }
        lines.push('你看着那把空椅子。椅子上有一个人形的凹痕，大小跟你一样。');
        return lines;
      },
      choices: [
        { label: '坐主位', desc: '自己立规矩，不借别人的名。', act: function(){
          Stage.flag('s5_god_camp','throne');
          var d0 = facState('dao').att;
          Stage.grant(d0 < 0 ? 0.8 : 1.2);
          if(d0 < 0){
            log('event','你在主位坐下。天道的罚单先落到桌上，你按了印，位置才坐稳。和尚合十，同盟的代表把求救书收了回去。');
          }else{
            log('event','你在主位坐下。和尚合十，童子低头，同盟的代表把求救书收了回去。');
          }
          var h=facState('honghuang'); h.att=Math.max(0,h.att-25);
          var g=facState('gods'); g.att=Math.min(200,g.att+15);
          var d2=facState('dao'); d2.att=Math.max(0,d2.att-10);
          UI.dirty.add('all');
        } },
        { label: '与西方教分坐', desc: '同渡，一人一半。', act: function(){
          Stage.flag('s5_god_camp','west');
          Stage.grant(1);
          log('event','你把位子挪了一半给和尚。和尚坐下时说：分坐好，分坐，各渡各的。');
          var g=facState('gods'); g.att=Math.min(200,g.att+25);
          var ht=facState('hengtian'); ht.att=Math.min(200,ht.att+10);
          var d2=facState('dao'); d2.att=Math.max(0,d2.att-10);
          UI.dirty.add('all');
        } },
        { label: '让给那尊神', desc: '把方向盘交回去，自己做乘客。', act: function(){
          Stage.flag('s5_god_camp','oracle');
          Stage.grant(0.9);
          log('event','你把位子让了出来。空椅子上显出一个人的轮廓，轮廓坐下时，你听见自己脑子里有人松了一口气。');
          var d2=facState('dao'); d2.att=Math.min(200,d2.att+15);
          var g=facState('gods'); g.att=Math.max(0,g.att-20);
          var ht=facState('hengtian'); ht.att=Math.max(0,ht.att-10);
          UI.dirty.add('all');
        } }
      ]
    },

    s6_fa_god: {
      title: '神的署名',
      when: function(){
        return godLine() && stageOf() === 6 && dev(2) >= BAL('stage.v13.s6.m2') && !seen('s6_fa_god');
      },
      get text(){
        var d0 = facState('dao').att;
        var lines = [
          '称愿境的第一份法，要署名。',
          '文书摊在桌上，末尾留着一行空白。谁的名字写上去，诸天就认谁是立法的神。',
          '安塞尔姆把笔递过来。他说，写您的。',
          '你握着笔，笔尖在纸上停住。纸下面压着另一张纸，是那个带神谕的穿越者留下的。两张纸的墨迹，是同一个人的手。',
          '你忽然想起，那尊神一直在等一个署名。'
        ];
        if(d0 < 0){
          lines.push('文书背面盖着中央天道的章：此法师出无名，署名者先缴一笔立规费。');
        }
        lines.push('笔尖落下去之前，你听见自己脑子里有人吸了一口气。');
        return lines;
      },
      choices: [
        { label: '署自己的名', desc: '这法是你立的，名也该是你的。', act: function(){
          Stage.flag('s6_god_creed','own');
          var d0 = facState('dao').att;
          Stage.grant(d0 < 0 ? 0.7 : 1.2);
          if(d0 < 0){
            log('event','你写下了自己的名，笔尖顿了一下，立规费先从光里扣走。笔落定，脑子里那声呼吸停了。');
          }else{
            log('event','你写下了自己的名。笔尖落下的一瞬，脑子里那声呼吸停了。');
          }
          UI.dirty.add('all');
        } },
        { label: '署那尊神的名', desc: '让祂立这个法，你做执笔的。', act: function(){
          Stage.flag('s6_god_creed','god');
          Stage.grant(1.1);
          log('event','你写下了那尊神的名。写完，你的手自己把笔放回笔架，放得很稳，稳得不像你的手。');
          UI.dirty.add('all');
        } },
        { label: '不署名', desc: '法照立，名空着。', act: function(){
          Stage.flag('s6_god_creed','none');
          Stage.grant(1.3);
          log('event','你把笔放下，让那一行空着。诸天盯着那行空白看了很久，没有认，也没有不认。');
          UI.dirty.add('all');
        } }
      ]
    }

  });
})();

/* v13.1 · 神明线续：神谕载体、轮回镜与最后一张牌 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['god'] = R['god'] || { events:{}, cutscenes:{}, endings:{} };
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function godLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'god'; }

  Object.assign(d.events, {

    s5_fc_god: {
      title: '第二代神谕载体',
      when: function(){
        return godLine() && stageOf() === 5 && dev(1) >= BAL('stage.v13.s5.m3') && !seen('s5_fc_god');
      },
      get text(){
        return [
          '一整个教团从光里走出来，走得很整齐。',
          '他们有男有女，有老有少，可开口说话时，用的是同一个声音。',
          '那是祂的声音。他们在同一个身体里排着队，等祂一个一个用。',
          '领头的孩子说：我们是第二代。第一代那个，被您剥了。',
          '安塞尔姆把手按在剑上，问：现在说话的是孩子，还是祂。',
          '孩子笑了：有区别吗。'
        ];
      },
      choices: [
        { label: '收编', desc: '把整团载体收进光里，一份一份分。', act: function(){
          Stage.flag('s5_god_batch','take');
          Stage.grant(1.2);
          log('event','你把教团收进光里。他们排队走进来，一个接一个，用同一个声音说谢谢。');
          UI.dirty.add('all');
        } },
        { label: '剥神谕', desc: '一个一个剥，剥到只剩下人。', act: function(){
          Stage.flag('s5_god_batch','strip');
          Stage.grant(1.5);
          log('war','你剥了很久。剥到最后，教团里的人会哭了，哭声各不相同。');
          UI.dirty.add('all');
        } },
        { label: '送回给祂', desc: '把这一团还给那尊神，看祂收不收。', act: function(){
          Stage.flag('s5_god_batch','return');
          Stage.grant(0.9);
          var d2=facState('dao'); d2.att=Math.min(200,d2.att+10);
          log('event','你把教团送回光里。那尊神收了，收得很安静，像收回一件借出去太久的东西。');
          UI.dirty.add('all');
        } }
      ]
    },

    s6_fb_god: {
      title: '轮回镜',
      when: function(){
        return godLine() && stageOf() === 6 && dev(2) >= BAL('stage.v13.s6.m3') && !seen('s6_fb_god');
      },
      get text(){
        return [
          '主神空间送来一面镜子，镜框上刻着轮回总司的印。',
          '送镜的宿主说，照一照，能看见自己最真的样子。主神空间想买你的一个答案。',
          '镜子照过来。镜里不是光，是一张桌子，桌上摆着一排方框，其中一个框里坐着你。',
          '信徒也看见了。有人跪下，有人开始吐，有人指着镜子喊：原来神也是盘菜。',
          '宿主的任务面板响了。他看了一眼，脸色变了，说：我的任务改了。改成，把镜子留下。',
          '他把镜子往前一推，自己往后退。退到门口，他问：你买不买我的契约。'
        ];
      },
      choices: [
        { label: '照', desc: '让信徒看个够。', act: function(){
          Stage.flag('s6_god_mirror','look');
          Stage.grant(1.2);
          log('event','你没有遮。镜子把乐园照了个透。那天以后，信徒祈祷时会先看一眼自己的手。');
          UI.dirty.add('all');
        } },
        { label: '碎镜', desc: '把镜子碎在主神空间自己脸上。', act: function(){
          Stage.flag('s6_god_mirror','break');
          Stage.grant(1.4);
          var g=facState('gods'); g.att=Math.max(0,g.att-10);
          log('war','你把镜子碎了。碎片飞回主神空间，扎进轮回总司的账本。');
          UI.dirty.add('all');
        } },
        { label: '买断宿主', desc: '连人带契约一起收下。', act: function(){
          Stage.flag('s6_god_mirror','buy');
          Stage.grant(1.1);
          log('event','你把那份契约买了下来。宿主松了口气，随即捂住胸口，说：原来被买断是这种感觉。');
          UI.dirty.add('all');
        } }
      ]
    },

    s7_fa_god: {
      title: '祂的最后一张牌',
      when: function(){
        return godLine() && stageOf() === 7 && dev(3) >= BAL('stage.v13.s7.m1') && !seen('s7_fa_god');
      },
      get text(){
        return [
          '彼岸的门开到第七重，祂终于开口。',
          '不是在你脑子里，是在门外。门外的光里站着一排人，都是带神谕的穿越者。',
          '他们一起说话，用同一个声音：把方向盘还我，我把门替你推开。',
          '安塞尔姆挡在门前。他身上的甲一件一件裂开，裂口里没有血，全是光。',
          '「神。」他说，「这一次，您自己选。」',
          '你看见门后的黑在等，也看见门外的那尊神在等。两边都在等一个署名。'
        ];
      },
      choices: [
        { label: '让位', desc: '把方向盘交回去。', act: function(){
          Stage.flag('s7_god_oracle_final','yield');
          Stage.grant(1);
          log('event','你松了手。门外那一排人同时低头，像在谢恩，也像在送葬。');
          UI.dirty.add('all');
        } },
        { label: '夺回', desc: '这具身体是你的，谁也别想再开车。', act: function(){
          Stage.flag('s7_god_oracle_final','retake');
          Stage.grant(1.5);
          log('war','你把门外那一排人一同收了回来。他们没有反抗，只是用同一个声音叹了一口气。');
          UI.dirty.add('all');
        } },
        { label: '同归', desc: '谁也别走。门里门外一起沉。', act: function(){
          Stage.flag('s7_god_oracle_final','both');
          Stage.grant(0.8);
          log('event','你把门按住，也把那一排人按住。光和黑一起往下沉，沉到听不见为止。');
          UI.dirty.add('all');
        } }
      ]
    }

  });
})();

/* v13.1 · 神明线洪荒正面戏：三清的席与紫霄宫的名额 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['god'] = R['god'] || { events:{}, cutscenes:{}, endings:{} };
  function dev(i){ return (S.devoured && S.devoured[i]) || 0; }
  function seen(id){ return !!(S.story && S.story[id]); }
  function godLine(){ return (S.flags && (S.flags.bodyLine || S.flags.act1Line)) === 'god'; }

  Object.assign(d.events, {

    s6_fc_god: {
      title: '三清的席',
      when: function(){
        return godLine() && stageOf() === 6 && dev(2) >= BAL('stage.v13.s6.m4') && !seen('s6_fc_god');
      },
      get text(){
        return [
          '三清在乐园里摆了一桌，请你们论道。',
          '太清说无为，玉清说立规，上清说该打。三个人各说各的，说完一起看你。',
          '「你说，」太清问，「救和吃，分不分得开。」',
          '乐园里正在褪色的那个位面，就在桌边。桌上摆着一盘果子，果子是从那个位面摘的。',
          '安塞尔姆站在桌旁，手一直没离开剑。',
          '上清笑了一声，说这剑不错，就是太直。'
        ];
      },
      choices: [
        { label: '说分得开', desc: '救是救，吃是吃。', act: function(){
          Stage.flag('s6_god_three','yes');
          Stage.grant(1.1);
          var d2=facState('dao'); d2.att=Math.min(200,d2.att+20);
          log('event','你说分得开。三清都没有接话，只有太清把一枚果子推到你面前。');
          UI.dirty.add('all');
        } },
        { label: '说分不开', desc: '救到最后，就是吃。', act: function(){
          Stage.flag('s6_god_three','no');
          Stage.grant(1.2);
          var h=facState('honghuang'); h.att=Math.min(200,h.att+15);
          log('event','你说分不开。上清拍了一下桌子，说这才是实话。玉清把笔收了起来。');
          UI.dirty.add('all');
        } },
        { label: '把果子吃了', desc: '当面吃给他们看。', act: function(){
          Stage.flag('s6_god_three','eat');
          Stage.grant(1.3);
          var d2=facState('dao'); d2.att=Math.max(0,d2.att-25);
          log('war','你把那盘果子吃了。果子是那个位面最后一点甜。三清看着，谁也没动。');
          UI.dirty.add('all');
        } }
      ]
    },

    s7_fc_god: {
      title: '紫霄宫的名额',
      when: function(){
        return godLine() && stageOf() === 7 && dev(3) >= BAL('stage.v13.s7.m2') && !seen('s7_fc_god');
      },
      get text(){
        return [
          '童子又来了，带了一张空白的封神榜。',
          '「名额有限。」他说，「写上名的，彼岸之后还是神。没写的，彼岸之后什么都不是。」',
          '榜上已经有很多名字，最上面三个是三清，再下面是女娲、接引、准提。',
          '最后一行留给你。笔也留给你。',
          '「写不写，」童子问，「你自己定。写了，你就是他们中的一个。」',
          '安塞尔姆看着那张榜，说这不像封神，像分赃。'
        ];
      },
      choices: [
        { label: '写上名', desc: '进榜，做他们中的一个。', act: function(){
          Stage.flag('s7_god_roster','write');
          Stage.grant(1.3);
          var d2=facState('dao'); d2.att=Math.min(200,d2.att+30);
          log('event','你在最后一行写下自己的名。榜上多了一行，墨迹很新，压在所有旧名下面。');
          UI.dirty.add('all');
        } },
        { label: '不写', desc: '榜上不留名。', act: function(){
          Stage.flag('s7_god_roster','no');
          Stage.grant(1);
          log('event','你把笔放回童子手里。他收好榜，说：不写也好，写了的，最后都要被念到。');
          UI.dirty.add('all');
        } },
        { label: '把自己的名划掉', desc: '先划，再看他们怎么补。', act: function(){
          Stage.flag('s7_god_roster','erase');
          Stage.grant(1.5);
          var d2=facState('dao'); d2.att=Math.max(0,d2.att-30);
          log('war','你把自己的名字从榜上划掉。划痕很深，纸都破了。童子看着那个洞，很久没说话。');
          UI.dirty.add('all');
        } }
      ]
    }

  });
})();


/* ---------- god · b_s5_s6.js ---------- */
/* 噬界者·诸天纪 v13 · 神明线 · 第五、第六阶段 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['god'] = R['god'] || { events:{}, cutscenes:{}, endings:{} };
  var E = d.events;

  function flags(){ return S.flags || {}; }
  function proxySaved(){
    var f = flags();
    return !!(f.proxySaved || (S.proxy && S.proxy.state === 'redeemed'));
  }
  function proxyLost(){
    if(proxySaved()) return false;
    return !!(S.proxy && (S.proxy.state === 'lost' || S.proxy.lost));
  }
  function devoured(i){ return (S.devoured && S.devoured[i]) || 0; }
  function lawCount(){
    var n = 0, k, laws = S.laws || {};
    for(k in laws){ if(laws[k] > 0) n++; }
    return n;
  }

  Object.assign(E, {

    /* ============ 第五阶段 · 千界境 ============ */

    s5_enter_god: {
      title: '千界',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var lines = [
          '千界境是从一次呼吸开始的。你吸了一口气，乐园跟着你吸了一口气。光分成很多股，从洞天往上走，走进千界的每一道门。',
          '你能同时听见很多声音。有哭声，有笑声，有在骂你的，有在求你的。有一道声音在念你的名字，念错了一个字。你听着，没有关掉任何一道门。',
          '从这一天起，你可以同时抱着很多个世界。你的怀里很挤。',
          '乐园的法开始写了。第一条圣典只有一句话：不得再有一个孩子饿死。写字的人先去洗了手，洗了又洗。',
          '写这句话的学者手在抖。他说太短了，不够威严。你让他把手放平，再写一遍。',
          '「越短越好。」你说，「短到谁都背得下来，也短到谁都赖不掉。」',
          '四方的人来了。万藏楼带着货单，天枢院带着旧信，无相寺带着一个问题，照夜盟带着被救过的人。他们站在乐园门口，谁也不肯先进。门里门外隔着一层光，谁也不肯先迈那一步。',
          '神国的第二司也开了：诸天轮回总司。牌子挂上去的时候，没有人来看。',
          '轮回镜升了一层，镜子里能装下更多的灵魂。投出去的人可以再回来；回来的，不一定还是原来那个。镜面上新添的刻度，深得能割手。'
        ];
        if(f.s4_god_choice === 'wall'){
          lines = lines.concat(['千界的第一层是厚的。墙先砌厚了，光走进去的时候很稳。稳的代价是慢。外面有人在哭的时候，你还在补墙。']);
        }else if(f.s4_god_choice === 'yield'){
          lines = lines.concat(['千界的第一层是空的。你把乐园让出去过，凡人们管了一段时间，管得不算差。他们给你留了一间屋子，在乐园最高的地方。屋门上没有锁。']);
        }else{
          lines = lines.concat(['千界的第一层是宽的。往外长过的乐园，一伸手就能碰到好几个世界。那些世界里，有两三个正在打仗。你的光落在战场上，两边都停了手，抬头看你。']);
        }
        if(f.s4_god_wall === 'return'){
          lines = lines.concat(['那面拆过的墙，后来又裂过好几回。每一次你都用手去按，按一次，疼一次。']);
        }else if(f.s4_god_wall === 'keep'){
          lines = lines.concat(['那面用碎块砌的墙立在那里。墙里的哭声，你后来学着不去听。']);
        }
        if(f.s4_god_debt === 'borrow'){
          lines = lines.concat(['万藏楼的账还在。利息比墙里的哭声更准时，到日子就来，从不误点。']);
        }
        return lines.concat(['你站在第二层的门口，等第一位客人。']);
      },
      choices: [
        { label: '先写圣典', desc: '先把话说死，再让人进门。 · 解锁「势力」',
          act: function(){
            Stage.flag('s5_god_first', 'law');
            Stage.open('fac');
            Stage.grant(1);
            log('sys', '你把门关了一天。墙上的那句话写完，门才开。');
            Stage.panel('fac');
            UI.dirty.add('all');
          } },
        { label: '先开门', desc: '让他们先看看乐园，再谈规矩。 · 解锁「势力」',
          act: function(){
            Stage.flag('s5_god_first', 'open');
            Stage.open('fac');
            Stage.grant(1);
            log('event', '门开了。四方的人走进来，一路看，一路不说话。');
            Stage.panel('fac');
            UI.dirty.add('all');
          } }
      ]
    },

    s5_m1_god: {
      title: '第一条圣典',
      when: function(){
        return stageOf() === 5 && devoured(1) >= BAL('stage.v13.s5.m1') && !(S.story && S.story.s5_m1_god);
      },
      get text(){
        var f = flags();
        var first = f.s5_god_first === 'law'
          ? '四方的人在门外等了很久。你没有开门，先把那句话写完了。'
          : '四方的人先进了乐园。他们看完了乐园，才被带到写着圣典的墙前。';
        return [
          first + '立法的那天，四方的人都到了墙下。墙是新砌的，墨还没有干。',
          '万藏楼的主事第一个开口：一条法，得先算清楚，谁来付钱。他手里真的捧着一本账。天枢院的使者第二个开口：法不是许愿，法得有罚。他说完，看了一眼万藏楼那本账，没有再说。',
          '无相寺的和尚没有开口。他站在最边上，看着墙角那张糖纸。风把那张纸吹起来过一次，又落回原处。',
          '照夜盟来的是个老妇人。她走路很慢，手里捧着一盏灯。灯罩上有一道裂纹，用金线箍着。',
          '「这盏灯是我祖母的。她说她小时候，亲眼见过神。」',
          '你把光压下来一点，让她看得清你。她眯起眼睛，往光里看。她看了很久，摇摇头：「你不是我祖母说的那个样子。她说，神很温柔。」',
          '「我也是。」这句话说得比上一句慢。老妇人没有接话。她把灯放在地上，往后退了一步。',
          '「那就请神，把这一句写进法里。」她说，「不得再有一个孩子饿死。」万藏楼的人笑了；天枢院的人没有笑；无相寺的和尚抬了抬眼皮。',
          '你抬手，把这句话刻进诸天的墙里。字落成，四下没人出声。「从今天起，」你说，「这是第一条。谁破法，我烧谁。」老妇人把灯重新捧起来，转身走了。她走出乐园的门，回头看了一眼；风把墙角那张糖纸吹起来，落在法条底下。'
        ];
      },
      choices: [
        { label: '送她一程', desc: '照夜盟记着这一程。',
          act: function(){
            Stage.flag('s5_god_lamp', 'escort');
            Stage.grant(1);
            log('event', '你让两个骑士送她回去。她走到门口，把灯留下了。');
            UI.dirty.add('all');
          } },
        { label: '让她走', desc: '她走得慢，但那是她自己的路。',
          act: function(){
            Stage.flag('s5_god_lamp', 'alone');
            Stage.grant(1);
            log('event', '她一个人走的。灯捧在手里，走得很稳。');
            UI.dirty.add('all');
          } }
      ]
    },

    s5_m2_god: {
      title: '死在异乡',
      when: function(){
        return stageOf() === 5 && devoured(1) >= BAL('stage.v13.s5.m2') && !(S.story && S.story.s5_m2_god);
      },
      get text(){
        var who = proxySaved()
          ? '你挑人的时候，安塞尔姆站在旁边。他没有推荐谁，只是在名册最后一行停了一下手指。'
          : proxyLost()
            ? '你挑人的时候，空甲立在名册旁边。头盔朝着最后一行，像在看一个熟人。'
            : '名册是你一个人翻的，翻到最后一页，纸角粘在了一起。';
        return [
          '那一年，诸天轮回总司筛出了第一批灵魂。你亲手挑了一个。他意志很硬，眼神很干净，像一块洗过很多次的白布。',
          who + '他排在名册最末一个，手不知道往哪里放。',
          '你把他投向一个刚被末日咬过的科技世界。文明还没有走出自己的母星，天上多了一道不该有的裂缝，黑暗正从裂缝里往外流。他去了。你听见门在他身后合上的声音。',
          '头些年，他杀了几只怪物，救下一个营地，营地里的人跪下来叫他神使。他让那些人别跪，没有人听。过了几年，他统合了几支幸存者势力，身边有了几个愿意替他挡刀的人。',
          '再往后，他把那个文明熄灭之前留下的最后一个人工智能重新点亮。他们成了朋友。那台机器叫他老师，他叫它名字。后来，他坐上飞船去堵那道裂缝；他堵上了，船身上全是烧痕。',
          '回来的时候，母星已经打成一团。有人趁他不在，把刚修好的一切又拆了一遍。飞船回不去，他身边的人一个个死去。最后一个人死掉之后，他一个人在太空里飘了很久。',
          '你在轮回镜里看着他。镜子照不到那么远，你只听见他的话。',
          '「神啊。」他说，「我好像又搞砸了。能再给我一次机会吗。」你伸出手。手穿过镜面，什么也没碰到。镜面很凉，水面上的脸还是笑着的。',
          '他的灵魂在虚空海里散开，散得很慢，像一盏被风吹动的灯。那一天，乐园里所有的引魂灯都暗了一瞬。你把他的名字从轮回总司的名册上划掉，又写了回去。划掉，是因为他死了。写回去，是因为你还不认。'
        ];
      },
      choices: [
        { label: '写进基石', desc: '名字留在神国里。',
          act: function(){
            Stage.flag('s5_god_lostname', 'stone');
            Stage.grant(1);
            log('event', '你把他的名字写进最靠前的一块基石。石头很凉，字很深。');
            UI.dirty.add('all');
          } },
        { label: '留个空位', desc: '名册上那一行，空着。',
          act: function(){
            Stage.flag('s5_god_lostname', 'empty');
            Stage.grant(1);
            log('event', '你没有再写字。名册上那一行空着，谁也不敢往上补。');
            UI.dirty.add('all');
          } }
      ]
    },

    s5_m3_god: {
      title: '第二面镜子',
      when: function(){
        return stageOf() === 5 && devoured(1) >= BAL('stage.v13.s5.m3') && !(S.story && S.story.s5_m3_god);
      },
      get text(){
        return [
          '死讯传遍了神国。基石上的灵魂们安静了些日子。后来，有人开始问：他是被扔出去的吗。',
          '你没有瞒。你说，是。基石上没有人敢抬头。问话的人退了下去。',
          '那天夜里，轮回总司的名册上少了一小撮名字。少的那几行，墨迹还是湿的。剩下的，都留了下来。留下来的人排成了很长的队。',
          '第二批灵魂筛出来的时候，你站在镜子前面，想了很久。镜子里有很多张脸。每一张都愿意去。每一张都不知道去了以后会怎样。',
          '你可以让诸天都看见你送他们出去。光从天上落下来，万民仰望，信仰像潮水一样涌进乐园。',
          '也可以把手段藏起来。让他们以为自己是天选之人，以为这是天意，高高兴兴地走进那道光。',
          '还可以什么都不藏。把镜子推到他们面前，让他们自己看一眼镜子里是什么，再问他们去不去。第一种，神很亮。第二种，神很干净。第三种，神很孤独。',
          '你伸手，摸了摸镜面。镜面是凉的。窗外，新一批灵魂排着队。有人在背你的名字，有人在发抖。',
          '你转过身，看着他们。镜子里的人也一起转身。他们抬起头。没有人说话，也没有人退。「走吧。」你说。镜子里映出很多张脸，每一张都在往前走。'
        ];
      },
      choices: [
        { label: '昭告诸天', desc: '信仰涨得很快，恨也是。',
          act: function(){
            Stage.flag('s5_god_choice', 'miracle');
            Stage.grant(1);
            log('event', '光从乐园顶上拔起来，照过诸天。所有抬头的世界，都看见了你的脸。');
            UI.dirty.add('all');
          } },
        { label: '收起镜子', desc: '他们什么都不知道，会走得更快。',
          act: function(){
            Stage.flag('s5_god_choice', 'hidden');
            Stage.grant(1);
            log('event', '你把轮回镜收进最深处。新一批人出发的时候，脸上没有怕。');
            UI.dirty.add('all');
          } },
        { label: '给他们看', desc: '有人会走，有人会留下。',
          act: function(){
            Stage.flag('s5_god_choice', 'choose');
            Stage.grant(1);
            log('event', '你把镜子推到他们面前。第一个看完的人走了。第二个看完的人留了下来。');
            UI.dirty.add('all');
          } }
      ]
    },

    s5_m4_god: {
      title: '回来的人',
      when: function(){
        return stageOf() === 5 && devoured(1) >= BAL('stage.v13.s5.m4') && !(S.story && S.story.s5_m4_god);
      },
      get text(){
        var f = flags();
        var outside;
        if(f.s5_god_choice === 'miracle'){
          outside = '门外的人越聚越多。他们带着花，带着孩子，带着新的名册，等着再看一次光把谁接走。他们不关心回来的人记不记得自己是谁。';
        }else if(f.s5_god_choice === 'hidden'){
          outside = '门外没有人。没有人知道这一批人是怎么走的，也没有人知道有人回来了。安静得像什么都没有发生。';
        }else{
          outside = '门外站着几个家属。他们看见回来的人，先退了一步，才敢上前。那个人没有伸手。';
        }
        return [
          '第三批里有一个回来了。',
          '他坐在门槛上，鞋底磨穿了，脚趾露在外面。他记得自己死过一次。记得虚空海的水从耳朵里灌进去。记得镜面很凉。',
          '「神。」他说，「不要再送我去了。」',
          outside,
          '他手上全是裂口，一道对应一次死。他数给你听，数到一半，停住了。',
          '账房在旁边小声说，再投一次，能省下几个位面的光。他的声音不大，但门槛上的人听见了。',
          '你可以收回他的名字，让他留在乐园当一名灯匠。也可以把他再投出去，告诉他这是最后一次。还可以放他走，去一个没有光的地方，谁也不认识他。',
          '他低着头，等你说。门槛外面有风，风里有别人家在哭。',
          '你看着他手上的裂口，想起那本册子最后一页的两行数。'
        ];
      },
      choices: [
        { label: '收回名字', desc: '他留在乐园，点一盏灯。',
          act: function(){
            Stage.flag('s5_god_return', 'stay');
            Stage.grant(1);
            log('event', '你把他的名字从轮回到名册上收回来。他成了乐园里一个点灯的人。');
            UI.dirty.add('all');
          } },
        { label: '再投一次', desc: '省下几个位面的光。',
          act: function(){
            Stage.flag('s5_god_return', 'again');
            Stage.grant(1);
            log('event', '你又把他投了出去。这一次，镜子暗了很久才亮。');
            UI.dirty.add('all');
          } },
        { label: '放他走', desc: '去一个没有光的地方。',
          act: function(){
            Stage.flag('s5_god_return', 'free');
            Stage.grant(1);
            log('event', '你打开门。他走了出去，没有回头。门外的风把他的影子吹散了一点。');
            UI.dirty.add('all');
          } }
      ]
    },

    s5_m5_god: {
      title: '第一个破法的人',
      when: function(){
        return stageOf() === 5 && devoured(1) >= BAL('stage.v13.s5.m5') && !(S.story && S.story.s5_m5_god);
      },
      get text(){
        var f = flags();
        var first = f.s5_god_first === 'law'
          ? '那面墙是你先写完法才开的门。墙下的墨迹早就干了，干得发白。'
          : '那面墙是四方的人进来以后才砌的。砌墙的石头里，有一块是从他们自己的世界带来的。';
        return [
          '第一条法，破在一个你救过的城。',
          first,
          '城里的人把明年的种子吃了。他们知道不对。他们开了好些天的会，最后是村长先动的手。冬天过去，孩子还是饿死了好些个。',
          '按法，烧城。',
          '城里的人没有跑。他们跪在城门口，领头的那个人怀里抱着一个孩子，孩子活着，瘦得只剩眼睛。',
          '天枢院的人来看过。他们站在城外，没有进，也没有走。万藏楼的人在城边支起摊子，一边卖药，一边卖棺材。',
          '你算过。烧掉一城的人，法立得住，后面成千上万的城都不敢再动种子。赦免这一城，法就成了一张纸，明年饿死的孩子会多得多。撤掉自己一年的光，城能保住，法也保住，但乐园的灯会先灭。',
          '无相寺的和尚蹲在城门口，问那个村长：法是给谁立的。村长答不上来。老妇人把灯放在城门正中，灯罩上的金线松了一股。',
          '你抬起手。城里的人没有闭眼。'
        ];
      },
      choices: [
        { label: '烧城', desc: '一城的人。法立住。',
          act: function(){
            Stage.flag('s5_god_law', 'burn');
            Stage.grant(1);
            log('war', '火从城门烧进去。烧到一半，你听见有人在火里念你的名字。');
            UI.dirty.add('all');
          } },
        { label: '赦免', desc: '法变成一张纸。',
          act: function(){
            Stage.flag('s5_god_law', 'spare');
            Stage.grant(1);
            log('event', '你把手放下。城里的人活了下来。墙上的那条法，字迹淡了一分。');
            UI.dirty.add('all');
          } },
        { label: '自罚', desc: '撤光一年。城和法都留下。',
          act: function(){
            Stage.flag('s5_god_law', 'self');
            Stage.grant(1);
            log('event', '你把光从乐园撤走一年。那一年的冬天，所有人都学会了自己生火。');
            UI.dirty.add('all');
          } }
      ]
    },

    s5_clear_god: {
      title: '千界圆满',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var lawLine = f.s5_god_law === 'burn'
          ? '那条法立住了。城烧完的灰，风一刮就散，落到别的城门口，没有人敢扫。'
          : f.s5_god_law === 'spare'
            ? '那条法还在墙上，字迹淡了一分。后来又有城动了种子，你都赦免了。'
            : '那条法还在墙上。你撤光的那一年，乐园里没有人冻死，也没有人多跪一次。';
        var lostLine = f.s5_god_lostname === 'empty'
          ? '轮回总司的名册上，第一行还空着。空行的地方，落了一层灰。'
          : '轮回总司的名册上，第一个名字刻在最前面。石头很凉，字很深。';
        return [
          '千界圆满的那天，乐园里很久没有人说话。',
          '很多个世界同时亮着。光在它们之间来回走，走成一张网。光彼此照亮，也彼此遮挡。',
          '你站在网中央。网上的每一个结，都是一盏灯。',
          '法条写满了乐园的墙。第一条最短，其余的都长了。',
          '你数了数那些法，又数了数那些破了法的人。数到最后，你把手放下了。法条比人多，这是好事。',
          lawLine + lostLine,
          '下一层是法则。隔着一层，你听见上面有字在响。',
          '法则和别的层不一样。别的层你只要抱着；法则那一层，你得把自己写进去。',
          '你低头，看见诸天的规矩在你脚下排成一行一行的字。字是旧的。你走过去的时候，它们开始改。',
          '远处又响了一次钟。这次没有警告的意思，它在召集。你把千界收拢，压成一块基石，伸手在诸天的规矩上按了一下。规矩往下陷了半寸，露出下面混沌的底色。底色是黑的，黑里长着字。'
        ];
      },
      choices: [
        { label: '往上去', desc: '法则境。',
          act: function(){
            Stage.grant(1);
            log('break', '你踏上第三层。千界在你身后收拢，成了法则的底。');
            Stage.panel('realm');
            UI.dirty.add('all');
          } }
      ]
    },

    /* ============ 第六阶段 · 法则境 ============ */

    s6_enter_god: {
      title: '法则',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var lines = [
          '法则境的第一天，诸天出了乱子。',
          '水从低处往高处流。火在雨里烧。死掉的人从坟里坐起来，看了你一眼，又躺回去。',
          '不是你做的。你只是站在那儿，规矩自己就变了。你走过的每一寸，都在按你的样子重新排。',
          '概念墙开了。墙上有三样东西最亮：光，爱，牺牲。学者说，合道只能合一样。他说这话的时候，不敢看那三样东西。',
          '你看着那三样东西，看了很久。三样东西也在看你。',
          '神国的第三司开了，名字终于落定：主神空间。',
          '轮回镜多到数不清。每一面镜子里，都有一个正在拼命活的人。有人在镜子里砸门，门没有开。他们不知道镜子的另一头是谁。有人开始顺着镜子的边缘往上摸，摸到边框的人，手指被烫了一下。',
          '你想起第一条法。想起那面墙。想起城墙外头那盏灯。'
        ];
        if(f.s5_god_choice === 'hidden'){
          lines = lines.concat(['你藏得很好。诸天只知道光，不知道光背后有谁。藏得越好，那些死在远方的人就越安静。安静得没有一句遗言传回来。']);
        }else if(f.s5_god_choice === 'choose'){
          lines = lines.concat(['你去问过每一个要走的人。有人去了，有人留下，有人问你为什么不去。你答不上来。那天之后，轮回镜里多了几面裂开的镜子。']);
        }else{
          lines = lines.concat(['诸天都见过你的神迹。每一座城的门楣上都刻着你的名字。刻得越多，找上门来的债主也越多。天枢院的钟，一天比一天近。']);
        }
        return lines.concat([
          '天枢院的使者在你门口等了很久。最后一天早上，他把话放下，走了。',
          '「上卿说，秩序不容第二个太阳。他还说，如果您一定要升起来，天枢院会先烧掉自己，再烧掉您。」',
          '你把那张纸捡起来，折好，放进袖子里。光在你身后，把整座乐园照得没有留下阴影。'
        ]);
      },
      choices: [
        { label: '备战', desc: '把光磨成刀。 · 解锁「概念」',
          act: function(){
            Stage.flag('s6_god_war', 'ready');
            Stage.open('concept');
            Stage.grant(1);
            log('war', '光之军团在诸天的中轴上列了阵。你把能走的路都截断了。');
            Stage.panel('concept');
            UI.dirty.add('all');
          } },
        { label: '再等一等', desc: '先看看他们敢不敢先动手。 · 解锁「概念」',
          act: function(){
            Stage.flag('s6_god_war', 'wait');
            Stage.open('concept');
            Stage.grant(1);
            log('war', '你没有动。光收了回来，乐园里没人出声，静得像一口井。');
            Stage.panel('concept');
            UI.dirty.add('all');
          } }
      ]
    },

    s6_m1_god: {
      title: '两个太阳',
      when: function(){
        return stageOf() === 6 && devoured(2) >= BAL('stage.v13.s6.m1') && !(S.story && S.story.s6_m1_god);
      },
      get text(){
        var f = flags();
        var opener = f.s6_god_war === 'ready'
          ? '你先动了。光之军团在诸天的中轴上列阵，把天枢院伸出来的路一条条截断。'
          : '你没有动。天枢院等了很久，终于先烧了你的路。';
        var lampline = f.s5_god_lamp === 'escort'
          ? '照夜盟没有来。老妇人把灯挂在门口，关上了窗。'
          : '照夜盟站在天枢院那边。他们举着的灯，还是当年你替他们点的那一盏。';
        var replyline = flags().s3_god_reply === 'letter'
          ? '天枢院在阵前念了你回的那封信。念到最后，连他们自己的兵都笑了。'
          : '你始终没有回信。天枢院在阵前说，这是傲慢。他们说得不算错。';
        return [
          opener + '那些路是你铺的，从乐园通向好些还在亮的世界。路断的时候，那些世界同时暗了一瞬。有一个再也没有亮起来。',
          '决战在诸天的中轴上。中轴一断，两边都会疼。',
          '天枢院的兵是白的，甲是白的，旗也是白的。他们排成一条线，线后面是钟。钟有一人高，谁也没有敲。上卿坐在钟下面，没有看你，他看着自己的手。',
          '「你升起来以后，」他说，「诸天所有不亮的地方，都成了罪。」「还没轮到而已。」他抬起头：「你连自己吃的是什么，都不肯承认。」',
          '你没有答。他也没有再问。两边的光撞在一起。乐园的墙裂了好几道，天枢院的钟碎了好几口。',
          '你的光之军团死了一半。剩下的站在裂缝前面，一步没退。万藏楼的人躲在战场边缘，两边卖药，两边卖棺材。你看见了，没有管。',
          lampline + replyline,
          '打了很久。最后是上卿先收了兵。收兵时，天枢院的旗一面也没有倒。他走的时候说：「第二个太阳，也救不了诸天。它只会把影子拉得更长。」',
          '你站在战场上，脚下的血渗进光里，光把血烧得很干净。那天之后，你不再数自己救了多少人；你开始数自己杀了多少。'
        ];
      },
      choices: [
        { label: '烧了他们', desc: '一个太阳升起来，另一个就得落下去。',
          act: function(){
            Stage.flag('s6_god_enemy', 'burn');
            Stage.grant(1);
            log('war', '天枢院的钟被光烧化了。上卿没有再出现。');
            UI.dirty.add('all');
          } },
        { label: '留着他们', desc: '秩序坏了可以修。人烧了就没了。',
          act: function(){
            Stage.flag('s6_god_enemy', 'spare');
            Stage.grant(1);
            log('war', '天枢院退回了自己的界。钟挂回原处，没有敲。');
            UI.dirty.add('all');
          } }
      ]
    },

    s6_m2_god: {
      title: '影子',
      when: function(){
        return stageOf() === 6 && devoured(2) >= BAL('stage.v13.s6.m2') && !(S.story && S.story.s6_m2_god);
      },
      get text(){
        return [
          '打完那一仗，乐园里的光不够用了。你从诸天收回一些，收到最后，墙角出现了一片阴影。阴影只有巴掌大，形状一直在变。',
          '阴影很小，小到只有蹲下来才看得见。乐园里的人从它旁边走过，影子都不弯一下。',
          '无相寺的和尚来了。他还是不合十。他蹲在墙角，看着那片阴影，看了很久。袈裟的下摆拖在地上，沾了灰。',
          '「你照亮的每一寸，都有影子。」「影子是我的。」他摇头：「影子是你没照到的那部分。你照得越亮，它越大。」',
          '你没有说话。他把手伸进阴影里，手还在。你只是把光往那个角落收了收。',
          '「它不咬人。」他说，「它只是饿。」',
          '你低头看那片阴影。阴影里有个很小的东西在动，像一颗还没睁开的心。你伸手，把阴影捧起来。它很凉，凉得像第一幕那片黑暗。',
          '和尚站起来，拍了拍袈裟上的土。「你救他们，是因为他们需要你。他们需要你，是因为你不肯让他们看见你也在饿。」',
          '他说完就走了，走得很慢，没有回头。你把那片阴影放进自己的胸口。从那天起，你的光里也有了重量。概念墙上，「光」那一格亮得最厉害。'
        ];
      },
      choices: [
        { label: '烧掉影子', desc: '烧干净，光就纯粹了。',
          act: function(){
            Stage.flag('s6_god_shadow', 'burn');
            Stage.grant(1);
            log('event', '你烧了那片阴影。烧完的地方一直空着，空得很干净。');
            UI.dirty.add('all');
          } },
        { label: '留着影子', desc: '它也是你的一部分。',
          act: function(){
            Stage.flag('s6_god_shadow', 'keep');
            Stage.grant(1);
            log('event', '你留着那片阴影。它在你胸口找了个地方，一天比一天大。');
            UI.dirty.add('all');
          } }
      ]
    },

    s6_m3_god: {
      title: '合什么',
      when: function(){
        return stageOf() === 6 && devoured(2) >= BAL('stage.v13.s6.m3') && !(S.story && S.story.s6_m3_god);
      },
      get text(){
        return [
          '概念墙上，三样东西同时亮到了顶。墙面亮得发白，字都看不见了。光，爱，牺牲。三个词都没有声音。',
          '学者们站在墙下，谁也不敢先开口。有人手里还攥着笔，笔尖在抖。',
          '你知道它们分别要什么。你以前不知道，现在知道了。',
          '合「光」，你就成了诸天的规矩。太阳往哪边走，万界就往哪边倒。',
          '合「爱」，你就得退到光后面去。让光替你去抱那些人，你只负责远远地看着。',
          '合「牺牲」，你得把光拆开。拆成很多份，一份一份分出去，分到最后自己一点都不剩。',
          '天枢院没有再动。他们的钟修好了，没有敲。修钟的人把旧钟锤收进了匣子里。',
          '诸天在等你选。你走到概念墙前，把手按在墙上。墙很凉，凉得像一块没有点过的墓碑。',
          '你想起第一幕的那块白糖。甜味早就忘了，糖纸还留着。你想起死在异乡的那个人。你想起乐园墙角那片阴影。三样东西都在你手底下跳，像三颗心。你按下了其中一颗。墙面动了一下。墙上的另外两样东西暗下去，暗得很慢，一直在看你。'
        ];
      },
      choices: [
        { label: '合光', desc: '成为第二个太阳。诸天会亮得刺眼，影子也会。',
          act: function(){
            Stage.flag('s6_god_choice', 'sun');
            Stage.grant(1);
            log('event', '你合了光。从那天起，太阳往哪边走，万界就往哪边倒。');
            Stage.panel('concept');
            UI.dirty.add('all');
          } },
        { label: '合爱', desc: '退到光后面去。你不再露面，光会替你去爱。',
          act: function(){
            Stage.flag('s6_god_choice', 'behind');
            Stage.grant(1);
            log('event', '你合了爱。你退到光后面，诸天只记得光，不记得光背后有谁。');
            Stage.panel('concept');
            UI.dirty.add('all');
          } },
        { label: '合牺牲', desc: '把光拆开，分到最后自己也不剩什么。',
          act: function(){
            Stage.flag('s6_god_choice', 'share');
            Stage.grant(1);
            log('event', '你合了牺牲。光被你拆成很多份，分到每一个还在哭的人手里。');
            Stage.panel('concept');
            UI.dirty.add('all');
          } }
      ]
    },

    s6_m4_god: {
      title: '光不回话',
      when: function(){
        return stageOf() === 6 && devoured(2) >= BAL('stage.v13.s6.m4') && !(S.story && S.story.s6_m4_god);
      },
      get text(){
        var f = flags();
        var scene;
        if(f.s6_god_choice === 'sun'){
          scene = '一个孩子站在井边，仰头问：太阳为什么照不到我家。太阳没有答。井底很黑，孩子的声音掉下去，没有回声。';
        }else if(f.s6_god_choice === 'behind'){
          scene = '一个孩子对着光说话，说了很久。光一直亮着，很暖，很稳。孩子说完，等了一会儿，伸手去摸光的边缘。光没有躲。';
        }else{
          scene = '一个孩子分到一小片光，只有指甲盖大。他把光捂在手心里，跑到巷子尽头，把它分给另一个更小的孩子。';
        }
        return [
          '合道之后，乐园里多了一种安静。',
          scene,
          '你听见了。你听见每一个问题，每一句没说完的话。可你开不了口。合光的人不能低头，合爱的人不能露面，合牺牲的人已经把声音拆散了。',
          '无相寺的和尚把那个孩子的问题写在纸上，放在你门口。纸上只有一行字：光回答不了，是因为光后面没有人。',
          '天枢院的信使也来了。信很短，是上卿的笔迹：「你连自己吃的是什么，都不肯承认。」',
          '你可以现身。让诸天看见你站在光里，让那个孩子知道太阳后面有人。现身的代价，是乐园所有的影子都会朝你聚过来。',
          '也可以让光替你说。把答案写进光里，让光照到井底去。光会答得很稳，很暖，答得不像人。',
          '还可以不答。孩子会长大，会自己找到井底黑的原因，会学会不等太阳。',
          '孩子在井边坐着，没有走。他手里攥着一块石头，石头是热的。'
        ];
      },
      choices: [
        { label: '现身', desc: '让诸天看见光后面有人。',
          act: function(){
            Stage.flag('s6_god_answer', 'show');
            Stage.grant(1);
            log('event', '你从光里走出来。乐园里所有的影子同时转向你，像一群终于等到人的狗。');
            UI.dirty.add('all');
          } },
        { label: '让光答', desc: '答得稳，答得暖，答得不像人。',
          act: function(){
            Stage.flag('s6_god_answer', 'light');
            Stage.grant(1);
            log('event', '光落进井底。孩子低头看，井底亮了一块。他没有笑。');
            UI.dirty.add('all');
          } },
        { label: '不答', desc: '让他自己找到黑的原因。',
          act: function(){
            Stage.flag('s6_god_answer', 'silent');
            Stage.grant(1);
            log('event', '你没有开口。孩子在井边坐到天黑，自己站起来走了。');
            UI.dirty.add('all');
          } }
      ]
    },

    s6_m5_god: {
      title: '最后一个问题',
      when: function(){
        return stageOf() === 6 && devoured(2) >= BAL('stage.v13.s6.m5') && !(S.story && S.story.s6_m5_god);
      },
      get text(){
        var who;
        if(proxySaved()){
          who = '是安塞尔姆。他老得很快，甲还亮着，人已经暗了。他坐在乐园最高那座塔里的椅子上，坐得很直。';
        }else if(proxyLost()){
          who = '是那个穿空甲的年轻骑士。他接过了那副甲，也接过了甲上那个人的名字。他走进来的时候，先摘了头盔。';
        }else{
          who = '是轮回总司里活得最久的那个代行者。你不记得他的名字。他在你面前坐下，很慢。';
        }
        return [
          '很多年过去了。乐园的墙补了又补，名字刻了又刻。',
          '轮回总司送来了一个人。他走得很慢，每一步都停一下。代行者都老得很快，他们把命分成一段一段用。',
          who,
          '「神。」他说，「我快死了。」他说话的时候，气息比话先散。你没有说不会。你只是把光调亮了一点，让他看得清你。',
          '「我想问一件事。」他说，「我们做对了吗？」他把手放在膝盖上，坐得很正。',
          '窗外的乐园很安静。孩子们在下面跑，灯一盏一盏亮着，远处的世界一个挨着一个。有人在楼下叫他，他没有回头。',
          '「他们活得很好。」你说。「我不是问他们。」他摇头，「我问的是我们。」你看着他，他看着你，很久。',
          '「你救的人里，」他说，「有没有一个，是你想救的？」你想起墙角那块糖，想起死在太空里的那个年轻人，想起你亲手划掉又写回去的名字。',
          '「有。」你说。他笑了，笑得很轻，像终于把一件重东西放下。他闭上眼睛的时候，乐园所有的钟都响了一下，只有一下。你把他的灵魂接回基石，放在很靠前的位置。'
        ];
      },
      choices: [
        { label: '续他的命', desc: '从基石里匀出寿元，再留他几年。',
          act: function(){
            Stage.flag('s6_god_anselm', 'extend');
            Stage.grant(1);
            log('event', '你从基石里匀出一份寿元。那个人又多活了三年，三年里没有再说一句话。');
            UI.dirty.add('all');
          } },
        { label: '让他走', desc: '他问完了，该休息了。',
          act: function(){
            Stage.flag('s6_god_anselm', 'rest');
            Stage.grant(1);
            log('event', '你没有留他。他的灵魂落进基石，落得很轻。');
            UI.dirty.add('all');
          } },
        { label: '送回故土', desc: '让他回到那个还没被光照过的世界。',
          act: function(){
            Stage.flag('s6_god_anselm', 'home');
            Stage.grant(1);
            log('event', '一艘小船载着他走了。船走得很慢，像怕惊醒他。');
            UI.dirty.add('all');
          } }
      ]
    },

    s6_clear_god: {
      title: '法则圆满',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var enemy = f.s6_god_enemy === 'burn'
          ? '天枢院没有再来。钟也没有再响。诸天里少了一种白色的旗。'
          : '天枢院把钟修好了。他们不再敲钟，只是每天派人来看一眼乐园。';
        var last = f.s6_god_anselm === 'extend'
          ? '那个留下来的人，多活的三年里没有再说一句话。他最后死在一个晴天，手边放着一块没吃完的糖。'
          : f.s6_god_anselm === 'home'
            ? '那艘小船没有回来。故土那边后来立了一块碑，碑上刻的不是神的名字。'
            : '那个人的灵魂在基石很靠前的位置。每次你走过，那块石头都比别处暖一点。';
        return [
          '法则圆满那天，天还是那个天。规矩变了。',
          '水往该流的地方流。火在该烧的地方烧。死掉的人该躺回去，就躺回去。',
          '你站在规矩的中央。规矩绕着你走。',
          '你低头看自己。你也变了。变得不太像一开始那团饿了。',
          '你的光里多了一样东西。很轻，藏在最里面。你认了很久，才认出来。',
          '那是饿。认得它以后，你反而安静了。',
          '你一直以为自己在喂别人。现在你看清了：乐园的每一盏灯，都是你在吃。',
          '你吃哭声，吃恐惧，吃那些被救的人跪下来时眼里的光。你吃得很慢，很干净，很慈悲。吃完以后，还会替他们擦擦嘴。',
          enemy + last,
          '下一层是混沌。混沌里没有规矩，你在那里会看见自己最开始的样子。你抬手，把法则压成一块基石。门在下面，你往下走。第四层的风迎面吹上来，冷得没有一点味道。'
        ];
      },
      choices: [
        { label: '往下走', desc: '混沌境。',
          act: function(){
            Stage.grant(1);
            log('break', '你踏上第四层。法则在你身后合拢，成了混沌的底。');
            Stage.panel('realm');
            UI.dirty.add('all');
          } }
      ]
    }
  });

  Object.assign(d.cutscenes, {
    '5': { god: [
      { t: '一层一层，乐园铺过千界。\n你怀里抱着很多颗亮着的东西。', fx: 'starsMany' },
      { t: '第一条圣典写下来的时候，四下没人出声。', fx: 'orbs' },
      { t: '轮回镜升到第二重。\n投出去的人，不再只走一世。', fx: 'orbs' },
      { t: '很远的世界里，有一个人死在你听不见的地方。\n他最后一句话，还是传回来了。', fx: 'shake' },
      { t: '千界境', stage: true }
    ] },
    '6': { god: [
      { t: '你的光开始改写诸天的规矩。\n水往低处流，如今也往光里流。', fx: 'stars' },
      { t: '天枢院的战旗从四面八方压过来。\n他们说，秩序不容第二个太阳。', fx: 'shake' },
      { t: '你烧掉了一半的乐园，才把这一仗打平。', fx: 'meteor' },
      { t: '概念墙上亮起三样东西：\n光。爱。牺牲。', fx: 'orbs' },
      { t: '法则境', stage: true }
    ] }
  });
})();


/* ---------- god · c_s7_s8.js ---------- */
/* 噬界者·诸天纪 v13 · 神明线 · 第七、第八阶段与结局 */
(function(){
  var R = window.__STAGETEXT = window.__STAGETEXT || {};
  var d = R['god'] = R['god'] || { events:{}, cutscenes:{}, endings:{} };
  var E = d.events;

  function flags(){ return S.flags || {}; }
  function proxySaved(){
    var f = flags();
    return !!(f.proxySaved || (S.proxy && S.proxy.state === 'redeemed'));
  }
  function proxyLost(){
    if(proxySaved()) return false;
    return !!(S.proxy && (S.proxy.state === 'lost' || S.proxy.lost));
  }
  function devoured(i){ return (S.devoured && S.devoured[i]) || 0; }
  function lawCount(){
    var n = 0, k, laws = S.laws || {};
    for(k in laws){ if(laws[k] > 0) n++; }
    return n;
  }
  function conceptCount(){
    var n = 0, k, cs = S.concepts || {};
    for(k in cs){ if(cs[k] && cs[k].done) n++; }
    return n;
  }
  function hostCount(){
    var g = S.godS || {};
    return Object.keys(g.hosts || {}).length;
  }
  function legionCount(){ return (S.legion && S.legion.count) || 0; }
  function generalCount(){ return Object.keys(S.generals || {}).length; }
  function allTrials(){
    var e = S.endgame;
    if(!e || !e.trials || e.trials.length < 4) return false;
    for(var i = 0; i < e.trials.length; i++){ if(!e.trials[i]) return false; }
    return true;
  }

  Object.assign(E, {

    /* ============ 第七阶段 · 混沌境 ============ */

    s7_enter_god: {
      title: '混沌',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var lines = [
          '混沌没有白天，也没有黑夜，只有很深的地方。',
          '你落下来的时候，脚下没有地。诸天还没有被判定，万物都还是一团没有名字的东西。',
          '光在这里走得很慢。你走一步，要等很久才照到下一步。有时候光照到了，你已经又走远了。',
          '然后你发现，有些东西在替你走。',
          '潜意识开了。它比你先动，比你想得更早，比你更知道下一步该落在哪里。你回头，它已经把你的脚印收拾干净了。',
          '它替你买石头，替你派军团，替你救人。',
          '内阁也开了。你任命了第一位首辅。首辅是你从学堂里挑的，年纪不大。她盖的第一份章，没有请示你。你看了一眼，没有驳。',
          '门也在这里。它比混沌更旧。它在混沌最深处，一动不动。你还没有走近，胸口先凉了，像有什么从里面按住了你。',
          '归门线开了。诸天所有的路，最后都通向那里。线很细，一端连着你，一端连着门。'
        ];
        if(f.s6_god_choice === 'behind'){
          lines = lines.concat(['你合的是爱。你退到了光后面，混沌里看不见你，只看得见光。有人对着光祈祷。没有人知道光是空的。']);
        }else if(f.s6_god_choice === 'share'){
          lines = lines.concat(['你合的是牺牲。你把光拆成了很多份，混沌里到处都是小小的亮。它们太散了，散到互相照不亮。你走在里面，像走在一场下不完的雪。']);
        }else{
          lines = lines.concat(['你合的是光。混沌里没有光，你自己就是唯一的一点。那一点亮得很辛苦。它每亮一次，黑暗就往后退一步，退得整整齐齐。']);
        }
        if(f.s6_god_shadow === 'keep'){
          lines = lines.concat(['胸口那片阴影长大了。它在你的光里安了家，吃得比你还多。']);
        }else{
          lines = lines.concat(['烧掉阴影的地方一直空着。空得很干净，干净到有点冷。']);
        }
        if(f.s6_god_anselm === 'extend'){
          lines = lines.concat(['那个多留了三年的人，坟在乐园东边。坟前的灯没有人添油，还亮着。']);
        }
        return lines.concat(['门在等你。']);
      },
      choices: [
        { label: '让潜意识先走', desc: '它比你更早知道路。 · 解锁「潜意识」',
          act: function(){
            Stage.flag('s7_god_walk', 'let');
            Stage.open('sub');
            Stage.grant(1);
            log('event', '你停在原地。潜意识从你影子里走出去，先你一步踩进了混沌。');
            Stage.panel('sub');
            UI.dirty.add('all');
          } },
        { label: '自己走', desc: '慢一点。每一步都要自己踩。 · 解锁「潜意识」',
          act: function(){
            Stage.flag('s7_god_walk', 'self');
            Stage.open('sub');
            Stage.grant(1);
            log('event', '你把潜意识按回影子里。你自己往前走，走得很慢，脚印很清楚。');
            Stage.panel('sub');
            UI.dirty.add('all');
          } }
      ]
    },

    s7_m1_god: {
      title: '它先动了',
      when: function(){
        return stageOf() === 7 && devoured(3) >= BAL('stage.v13.s7.m1') && !(S.story && S.story.s7_m1_god);
      },
      get text(){
        return [
          '潜意识先找到了混沌里第一块能照亮的地方。',
          '你没有下令。你只是坐在那里，看着混沌；然后它动了。它动的时候，你手里还端着一杯没喝的茶。',
          '一支军团走出去很远，从混沌深处拖回来一个还在喘气的位面。它本来已经死了。',
          '你去看的时候，位面上的人正在拜一个他们看不见的东西。位面很小，小到一眼能看到边。',
          '内阁的首辅在等你。她是当年在墙角放糖的那个孩子，如今长大了。她把一份文书推过来，上面已经盖了章。',
          '「救了。」她说。她把文书往你面前又推了推。',
          '「为什么？」「您会救的。」她答，「所以我先救了。」',
          '你看着那份文书，看了很久。她额头上有汗，没有擦。「下次，」你说，「先问我。」她低头应了。转天，她又没问。再转天，还是没问。',
          '你没有再说什么。混沌里的第一块亮就这样留了下来。它亮得很小，像一盏没添油的灯。潜意识已经开始找下一块。'
        ];
      },
      choices: [
        { label: '由它去', desc: '它比你更早知道你要什么。',
          act: function(){
            Stage.flag('s7_god_auto', 'trust');
            Stage.grant(1);
            log('event', '你把权柄留在内阁。转天，潜意识又替你救了一个位面，救得很稳。');
            UI.dirty.add('all');
          } },
        { label: '收回权柄', desc: '决定得由你做。慢一点也没关系。',
          act: function(){
            Stage.flag('s7_god_auto', 'hold');
            Stage.grant(1);
            log('event', '你把权柄收回手里。潜意识安静了下来，安静得像一口井。');
            UI.dirty.add('all');
          } }
      ]
    },

    s7_m2_god: {
      title: '你和门',
      when: function(){
        return stageOf() === 7 && devoured(3) >= BAL('stage.v13.s7.m2') && !(S.story && S.story.s7_m2_god);
      },
      get text(){
        return [
          '混沌第二条路亮起来的时候，路尽头坐着一个人。',
          '不是人。它有尾巴，尾巴尖上挂着一颗很小的星。',
          '「你走得真慢。」它说，「我在这儿等了你很久。」',
          '「你是谁。」「姒。」它甩了甩尾巴，「也是被扔出来的。」',
          '它抬头看你，眼睛里没有恶意，也没有敬意。它只是看着。',
          '「我问你一句话。你答了，我就让路。你和门，有什么不同？」',
          '你没有立刻答。门在混沌深处，门后面有低语，很温柔，温柔得像有人在叫你回家。那些低语也停了一瞬。',
          '姒歪着头：「门也吃东西，你也吃东西。门吃完了不还，你吃完了会还一点。就这一点？」「就这一点。」',
          '姒笑了。它笑得不像嘲弄，像听见一个很老的答案。「行。」它站起来，让开半步，「那你记住，门也在听你答话。对了，门给你留了东西，你走近了就会看见。」你走近的时候，在门上看见了一道印记。印记是旧的，像有人用指头按过许多回。印记的形状，和你第一次学会号令时心里那个「起」字，一模一样。'
        ];
      },
      choices: [
        { label: '记下印记', desc: '门上有一道旧印。',
          act: function(){
            Stage.flag('s7_god_mark', 'keep');
            Stage.grant(1);
            log('break', '你记下了门上那道印记。它认得你，比你以为的更早。');
            UI.dirty.add('all');
          } },
        { label: '把印记抹掉', desc: '不是你的东西，别留在门上。',
          act: function(){
            Stage.flag('s7_god_mark', 'erase');
            Stage.grant(1);
            log('break', '你抬手抹掉了门上的印记。指腹擦过去，门响了一声，很短。');
            UI.dirty.add('all');
          } }
      ]
    },

    s7_m3_god: {
      title: '最后一问',
      when: function(){
        return stageOf() === 7 && devoured(3) >= BAL('stage.v13.s7.m3') && !(S.story && S.story.s7_m3_god);
      },
      get text(){
        var f = flags();
        var who;
        if(proxySaved()){
          who = '是安塞尔姆。他坐进了乐园最高那座塔里的椅子，坐得很直。甲还亮着，人已经暗了。';
        }else if(proxyLost()){
          who = '是那个穿空甲的年轻骑士。他把头盔放在膝盖上，露出的脸比你记得的年轻。';
        }else{
          who = '是轮回总司里活得最久的那个代行者。你不记得他的名字。他在你面前坐下，很慢。';
        }
        return [
          '混沌第三条路亮起来的时候，轮回总司送来了一个人。他走得很慢，每一步都停一下。',
          '他老得很快。代行者都老得很快，他们把命分成一段一段用。他的手上布满细小的裂口。',
          who,
          '「神。」他说，「我快死了。」他说话的时候，气息比话先散。你没有说不会。你只是把光调亮了一点，让他看得清你。',
          '「我想问一件事。」他说，「我们做对了吗？」他把手放在膝盖上，坐得很正。',
          '窗外的乐园很安静。孩子们在下面跑，灯一盏一盏亮着，远处的世界一个挨着一个。有人在楼下叫他，他没有回头。',
          '「他们活得很好。」你说。「我不是问他们。」他摇头，「我问的是我们。」你看着他。他看着你。很久。',
          '「你救的人里，」他说，「有没有一个，是你想救的？」你想起墙角那块糖。想起死在太空里的那个年轻人。想起你亲手划掉又写回去的名字。',
          '「有。」你说。他笑了。笑得很轻，像终于把一件重东西放下。他闭上眼睛的时候，乐园所有的钟都响了一下，只有一下。你把他的灵魂接回基石，放在很靠前的位置。然后你站起来，往门那边走。'
        ];
      },
      choices: [
        { label: '进去看看', desc: '门后是唯一不需要你救的地方。',
          act: function(){
            Stage.flag('s7_god_choice', 'enter');
            Stage.grant(1);
            log('event', '你把手按在门上。门没有开，也没有拒绝。它只是更亮了。');
            UI.dirty.add('all');
          } },
        { label: '把门封上', desc: '门留在乐园底下。谁也过不去。',
          act: function(){
            Stage.flag('s7_god_choice', 'seal');
            Stage.grant(1);
            log('event', '你开始搬石头。石头很重，一块一块压在门上。');
            UI.dirty.add('all');
          } },
        { label: '提灯过去', desc: '门后面也有黑的。你过去看看。',
          act: function(){
            Stage.flag('s7_god_choice', 'light');
            Stage.grant(1);
            log('event', '你把一盏引魂灯举到门缝前。门那边，亮了一下。');
            UI.dirty.add('all');
          } }
      ]
    },

    s7_m4_god: {
      title: '门在学你',
      when: function(){
        return stageOf() === 7 && devoured(3) >= BAL('stage.v13.s7.m4') && !(S.story && S.story.s7_m4_god);
      },
      get text(){
        var f = flags();
        var voice;
        if(f.s4_god_sugar === 'kept' || f.s4_god_sugar === 'left'){
          voice = '门后面传来一个孩子的声音，问：糖甜不甜。那是墙角放糖的那个孩子的声音，连尾音都一样。';
        }else if(f.s4_god_grave === 'oil'){
          voice = '门后面传来一个老兵的声音，问：墙朝哪边。那是刻字老兵的声音，连咳嗽的间隙都一样。';
        }else{
          voice = '门后面传来第一个灵魂的声音，问：这里是不是死后的地方。那是你第一间屋子里那个灵魂的声音。';
        }
        return [
          '门回应了。',
          voice,
          '你听出那是谁。那个人还在乐园里活着，或者已经死了很多年。可声音就在门后面，很近，近得像贴在门板上。',
          '门在学。学得很像，连停顿都学去了。',
          '姒蹲在门边，尾巴尖上的星一明一暗。「它不是在骗你。」它说，「它只是把你记得的东西还给你。」',
          '门说：「你救不完。进来，就不用救了。」',
          '你可以答它。可以告诉它，救不完也要救。也可以不答。还可以把手里那盏引魂灯吹灭，让它看不见你。',
          '灯油不多了，火苗很矮。门缝里的风一吹，火苗就往一边倒。',
          '你抬起手。'
        ];
      },
      choices: [
        { label: '答它', desc: '告诉它，救不完也要救。',
          act: function(){
            Stage.flag('s7_god_voice', 'answer');
            Stage.grant(1);
            log('event', '你对着门说话。门后面的声音停了。停了很久，才又响起来，这一次不像任何人。');
            UI.dirty.add('all');
          } },
        { label: '不答', desc: '它学得再像，也不是那个人。',
          act: function(){
            Stage.flag('s7_god_voice', 'silent');
            Stage.grant(1);
            log('event', '你没有开口。门后面的声音一直问，问到声音自己散了。');
            UI.dirty.add('all');
          } },
        { label: '吹灭灯', desc: '让它看不见你。',
          act: function(){
            Stage.flag('s7_god_voice', 'dark');
            Stage.grant(1);
            log('event', '你吹灭了灯。门缝里黑下来。黑暗里，门第一次没有说话。');
            UI.dirty.add('all');
          } }
      ]
    },

    s7_m5_god: {
      title: '最后一页',
      when: function(){
        return stageOf() === 7 && devoured(3) >= BAL('stage.v13.s7.m5') && !(S.story && S.story.s7_m5_god);
      },
      get text(){
        var f = flags();
        var firstLine = f.s4_god_sugar === 'kept'
          ? '第一笔是一块白糖。糖是你自己抽出来的，账上写着：无主。'
          : '第一笔是一块白糖。糖后来放在墙角，账上还是写着：无主。';
        var lastLine = f.s5_god_law === 'burn'
          ? '最后一笔是一座城。一城的人，火烧了几天几夜。账上只写了两个字：立法。'
          : f.s5_god_law === 'self'
            ? '最后一笔是一年的光。你撤走它，乐园没有冻死人。账上只落下一行小字：自罚。'
            : '最后一笔是一座城。一城的人都活着。账上只写了两个字：赦免。';
        return [
          '四境快收拢了。账本翻到最后一页。',
          '账本上还是那两行数：救回来的人，和为了维持光而用掉的人。两行数挨得很近，差得比上一次少。',
          firstLine,
          lastLine,
          '首辅把账本抱在怀里，问你，要不要烧。',
          '烧了，就没有人知道你吃过谁。留着，后来的人会看见。交出去，让凡人自己算。',
          '你翻到中间。有一页让水泡过，字迹糊了，只看得出一个位面的名字。',
          '门在下面等你。账本在你手里，比门还重。',
          '你合上账本。'
        ];
      },
      choices: [
        { label: '烧了', desc: '烧完，就没有人记得。',
          act: function(){
            Stage.flag('s7_god_ledger', 'burn');
            Stage.grant(1);
            log('event', '你把账本放进灯里。纸烧得很慢，字一个一个卷起来，没有留下灰。');
            UI.dirty.add('all');
          } },
        { label: '留着', desc: '后来的人会看见。',
          act: function(){
            Stage.flag('s7_god_ledger', 'keep');
            Stage.grant(1);
            log('event', '你把账本放回架子上。架子很高，要搬梯子才够得着。');
            UI.dirty.add('all');
          } },
        { label: '交出去', desc: '让凡人自己算。',
          act: function(){
            Stage.flag('s7_god_ledger', 'give');
            Stage.grant(1);
            log('event', '你把账本交给首辅。她接过去，手往下沉了一下。');
            UI.dirty.add('all');
          } }
      ]
    },

    s7_clear_god: {
      title: '混沌圆满',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var autoLine = f.s7_god_auto === 'hold'
          ? '最后那件事，你拿回自己手里做。做得慢，也比内阁稳。'
          : '最后那件事，内阁替你安排好了。你没有过问。';
        var ledgerLine = f.s7_god_ledger === 'burn'
          ? '账本烧了。你记得的数还在，只是不再有纸可以翻。'
          : f.s7_god_ledger === 'give'
            ? '账本交出去了。首辅把它锁在学堂最下面的柜子里，钥匙挂在墙上，谁都能拿。'
            : '账本还在架子上。每次有人路过，都会抬头看一眼。';
        return [
          '混沌圆满那天，四境开始收拢。收得很轻，像手心合拢。',
          '洞天、千界、法则、混沌，一层一层往上收，收到最后，成了一颗心。心在你胸口跳。跳得很慢，很稳。',
          '乐园浮在心的上面。门在心的下面。',
          '你站在中间。',
          '再往前，就没有境界了。只有彼岸。你听见门在很远的地方呼吸。',
          '彼岸没有地方。那里只有一道门，和门后面的一个问题。',
          '你回头看了一眼。身后没有跟着人。',
          '乐园里有很多人。有在吃饭的，有在吵架的，有在学堂里写字的，有在墙角放糖的。他们都不知道你要走了。你也没有说。',
          autoLine + ledgerLine,
          '「再等等。」你对自己说，「等他们吃完这一顿。」你转过身，往门上走。手按在门框上。门框很凉，凉得和你第一次睁眼时一样。'
        ];
      },
      choices: [
        { label: '去彼岸', desc: '没有境界了。',
          act: function(){
            Stage.grant(1);
            log('break', '四境收成一颗心。你把它按在门下，往上走。');
            Stage.panel('realm');
            UI.dirty.add('all');
          } }
      ]
    },

    /* ============ 第八阶段 · 彼岸 ============ */

    s8_enter_god: {
      title: '彼岸',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var lines = [
          '四道试炼立在门前。门很旧，试炼很新。',
          '它们是四个问题。没有守卫，没有关卡，只是站在那儿，等你自己走过去。走过去的人很多，走回来的很少。',
          '第一道，秤。你得给诸天立一条法。写在墙上不算，写进骨头里才算。第二道，灯。你得把投出去的人一个一个接回来。轮回总司的名册上，还有没划掉的名字。',
          '第三道，影。你得合一道，合到能承认你照亮的每一寸，都有影子。第四道，门。你得走到门前，带着你吃下的一切、救下的一切、没来得及救的一切，站住。',
          '四道都过了，门才会开一条缝。缝后面是什么，没有人知道。门自己也不知道。',
          '门后面有低语。很低，很轻。它没有说「进来」。它说「回来」。这两个字，你听过很多次。',
          '试炼不看你救了多少人，只看你还记不记得那些人。因为你记得，他们就还欠你一笔。',
          '你站在第一道前面，站了一会儿。第一道比你想的重。'
        ];
        if(f.s7_god_choice === 'enter'){
          lines = lines.concat(['你想起在门前没有迈出去的那一步。那一步还在那儿。你绕了一圈，又回来了。']);
        }else if(f.s7_god_choice === 'seal'){
          lines = lines.concat(['你把门压下去过一次。门没有生气，它只是更沉了。这一回，你打算压得更深。']);
        }else{
          lines = lines.concat(['你把灯举到门那边去的时候，那边亮了一下。你看见那边也有人，也在等。']);
        }
        if(f.s4_god_sugar === 'kept'){
          lines = lines.concat(['墙角那块糖，你收进了基石。它在里面，很轻。']);
        }else if(f.s4_god_sugar === 'left'){
          lines = lines.concat(['墙角那块糖还放在原处。糖纸黄了，字还在。']);
        }
        if(f.s7_god_ledger === 'burn'){
          lines = lines.concat(['账本烧了。你带上来的是记性，不是纸。']);
        }else if(f.s7_god_ledger === 'give'){
          lines = lines.concat(['账本留在首辅那里。你两手空空。']);
        }else{
          lines = lines.concat(['账本在你怀里。翻到最后一页，纸角硌着胸口。']);
        }
        return lines.concat(['你把这些都带上。然后你往前走了第一步。']);
      },
      choices: [
        { label: '带着账本', desc: '吃过的、救过的，都带上。 · 解锁「终局」',
          act: function(){
            Stage.flag('s8_god_carry', 'ledger');
            Stage.open('endgame');
            Stage.grant(1);
            log('event', '你抱着账本走进第一道试炼。纸角从怀里露出来，风一吹就响。');
            Stage.panel('endgame');
            UI.dirty.add('all');
          } },
        { label: '空手上去', desc: '纸上没有的，你记着。 · 解锁「终局」',
          act: function(){
            Stage.flag('s8_god_carry', 'empty');
            Stage.open('endgame');
            Stage.grant(1);
            log('event', '你把账本留在门外。走进去的时候，手是空的。');
            Stage.panel('endgame');
            UI.dirty.add('all');
          } }
      ]
    },

    s8_m1_god: {
      title: '第一道 · 秤',
      when: function(){
        return stageOf() === 8 && lawCount() >= BAL('stage.v13.s8.laws') && !(S.story && S.story.s8_m1_god);
      },
      get text(){
        var f = flags();
        var carry = f.s8_god_carry === 'ledger' ? '你把账本放在秤边。' : '你手里没有账本。';
        return [
          '第一道试炼是一杆秤。秤很大，秤盘空着，一左一右，等两样东西放上去。',
          '秤后面坐着一个人。你看不清他的脸，只看得到他的手，手背上有一道旧疤。',
          '「给诸天立一条法。」他说，「写在墙上不算。」',
          '你把第一条法放上去：不得再有一个孩子饿死。秤没有动。',
          '你把乐园放上去。乐园很重，秤斜了。斜向活人的那一边，死人的那一边翘起来。',
          carry + '账本压上去，秤平了一瞬，又斜了。',
          '你把墙角那块糖放上去。糖很轻，轻得像没有。秤停了。',
          '「法不是称出来的。」那个声音说。你伸手，把自己的手放在秤盘上。手很重，重过乐园。秤动了。',
          '秤杆落平。你抽回手，手背上多了一道旧疤。'
        ];
      },
      choices: [
        { label: '称自己', desc: '把自己的手放上去。',
          act: function(){
            Stage.flag('s8_god_scale', 'self');
            Stage.grant(1);
            log('event', '秤平了。你的手背上多了一道疤，和秤后面那个人一样。');
            UI.dirty.add('all');
          } },
        { label: '称乐园', desc: '让所有人的重量一起称。',
          act: function(){
            Stage.flag('s8_god_scale', 'all');
            Stage.grant(1);
            log('event', '秤斜着。斜的那一边，有很多人站着，谁也没有下来。');
            UI.dirty.add('all');
          } },
        { label: '不称', desc: '法不是称出来的。',
          act: function(){
            Stage.flag('s8_god_scale', 'none');
            Stage.grant(1);
            log('event', '你把秤推开。秤盘空了，秤杆还在一上一下地晃。');
            UI.dirty.add('all');
          } }
      ]
    },

    s8_m2_god: {
      title: '第二道 · 灯',
      when: function(){
        var g = S.godS || {};
        var stage = Number(g.stage) || 0;
        return stageOf() === 8 && (stage >= BAL('stage.v13.s8.spaceStage') || hostCount() >= BAL('stage.v13.s8.hosts')) && !(S.story && S.story.s8_m2_god);
      },
      get text(){
        var f = flags();
        var nameLine = f.s5_god_lostname === 'empty'
          ? '名册第一行还空着。灯点到那一行，火苗矮了一下。'
          : '名册第一行是那个死在异乡的人。灯点到那一行，火苗稳了。';
        return [
          '第二道试炼是一盏灯。灯下摆着轮回总司的名册，名册很厚，翻不到底。',
          '「把投出去的人接回来。」那个声音说，「一个也不能少。」',
          '你开始点灯。每点一盏，名册上就有一个名字亮起来。有人在灯里站起来，朝你点头；有人站起来，转过身去。',
          nameLine,
          '有的名字亮了一下就灭了。你伸手去接，接到的是一把凉灰。',
          '回来的那些人站在灯下，问同一句话：我们做对了吗。',
          '你可以把所有人都接回来，不管他们愿不愿意。也可以只接还记得自己名字的。还可以不接，让名册自己合上。',
          '灯油在减少。名册还剩很厚一叠。',
          '你把手放在名册上。纸很凉。'
        ];
      },
      choices: [
        { label: '全接回来', desc: '一个也不能少。',
          act: function(){
            Stage.flag('s8_god_lamp2', 'all');
            Stage.grant(1);
            log('event', '你把所有名字都点亮。灯下站满了人，有的人没有脸。');
            UI.dirty.add('all');
          } },
        { label: '只接记得的', desc: '记得自己是谁的，才接得回来。',
          act: function(){
            Stage.flag('s8_god_lamp2', 'named');
            Stage.grant(1);
            log('event', '你只点了记得名字的那些。名册空了一半，灯下站得整整齐齐。');
            UI.dirty.add('all');
          } },
        { label: '不接', desc: '让名册自己合上。',
          act: function(){
            Stage.flag('s8_god_lamp2', 'none');
            Stage.grant(1);
            log('event', '你把手收回来。名册自己合上，合得很轻。');
            UI.dirty.add('all');
          } }
      ]
    },

    s8_m3_god: {
      title: '第三道 · 影',
      when: function(){
        return stageOf() === 8 && conceptCount() >= BAL('stage.v13.s8.concepts') && !(S.story && S.story.s8_m3_god);
      },
      get text(){
        var f = flags();
        var conceptLine = f.s6_god_choice === 'sun'
          ? '你合的是光。你的影子最长，长到能盖住半个诸天。'
          : f.s6_god_choice === 'behind'
            ? '你合的是爱。你退在光后面，影子也退在光后面，薄得几乎看不见。'
            : '你合的是牺牲。你把光分了出去，影子留在原地，散成很多小片。';
        var shadowLine = f.s6_god_shadow === 'keep'
          ? '胸口那片阴影跟着你走到了这里。它长大了，和你一样高。'
          : '你烧掉的那片阴影没有跟来。可你脚下还是多了一片黑。';
        return [
          '第三道试炼没有守卫，只有一面镜子。镜子里是你照亮的每一寸，和每一寸底下的影子。',
          conceptLine,
          shadowLine,
          '影子里站着很多人。有第五个世界西边那些没等到光的士兵，有你烧掉的城，有死在太空里的代行者。他们不说话，只是看着。',
          '「合一道。」那个声音说，「合到能承认他们。」',
          '你伸出手。影子也伸出手。两只手碰在一起，很凉。',
          '你可以认下这片影子，让它跟着你走。也可以挥刀把它斩断，让光干净。还可以把它藏到身后，等过了门再说。',
          '影子在等。它没有催你。',
          '你低头，看见自己的脚和影子的脚对上了。'
        ];
      },
      choices: [
        { label: '认下影子', desc: '它也是你照出来的。',
          act: function(){
            Stage.flag('s8_god_shadow2', 'own');
            Stage.grant(1);
            log('event', '你认下了那片影子。它贴在你背后，脚步和你对上了。');
            UI.dirty.add('all');
          } },
        { label: '斩断它', desc: '光要干净。',
          act: function(){
            Stage.flag('s8_god_shadow2', 'cut');
            Stage.grant(1);
            log('event', '你挥刀斩断影子。影子散开，散得很慢，像一群不肯走的人。');
            UI.dirty.add('all');
          } },
        { label: '藏到身后', desc: '过了门再说。',
          act: function(){
            Stage.flag('s8_god_shadow2', 'hide');
            Stage.grant(1);
            log('event', '你把影子折起来，塞进背后。它很沉，压得你往前倾了一点。');
            UI.dirty.add('all');
          } }
      ]
    },

    s8_m4_god: {
      title: '第四道 · 门',
      when: function(){
        return stageOf() === 8
          && (S.stats && (S.stats.conquered || 0) >= BAL('stage.v13.s8.conquered'))
          && legionCount() >= BAL('stage.v13.s8.legion')
          && generalCount() >= BAL('stage.v13.s8.generals')
          && !(S.story && S.story.s8_m4_god);
      },
      get text(){
        var f = flags();
        var army = proxyLost()
          ? '光之军团站在你身后。队伍最前面是那副空甲，甲里现在有人。'
          : '光之军团站在你身后。旗是你给他们的第一面，边角磨破了，没有换。';
        var enemyLine = f.s6_god_enemy === 'burn'
          ? '天枢院的钟早就化了。诸天里没有一个白旗的兵来送你。'
          : '天枢院派了一个人来。他站在很远的地方，没有带旗，也没有带钟。';
        return [
          '第四道试炼是门。门立在那里，门缝里没有光，也没有黑。',
          '「带着你吃下的一切、救下的一切、没来得及救的一切，站住。」那个声音说。',
          army,
          enemyLine,
          '门问：「你带什么来？」',
          '你可以让军团守在门外。也可以让军团跟你进去。还可以把军团解散，让他们回乐园去。',
          '军团的人不说话。他们只是站着，等你抬手。',
          '你想起第一个刻字的老兵。想起他问墙朝哪边。',
          '你抬起手。门缝大了一点。'
        ];
      },
      choices: [
        { label: '军团守门', desc: '门留在乐园底下。他们看着。',
          act: function(){
            Stage.flag('s8_god_door', 'guard');
            Stage.grant(1);
            log('event', '军团在门外列阵。你一个人走进门缝，身后没有脚步声。');
            UI.dirty.add('all');
          } },
        { label: '带他们进去', desc: '一起走。',
          act: function(){
            Stage.flag('s8_god_door', 'together');
            Stage.grant(1);
            log('event', '军团跟着你走进门缝。最后一个人进去时，门框刮掉了旗的一角。');
            UI.dirty.add('all');
          } },
        { label: '解散军团', desc: '让他们回乐园。',
          act: function(){
            Stage.flag('s8_god_door', 'disband');
            Stage.grant(1);
            log('event', '你让军团回乐园。他们走了，走得很慢，没有人回头。');
            UI.dirty.add('all');
          } }
      ]
    },

    s8_m5_god: {
      title: '四试炼毕',
      when: function(){
        return stageOf() === 8 && allTrials() && !(S.story && S.story.s8_m5_god);
      },
      get text(){
        var f = flags();
        var roadLine = f.s3_god_road === 'crusade'
          ? '你救过的人里，有很多是先跪下的。他们记得你的旗，不记得疼。'
          : f.s3_god_road === 'release'
            ? '你救过的人里，有很多到今天也不知道你救过他们。他们活得很好。'
            : '你救过的人里，有很多是自己走进光里来的。他们记得路，不记得你。';
        var lawLine = lawCount() >= 4
          ? '法条数到第四条的时候，墙自己合上了。'
          : '你立的法不多。每一条都刻得很深。';
        var cLine = conceptCount() >= 2
          ? '概念墙上亮着不止一样东西。你没有只合一样。'
          : '概念墙上只亮着一样。你合得很彻底。';
        return [
          '四道试炼，一道道走过来。',
          '秤立住了。诸天的墙上，多了一条谁也不敢碰的法。秤杆没有再动。灯接回来了。轮回总司的名册空了很多行，空行的地方，你都点了灯。',
          '影也合上了。你低头看自己，看得见背后那一片黑。影子和你的脚步对上了。门没有动。它只是把缝开大了一点，风从缝里出来，绕着你转了一圈。',
          roadLine,
          lawLine + cLine,
          f.doorMarkSeen ? '门上那道旧印，比你上次看的时候深了一点。' : '门上没有印记。你伸手摸过去，只摸到一片凉。',
          '你站在门前。门后面很安静。',
          '你把手放在门上，门没有躲。它等这一天，等得比你久。',
          '最后一道问题，不在门那边。在你这儿。'
        ];
      },
      choices: [
        { label: '留下名字', desc: '让后来的人知道是谁站的这儿。',
          act: function(){
            Stage.flag('s8_god_last', 'name');
            Stage.grant(1);
            log('event', '你在门框上刻下自己的名字。刻完，名字亮了一下，又暗了。');
            UI.dirty.add('all');
          } },
        { label: '不留名字', desc: '门不需要知道是谁。',
          act: function(){
            Stage.flag('s8_god_last', 'none');
            Stage.grant(1);
            log('event', '你没有刻字。门框上只有手指按过的痕。');
            UI.dirty.add('all');
          } }
      ]
    },

    s8_final_god: {
      title: '门前',
      when: function(){ return false; },
      get text(){
        var f = flags();
        var stance = f.s7_god_choice;
        var camp = f.s5_god_camp;
        var creed = f.s6_god_creed;
        var stanceLine = stance === 'enter'
          ? '你差一点走进去。你把脚收了回来。'
          : stance === 'seal'
            ? '你按在门上的手始终没有松。'
            : '门那边还亮着你提过去的灯。';
        var proxyLine = proxySaved()
          ? '安塞尔姆的椅子还空在塔里。椅背上搭着那副甲，甲很亮。'
          : proxyLost()
            ? '那副空甲还在军团最前面。里面的人换过了，甲没有换。'
            : '没有谁在门外等你。你一直是自己走。';
        var paradiseLine = f.act2Ending === 'god_paradise'
          ? '第二幕，你把一个位面变成了乐园。现在乐园在你脚下，四境收成一颗心，心在跳。'
          : '第二幕收尾时，你留下的那块烫地也长成了乐园。它长得慢，长得稳。';
        var campLine = camp === 'throne'
          ? '桌上第四个位子是你坐的。和尚和童子都退了半步，把主位让得很干净。'
          : camp === 'west'
            ? '和尚还坐在你左边。他念经的声音很轻，轻得像在替你数还有多少人没渡。'
            : camp === 'oracle'
              ? '那把空椅子上坐着一个人形的轮廓。它没有脸，可你认得它坐的姿势。'
              : '桌上第四个位子一直空着，椅背上的旧印朝你开着。';
        var creedLine = creed === 'own'
          ? '文书末尾署的是你的名。墨干得很慢，像诸天在犹豫要不要认。'
          : creed === 'god'
            ? '文书末尾署的是祂的名。你的手到现在还记着落笔那一下的稳。'
            : creed === 'none'
              ? '文书末尾空着。诸天没有认，也没有不认，只是把那行空白留着。'
              : '文书末尾那行还空着，笔搁在一边。';
        var finalLine = f.s7_god_oracle_final === 'yield'
          ? '门外那一排带神谕的人还站着。他们等你把最后一句话说出口。'
          : f.s7_god_oracle_final === 'retake'
            ? '门外那一排人已经收了回来。他们现在排在你身体里，等一个住处。'
            : f.s7_god_oracle_final === 'both'
              ? '门里门外一起沉到一半，停住了。谁也没有走成。'
              : '门外很静。祂没有催。';
        return [
          '你站在门前。这一次你没有带任何人。',
          '门后面有低语。温柔，耐心，像一个等了你很久的人。「回来。」',
          '你回头看了一眼。这一眼看得比平时久。',
          paradiseLine,
          '很多人住在里面，吃饭，吵架，写字，睡觉。他们不知道门外站着什么。他们也不需要知道。',
          '门把手就在你面前。你伸手就能碰到。把手是温的。',
          stanceLine + proxyLine,
          '你想起门上的那道旧印。想起姒问的那句话。「你和门，有什么不同？」',
          '你到现在也没有答。现在可以答了。你张了张嘴，没有出声。',
          '门后面有光吗。你问自己。门后面没有回音。不知道。门后面的东西从来不说实话。',
          '但你脚下有。乐园的光落在门上，把门照得很亮。门后面还是黑的。',
          campLine,
          creedLine,
          finalLine,
          '你把手收了回来。'
        ];
      },
      choices: [
        { label: '以身封门', desc: '把门压在乐园底下。你留在这里，乐园留在光里。',
          act: function(){
            Stage.flag('s8_god_ending', 'paradise');
            log('event', '你把门压在乐园底下，把自己填进了门缝里。');
            Stage.end('beyond_paradise');
            UI.dirty.add('all');
          } },
        { label: '换神', desc: '把方向盘交回去，让祂替你走到最后。',
          when: function(){
            var f = S.flags || {};
            if(f.s5_god_camp !== 'oracle' || f.s6_god_creed !== 'god') return false;
            return !f.s7_god_oracle_final || f.s7_god_oracle_final === 'yield';
          },
          act: function(){
            Stage.flag('s8_god_ending', 'oracle');
            log('event', '你把手松开。那只手接过笔，也接过了你。');
            Stage.end('beyond_oracle');
            UI.dirty.add('all');
          } },
        { label: '任它归墟', desc: '你带走的，你救下的，一起沉下去。',
          act: function(){
            Stage.flag('s8_god_ending', 'ruin');
            log('event', '你把手放下。门开始塌，乐园开始沉。');
            Stage.end('beyond_ruin');
            UI.dirty.add('all');
          } }
      ]
    }
  });

  Object.assign(d.cutscenes, {
    '7': { god: [
      { t: '混沌没有上下的分别。\n你回到诸天还没有被判定的时候。', fx: 'starsMany' },
      { t: '潜意识先你一步做了决定。\n内阁盖了章。没有人来问你的意思。', fx: 'orbs' },
      { t: '一扇门在混沌深处显形。\n它不说话，只是等。', fx: 'rift' },
      { t: '门后传来低语。\n很低，很轻，像你第一次开口那样。', fx: 'shake' },
      { t: '第七阶段 · 赎世境', stage: true }
    ] },
    '8': { god: [
      { t: '四境收成一颗心。\n你站在彼岸，脚下是乐园，头顶是门。', fx: 'stars' },
      { t: '四道试炼排在门前。\n秤。灯。影。门。', fx: 'orbs' },
      { t: '你走过的每一步，都还在原地等你。' },
      { t: '门把光吃进去，又把光吐出来。\n它也在饿。', fx: 'rift' },
      { t: '彼岸', stage: true }
    ] }
  });

  Object.assign(d.endings, {
    beyond_paradise: {
      t: '永乐园',
      tone: 'gold',
      ps: [
        '你把门压在乐园底下。',
        '门很重。你把自己填进门缝里，一点一点往下压，压到门不再响，压到低语变成风声。',
        '乐园在你上面。四境收成的那颗心垫在最下面，托着所有的灯。',
        '光从你身上流出去，往上走，走到每一扇窗，走到每一个正在睡觉的孩子脸上。',
        '从今往后，诸天有一个地方，没有哭声，没有冬天，没有谁会饿死。',
        '那个地方的门永远开着。谁都能进去。只有你出不去。',
        '你听见上面有人在走路，有人在唱歌。有个孩子跑过墙角，放下一样东西。是一块糖。糖纸响了一下。',
        '你想起第五个世界。你只捞了六成。西边那些没等到光的士兵，灰还压在基石底下。现在他们也在乐园里，站在最暗的那一层。',
        '你想起那座城。你烧了它，或者赦免了它，或者撤光一年替它受罚。无论哪一种，账本上那一页都写着同一群人的名字。',
        '你想起安塞尔姆。想起他在塔里坐得很直，问你我们做对了没有。你答了有。他信了。',
        '你想起门上的旧印。想起姒问的那句话：你和门有什么不同。',
        '门吃完了不还。你还一点。就这一点。',
        '现在你连这一点也还出去了。你把自己填进门缝，门后面不再有声音。',
        '乐园的灯一盏一盏亮着。有人在灯下吃饭，有人在吵架，有人在学堂里写字。',
        '没有人知道门底下压着什么。他们也不需要知道。',
        '你闭上眼睛。这一次，你没有数自己救了多少人。'
      ]
    },
    beyond_oracle: {
      t: '换神',
      tone: 'gold',
      get ps(){
        var f = flags();
        var oracle = f.s3_god_oracle;
        var ps = [
          '你把名字让了出去。',
          '署名落下的一刻，你的手先松了。那尊神接过笔，接得很稳，像接过一件本来就属于祂的东西。',
          '乐园还是那座乐园。灯还是那些灯。只是灯下的人抬头时，看见的光换了一个眼神。',
          '你退到后面。退到哪里，你自己也说不清。像一间屋子的第二层，灯照着第一层，照不到你。',
          '祂开始做事。祂救人，也收人。手法比你熟，账比你清。',
          '你看着祂用你的手吃饭，用你的嘴说话，用你的名字受香火。',
          '你想起那个带神谕的穿越者。他那时说：拿走我就不知道我是谁了。',
          '现在轮到你了。',
          '你没有叫。叫了也没人应。',
          '乐园里的孩子跑过墙角，放下一样东西。是一块糖。糖纸响了一下，你听见了。',
          '祂也听见了。祂停了一瞬，然后把糖捡起来，收进袖子里。',
          '你忽然明白，祂也怕。怕这具身体里还有一个人在听。'
        ];
        if(oracle === 'strip'){
          ps.push('你剥过一次神谕。这一次，神谕把你自己剥了下来。');
        }else if(oracle === 'take'){
          ps.push('你收编过一具带神谕的身体。现在你成了被收编的那一个。');
        }else{
          ps.push('你放走过一个带神谕的人。他走时说祂记住你了。祂确实记住了。');
        }
        ps.push('诸天从此只有一个神。祂的名字，是你让出去的。');
        return ps;
      }
    },
    beyond_ruin: {
      t: '归墟',
      tone: 'red',
      ps: [
        '你没有封门，也没有推门。',
        '你坐下来，把账本翻了一遍。如果账本已经烧了，你就用手在膝盖上写；如果交出去了，你就凭记性背。',
        '每一页都写着别人。救回来的，用掉的，没来得及救的，名字挤在一起。',
        '诸天开始塌。',
        '先是远处的位面，一层一层往下掉，像有人抽走了桌腿的碗碟。然后是近的。',
        '乐园里的灯一盏一盏灭。有人从屋里跑出来，抬头看天，天正在往下压。',
        '你听见很多声音从很远的地方传来，有哭、有笑、有唱歌的、有喊你名字的。',
        '你想起第一口吃的是什么。是一句「好饿」。声音很轻，比诸天倒塌还轻。',
        '你想起自己选过的路。传教，圣战，放手。无论哪一条，走到这里都一样。',
        '你想起加过的那道税，关掉的那几排灯，借来的那些魂。它们平过一阵，又斜了。',
        '你想起胸口那片阴影。烧掉的，或者留着的。现在它从你胸口爬出来，铺在脚下，接着往下塌的东西。',
        '门彻底消失了。',
        '最后一点光收进虚空，像有人吹灭了一支蜡烛。',
        '归墟里很安静。',
        '饿，到最后也没喂饱。'
      ]
    }
  });
})();


/* 把三线文本接入事件系统与终局文本表 */
(function(){
  window.STORY_VERSION = 13;
  window.STAGE_TEXT = window.STAGE_TEXT || {};
  window.STAGE_TEXT.frames = window.STAGE_TEXT.frames || {};
  window.STAGE_TEXT.endings = window.STAGE_TEXT.endings || {};
  var T = window.__STAGETEXT || {};
  var lines = ['dark','horror','god'];
  for (var i = 0; i < lines.length; i++) {
    var d = T[lines[i]];
    if (!d) continue;
    if (d.events) for (var id in d.events) {
      var def = d.events[id];
      var route = lines[i];
      /* 统一加路线闸：非本线身体/传承时不触发，避免三线事件串台 */
      if (def && typeof def.when === 'function' && !def.__routeGuarded) {
        def.__routeGuarded = true;
        def.when = (function(fn, rt){
          return function(){
            var st = (typeof S !== 'undefined' && S && S.flags) ? S.flags : null;
            var ln = st && (st.bodyLine || st.act1Line);
            if (ln && ln !== rt) return false;
            return fn.call(this);
          };
        })(def.when, route);
      }
      window.STORY_EVENTS[id] = def;
    }
    if (d.cutscenes) for (var k in d.cutscenes) {
      window.STAGE_TEXT.frames[k] = window.STAGE_TEXT.frames[k] || {};
      for (var ln in d.cutscenes[k]) window.STAGE_TEXT.frames[k][ln] = d.cutscenes[k][ln];
    }
    if (d.endings) for (var e in d.endings) window.STAGE_TEXT.endings[e] = d.endings[e];
  }
  window.STAGE_TEXT.ready = true;
})();
