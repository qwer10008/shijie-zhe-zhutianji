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
