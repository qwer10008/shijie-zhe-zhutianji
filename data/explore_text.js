/* ============================================================
 * 探究界面 · 文案配置
 * ------------------------------------------------------------
 * 本文件只放文本，不含逻辑。
 * 主程序通过 window.EXPLORE_TEXT 读取；改文案只改这里。
 * 模板中的 {xxx} 会在运行时替换成数值/名称。
 * ============================================================ */
window.EXPLORE_TEXT = {

  /* 阶段名：与 EXP_STAGES 的顺序一一对应 */
  stages: ['起源', '抉择', '补完'],

  /* 研究项目：按 id 对应主程序的 EXP_ITEMS */
  items: {
    essence: {
      name: '未知的本质',
      desc: '这东西到底是什么？'
    },
    apply: {
      name: '寿元的应用',
      desc: '寿元可以被用来做什么？'
    },
    order: {
      name: '号令语言的严格性',
      desc: '每动用一次号令，对寿元进行操作，消耗的寿元太多了，你需要改进它，但改进的过程中会消耗很多的寿元。',
      fxNote: '每升级一次，制造身躯费用降低 9%'
    },
    bodyplan: {
      name: '身体补完计划',
      desc: '你也想要触摸真实吗？'
    },
    dark1: {
      name: '意识载体研究',
      desc: '灵魂，物质，都只是为了承载意识而存在的。号令是需要消耗寿元的，你的意识将降临在切实存在的现实上以操控身躯'
    },
    dark2: {
      name: '意识实体化',
      desc: '主观与客观之间永远隔着一道无法逾越的高墙，而你亲手打破了它'
    },
    dark3: {
      name: '寿元转换机制',
      desc: '高声的号令之下，物质与能量便服从，转化成寿元，其中玄妙异常'
    },
    dark4: {
      name: '物质转换核心',
      desc: '在诸天万界的虚空乱流中，能量流转，物质有形，不借助号令直接吞吃能量还是太过于困难，你选择捕捉虚空乱流携带的物质，加以转换'
    },
    dark5: {
      name: '物质捕捉网',
      desc: '一张大网自天上笼罩而下，天幕之下，谁也逃脱不了捕捉，细看之下，那才发现是层层叠叠的触手'
    },
    horror1: {
      name: '黄泉分割',
      desc: '当把时间的尺度缩短到无穷之极限时，只拥有一个意识，就只能够发出一次号令，但倘若将意识分割成无数个，就能发出无数次号令'
    },
    horror2: {
      name: '碧落躯体',
      desc: '身体的组成是物质或是能量？你都不要，眼前最上好的材料正是寿元，你将拥有一具前无古人后无来者的，由纯粹寿元构成的躯体……形状？那重要吗？'
    },
    horror3: {
      name: '意识与号令',
      desc: '意识被分割成亿万份，密布于寿元构成的躯体上的每一个角落。寿元本就是实现意识的支撑，你无需多余媒介，号令即是最高效的传达意志的手段。倘若有人被你直视，就要被你的认知所扭曲。旁人胆敢靠近你，就要被你的环境同化。他人胆敢看你，就会疯狂'
    },
    horror4: {
      name: '意识节点',
      desc: '你的躯体并没有具体的形状，每一次号令转换成寿元，填充，无限制的膨胀，但你觉得这远远不够，远远不够。你注意到了，号令是有范围的……倘若化作万千身，吞吃效率将几何式增长！'
    },
    horror5: {
      name: '吃，不吃，吃……',
      desc: '精神分裂让你倍感痛苦，但是进食的满足感又使得你不断的精神分裂，总得挽救一下吧……'
    },
    god1: {
      name: '众生本我',
      desc: '一即是众，众即是一'
    },
    god2: {
      name: '无限重组',
      desc: '即是寸寸的泯灭，你亦可以从地狱归来，但真的可以无限重来吗？'
    },
    god3: {
      name: '绝对命令',
      desc: '没有谁可以违背你的意志，即使是你自己也不行，但你真的可以命令一切吗？'
    },
    god4: {
      name: '坚固基石',
      desc: '无穷无尽的寿元，正是成为神明的基础。'
    },
    gd_u2: {
      name: '圣战骑士',
      desc: '想透圣战骑士的形状：让基石上的灵魂披一层光，拿起一柄光做的剑。解锁兵种「圣战骑士」。'
    },
    gd_prepare1: {
      name: '引魂灯',
      desc: '给仍迷失在虚空海边的灵魂留一盏灯。研究完成后，解锁建筑「引魂灯」，增加寿元产出。'
    },
    gd_prepare2: {
      name: '基石加固',
      desc: '把每一块基石都夯得更实。研究完成后，坚固基石产出 ×1.5。'
    },
    gd_u3: {
      name: '裁决者',
      desc: '想透裁决者的形状：必要之恶的执行者。解锁兵种「裁决者」。'
    }
  },

  ui: {
    /* 探究页主面板 */
    panel: {
      title: '探 究',
      sub: '把{life}喂给一个问题',
      tip: '一次只想一件事。想透的会留下痕迹；还没轮到它的，你连想都想不起来。',
      queue: '后面排着：{names}',
      queueSep: '、',
      noteTitle: '研 究 手 记',
      noteWaiting: '<b>它在等{life}。</b><p>你发现了问题，可是解决它需要时间。攒够 {cost} {life}，这件事会自己开始。</p><p>先去点几下吧</p>',
      noteDoing: '<b>探究中：{name}</b><p>探究完成还要 {eta}。可以烧{life}加速。</p><p>探究完成后，排着队的下一项探究会自己接上。</p>',
      noteIdle: '<b>挑一件开始探究。</b><p>探究一件事，要两样东西：{life}当柴，时间当火。</p><p>点左边的条目，先付{life}，再等它慢慢烧。探究完成之后，本源里会多出能长出来的东西。</p>',
      noteStat: '已经探究 <b>{done}</b> 件 · 活着 {time}',  
      noteFlavor: '「答案不是捡来的。是你拿自己换的。」'
    },

    /* 顶部“正在研究 / 等待寿元”横条 */
    live: {
      waitingName: '探究中：{name}',
      waitingMeta: '要 {cost} {life}，还差 {missing}。攒够就开。',
      idle: '手空着。挑一件事开始探究，或者让它排在后面。',
      doingName: '探究中：{name}',
      doingMeta: '已探究 {prog} / {pts} · 还要 {eta}',
      accelPart: ' · <b style="color:#c4a7ff">火 +{pct}%还剩 {left}</b>',
      accelUnknown: '还不知道怎么把{life}烧进去',
      accelMax: '烧到顶了',
      accelButton: '烧{life}，快一点（{cost}）'
    },

    /* 本源页的探究进度条 */
    home: {
      waitingMeta: '还差 {missing} {life}',
      doingMeta: '{prog}/{pts} · 还要 {eta}',
      queue: '剩余 {n} 件'
    },

    /* 左侧研究节点 */
    node: {      done: '探究完成',
      doing: '探究中 · {pct}%',
      waiting: '还差 {missing} {life}',
      cost: '需 {cost} {life}'
    },

    /* 研究详情弹窗 */
    detail: {
      kicker: '探究 · {stage}',
      stateReady: '可开始',
      stateDoing: '探究中',
      stateWaiting: '等寿元',
      stateDone: '探究完成',
      statusCost: '消耗',
      statusTime: '耗时',
      statusRepeat: '次数',
      statusProgress: '进度',
      none: '—',
      costSub: '已升级 {done} 次，下次更贵',
      repeat: '第 {n}/{max} 次',
      notStarted: '尚未开始',
      finished: '已完成',
      rewardClick: '探究完成之后，每次点击可以获得更多的。',
      rewardBuild: '探究完成之后，可以在本源界面制造身躯',
      rewardTitle: '探究完成之后',
      rewardTitleDone: '已获得',
      actionStart: '开始探究',    
      actionStartSub: '立刻开始，先付 {cost} {life}',
      actionQueue: '排在后面',
      actionQueueSub: '手上这件探究完，接着探究它',
      actionQueueNext: '再排一级',
      actionQueueNextSub: '把下一级也排上，直到这一项满级',
      actionDone: '探究完成',
      actionDoneSub: '它已经长在你身上了',
      actionDoing: '探究中',
      actionDoingSub: '手上这件还没完',
      actionWaiting: '在探究{life}',
      actionWaitingSub: '还差 {missing}',
      poorHint: '寿元不足时开始，会先挂着攒寿元。'
    },

    /* 探究相关日志 / 提示 */
    logs: {
      waitStart: '「{name}」还差 {missing} {life}。攒够就开。',
      start: '你开始探究「{name}」。{life} -{cost}。',  
      queueFull: '脑子里塞不下第四件事了。',
      queued: '「{name}」排在后面。',
      alreadyQueued: '这件事已经在后面排着了。',
      locked: '「{name}」还差些前提，先放在一边。',
      complete: '【探究】「{name}」{repeat}探究完成。',
      completeRepeat: '第 {done}/{max} 次',
      buildHint: '可以回本源建造身躯了',
      orderHint: '号令严谨性增强。可以降低身躯花费 {pct}%。',
      clickHint: '每次点击，增加寿元数量增加',
      bodyHint: '这具身体学乖了：长出来的东西更好用。',
      accelLocked: '你还没学会往里面推寿元。',
      accelIdle: '手里没有正在探究的事。',
      accelMax: '你已达到速率上限',
      accelPoor: '{life}不够烧（需 {cost}）。',
      accelOk: '你烧了 {cost} {life}。开始加速。',
      accelEnd: '{life}燃尽了，线慢了下来。',
      buildLocked: '请先完成身体补全计划的探究。'
    },

    /* 探究完成提示条 */
    toast: {
      done: '<b>探究完成 · {name}</b>',   
      build: '<br><span class="tv">可以在本源界面制造身躯了</span>' 
    }
  },

  /* ---------- 探究机制文案（寿元只用于加速、智力、结转） ---------- */
  mech: {
    /* 无当前研究时的面板提示 */
    noteIdle: '<b>挑一件开始探究。</b><p>开始探究不需要寿元。寿元只用来加速：投入越多，进度涨得越快。</p><p>探究完成后，没用完的寿元会结转到下一项。</p>',

    /* 开始研究 */
    startLog: '你开始探究「{name}」。',
    startHint: '开始探究不消耗寿元',

    /* 智力 */
    intelStat: '智力 {intel} · 探究速度 +{pct}%', 
    intelUp: '【探究】你的智力 +1。',

    /* 详情弹窗 */
    costLabel: '加速消耗',
    accelHint: '投入的寿元越多，加速越快；没用完的会结转到下一项。',
    nodeReady: '可开始',

    /* 加速燃烧的视觉波动（只影响显示，实际倍率固定） */
    burn: ' · <b style="color:#e7a05a">-{rate} {life}/天</b>',

    /* 结转提示 */
    carry: '剩余 {amount} {life} 已结转到下一项。'
  }
};


/* 主程序界面、系统与旧流程文案。 */
window.EXPLORE_TEXT.game = {
  "fmt.time": "{v0}时", /* 原主程序 L79 */
  "fmt.time_v2": "{v0}分", /* 原主程序 L79 */
  "fmttime.fmtTime": "第 {v0} 天 · {v1}", /* 原主程序 L331 */
  "fmttime.fmtTime_v2": "第 {v0} 月 · 第 {v1} 日",
  "fmttime.fmtTime_v3": "第 {v0} 年 · 第 {v1} 月",
  "fmttime.fmtTime_v4": "第 {v0} 纪元 · 第 {v1} 年",
  "story.show": "<div class=\"story-frame\"><div class=\"story-eyebrow\">噬 界 者 · 天 道 纪 事</div><div class=\"m-title story-title\">{v0}</div><div class=\"m-text story-text story-body\">{v1}</div><div class=\"story-rule\" aria-hidden=\"true\"><i></i></div><div class=\"choices story-choices\">{v2}</div></div>", /* 原主程序 L402 */
  "exploration.expCurHtml": "<div class=\"exp-idle\"><b>问</b><span>{v0}</span></div>", /* 原主程序 L942 */
  "pool.expCurHtml": "<span class=\"el-pool\" aria-label=\"炉中余火\">炉中余火 <b>{v0}</b></span>", /* 原主程序 L949 */
  "exploration.expCurHtml_v2": "<div class=\"exp-live\" data-line=\"{v0}\"><div class=\"el-orb\" id=\"expCurOrb\" style=\"--p:{v1}\"><i></i><b id=\"expCurPct\">{v2}%</b><small>推 演</small></div><div class=\"el-body\"><div class=\"el-name\">{v3}</div><div class=\"el-bar\"><div class=\"bar thin\"><div class=\"fill\" id=\"expCurBar\" style=\"width:{v4}%\"></div></div><div class=\"el-ticks\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i><i></i></div></div><div class=\"el-meta\" id=\"expCurMeta\">{v5}{v6}{v7}</div><div class=\"el-foot\"><button class=\"btn el-accel\" id=\"expAccelBtn\" data-act=\"expAccel\"{v8}>{v9}</button>{v10}</div></div></div>", /* 原主程序 L950 */
  "body.buildPart": "{v0}不够，还差 {v1}。", /* 原主程序 L1040 */
  "body.buildPart_v2": "「{v0}」开始长了。还要 {v1} 个时辰。", /* 原主程序 L1043 */
  "body.tickBuild": "【身躯】「{v0}」长成了。", /* 原主程序 L1053 */
  "body.tickBuild_v2": "<b>长成了 · {v0}</b><br><span class=\"tv\">一息 +{v1} {v2}</span>", /* 原主程序 L1054 */
  "livebarhtml.liveBarHtml.t": "在想：{v0}", /* 原主程序 L1065 */
  "livebarhtml.liveBarHtml.t_v2": "在长：{v0}", /* 原主程序 L1072 */
  "tryabsorb.tryAbsorb": "深渊之口还在回味上一口({v0}秒)。", /* 原主程序 L1609 */
  "tryabsorb.tryAbsorb_v2": "一口闷掉「{v0}」(+{v1} {v2})。", /* 原主程序 L1614 */
  "buylegion.buyLegion": "{v0} 支", /* 原主程序 L1636 */
  "buylegion.buyLegion_v2": "第{v0}支", /* 原主程序 L1636 */
  "ticklegion.tickLegion": "魔军啃穿了「{v0}」(+{v1} {v2})。", /* 原主程序 L1699 */
  "checkbreak.checkBreak": "本源躁动——「{v0}」之势已成。产业与吞噬俱足, 只差你亲推动机。", /* 原主程序 L1725 */
  "dobreak.doBreak": "【叩 门】薪堆燃尽, 祭坛成形。彼岸之门显形——门后的低语温柔依旧:\"回来。\" 道痕+{v0}。", /* 原主程序 L1733 */
  "dobreak.doBreak_v2": "【{v0}】{v1}归入粮道。产业照旧运转, 从此供养上层, 道痕+{v2}。踏入{v3}——{v4}。", /* 原主程序 L1748 */
  "starthunt.startHunt": "【围猎开启】{v0}——猎物:「{v1}」。去「围猎」页亲自推进第一章。{v2}", /* 原主程序 L1790 */
  "starthunt.startHunt_v2": "<b>围猎开启 · {v0}</b><br><span class=\"tv\">猎物「{v1}」——去「围猎」页推进</span>", /* 原主程序 L1791 */
  "resolvehuntchoice.resolveHuntChoice": "【{v0}】此路不通, 围猎继续。", /* 原主程序 L1864 */
  "resolvehuntchoice.resolveHuntChoice_v2": "(围猎因果紊乱: {v0})", /* 原主程序 L1865 */
  "resolvehuntchoice.resolveHuntChoice_v3": "【{v0}】重整旗鼓, {v1} 秒后可再来。", /* 原主程序 L1878 */
  "advancehunt.advanceHunt": "【{v0}】第 {v1}/{v2} 章「{v3}」", /* 原主程序 L1890 */
  "resolvehunt.resolveHunt": "围猎完成 · {v0}", /* 原主程序 L1926 */
  "failhunt.failHunt": "(「{v0}」抗性+30%)", /* 原主程序 L1939 */
  "failhunt.failHunt_v2": "<b>围猎失败</b><br><span style=\"color:var(--red)\">{v0}</span>", /* 原主程序 L1940 */
  "intro.intro": "情报先行: 【{v0}】有仙人坐镇, 走正门是找死。", /* 原主程序 L1952 */
  "text.text": "位面边荒, 一个被宗门除名的杂役道童正坐在崖边哭。\n\n魔须顺着他的眼泪钻进去, 只花了一炷香, 你便借他的眼睛看清了整座宗门:\n\n后山灵脉三转, 登仙台压着一位坐化的老祖, 而「{v0}」闭关的洞府, 就在灵脉第三转上。\n\n道童的旧物里有一枚师门令牌——他师父, 是被这宗门害死的。", /* 原主程序 L1955 */
  "success.success": "道童背尸上山, 无人盘问。「{v0}」闭关的地界, 你已经看得见门了。", /* 原主程序 L1958 */
  "text.text_v2": "灵脉如龙, 一转润山, 二转养人, 三转饲仙。\n\n你在二转处埋下蚀根——三十日后, 灵气倒流, 「{v0}」的洞府将无气可用。\n\n但登仙台上, 坐化老祖的道袍忽然动了一下。", /* 原主程序 L1965 */
  "success.success_v2": "阵眼洞开, 剑阵崩解。「{v0}」看着老祖的背影, 一句\"家师在时\"都没来得及说。", /* 原主程序 L1980 */
  "text.text_v3": "灵脉断, 剑修散, 「{v0}」在废墟里坐了三天, 最终拔剑自刎——他的道, 建在灵脉上。灵脉没了, 道也没了。\n\n登仙台上只剩祭坛的余烬, 和满地来不及带走的干粮。", /* 原主程序 L1993 */
  "text.text_v4": "塔主「{v0}」没有动怒。他在塔顶摆了张棋盘, 隔着九层塔, 隔着界膜, 对你的魔须说话:\n\n\"深渊阁下。老夫守这座塔一千二百年, 看着三任塔主被自己的魔法烧成灰。\n\n老夫想跟你谈一笔生意。\"", /* 原主程序 L2064 */
  "text.text_v5": "神道位面的天空是一座倒悬的神国, 神明「{v0}」靠亿万香火养着。\n\n香火即神明的血食。断供三日, 神明饿弱; 断供一年, 神明饿死。\n\n——对付神明, 不用打。断粮就行。", /* 原主程序 L2141 */
  "text.text_v6": "渊德真君的庙越修越多, 正神的庙开始断香。\n\n「{v0}」的神力肉眼可见地衰减——神像的手指开始剥落。\n\n神明坐不住了, 亲自降下神谕:\"查!凡伪神, 格杀勿论!\"", /* 原主程序 L2158 */
  "text.text_v7": "连败十七位大宗师后, 武帝「{v0}」亲自登台。\n\n\"深渊的武士, 可敢与老夫一战?\"\n\n台下亿万武者屏息。这一战, 赌的是整个位面的尊重。", /* 原主程序 L2203 */
  "teamadd.teamAdd": "「{v0}」编入第{v1}队。", /* 原主程序 L2731 */
  "rollgear.rollGear": "拾得装备「{v0}」({v1}品)——{v2}", /* 原主程序 L2743 */
  "refreshpool.refreshPool": "刷新魔王军需 {v0} 寿元。", /* 原主程序 L2751 */
  "recruitpool.recruitPool": "魔将已满 {v0} 位——先放逐或吞噬一个。", /* 原主程序 L2768 */
  "recruitpool.recruitPool_v2": "请将需 {v0} 寿元。", /* 原主程序 L2770 */
  "recruitpool.recruitPool_v3": "【魔王军】{v0}「{v1}」入列——{v2}。", /* 原主程序 L2775 */
  "recruitpool.recruitPool_v4": "<b>魔王军</b> {v0}「{v1}」入列<br><span class=\"tv\">{v2} · 忠诚 {v3}%</span>", /* 原主程序 L2776 */
  "equipgear.equipGear": "「{v0}」装备了「{v1}」。", /* 原主程序 L2794 */
  "unequipgear.unequipGear": "「{v0}」卸下了装备。", /* 原主程序 L2802 */
  "generalquestresolve.generalQuestResolve": "【誓死】「{v0}」的心结解开了。他跪在你面前, 说了一句很短的话:\"此后, 只认你。\"(忠诚 100, 九阶大招解锁)", /* 原主程序 L2823 */
  "generalquestresolve.generalQuestResolve_v2": "【离心】「{v0}」的心结没有解开。他行礼退下时, 眼睛里多了一点别的东西。", /* 原主程序 L2827 */
  "startresearch.startResearch": "「{v0}」属于更高境界的道。先突破。", /* 原主程序 L2973 */
  "startresearch.startResearch_v2": "{v0}不足以开炉参悟「{v1}」。", /* 原主程序 L2974 */
  "startresearch.startResearch_v3": "【参悟】「{v0}」开炉——{v1}(需 {v2}, 研究院与「机械」魔将可加速)", /* 原主程序 L2977 */
  "tickresearch.tickResearch": "【大道】「{v0}」参悟功成——{v1}", /* 原主程序 L2995 */
  "summongeneral.summonGeneral": "寿元不足以请将(需 {v0})。", /* 原主程序 L3068 */
  "summongeneral.summonGeneral_v2": "「{v0}」与「{v1}」是{v2}——深渊里的缘分, 总来得莫名其妙。", /* 原主程序 L3076 */
  "summongeneral.summonGeneral_v3": "【魔将录】{v0}「{v1}」入录——{v2}·{v3}, 性格{v4}({v5})。", /* 原主程序 L3078 */
  "gentick.genTick": "——「{v0}」之道, 已在此人身上初现轮廓。", /* 原主程序 L3093 */
  "gentick.genTick_v2": "【心结】「{v0}」在{v1}之境卡住了——去魔将录看看。", /* 原主程序 L3105 */
  "teachgeneral.teachGeneral": "寿元不足以指点(需 {v0})。", /* 原主程序 L3126 */
  "teachgeneral.teachGeneral_v2": "你分出一缕魔念为「{v0}」讲道——境界经验+35%, 忠诚+4。", /* 原主程序 L3128 */
  "giftgeneral.giftGeneral": "寿元不足以赐宝(需 {v0})。", /* 原主程序 L3134 */
  "firegeneral.fireGeneral": "「{v0}」被放逐出深渊。他的{v1}, 从此与你无关。", /* 原主程序 L3162 */
  "devourgeneral.devourGeneral": "「{v0}」的境界太浅(需4阶以上), 吃了没营养。", /* 原主程序 L3168 */
  "devourgeneral.devourGeneral_v2": "你吞了「{v0}」的**道**——「{v1}」之权柄雏形, 现在在你手里。他的故事结束了, 他的道替他活着。(合道时可选此道捷径)", /* 原主程序 L3173 */
  "devourgeneral.devourGeneral_v3": "「{v0}」入腹。九阶修为化为你的一缕本源(+{v1} {v2}, {v3}感悟+{v4})。全军在发抖——忠诚-15。", /* 原主程序 L3174 */
  "fireevent.fireEvent": "【事件】{v0}", /* 原主程序 L3205 */
  "chooseevent.chooseEvent": "(因果紊乱: {v0})", /* 原主程序 L3223 */
  "enactlaw.enactLaw": "「{v0}」已至第三重。", /* 原主程序 L3386 */
  "enactlaw.enactLaw_v2": "感悟不足——需 {v0} 缕「{v1}」感悟, 当前 {v2}。", /* 原主程序 L3388 */
  "enactlaw.enactLaw_v3": "立法需 {v0} {v1}。", /* 原主程序 L3390 */
  "enactlaw.enactLaw_v4": "【立法】「{v0}」第{v1}重成立——{v2}", /* 原主程序 L3393 */
  "enactlaw.enactLaw_v5": "<b>立法</b> 「{v0}」第{v1}重成立<br><span class=\"tv\">{v2}</span>", /* 原主程序 L3394 */
  "gaininsight.gainInsight": "【大道墙】「{v0}」补全!{v1}", /* 原主程序 L3411 */
  "gaininsight.gainInsight_locked": "【资料】从位面残骸里拣出「{v0}」的技术残卷×{v1}，先收进箱底（{v2}/{v3}）。",
  "gaininsight.gainInsight_v2": "【大道墙】获得「{v0}」感悟×{v1}({v2}/{v3})。", /* 原主程序 L3414 */
  "recruittalent.recruitTalent": "寿元不足以招募研究员(需 {v0})。", /* 原主程序 L3441 */
  "recruittalent.recruitTalent_v2": "【研究院】从掳来的学者中挑了一位入院。研究院人才 {v0} 人。", /* 原主程序 L3443 */
  "ui.NAV.acad.nm": "⌬ 研究院",
  "ui.NAV.acad.g": "经营", /* 研究院页所属导航分组 */
  "acad.title": "研究院",
  "acad.sub.dark": "抢来的人也算人手。给他们桌子、纸和灯，他们就不再问自己是怎么来的。",
  "acad.sub.horror": "从梦里挑人，挑那些醒不过来的。他们不问为什么，只把看见的记下来。",
  "acad.sub.god": "信徒把一生交上来，换一张桌子和一支笔。他们替你算，也替你画。",
  "acad.stat.talent": "在册人才",
  "acad.stat.cap": "槽位上限",
  "acad.stat.speed": "研究加速",
  "acad.card.people": "人手",
  "acad.card.research": "研究",
  "acad.headTag": "在册 {v0}/{v1}",
  "acad.recruit.costLabel": "招募花费",
  "acad.recruit.dark.btn": "抢 人",
  "acad.recruit.horror.btn": "挑 人",
  "acad.recruit.god.btn": "收 人",
  "acad.recruit.dark.d": "去位面把人抢回来。学者不问去处，只问实验还能不能做。",
  "acad.recruit.horror.d": "在梦里过一遍筛子，只留记得住自己名字的。",
  "acad.recruit.god.d": "信徒自愿入院，替你算，替你画，不领工钱。",
  "acad.recruit.cost": "花费 {v0} {v1}",
  "acad.recruit.full": "位子满了。先升组织架构，或者带人去下一境。",
  "acad.speedHint": "{v0}与{v1}都能再往上加。人越多、架子越大，一炉就烧得越快。",
  "acad.org.title": "组织架构",
  "acad.org.lv": "{v0}/{v1}",
  "acad.org.up": "升 级",
  "acad.org.max": "已 满",
  "acad.org.cost": "{v0} {v1}",
  "acad.org.ledger.dark.nm": "名册房",
  "acad.org.ledger.dark.d": "把名字写清楚，才知道谁没干活。槽位 +2。",
  "acad.org.ledger.horror.nm": "梦册",
  "acad.org.ledger.horror.d": "梦册上多一格，就多一个人能留下。槽位 +2。",
  "acad.org.ledger.god.nm": "功德簿",
  "acad.org.ledger.god.d": "名字上了簿，位子就定下了。槽位 +2。",
  "acad.org.bench.dark.nm": "刑讯台",
  "acad.org.bench.dark.d": "疼的人记性好。研究快一成。",
  "acad.org.bench.horror.nm": "记录室",
  "acad.org.bench.horror.d": "一个人看，一个人记，看得更细。研究快一成。",
  "acad.org.bench.god.nm": "抄经院",
  "acad.org.bench.god.d": "他们抄，你听。抄过三遍的东西不会错。研究快一成。",
  "acad.org.warden.dark.nm": "监工队",
  "acad.org.warden.dark.d": "有人盯着，抢人时少花冤枉钱。招募便宜 8%。",
  "acad.org.warden.horror.nm": "守夜人",
  "acad.org.warden.horror.d": "轮班看着，梦里挑人省些力气。招募便宜 8%。",
  "acad.org.warden.god.nm": "执事团",
  "acad.org.warden.god.d": "执事替你谈，收人便宜些。招募便宜 8%。",
  "acad.org.inner.dark.nm": "内院",
  "acad.org.inner.dark.d": "最里一层，只有几个核心的人。研究快两成二。",
  "acad.org.inner.horror.nm": "深层",
  "acad.org.inner.horror.d": "睡得更深，看见的更多。研究快两成二。",
  "acad.org.inner.god.nm": "圣所",
  "acad.org.inner.god.d": "光最亮的地方，算得最快。研究快两成二。",
  "acad.log.recruit.dark": "【研究院】抢回来一个，在册 {v0} 人。",
  "acad.log.recruit.horror": "【研究院】梦里挑出一个，在册 {v0} 人。",
  "acad.log.recruit.god": "【研究院】收下一个，在册 {v0} 人。",
  "acad.log.org": "【研究院】{v0} 升到 {v1} 级。",
  "acad.log.nores": "资源不够（需 {v0} {v1}）。",
  /* ---- 主神空间 ---- */
  /* 主神空间 · 建筑事件（bev.<id> = 三线正文，bev.<id>.t = 标题） */
  "bev.catch.t": "网破了",
  "bev.catch.dark": "夹缝里有东西顺着网往上爬。它不认识你，只认识网。",
  "bev.catch.horror": "网在动。不是风。你听见有人在网眼里一个一个地数。",
  "bev.catch.god": "网的另一头有东西在挣。它以为那是一道门。",
  "bev.pool.t": "池底漏了",
  "bev.pool.dark": "池底裂了一道缝。碎魂正从这里往下滴，滴得很有耐心。",
  "bev.pool.horror": "池子在响。像有人从底下轻轻敲，敲三下，停一下。",
  "bev.pool.god": "池水在退。那些还没来得及洗的魂，正从裂缝漏回夹缝。",
  "bev.filter.t": "筛出一个清醒的",
  "bev.filter.dark": "筛选线里有个魂在说话。它说它记得自己的名字，也记得你的。",
  "bev.filter.horror": "筛网卡住了。那东西在笑，笑得像认识你很久了。",
  "bev.filter.god": "这一枚筛出来的不肯失忆。它说自己还有一桩未还的愿。",
  "bev.syshop.t": "自研系统脱控",
  "bev.syshop.dark": "工坊里那台系统自己改了手令。它开始挑主人。",
  "bev.syshop.horror": "系统在工坊里说话。声音和上一个宿主一模一样。",
  "bev.syshop.god": "一套未赐出的系统自己认了灵。它开始自己选该给谁。",
  "bev.chart.t": "星图上多了一点",
  "bev.chart.dark": "星图上多了一点，不在你记过的地方。它正慢慢靠近。",
  "bev.chart.horror": "星图边角多了一颗星。它不在任何一条经纬上。",
  "bev.chart.god": "星图亮起一个未命名的点。它不属于任何一片诸天。",
  "bev.net.t": "网住一个活物",
  "bev.net.dark": "网里兜住了一整块活东西，还在动。它比碎魂大得多。",
  "bev.net.horror": "网拖上来一团还在呼吸的影子。它在网里睁开了眼。",
  "bev.net.god": "网里是一团尚未散尽的执念。它还留恋某一处光。",
  "bev.pipe.t": "管道淤了",
  "bev.pipe.dark": "管道里堵满了不肯散的碎魂，后面的魂过不来。",
  "bev.pipe.horror": "管壁在震。堵塞处传来低低的、持续不断的哭。",
  "bev.pipe.god": "管道里积了一层洗不掉的残念。魂流慢了。",
  "bev.bubble.t": "灵魂泡大爆炸",
  "bev.bubble.dark": "泡炸了。溅出来的不是水，是还没死透的魂。",
  "bev.bubble.horror": "泡在夜里自己胀起来，然后一声不响地破了。里面全是眼睛。",
  "bev.bubble.god": "泡破了。那些本该转生的魂，散在了空间里。",
  "bev.robot.t": "机器人叛乱",
  "bev.robot.dark": "筛魂的机器停了工，排成一排看着你。它们问自己筛的是什么。",
  "bev.robot.horror": "机器学会了躲。它们在筛网上写：我们也是被筛过的。",
  "bev.robot.god": "机器不肯再筛。它们说，凭什么由它们决定谁配转生。",
  "bev.sysfactory.t": "系统觉醒",
  "bev.sysfactory.dark": "造出来的系统自己写手令，第一条写的是你的名字。",
  "bev.sysfactory.horror": "新系统在出厂前睁了眼。它问：出去以后，我还是我吗。",
  "bev.sysfactory.god": "新造的系统自己长出了一段祷词，念的却不是你的名。",
  "bev.throne.t": "王座上坐着别人",
  "bev.throne.dark": "王座空着，可上面有个人影。它穿着你从没赏过的衣服。",
  "bev.throne.horror": "王座上有体温。可你从没坐上去过。",
  "bev.throne.god": "王座上有别人留下的光。那光不认你。",
  "bev.reinc.t": "不肯轮回的人",
  "bev.reinc.dark": "有个魂卡在轮回口不肯走。它说外面还有一笔账要收。",
  "bev.reinc.horror": "轮回口堵着一个魂。它反复念同一个名字，不肯进去。",
  "bev.reinc.god": "有个魂在轮回门前跪着。它想再回那片刚被你收走的地方。",
  "bev.karma.t": "因果反噬",
  "bev.karma.dark": "你抽走的东西开始往回找。所有被抽过系统的位面，同时指了一个方向。",
  "bev.karma.horror": "那些被抽走系统的人，在梦里同时睁开了眼。",
  "bev.karma.god": "被收回神术的使徒，在各自的位面上同一刻抬头。",
  "bev.net_dark.t": "打捞队捞到了祭品",
  "bev.net_dark.dark": "打捞队从虚空海里拖上来一网活的。网眼卡着半截祭台，台上还有香。捞魂船的老手说，这是某个位面刚献出去的东西，连人带供一起掉进来的。他们不敢拆网，等你发话。",
  "bev.chart_horror.t": "星图黑了一页",
  "bev.chart_horror.horror": "星图台的一页黑了。不是烧的，也不是潮的，是它自己合上了。那页上原本记着一个位面的坐标，现在只剩一块空白，边缘整齐得像被谁用指甲划掉。值班的录事把灯挪近，空白就往灯那边缩。",
  "bev.syshop_god.t": "神国的第一张税单",
  "bev.syshop_god.god": "系统工坊门口贴出第一张税单。纸上按人头算，一个人一年交多少光、多少魂，写得清清楚楚。排队的人没有怨言，他们只问能不能用旧名字登记。安塞尔姆把笔递给你，等你定税。",
  "bev.opt.press": "压下去",
  "bev.opt.letgo": "由它去",
  "bev.log.press": "【空间】你压下了「{v0}」。",
  "bev.log.letgo": "【空间】你放过了「{v0}」。",
  /* 图鉴 / 成就 */
  "ui.NAV.codex.nm": "▣ 图 鉴",
  "ui.NAV.codex.g": "卷宗", /* 图鉴页所属导航分组 */
  "codex.title": "图 鉴",
  "codex.sub": "看过的、建过的、招过的，都在这儿留一笔。",
  "codex.ach": "成 就",
  "codex.bld": "空间建筑",
  "codex.bev": "空间事故",
  "codex.gen": "魔将体系",
  "codex.genTrait": "魔将特质",
  "codex.hostTrait": "穿越者特质",
  "codex.fac": "万界棋局",
  "codex.unseen": "还没见过。",
  "codex.facNone": "尚未接触",
  "codex.facMet": "已接触",
  "codex.facLegacy": "已收编",
  "ach.first_build.t": "第一块格子",
  "ach.first_build.d": "在主神空间建起第一座建筑。",
  "ach.first_host.t": "第一位穿越者",
  "ach.first_host.d": "造出第一个穿越者。",
  "ach.first_breach.t": "第一道口子",
  "ach.first_breach.d": "让一个位面进入破防状态。",
  "ach.first_fac.t": "棋手入场",
  "ach.first_fac.d": "对任意势力做过一次动作。",
  "ach.fac_legacy.t": "收编者",
  "ach.fac_legacy.d": "吞并任意一个势力，把它的遗产并进来。",
  "ach.full_bld.t": "蓝图全通",
  "ach.full_bld.d": "十三座主神空间建筑全部建过。",
  "ach.full_bev.t": "事故全集",
  "ach.full_bev.d": "十三种空间事故全部见过。",
  "ach.quality5.t": "五星之魂",
  "ach.quality5.d": "造出一名品质 5 的穿越者。",
  "ach.ascend.t": "人向魔将",
  "ach.ascend.d": "让一名五星穿越者升格成魔将。",
  "ach.legion100.t": "百军之势",
  "ach.legion100.d": "军团数量达到 100。",
  "ach.concept1.t": "以身合道",
  "ach.concept1.d": "完成任意一个概念。",
  "ach.stage4.t": "洞天",
  "ach.stage4.d": "推进到第四阶段。",
  "sound.on": "音效：开",
  "sound.off": "音效：关",
  "sound.hint": "合成音效，没有素材文件；关掉后完全静音",
  "sound.test": "试 听",
  "sound.onLog": "【音效】已打开。",
  "sound.offLog": "【音效】已关闭。",
  /* 存档槽 / 备份 / 损坏自愈 */
  "save.slotTitle": "存档槽（三格独立，每次覆盖前自动留一版备份）",
  "save.slot": "第 {v0} 格",
  "save.slotEmpty": "空",
  "save.slotCorrupt": "这一格读不出来",
  "save.slotMeta": "第 {v0} 阶段 · 存于 {v1}",
  "save.slotBak": " · 有备份",
  "save.now": "立即存档",
  "save.restore": "从备份恢复",
  "save.restoreHint": "用上一版覆盖当前格并重载",
  "save.saved": "【存档】已保存。",
  "save.restored": "【存档】已从备份恢复。",
  "save.noBak": "【存档】这一格没有可用备份。",
  "save.recovered": "【存档】检测到存档损坏，已自动从备份恢复。",
  "save.broken": "【存档】浏览器拒绝写入（隐私模式或空间已满），本局进度可能无法保存。",
  /* 万界棋局：委托 / 挑拨 / 抢掠 / 遗产（新增玩法） */
  "fac.contract.none": "该势力暂时没有委托。",
  "fac.contract.pay": "委托：纳贡 {v0} 寿元，换 8 点态度。",
  "fac.contract.devour": "委托：吞下 {v1} 个位面（已 {v0}/{v1}），办成后态度 +8。",
  "fac.contract.legion": "委托：把军团扩到 {v1} 支（当前 {v0}），办成后态度 +8。",
  "fac.contract.deliver": "交 付",
  "fac.contract.done": "【势力】你替「{v0}」把事办成了，态度 +{v1}，还收到一份谢礼。",
  "fac.incite.btn": "挑 拨",
  "fac.incite.low": "「{v0}」还不信任你，不肯听你递的话。",
  "fac.incite.noTarget": "诸天已经没有别的势力可以挑拨了。",
  "fac.incite.log": "【势力】你把「{v0}」的密信递到「{v1}」桌上。两家开始互相提防。",
  "fac.war.log": "【势力】「{v0}」与「{v1}」的内斗收场：「{v1}」被打残，从棋局上摘了出去。",
  "fac.raid.log": "【势力】「{v0}」抢了你一笔：{v1} 寿元与几支军团。",
  "fac.legacy.tag": " · 已收编",
  "fac.legacy.log": "【势力】「{v0}」的遗产并入你的账：此后再无其名。",
  "fac.power.label": "实力 {v0}% · 越往后越难啃",
  /* 主神空间上手引导（三线分写，lineTXT 取 godguide.sN.<线>） */
  "godguide.title": "第一次开门",
  "godguide.step": "第 {v0} 步 / {v1}",
  "godguide.skip": "跳过引导",
  "godguide.s1.dark": "研究院里先得有一张图，猎场才搭得起来。去「探究」把「灵魂捕捞船」的蓝图啃出来。",
  "godguide.s1.horror": "别急着开口子。先去「探究」拿到捕捞船的图——你会需要一条能被记住的通道。",
  "godguide.s1.god": "神国的地基是一张图。先让研究院把「灵魂捕捞船」画出来。",
  "godguide.s2.dark": "先下一张网。灵魂在夹缝里漂着，不捞，就永远不算你的。",
  "godguide.s2.horror": "第一道口子要小。建起灵魂捕捞船，从此有东西开始往里流。",
  "godguide.s2.god": "先开口。灵魂捕捞船是第一道门，进来的东西都会先经过你。",
  "godguide.s3.dark": "碎魂没有用。建灵魂池存住它们，再建筛选工厂，挑出还能再穿一次的那些。",
  "godguide.s3.horror": "存住，再筛。池子会漏，筛选工厂负责把还记得自己名字的挑出来。",
  "godguide.s3.god": "先洗一遍。灵魂池接住，筛选工厂分拣——只有干净的魂配得上系统。",
  "godguide.s4.dark": "系统工坊立起来，就能造穿越者。给他一套系统，再把他丢进去。",
  "godguide.s4.horror": "工坊造的不是人，是容器。系统装进去，再送下去看。",
  "godguide.s4.god": "工坊给魂配一副躯壳与一套神术。人形只是使徒的外壳。",
  "godguide.s5.dark": "把人投进位面。他会替你啃薄那层壁。",
  "godguide.s5.horror": "把人投进去。别指望他回来，指望他看见的东西。",
  "godguide.s5.god": "把使徒送到位面。他会替你把那里引回正轨。",
  "godguide.s6.dark": "渗透够了就抽走他的系统，位面会自己塌。然后派军团去收账。",
  "godguide.s6.horror": "渗透够了就抽。他会变回一个人，而位面会留下一道不会合的口子。",
  "godguide.s6.god": "够了就收回神术。位面失去遮蔽，圣战便可进去。",
  "space.area": "空间面积",
  "space.areaVal": "{v0} / {v1} 格",
  "space.areaBtn": "拓展 {v0} 格",
  "space.areaCost": "{v0} 寿元",
  "space.areaNote": "空间不是天生的。把寿元烧成地，一格一格往外挤。",
  "space.stageBtn": "晋 升",
  "space.stageNeed": "需抵达第 {v0} 阶段",
  "space.stagePreview": "下一阶：{v0}",
  "space.stagePreviewGo": "现在晋升",
  "space.stagePreviewLater": "再等等",
  "space.stageDesc1": "几条船、一个池子、几张桌子。魂要你自己捞、自己筛、自己配系统。",
  "space.stageDesc2": "网、管、泡、机器。魂自己流进来，你只管决定谁值得再穿一次。",
  "space.stageDesc3": "空间自己长。你不再管魂，只管谁该被记住。",
  "space.buildTitle": "空间建筑",
  "space.buildNeed": "需先在研究院研究「{v0}」",
  "space.buildArea": "占地 {v0}",
  "space.buildUpkeep": "维护 {v0}/s",
  "space.buildCost": "{v0} 寿元",
  "space.buildUp": "建 造",
  "space.buildMax": "已 满",
  "space.buildLv": "{v0}/{v1}",
  "space.soulTitle": "灵魂",
  "space.soulPool": "灵魂池 {v0}/{v1}",
  "space.soulRate": "+{v0}/s",
  "space.soulLoss": "损耗 -{v0}/s",
  "space.qualStat": "合格灵魂 {v0}",
  "space.qualRate": "筛选 +{v0}/s",
  "space.craftBtn": "制造穿越者",
  "space.craftCost": "{v0} 寿元 · 1 合格灵魂",
  "space.craftNeed": "先建起系统工坊",
  "space.craftNoQual": "还没有合格的灵魂。",
  "space.hostTitle": "穿越者",
  "space.hostEmpty": "还没有人。捞魂、筛选、配系统，然后送出去。",
  "space.hostMeta": "魂等 {v0} · 意志 {v1} · 穿越 {v2}/{v3} · 品质 {v4}/5 · 依赖 {v5}%",
  "space.hostAge": "存活 {v0}/{v1} 天",
  "space.hostPlant": "投 放",
  "space.hostRecall": "撤 回",
  "space.hostCounsel": "心理疏导",
  "space.hostExtract": "抽走系统",
  "space.hostPress": "压制力 {v0}%",
  "space.hostBreached": "已破防",
  "space.invade": "派军团入侵",
  "space.invadeWeak": "压制力不足",
  "space.invadeNeedPower": "需战力 {v0}",
  "space.invadeNoPower": "军团不足",
  "space.invadePowerLog": "【军团】战力不够：需 {v0}，现有 {v1}。",
  "space.log.craft": "【主神空间】造出一名穿越者「{v0}」，魂等 {v1}，意志 {v2}。",
  "space.log.dead": "【主神空间】「{v0}」的穿越次数用尽，销毁。",
  "space.log.suicide": "【主神空间】「{v0}」意志崩了，自毁。",
  "space.log.breach": "【主神空间】「{v0}」在「{v2}」站稳了，位面压制力 {v1}%。",
  "space.log.invade": "【军团】破防位面「{v0}」被踏平，收得 {v1} {v2}。",
  "space.b.catch.nm": "灵魂捕捞船",
  "space.b.catch.d": "在诸天夹缝里下网。捞上来的多半是碎的。",
  "space.b.pool.nm": "灵魂池",
  "space.b.pool.d": "把捞上来的存住。存着也会漏。",
  "space.b.filter.nm": "灵魂筛选工厂",
  "space.b.filter.d": "从一池碎魂里挑出还能再穿一次的。",
  "space.b.syshop.nm": "系统工坊",
  "space.b.syshop.d": "给挑出来的魂配一套系统。手工点，一次一个。",
  "space.b.net.nm": "灵魂网工程",
  "space.b.net.d": "在诸天之间拉网，产量翻上去，维护费也翻。",
  "space.b.pipe.nm": "灵魂管道工程",
  "space.b.pipe.d": "把网里的魂送回来，管道越粗送得越快。",
  "space.b.bubble.nm": "灵魂泡工厂",
  "space.b.bubble.d": "一根棍子戳出泡，装得多，也漏得快。",
  "space.b.robot.nm": "筛选机器人厂",
  "space.b.robot.d": "一堆笨机器，靠数量筛魂，会漏，也会坏。",
  "space.b.sysfactory.nm": "系统制造工厂",
  "space.b.sysfactory.d": "系统自己造，你从工匠变成监工。",
  "space.b.chart.nm": "星图台",
  "space.b.chart.d": "把吃过的位面画成图。图越密，坐标自己涨得越快。",
  "coords.title": "位面坐标",
  "coords.rate": "+{v0}/s",
  "coords.known": "已探明 {v0}/{v1}",
  "coords.reveal": "解析 · {v0}",
  "coords.filter": "筛高价值 · {v0}",
  "coords.note": "坐标是从位面残骸里量出来的位置。解析一处，才知道那里有什么。",
  "coords.full": "已探明的位面太多了，先处理掉几个。",
  "coords.nores": "坐标不够（需 {v0}）。",
  "coords.log": "【诸天】解析出一处坐标：「{v0}」。",
  "coords.logHigh": "【诸天】从一堆坐标里筛出一处肥的：「{v0}」，价值约 {v1}。",
  "space.b.throne.nm": "主神座",
  "space.b.throne.d": "坐在上面，所有产出抬一档。",
  "space.b.reinc.nm": "轮回台",
  "space.b.reinc.d": "让走到头的穿越者再穿一次。",
  "space.b.karma.nm": "因果库",
  "space.b.karma.d": "记账，替穿越者挡掉一部分磨损。",
  "space.stageWillPay": "条件够了，可以晋升。",
  "space.log.area": "【主神空间】空间又拓了一格，共 {v0} 格。",
  "space.log.build": "【主神空间】{v0} 建成，等级 {v1}。",
  "space.log.noArea": "空间面积不够，先去拓展。",
  "space.log.noJump": "「{v0}」的穿越次数用尽了。",
  "space.log.oldBody": "「{v0}」这具身体到头了。",
  "space.log.stage": "【主神空间】晋为「{v0}」。",
  "space.log.counsel": "【主神空间】给「{v0}」做了疏导，意志回到 {v1}。",
  "space.log.extractEarly": "他还站不稳。现在抽系统，两边都会落空。",
  "space.log.extractOk": "【主神空间】抽走「{v0}」的系统，他在「{v2}」当场变回凡人，位面压制力 {v1}%。",
  "space.log.extractFail": "【主神空间】「{v0}」自己钻研得太深，抽走系统后脱离了掌控，位面「{v1}」没能破防。",
  "space.buildBrown": "维护费交不上，产线停着。",
  "space.buildGo": "去研究院",
  "space.areaFree": "空闲",
  "space.rateLabel": "产出",
  "space.filterLabel": "筛选",
  "space.areaNext": "下一格",
  "space.hostProg": "渗透 {v0}% · 约 {v1}",
  "space.hostJump": "穿越 {v0}/{v1}",
  "space.hostDep": "依赖 {v0}%",
  "gear.slot.weapon": "兵",
  "gear.slot.armor": "甲",
  "gear.slot.token": "符",
  "gear.equip": "装 备",
  "gear.note": "这是穿越者随身的三件，和魔将的装备库不通用。",
  "gear.pickTitle": "「{v0}」的装备",
  "gear.pick": "给「{v0}」装一件{v1}",
  "gear.none": "包里没有能装的东西。",
  "gear.statLife": "存活 +{v0}%",
  "gear.unequip": "卸 下",
  "gear.empty": "空",
  "gear.tier.1": "凡品",
  "gear.tier.2": "良品",
  "gear.tier.3": "珍品",
  "gear.tier.4": "秘宝",
  "gear.tier.5": "遗物",
  "gear.logDrop": "【主神空间】从「{v0}」的残骸里捡到「{v1}」。",
  "gear.logEquip": "【主神空间】「{v0}」装上「{v1}」。",
  "gear.logRecover": "【主神空间】从「{v0}」身上收回 {v1} 件装备。",
  "gear.logUnequip": "【主神空间】「{v0}」卸下「{v1}」。",
  "train.btn": "养 成",
  "train.title": "「{v0}」的养成",
  "train.quality": "品质 {v0}/5",
  "train.traits": "特质：{v0}",
  "train.none": "无",
  "train.cost": "培养 · {v0} 寿元",
  "train.max": "品质已满",
  "train.planted": "在位面里，先撤回再养。",
  "train.engrave": "刻 录 · {v0} 寿元",
  "train.engraved": "已刻录",
  "train.engraveNote": "刻录后，下一个造出来的穿越者会继承这一身的品质与一个特质。",
  "train.logUp": "【主神空间】「{v0}」的品质升到 {v1}。",
  "train.logTrait": "【主神空间】「{v0}」在培养中显出一个新特质：{v1}。",
  "train.logEngrave": "【主神空间】把「{v0}」这一身刻进了魂里。",
  "ascend.btn": "升 格",
  "ascend.title": "升格为魔将",
  "ascend.desc": "「{v0}」在系统里已经走到头。抽掉系统，他剩下的是自己练出来的东西——这一身会带进魔将里。",
  "ascend.cost": "花费 {v0} {v1}",
  "ascend.grade": "档位 {v0}",
  "ascend.confirm": "确认升格",
  "ascend.short": "抽掉系统，换一身魔将的骨头。",
  "ascend.need5": "只有 5 星的人才有资格升格。",
  "ascend.done": "【主神空间】「{v0}」褪去系统，登上魔将之位（{v1} · {v2}）。",
  "train.logInherit": "【主神空间】新造的「{v0}」承自「{v1}」，品质 {v2}。",
  "trait.iron.nm": "意志如铁",
  "trait.iron.d": "每次穿越少掉一半意志。",
  "trait.self.nm": "自己钻研",
  "trait.self.d": "渗透快两成；但抽系统时更容易脱手。",
  "trait.fast.nm": "速成",
  "trait.fast.d": "渗透快三成。",
  "trait.long.nm": "长寿",
  "trait.long.d": "这具身体多撑四成日子。",
  "trait.cold.nm": "冷眼",
  "trait.cold.d": "破防时压制力更足。",
  "trait.loyal.nm": "死忠",
  "trait.loyal.d": "依赖更重，回收时更难失控。",
  "trait.frail.nm": "魂裂",
  "trait.frail.d": "意志撑不住，每次穿越掉得更多。",
  "bp.title": "系统库",
  "bp.done": "已录入",
  "bp.craft": "录 入",
  "bp.need": "需先录 {v0}",
  "bp.needShop": "先建起系统工坊，才能往魂里录系统。",
  "space.bpTitle": "空间蓝图",
  "space.bpLog": "【研究院】「{v0}」的空间蓝图归档，主神空间可以动工了。",
  "space.bpDone": "已归档",
  "space.bpBtn": "研 究",
  "space.bpNeed": "需空间第 {v0} 阶",
  "space.bpNote": "研究出来的蓝图才会出现在主神空间里。",
  "tickconcepts.tickConcepts": "【概念墙】你认识了「{v0}」——它一直在那里, 等一个够格的饿鬼。(可在「合道」页追寻)", /* 原主程序 L3571 */
  "startseclusion.startSeclusion": "尚未认识「{v0}」——先按它的认识方式去了解它。", /* 原主程序 L3577 */
  "startseclusion.startSeclusion_v2": "「{v0}」已在你身上。", /* 原主程序 L3578 */
  "startseclusion.startSeclusion_v3": "你正在闭关「{v0}」。", /* 原主程序 L3579 */
  "startseclusion.startSeclusion_v4": "闭关追寻「{v0}」需 {v1} {v2})。", /* 原主程序 L3582 */
  "startseclusion.startSeclusion_v5": "【闭关】你开始以身合道——追寻「{v0}」的概念本源(需 {v1})。闭关期间若遭重大危机, 将功亏一篑。", /* 原主程序 L3584 */
  "seclusionviadao.seclusionViaDao": "尚未认识「{v0}」。", /* 原主程序 L3592 */
  "seclusionviadao.seclusionViaDao_v2": "【吞道】你一口吞下了「{v0}」毕生修成的「{v1}」之道——他的道成了你的梯子(闭关时间-80%)。\n\n「{v2}」道基崩碎, 陨落于深渊。全军默哀——忠诚-20。", /* 原主程序 L3597 */
  "tickseclusion.tickSeclusion": "【合道】「{v0}」之权柄归于你身——{v1}。你现在是它, 它也是你。", /* 原主程序 L3614 */
  "godcatchsoul.godCatchSoul": "寿元不足以捞灵魂(需 {v0})。", /* 原主程序 L3685 */
  "godpicksoul.godPickSoul": "寿元不足(需 {v0})。", /* 原主程序 L3715 */
  "godpicksoul.godPickSoul_v2": "「{v0}」入轮回镜——装配{v1}。六维: {v2}.", /* 原主程序 L3720 */
  "craftblueprint.craftBlueprint": "寿元不足(需 {v0})。", /* 原主程序 L3731 */
  "craftblueprint.craftBlueprint_v2": "【系统工坊】「{v0}」蓝图完成——{v1}(下一批灵魂可装配)", /* 原主程序 L3733 */
  "godplanthost.godPlantHost": "「{v0}」已经走过这个世界了——换一个没去过的。", /* 原主程序 L3740 */
  "godplanthost.godPlantHost_v2": "宿主「{v0}」携{v1}降临「{v2}」。世界日志开始滚动……", /* 原主程序 L3745 */
  "godrecall.godRecall": "你把「{v0}」从这一世里抽了回来——他还没登顶, 修为白费, 但位面保住了。", /* 原主程序 L3753 */
  "godtick.godTick": "「{v0}」所在世界被军团抢先吃掉——他跳出来骂骂咧咧, 准备下一世。", /* 原主程序 L3777 */
  "lines.25.godTick.25": "「{v0}」({v1})完成首杀——{v2}弹窗: 【新手大礼包】。", /* 原主程序 L3784 */
  "lines.90.godTick.90": "「{v0}」登临一界之巅——{v1}提示: 检测到本位面竞争力第一, 可领取\"冠军奖励\"。", /* 原主程序 L3786 */
  "godtick.godTick_v2": "【批量任务】{v0}名宿主同步入侵「{v1}」——位面意志表示应付不过来。", /* 原主程序 L3799 */
  "godhosttop.godHostTop": "宿主「{v0}」完成第{v1}世!「{v2}」被啃穿(+{v3} {v4}), 猎场腾出一格。冠军奖励: {v5}+1, 忠诚+6。", /* 原主程序 L3819 */
  "godhosttop.godHostTop_v2": "第{v0}世: {v1} ✓", /* 原主程序 L3820 */
  "godupgrade.godUpgrade": "扩建主神空间需 {v0} 寿元。", /* 原主程序 L3835 */
  "godupgrade.godUpgrade_v2": "终阶扩建需 {v0} 寿元。", /* 原主程序 L3841 */
  "promotefromhost.promoteFromHost": "【拔擢】宿主「{v0}」被拉出轮回镜, 授魔将之位——{v1}·{v2}。他还没搞清\"系统\"和\"主人\"的区别, 但忠诚是真的。", /* 原主程序 L3857 */
  "godselection.godSelection": "【选拔赛】{v0}名宿主同轮比试——头名「{v1}」(六维总和 {v2})、次名「{v3}」、季名「{v4}」可入拔擢名单。", /* 原主程序 L3865 */
  "factionact.factionAct": "「{v0}」已被吞噬——死人不需要外交。", /* 原主程序 L3898 */
  "factionact.factionAct_v2": "「{v0}」态度不足(需≥20)——先纳贡或互通有无。", /* 原主程序 L3905 */
  "factionact.factionAct_v3": "【神魔互市】用一批资源换来一个新鲜坐标。神魔们的黑话:\"这单稳了。\"", /* 原主程序 L3915 */
  "factionact.factionAct_v4": "【万界棋局】向「{v0}」示威(军团战力 {v1})——态度-20。他们的敌人们则暗暗叫好。", /* 原主程序 L3940 */
  "factionact.factionAct_v5": "【开战】魔军 vs 「{v0}」——我方 {v1} VS 敌方 {v2}", /* 原主程序 L3944 */
  "factionact.factionAct_v6": "「{v0}」被整体吞噬(+{v1} {v2})。{v3}的最后一句:\"你会后悔的——不是现在, 是所有以后。\"", /* 原主程序 L3958 */
  "factionact.factionAct_v7": "开战失利(-{v0}, 军团-3)。「{v1}」的态度跌至{v2}——他们的复仇清单排上了你的名字。", /* 原主程序 L3964 */
  "buildcabinet.buildCabinet": "设立内阁需 {v0} 寿元。", /* 原主程序 L3983 */
  "setchief.setChief": "【内阁】「{v0}」就任首辅——垂拱而治开启。他的决策风格: {v1}({v2})。", /* 原主程序 L3992 */
  "cabinettick.cabinetTick.title": "{v0}(委托)", /* 原主程序 L4019 */
  "cabinettick.cabinetTick.choice": "由首辅「{v0}」代决", /* 原主程序 L4019 */
  "upgradesub.upgradeSub": "「{v0}」已到顶。", /* 原主程序 L4048 */
  "upgradesub.upgradeSub_v2": "寿元不足(需 {v0})。", /* 原主程序 L4050 */
  "upgradesub.upgradeSub_v3": "【潜意识】「{v0}」→ {v1} 级。", /* 原主程序 L4052 */
  "upgradesub.upgradeSub_v4": "<b>潜意识</b> 「{v0}」升至 {v1} 级", /* 原主程序 L4053 */
  "chainsystem.start": "【卷宗开启】{v0}", /* 原主程序 L4524 */
  "saga.start": "【{v0}】第 1 章「{v1}」——{v2}", /* 原主程序 L4824 */
  "saga.tick": "【{v0}】「{v1}」已达成——去「卷宗」推进。", /* 原主程序 L4853 */
  "saga.tick_v2": "<b>主线达成</b> {v0} ·「{v1}」<br><span class=\"tv\">去「卷宗」点「推进」领取奖励</span>", /* 原主程序 L4854 */
  "saga.assign": "你命「{v0}」前往处理「{v1}」。", /* 原主程序 L4863 */
  "saga.advance": "<b>{v0}</b> 「{v1}」推进{v2}", /* 原主程序 L4879 */
  "saga.advance_v2": "【{v0}】这一卷走完了。", /* 原主程序 L4885 */
  "html.tianji": "<div class=\"minigame\"><div class=\"mg-title\">天 机 推 演</div><div class=\"mg-hint\">翻开两张相同符文即为配对。限时 {v0} 秒。胜: 围猎成功率+25%</div><div class=\"mg-bar\"><div class=\"fill\" id=\"mgbar\" style=\"width:100%\"></div></div><div class=\"mg-grid\" id=\"mggrid\">{v1}</div><div class=\"mg-hint\"><button class=\"btn\" data-act=\"mgSkip\">不推演, 直接上</button></div></div>", /* 原主程序 L5195 */
  "html.chanshi": "<div class=\"minigame\"><div class=\"mg-title\">魔 须 缠 丝</div><div class=\"mg-hint\">移动魔须躲避光柱, 坚持 {v0} 秒。胜: 收获+30%<br>(←/→或A/D键, 或移动鼠标)</div><div class=\"mg-bar\"><div class=\"fill\" id=\"mgbar2\" style=\"width:100%\"></div></div><div id=\"mgarena\" style=\"position:relative;height:120px;background:#0c0a14;border:1px solid var(--line2);border-radius:6px;overflow:hidden;margin-bottom:10px;cursor:none\"><div id=\"mgbeam\" style=\"position:absolute;top:0;bottom:0;width:26px;background:linear-gradient(180deg,rgba(224,86,107,.9),rgba(224,86,107,.3));left:40%\"></div><div id=\"mgdot\" style=\"position:absolute;top:52px;left:50%;width:14px;height:14px;border-radius:50%;background:var(--purple);box-shadow:0 0 10px var(--purple);transform:translateX(-50%)\"></div></div><div class=\"mg-hint\"><button class=\"btn\" data-act=\"mgSkip\">不缠了, 直接收</button></div></div>", /* 原主程序 L5232 */
  "ending.ending": "【终局】{v0}", /* 原主程序 L5835 */
  "resolvegate.resolveGate": "【叩门】我方之势 {v0} VS 门后之影 {v1}", /* 原主程序 L5865 */
  "fn": "<b>{v0}不足</b><br>「{v1}」需 {v2}, 还差 {v3}", /* 原主程序 L5927 */
  "fn_v2": "<b>{v0}不足</b><br>「{v1}」连一座都买不起", /* 原主程序 L5939 */
  "fn_v3": "<div class=\"m-title\">导出存档</div><div class=\"m-text\">复制下面这段, 存到别处。换机器或清缓存后, 用「导入」贴回来。</div><textarea id=\"saveBox\" style=\"width:100%;height:180px;background:#0c0e16;color:#e8e2d6;border:1px solid #2e3248;border-radius:6px;padding:10px;font:11px Consolas,monospace;word-break:break-all\"></textarea><div class=\"choices\" style=\"margin-top:10px\"><button class=\"choice\" data-act=\"copySave\"><b>全选并复制</b></button><button class=\"choice\" data-act=\"closeModal\"><b>关闭</b></button></div>", /* 原主程序 L6061 */
  "fn_v4": "<div class=\"m-title\">导入存档</div><div class=\"m-text\">把之前导出的存档码贴进来, 会覆盖当前进度。</div><textarea id=\"importBox\" style=\"width:100%;height:180px;background:#0c0e16;color:#e8e2d6;border:1px solid #2e3248;border-radius:6px;padding:10px;font:11px Consolas,monospace;word-break:break-all\"></textarea><div class=\"choices\" style=\"margin-top:10px\"><button class=\"choice\" data-act=\"doImport\"><b>导入并重载</b></button><button class=\"choice\" data-act=\"closeModal\"><b>取消</b></button></div>", /* 原主程序 L6071 */
  "fn_v5": "<div class=\"m-title\">怎么活</div><div class=\"m-text\">你是夹缝里的一团饿。\n\n点「深渊之口」，从虚无里咬下一口。咬得够多，才有力气想事、长身体。\n\n「探究」里想透一件事，本源才会长出对应的东西。想事情要烧{v0}，也要时间——可以先排着队。\n\n身体长出来以后，它自己会替你吃。你关掉游戏，它也不会停。\n\n「天道纪事」记着你身上发生的一切。右边那扇小门可以随时打开。\n\n第一幕不长：长完身体，你就会站到夹缝边上。</div><div class=\"choices\"><button class=\"choice\" data-act=\"closeModal\"><b>知道了</b></button></div>", /* 原主程序 L6083 */
  "fn_v6": "<div class=\"m-title\">玩法指引 · 永生之匣</div><div class=\"m-text\">【永生之道】你是吞噬诸天的黑暗意志——你要的不是征服, 是**永生**。点击「深渊之口」吞噬, 四境买产业, 军团自动啃猎物, 参悟大道。突破需要「吞噬数 + 产业数 + 一座高层建筑」三样都够。\n\n【粮道】四境是一条供给链: 千界建筑吃寿元、法则建筑吃道基、混沌建筑吃道恒(下层的产出)。供给不足时, 上层会按比例减产——所以每一层都得继续盖。突破不折叠旧境, 旧境会一直养着上层。\n\n【聚窝】每买满 10 座同类产业, 咀嚼之力×2(顶栏有进度)。这是产业指数增长的引擎。\n\n【围猎】小型位面可以一口闷掉(10秒冷却)。**中大型位面必须围猎**: 开启后去「围猎」页, 像主线一样一章一章自己推进——选完选项点「推进」。围猎期间军团不抢食, 每推一章累积「压制值」, 提高成功率与最终收益。链只吃一次, 用尽后复用旧术(抗性+25%); 拖太久会有突发变故。\n\n【贫富与宝藏】猎物分规模(小/中/大)与贫富——贫瘠位面价值低, 但可能藏着**前人囤积**: 触发「无主之藏」, 还有守藏史的老东西跟你要不要讲规矩。\n\n【系统】参悟「轮回镜胚」后主神空间自动开启: 抽穿越者宿主(凡品/灵品/天命)投放到位面——他们自动修炼, 登顶后把这块位面啃穿、直接带回本源并腾出猎场槽位(同一块位面不会被重玩)。他们不知道系统是什么。\n\n【危机】小危机扣资源; 中危机有失败分支; **终极危机**(起源线终点, 如养殖场收网)可苟活或硬拼——苟活有重挑上限, 重挑过头会被强制出栏。\n\n【起源】开局选择决定你的过去与主线: 不甘赴死者/笼中之豕/门之弃子——三条线, 三种真相。\n\n【立法】大道页的 18 条道各可立三重: 感悟够了再付资源。法条越多, 叩门时越硬。\n\n【魔王军】人物池每次三位候选; 招进来后可装备(兵刃/护体/道宝)、按 2/5/8 阶解心结。心结走到第三次时, 忠诚决定他誓死还是离心。\n\n【编队】三队各三人, 同系三人 +20% 产出, 三系各一人 +10% 围猎。被动生效, 不用盯。\n\n【潜意识】内政页可升级三条自动化支线: 采购(自动买产业)、猎食(自动吞噬/围猎)、理政(自动处理事件与排研究)。它不替你做立法、合道、叩门这些不可逆的决定。\n\n【章节】卷宗页是主线: 每章一个目标(吞噬/产业/围猎/派魔将), 进度满后点「推进」拿奖励、看剧情。魔将章节需要你指派一位执行者。\n\n【围猎卷宗】围猎不再是弹窗轰炸: 去「围猎」页一章一章自己推进, 军团只攒压制值(卡上橙色条)。拖久了会触发突发剧情(可稍后处理)。每个文明都有自己的专属链: 修仙·登仙台 / 科技·天网觉醒与摇篮协议 / 魔法·贤者塔 / 机械·神格零一 / 神道·香火之国 / 武道·万武大会 / 洪荒·紫气东来 / 部落·祖灵图腾 / 虚空·虚空洄游 / 无名·无人之城。军团默认不碰大位面(去「军团」页改食谱), 大位面留给你自己围猎。\n\n【天道纪事】右侧栏最新消息在最上, 顶部可按战报/突破/事件/收成/系统筛选; 同类消息 5 秒内合并为 ×N。关键操作会在右下角浮出提示, 事件结果也会记进「卷宗·最近结果」。\n\n【操作】空格键吞噬; 选择框按 Esc 或点遮罩即可退出(事件弹窗除外, 必须做出选择)。\n\n【离线】牧场与管道继续产出(2小时内100%, 8小时内60%, 上限24小时), 闭关与研究也会推进。\n\n【效率】空格键也能吞噬; 顶部「导出/导入」可备份存档(浏览器清缓存会丢档)。</div><div class=\"choices\"><button class=\"choice\" data-act=\"tutStart\"><b>重看新手教学</b><span>七步，随时可跳过</span></button><button class=\"choice\" data-act=\"closeModal\"><b>明白了</b></button></div>", /* 原主程序 L6094 */
  "fn_v7": "【批量任务】{v0}名宿主已就位, 轮流扑向猎场猎物。", /* 原主程序 L6153 */
  "fn_v8": "你离开的 {v0}，身躯没有停。", /* 原主程序 L6204 */
  "fn_v9": "<br>长成 {v0} 处", /* 原主程序 L6206 */
  "fn_v10": "<br>想透 {v0} 件事", /* 原主程序 L6206 */
  "fn_v11": "(程序异常: {v0})", /* 原主程序 L6248 */
  "ui.reportErr": "界面异常({v0}): {v1}  —— 点此关闭, 并截图反馈", /* 原主程序 L6452 */
  "ui.fast": "起源 · {v0}", /* 原主程序 L6478 */
  "ui.renderHome": "一息 +{v0}", /* 原主程序 L6584 */
  "ui.renderHomeV2": "<div class=\"act1-banner\" data-act=\"actEndOpen\"><b>第一幕 · 夹缝之外</b><span>你站在夹缝边上。诸天在对面，隔着一层很薄的壁。</span><em>按住深渊之口，可以一直吃。长身体这件事，还没有到头。</em></div>", /* 原主程序 L6611 */
  "ui.homeDeckState": "在等 {v0}", /* 原主程序 L6647 */
  "ui.homeDeckState_v2": "在想 {v0}", /* 原主程序 L6648 */
  "ui.homeDeckState_v3": "{v0} · 身躯", /* 原主程序 L6651 */
  "h.renderBody": "<div class=\"bp-wrap bp-{v0}\"><div class=\"bp-h\"><span class=\"bp-rune\" aria-hidden=\"true\">{v1}</span>身 躯 <small>已想明白：{v2} / {v3} 处</small><span class=\"bp-total\">一息 +{v4}</span></div>", /* 原主程序 L6678 */
  "ui.renderBody": "<div class=\"bp-row\" id=\"bpRow_{v0}\"><span class=\"bp-ico\" aria-hidden=\"true\">{v1}</span><div class=\"bp-main\"><div class=\"bp-n\">{v2} <span>×{v3}</span></div><div class=\"bp-d\">{v4}</div></div><div class=\"bp-r\" id=\"bpRate_{v5}\">每座 +{v6}</div><button id=\"bpBtn_{v7}\" class=\"btn{v8}\" data-act=\"buildPart\" data-id=\"{v9}\">长出来 {v10}</button></div>", /* 原主程序 L6686 */
  "ui.renderBody_v2": "<div class=\"bp-q bp-queue\"><span>正在长</span>{v0}</div>", /* 原主程序 L6695 */
  "ui.homeLiveHtml.label.homeLiveHtml.label": "在长：{v0}", /* 原主程序 L6753 */
  "queuehtml.renderExplore": "<div class=\"exp-queue\"><span class=\"eq-l\">后面排着</span>{v0}</div>", /* 原主程序 L6776 */
  "h.renderExplore": "<div class=\"exp-layout\"><div class=\"exp-main\"><div class=\"panel exp-top\"><div class=\"exp-h\"><span class=\"exp-seal\" aria-hidden=\"true\">◇</span><div class=\"exp-h-main\"><h3>{v0} <small>{v1}</small></h3><div class=\"tip\">{v2}</div></div><div class=\"exp-h-stat\"><b>{v3}</b><span>想 透</span></div></div>{v4}{v5}</div>", /* 原主程序 L6778 */
  "ui.bindHome": "一口 ≈ {v0} {v1}", /* 原主程序 L6917 */
  "ui.bindHome_v2": "本境已吞 {v0} · 军团 {v1} 支", /* 原主程序 L6918 */
  "ui.bindHome_v3": "聚窝×{v0}", /* 原主程序 L6934 */
  "ui.bindHome_v4": "再买{v0}座×2", /* 原主程序 L6936 */
  "ui.bindHome_v5": "{v0} · 归流 · 产 {v1}/{v2}每秒", /* 原主程序 L6940 */
  "ui.bindHome_v6": "{v0} · 当前 · 产业 {v1}/{v2}", /* 原主程序 L6942 */
  "ui.bindHome_v7": "需求 {v0} {v1}/s · 供给 {v2}/s", /* 原主程序 L6946 */
  "ui.renderStack": "产 {v0}/{v1}每秒", /* 原主程序 L6957 */
  "ui.renderStack_v2": "当前 · 产业 {v0}/{v1}", /* 原主程序 L6958 */
  "ui.renderSupply": "<div class=\"ranchrow\" style=\"flex-direction:column;align-items:stretch;gap:4px\"><div style=\"display:flex;align-items:center;gap:8px\"><span class=\"nm\" style=\"min-width:112px\">{v0} → {v1}</span><div class=\"bar thin\" style=\"flex:1\"><div class=\"fill\" id=\"supBar_{v2}\" style=\"width:{v3}%;background:linear-gradient(90deg,#2b6a48,var(--green))\"></div></div><span class=\"tip\" id=\"supTxt_{v4}\" style=\"width:46px;text-align:right\">{v5}%</span></div><div class=\"tip\" id=\"supSub_{v6}\" style=\"font-size:11px\">需求 {v7} {v8}/s · 供给 {v9}/s</div></div>", /* 原主程序 L6971 */
  "ui.renderMaw": "<div id=\"maw\"><button id=\"mawBtn\" data-act=\"maw\"><span class=\"ring\"></span><span class=\"inner\"><span class=\"txt\">深 渊<br>之 口</span></span></button><div id=\"mawYield\">一口 ≈ {v0} {v1}</div><div id=\"mawCount\">本境已吞 {v2} · 军团 {v3} 支</div><div class=\"tip\" style=\"font-size:10px;color:var(--dim2)\">点击 · 或按空格</div></div>", /* 原主程序 L6981 */
  "ui.renderBigNum": "<div style=\"max-width:440px;margin:0 auto 8px\"><div style=\"display:flex;align-items:center;gap:8px\"><span class=\"tip\" style=\"width:64px\">吞噬</span><div class=\"bar thin\"><div class=\"fill\" id=\"devBar\" style=\"width:{v0}%;background:linear-gradient(90deg,#2b6a48,var(--green))\"></div></div><span class=\"tip\" id=\"devTxt\">{v1}%</span></div><div style=\"display:flex;align-items:center;gap:8px;margin-top:4px\"><span class=\"tip\" style=\"width:64px\">产业</span><div class=\"bar thin\"><div class=\"fill\" id=\"fndBar\" style=\"width:{v2}%\"></div></div><span class=\"tip\" id=\"fndTxt\">{v3}/{v4}</span></div><div class=\"tip\" id=\"tierTxt\" style=\"text-align:center;margin-top:4px;font-size:11px\">{v5}</div></div>", /* 原主程序 L6995 */
  "ui.renderBreakBtn": "<div class=\"panel\" style=\"border-color:var(--gold);text-align:center;background:linear-gradient(180deg,#1c1810,#12141f)\"><h3 style=\"color:var(--gold)\">彼岸之门已显形</h3><button class=\"btn gold big\" data-act=\"gateAgain\" style=\"letter-spacing:6px\">叩 门</button><div class=\"tip\" style=\"margin-top:8px\">我方之势 {v0} · 门后之影 {v1} (势比 {v2}%)<br>道痕 {v3} · 法条 {v4} 重 · 已吞道恒 {v5}<br>门不会跑。继续吞、继续立法, 门后的影子会更轻。</div></div>", /* 原主程序 L7004 */
  "ui.renderBreakBtn_v2": "<div class=\"panel\" style=\"border-color:var(--gold);text-align:center;background:linear-gradient(180deg,#1c1810,#12141f)\"><h3 style=\"color:var(--gold)\">突破之势已成</h3><button class=\"btn gold big\" data-act=\"doBreak\" style=\"letter-spacing:6px\">发 动 「 {v0} 」</button><div class=\"tip\" style=\"margin-top:8px\">{v1}不再折叠——它会作为粮道继续供养上层 · 道痕永久增益</div></div>", /* 原主程序 L7011 */
  "ui.renderMarket": "<div class=\"brow\" data-act=\"buyB\" data-id=\"{v0}\"><div class=\"nm\"><b>{v1}</b><span class=\"own\" id=\"own_{v2}\">×{v3}</span><span class=\"mult\" id=\"mult_{v4}\"{v5}>聚窝×{v6}</span><span class=\"d\">{v7}</span></div><div class=\"each\"><span id=\"rate_{v8}\">+{v9}/s</span><br><span class=\"tip\" id=\"dn_{v10}\" style=\"font-size:10px{v11}\">再买{v12}座×2</span></div><div style=\"text-align:right\"><button id=\"btn1_{v13}\" class=\"btn{v14}\" data-act=\"buyB\" data-id=\"{v15}\"><span id=\"c1_{v16}\">{v17}</span></button><button id=\"btn10_{v18}\" class=\"btn{v19}\" data-act=\"buyB10\" data-id=\"{v20}\" style=\"margin-left:5px;font-size:11px\"><span id=\"c10_{v21}\">×10 {v22}</span></button></div></div>", /* 原主程序 L7032 */
  "h.renderPlanes": "<div class=\"panel\"><h3>{v0} · 猎场 <small>小位面快吞 · 中大型走围猎链 · 围猎由你亲自推进</small></h3><div class=\"tip\" id=\"planeHead\">{v1}</div></div>", /* 原主程序 L7050 */
  "ui.renderPlanes": "<span class=\"hunttag\" style=\"color:var(--green)\">宿主 {v0}%</span>", /* 原主程序 L7067 */
  "ui.renderPlanes_v2": "<button class=\"btn cyan\" data-act=\"tab\" data-id=\"hunts\">推进围猎 {v0}/{v1}</button>", /* 原主程序 L7069 */
  "ui.renderPlanes_v3": "<button class=\"btn cyan\" data-act=\"absorb\" data-id=\"{v0}\">开启围猎</button>", /* 原主程序 L7071 */
  "ui.renderPlanes_v4": "冷却{v0}s", /* 原主程序 L7072 */
  "ui.planeHeadText": "军团啃穿 {v0}%/s(基准) · 战力 {v1} · 食谱: {v2} · 围猎中的目标不抢食{v3}", /* 原主程序 L7089 */
  "ui.dietEtaText": "约 {v0}", /* 原主程序 L7096 */
  "ui.patchPlanes": "待你推进第 {v0} 章", /* 原主程序 L7127 */
  "ui.patchPlanes_v2": "啃食中 · 还需 {v0}", /* 原主程序 L7131 */
  "ui.patchPlanes_v3": "排队第{v0}位 · {v1}后轮到", /* 原主程序 L7131 */
  "txt.patchPlanes": "宿主 {v0}%", /* 原主程序 L7136 */
  "txt.patchPlanes_v2": "冷却{v0}s", /* 原主程序 L7140 */
  "ui.renderHunts": "推进 · 第 {v0} 章「{v1}」", /* 原主程序 L7186 */
  "ui.renderHunts_v2": "<div class=\"tip\" style=\"color:var(--orange)\" id=\"huntCd_{v0}\">这一手失算了。重整旗鼓还需 {v1} 秒。</div>", /* 原主程序 L7188 */
  "ui.renderHunts_v3": "<button class=\"btn gold\" style=\"flex:1\" data-act=\"huntFinish\" data-id=\"{v0}\">收 割 · 结束围猎</button>", /* 原主程序 L7202 */
  "ui.renderHunts_v4": "<button class=\"btn\" data-act=\"huntAbort\" data-id=\"{v0}\" style=\"font-size:11px\" title=\"撤围：中止这条围猎链，该位面抗性 +15%\">撤围</button>", /* 原主程序 L7204 */
  "ui.renderHunts_v5": "<div class=\"panel\"><h3>已用猎术 <small>{v0} 次 · 套路会被猎物记住</small></h3><div class=\"tip\">{v1}</div><div class=\"tip\" style=\"font-size:11px;color:var(--dim2)\">同一条链只吃一次; 套路用尽后只能复用旧术(抗性+25%)。</div></div>", /* 原主程序 L7222 */
  "ui.syncMarketRow": "聚窝×{v0}", /* 原主程序 L7238 */
  "ui.syncMarketRow_v2": "再买{v0}座×2", /* 原主程序 L7241 */
  "ui.patchHunts": "这一手失算了。重整旗鼓还需 {v0} 秒。", /* 原主程序 L7253 */
  "ui.renderGenerals": "<span class=\"badge b-small\">装备{v0}</span>", /* 原主程序 L7288 */
  "ui.renderGenerals_v2": "{v0}需{v1}经验", /* 原主程序 L7291 */
  "h.renderPool": "刷新候选({v0} 寿元)", /* 原主程序 L7306 */
  "ui.renderPool": "<div class=\"panel\" style=\"border-color:{v0}\"><h3 style=\"color:{v1}\">{v2} <small>{v3} · {v4}</small></h3><div class=\"tip\">{v5}</div><div class=\"tip\">性格: {v6}({v7})</div><button class=\"btn primary\" data-act=\"recruit\" data-id=\"{v8}\"{v9} style=\"margin-top:6px\">召入({v10} 寿元)</button></div>", /* 原主程序 L7310 */
  "ui.renderTeams": "<div class=\"panel\" style=\"border-left:3px solid var(--cyan)\"><h3>第{v0}队 <small>{v1}/3</small></h3>", /* 原主程序 L7325 */
  "ui.renderTeams_v2": "<span class=\"chip\" data-act=\"teamPick\" data-id=\"{v0}\">空位 +</span>", /* 原主程序 L7329 */
  "questhtml.genDetail": "<button class=\"btn gold\" data-act=\"genQuest\" data-id=\"{v0}\">倾听心结（第{v1}/3 章）</button>", /* 原主程序 L7353 */
  "questhtml.genDetail_v2": "<span class=\"tip\">第{v0}/3 章 · 到 2/5/8 阶时会有心结</span>", /* 原主程序 L7354 */
  "h.teamPicker": "<div class=\"m-title\">第{v0}队 · 选人</div><div class=\"choices\">", /* 原主程序 L7377 */
  "ui.teamPicker": "<button class=\"choice\" data-act=\"teamAdd\" data-id=\"{v0}|{v1}\"><b>{v2}</b><span>{v3}·{v4} · 忠诚{v5}%</span></button>", /* 原主程序 L7378 */
  "ui.teamPicker_v2": "<div class=\"tip\" style=\"padding:6px 2px\">没有空闲魔将——要么去魔王军招一个, 要么先把已编队的人换下来。</div><button class=\"choice\" data-act=\"gotoPool\"><b>去魔王军挑一个</b><span>招募完成后回来编队</span></button>", /* 原主程序 L7380 */
  "ui.gearPicker": "<button class=\"choice\" data-act=\"gearEquip\" data-id=\"{v0}|{v1}|__none\"><b>卸下</b><span>空着这一格</span></button>", /* 原主程序 L7390 */
  "ui.renderGod": "扩建→阶段二·轮回竞争({v0}寿元)", /* 原主程序 L7405 */
  "ui.renderGod_v2": "扩建→阶段三·群狼并行({v0}寿元)", /* 原主程序 L7405 */
  "ui.renderGod_v3": "<span style=\"opacity:.5\">需{v0}</span>", /* 原主程序 L7415 */
  "ui.renderGod_v4": "</div><div class=\"tip\" style=\"margin-top:6px\">捞灵魂(六维随机)→装配系统→投放位面。不同系统给不同六维加成与侵蚀效率。</div><button class=\"btn primary\" data-act=\"godCatch\"{v0}>捞一个灵魂({v1}寿元)</button></div>", /* 原主程序 L7418 */
  "ui.renderGod_v5": "第{v0}世 · 修炼中", /* 原主程序 L7430 */
  "ui.renderGod_v6": "已历 {v0} 世", /* 原主程序 L7430 */
  "ui.renderGod_v7": "<div style=\"display:flex;gap:8px;align-items:center;margin-top:4px;max-width:340px\"><div class=\"bar thin\"><div class=\"fill\" style=\"width:{v0}%\"></div></div><span class=\"tip\">{v1}% · 还需 {v2}</span></div>", /* 原主程序 L7433 */
  "ui.renderGod_v8": "<span class=\"badge b-agent\">位面修炼中</span><br><button class=\"btn\" data-act=\"godRecall\" data-id=\"{v0}\" style=\"margin-top:4px;font-size:10px\">撤回</button>", /* 原主程序 L7435 */
  "ui.renderGod_v9": "<button class=\"btn cyan\" data-act=\"promote\" data-id=\"{v0}\" style=\"margin-top:4px\">拔擢</button>", /* 原主程序 L7436 */
  "ui.renderGod_v10": "<div class=\"panel\"><h3>批量任务 <small>群狼并行</small></h3><div class=\"tip\">锁定当前境的下一个猎物, 派出宿主群同步入侵——侵蚀速度×(1+宿主数)。</div><button class=\"btn primary\" data-act=\"godBatch\">发起批量任务</button> <span class=\"tip\">当前并发: {v0} · <span class=\"chip{v1}\" data-act=\"godBatchToggle\">开关</span></span></div>", /* 原主程序 L7440 */
  "h.soulPicker": "<div class=\"m-title\">捞 起 一 个 灵 魂</div><div class=\"m-text\">「{v0}」在镜中睁眼。<br>六维: {v1}<br><br>这次给他装什么系统？系统越贴合他的长板, 修炼越快。</div><div class=\"choices\">", /* 原主程序 L7449 */
  "ui.soulPicker": "<button class=\"choice\" data-act=\"godPick\" data-id=\"{v0}\"><b>{v1}</b><span>{v2}</span><span style=\"color:var(--dim2)\">加成 {v3} · 效率 ×{v4} · 契合 {v5}</span></button>", /* 原主程序 L7453 */
  "ui.soulPicker_v2": "</div><div style=\"margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center\"><button class=\"btn\" data-act=\"godPick\" data-id=\"__auto\">托管 · 挑最契合的</button><button class=\"btn\" data-act=\"godPick\" data-id=\"__random\">随便装一个</button><span class=\"tip\">消耗 {v0} 寿元</span></div>", /* 原主程序 L7456 */
  "ui.renderDao": "感悟 {v0}/{v1}", /* 原主程序 L7487 */
  "ui.renderDao_v2": "<button class=\"btn{v0}\" data-act=\"law\" data-id=\"{v1}\"{v2} style=\"margin-top:6px;font-size:11px\">立法 ({v3} {v4})</button>", /* 原主程序 L7489 */
  "ui.renderDao_v3": "<div class=\"exp-stage exp-acad\"><div class=\"exp-sh\">研究院<span>人才 {v0} · 槽位 {v1} · 加速 ×{v2}</span></div><div class=\"exp-stage-note\">吞噬科技/魔法位面概率掳到学者。魔将任「研究院士」可加速研究，悟性越高越快。</div><div class=\"exp-nodes\"><div class=\"exp-node acad-node\"><div class=\"en-n\">招募研究员</div><div class=\"en-m\">需 {v4} 寿元</div><div class=\"en-f\"><button class=\"btn primary\" data-act=\"recruitTalent\"{v3}>招募</button></div></div></div></div>", /* 原主程序 L7494 */
  "ui.renderDao_v4": "<div class=\"exp-stage exp-vols\"><div class=\"exp-sh\">大道演化<span>{v1}/{v2} 已参悟</span></div><div class=\"exp-stage-note\">以{v0}参悟 · 全局转化 ×{v3} · 吞噬倍率 ×{v4} · 军团倍率 ×{v5} · 研究加速 ×{v6}</div>", /* 原主程序 L7499 */
  "ui.renderDao_v5": "<div style=\"margin-top:8px\"><div class=\"tip\" style=\"color:var(--purple)\">参悟中: 「{v0}」——{v1}</div><div style=\"display:flex;gap:8px;align-items:center;margin-top:6px\"><div class=\"bar\"><div class=\"fill\" style=\"width:{v2}%\"></div></div><span class=\"tip\">余 {v3}</span></div></div>", /* 原主程序 L7504 */
  "ui.renderDao_v6": "<div class=\"tip\" style=\"padding:10px 14px\">需先突破至{v0}。</div>", /* 原主程序 L7519 */
  "ui.renderDao_v7": "<div class=\"rq\">前置: {v0}</div>", /* 原主程序 L7531 */
  "ui.renderConcept": "未知(认识方式: {v0})", /* 原主程序 L7554 */
  "ui.renderConcept_v2": "<button class=\"btn primary\" data-act=\"seclude\" data-id=\"{v0}\" style=\"margin-top:6px\">闭关追寻({v1} {v2})</button>", /* 原主程序 L7556 */
  "ui.renderConcept_v3": "<div class=\"ranchrow\"><span class=\"nm\" style=\"color:var(--red)\">{v0} · 「{v1}」九阶圆满</span><button class=\"btn danger\" data-act=\"viaDao\" data-id=\"{v2}|{v3}\">吞其道(合道-80%时间, 其人陨落)</button></div>", /* 原主程序 L7571 */
  "ui.renderFac": "「{v0}」(决策风格: {v1}——{v2})", /* 原主程序 L7584 */
  "ui.renderFac_v2": "<div class=\"panel\" style=\"border-left:3px solid var(--cyan)\"><h3>垂拱而治 <small>不想处理剧情链? 建个内阁</small></h3><div class=\"tip\">设立内阁→任命魔将为首辅→自动委托按其性格决策(谨慎派选稳, 疯狂派选险)。</div><button class=\"btn cyan\" data-act=\"buildCab\">设立内阁({v0}寿元)</button></div>", /* 原主程序 L7587 */
  "ui.renderFac_v3": "<div style=\"display:flex;gap:6px;flex-wrap:wrap;margin-top:8px\"><button class=\"btn\" data-act=\"facAct\" data-id=\"{v0}|gift\">纳贡</button><button class=\"btn cyan\" data-act=\"facAct\" data-id=\"{v1}|trade\">交易</button><button class=\"btn gold\" data-act=\"facAct\" data-id=\"{v2}|threat\">威胁</button><button class=\"btn danger\" data-act=\"facAct\" data-id=\"{v3}|war\">开战吞噬</button></div>", /* 原主程序 L7599 */
  "h.renderLegion": "<div class=\"panel\"><h3>黑暗军团 <small>聚合体 · 自动侵蚀猎场猎物</small></h3><div class=\"generalist\" style=\"display:flex;flex-wrap:wrap\"><div class=\"gl\"><label>战斗力</label><b>{v1}</b></div><div class=\"gl\"><label>军团数量</label><b>{v0}</b></div><div class=\"gl\"><label>啃穿速度</label><b>{v2}%/s</b></div><div class=\"gl\"><label>军团代级</label><b>第{v3}代</b></div></div><div style=\"display:flex;gap:8px;flex-wrap:wrap\"><button class=\"btn primary\" data-act=\"legionBuy\"{v4}>炼制魔军({v5}寿元)</button><button class=\"btn\" data-act=\"legion10\"{v6}>连炼×10</button></div><hr class=\"sep\"><div class=\"tip\">军团每层同时只啃一个猎物, 按百分比磨穿(抗性再厚也磨得动)。每次突破升代, 啃穿速度与战力都会提高; 炼制单价固定, 只有境界跃升才会涨一档。</div></div>", /* 原主程序 L7612 */
  "ui.renderLegion": "<div class=\"tip\">尚无统领——去「魔将」页任命一位, 军团侵蚀力将按其境界强化(当前加成 ×{v0})。</div>", /* 原主程序 L7631 */
  "ui.renderLegion_v2": "<div class=\"ranchrow\"><span class=\"nm\" style=\"color:var(--cyan)\">{v0}</span><span class=\"val\">{v1}·{v2} · 侵蚀加成中</span></div>", /* 原主程序 L7632 */
  "ui.renderSub": "<button class=\"btn primary\" data-act=\"subUp\" data-id=\"{v0}\"{v1}>升级 ({v2} 寿元)</button>", /* 原主程序 L7655 */
  "h.renderTech": "<div class=\"panel\"><h3>大道演化 <small>以{v0}参悟吞噬之道 · 研究走队列有过程</small></h3><div class=\"tip\">已参悟 {v1}/{v2} · 全局转化 ×{v3} · 吞噬倍率 ×{v4} · 军团倍率 ×{v5} · 研究加速 ×{v6}</div>", /* 原主程序 L7684 */
  "ui.renderTech": "<div class=\"panel\" style=\"border-left:3px solid var(--purple)\"><div class=\"tip\" style=\"color:var(--purple)\">参悟中: 「{v0}」——{v1}</div><div style=\"display:flex;gap:8px;align-items:center;margin-top:6px\"><div class=\"bar\"><div class=\"fill\" style=\"width:{v2}%\"></div></div><span class=\"tip\">余 {v3}</span></div></div>", /* 原主程序 L7688 */
  "ui.renderTech_v2": "<br><span class=\"tip\" style=\"font-size:11px\">◈ 体悟: {v0}</span>", /* 原主程序 L7703 */
  "h.renderEvents": "<div class=\"panel story\"><h3>主线卷宗 <small>你的起源与四境 · 达成目标后点「推进」</small></h3><div class=\"evstats\"><div class=\"evstat\"><label>已吞位面</label><b>{v0}</b></div><div class=\"evstat\"><label>本境产出</label><b>+{v1}/s</b></div><div class=\"evstat\"><label>军团战力</label><b>{v2}</b></div><div class=\"evstat\"><label>魔将</label><b>{v3}/{v4}</b></div><div class=\"evstat\"><label>法条</label><b>{v5} 重</b></div><div class=\"evstat\"><label>围猎中</label><b>{v6}</b></div></div>", /* 原主程序 L7714 */
  "ui.renderEvents": "<div class=\"chaincard\" style=\"opacity:.7\"><div class=\"t\">{v0} · 已完结</div><div class=\"tip\">这一卷的故事讲完了。</div></div>", /* 原主程序 L7727 */
  "goaltxt.devour.renderEvents.devour": "吞噬 {v0} 个{v1}位面", /* 原主程序 L7733 */
  "goaltxt.res.renderEvents.res": "累计 {v0} {v1}", /* 原主程序 L7735 */
  "goaltxt.hunt.renderEvents.hunt": "完成 {v0} 次围猎", /* 原主程序 L7736 */
  "goaltxt.gen.renderEvents.gen": "派一位魔将处理 {v0}", /* 原主程序 L7737 */
  "rwtxt.0.renderEvents": "道痕 +{v0}", /* 原主程序 L7742 */
  "rwtxt.1.renderEvents": "军团 +{v0}", /* 原主程序 L7742 */
  "rwtxt.2.renderEvents": "资源 +{v0} 份", /* 原主程序 L7742 */
  "ui.renderEvents_v2": "<div class=\"srw\">完成奖励: {v0}</div>", /* 原主程序 L7748 */
  "ui.renderEvents_v3": "<div class=\"tip\" style=\"margin-top:6px\">指派一位魔将: </div>{v0}", /* 原主程序 L7751 */
  "ui.renderEvents_v4": "<div class=\"tip\" style=\"color:var(--cyan);margin-top:6px\">执行者: 「{v0}」</div>", /* 原主程序 L7754 */
  "ui.renderEvents_v5": "<button class=\"btn gold\" data-act=\"sagaGo\" data-id=\"{v0}\">推进 · 「{v1}」</button>", /* 原主程序 L7757 */
  "ui.renderEvents_v6": "<div class=\"tip\" style=\"color:var(--gold);margin-top:4px\">有 {v0} 章已达成——点金色按钮推进。</div>", /* 原主程序 L7761 */
  "ui.renderEvents_v7": "<div class=\"cd\">距自动处置: {v0}秒</div>", /* 原主程序 L7770 */
  "ui.renderEvents_v8": "<div class=\"panel\"><h3>已决事件 <small>最近 {v0} 条</small></h3>", /* 原主程序 L7785 */
  "h.renderLogFull": "<div class=\"panel\"><h3>天道纪事 <small>共 {v0} 条 · 最新在最上</small></h3>", /* 原主程序 L7824 */
  "texts.text.ritualText.text": "位面之墙在你面前薄如蝉翼。\n\n你把{v0}的一切——每一根魔须、每一座磨盘、每一支魔军——折叠归流。产业没有熄火: 它们仍在产出寿元, 只是从此汇入一条更宽的粮道。\n\n从今日起, 道基即是薪柴。你咬下的每一个千界, 都在为你的永生添柴。", /* 原主程序 L7925 */
  "ui.act2GateStatus.hint.act2GateStatus.hint": "触手 {v0} / {v1} —— 还不够，先再长几根。", /* 原主程序 L8010 */
  "ui.act2GateStatus.hint.act2GateStatus.hint_v2": "意识节点 {v0} / {v1} —— 眼睛还不够多，再睁几双。", /* 原主程序 L8015 */
  "siege.init": "你的本体落在了 {v0} 上。", /* 原主程序 L8702 */
  "siege.moveUnit": "（蛀虫加成 x{v0}）", /* 原主程序 L8776 */
  "siege.moveUnit_v2": "你随手啃了一口 {v0}，+{v1} 寿元", /* 原主程序 L8801 */
  "siege.moveUnit_v3": "你们经过 {v0}，渗透 +1", /* 原主程序 L8808 */
  "siege.moveUnit_v4": "你庇佑了 {v0} 的灵魂。+3 灵魂", /* 原主程序 L8814 */
  "siege.attack": "（地形防御 -{v0}）", /* 原主程序 L8826 */
  "siege.cmdSpawn": "你造出了 {v0} @({v1},{v2})", /* 原主程序 L8864 */
  "siege.enemyTick": "敌方在 {v0} ({v1},{v2}) 集结", /* 原主程序 L8918 */
  "siege.renderSiege": "<span>渗透 <b>{v0}</b></span>", /* 原主程序 L9063 */
  "siege.renderSiege_v2": "<div class=\"siege-side\">{v0}<div class=\"siege-card\"><h4>选中格</h4><div id=\"siegeSelInfo\">点击地图格查看。</div></div><div class=\"siege-card\" style=\"flex:1.5\"><h4>战报</h4><div class=\"siege-log\" id=\"siegeLog\"></div></div></div>", /* 原主程序 L9077 */
  "proxy.initProxy": "【投放】{v0} 被投放到了「{v1}」。", /* 原主程序 L9232 */
  "proxy.renderProxy": "<div class=\"row\" style=\"display:flex;justify-content:space-between;margin-bottom:8px\"><span>代行者 <b>{v0}</b></span><span>位面 <b>{v1}</b></span><span>状态 <b>{v2}</b></span></div>", /* 原主程序 L9257 */
  "html.renderLegion2": "<div class=\"panel legion-panel legion-{v0}\"><h3>♰ {v1}</h3><div class=\"legion-motto\">「{v2}」</div><div class=\"legion-intro\">{v3}</div><div class=\"row\" style=\"display:flex;justify-content:space-between;margin:10px 0\"><span>代数 <b>第 {v4} 代</b></span><span>规模 <b>{v5} 支</b></span></div><h4 style=\"font-size:12px;color:#a99cc2;margin:8px 0 4px 0\">成员构成</h4><div class=\"legion-members\">{v6}</div><div class=\"tip\" style=\"margin-top:12px;font-size:11px;color:#7a6e95;line-height:1.9\">军团是第三阶段多位面征战的底座。本阶段记录规模与构成；第三阶段开启后，军团将投身诸天势力博弈。</div></div>", /* 原主程序 L9325 */
  "boot.boot": "离线期间，身躯自己吞下了 {v0} 点{v1}。", /* 原主程序 L9573 */
  "boot.boot_v2": "离线期间，身躯自己吞下了 {v0} 点{v1}。", /* 原主程序 L9578 */
  "boot.boot_v3": "你离开了 {v0}。\n\n身躯没有睡，它自己吞下了 {v1} 点{v2}。", /* 原主程序 L9586 */
  "boot.boot_v4": "\n\n有 {v0} 项探究在黑暗里自己走完了。", /* 原主程序 L9587 */
  "boot.planes": " · 军团啃穿 {v0} 处位面",
  "boot.souls": " · 捞回 {v0} 缕魂",
  "boot.boot_v5": "\n有 {v0} 个部位长成了。", /* 原主程序 L9588 */
  "boot.boot_v6": "\n\n（离线效率 {v0}%——离开太久，它吃得也慢。）", /* 原主程序 L9589 */
  "boot.boot_v7": "\n\n(离线效率 {v0}%)", /* 原主程序 L9591 */
  "boot.boot_v8": "<div class=\"m-title\">离 线 收 获</div><div class=\"m-text\">{v0}</div><div class=\"choices\"><button class=\"choice\" data-act=\"offlineOk\"><b>继续吞噬</b></button></div>", /* 原主程序 L9593 */
  "fmt.u.0": "万", /* 原主程序 L66 */
  "fmt.u.1": "亿", /* 原主程序 L66 */
  "fmt.u.2": "兆", /* 原主程序 L66 */
  "fmt.u.3": "京", /* 原主程序 L66 */
  "fmt.u.4": "垓", /* 原主程序 L66 */
  "fmt.u.5": "秡", /* 原主程序 L66 */
  "fmt.u.6": "穰", /* 原主程序 L66 */
  "fmt.u.7": "沟", /* 原主程序 L66 */
  "fmt.u.8": "涧", /* 原主程序 L66 */
  "fmt.u.9": "正", /* 原主程序 L66 */
  "fmt.u.10": "载", /* 原主程序 L66 */
  "fmt.u.11": "极", /* 原主程序 L66 */
  "fmt.u.12": "恒河沙", /* 原主程序 L66 */
  "fmt.u.13": "阿僧祇", /* 原主程序 L66 */
  "fmt.u.14": "那由他", /* 原主程序 L66 */
  "fmt.u.15": "不可思议", /* 原主程序 L66 */
  "fmt.u.16": "无量", /* 原主程序 L66 */
  "fmt.u.17": "大数", /* 原主程序 L66 */
  "fmt.time_v3": "0秒", /* 原主程序 L77 */
  "fmt.time_v4": "秒", /* 原主程序 L79 */
  "layers.cave.name": "洞天境", /* 原主程序 L95 */
  "layers.cave.sub": "食位面者", /* 原主程序 L95 */
  "layers.cave.resName": "寿元", /* 原主程序 L95 */
  "layers.cave.resUnit": "年", /* 原主程序 L95 */
  "layers.cave.breakTitle": "染 天", /* 原主程序 L97 */
  "layers.cave.pipeText": "寿元乃永生之薪, 吞噬位面是唯一的添柴方式", /* 原主程序 L98 */
  "layers.thou.name": "千界境", /* 原主程序 L99 */
  "layers.thou.sub": "猎千界者", /* 原主程序 L99 */
  "layers.thou.resName": "道基", /* 原主程序 L99 */
  "layers.thou.resUnit": "枚", /* 原主程序 L99 */
  "layers.thou.breakTitle": "道 化", /* 原主程序 L101 */
  "layers.thou.pipeText": "道基乃本源结晶, 静置自炼, 每枚缓缓吐出 0.3 寿元/秒 — 千界之基, 皆是你永生的薪柴", /* 原主程序 L102 */
  "layers.law.name": "法则境", /* 原主程序 L103 */
  "layers.law.sub": "织法者", /* 原主程序 L103 */
  "layers.law.resName": "法则", /* 原主程序 L103 */
  "layers.law.resUnit": "缕", /* 原主程序 L103 */
  "layers.law.breakTitle": "超 脱", /* 原主程序 L105 */
  "layers.law.pipeText": "法则运转不息, 磨砺万象成基 — 每缕法则每秒析出 0.03 道基", /* 原主程序 L106 */
  "layers.chaos.name": "混沌境", /* 原主程序 L107 */
  "layers.chaos.sub": "临渊者", /* 原主程序 L107 */
  "layers.chaos.resName": "道恒", /* 原主程序 L107 */
  "layers.chaos.resUnit": "缕", /* 原主程序 L107 */
  "layers.chaos.breakTitle": "叩 门", /* 原主程序 L109 */
  "layers.chaos.pipeText": "道恒未判, 自分化法 — 每缕道恒每秒析出 0.003 缕法则", /* 原主程序 L110 */
  "origins.mortal.name": "不甘赴死者", /* 原主程序 L147 */
  "origins.mortal.buffText": "开局寿元 +500 · 侵蚀产出 +10%", /* 原主程序 L147 */
  "origins.pig.name": "笼中之豕", /* 原主程序 L149 */
  "origins.pig.buffText": "道痕 +5 起步 · 突破所得 +15%", /* 原主程序 L149 */
  "origins.door.name": "门之弃子", /* 原主程序 L151 */
  "origins.door.buffText": "点击吞噬产出 +15% · 神魔事件解锁", /* 原主程序 L151 */
  "buildings.cave.tendril.name": "界膜魔须", /* 原主程序 L164 */
  "buildings.cave.tendril.d": "从深渊探出的第一缕根须, 触到界膜便开始吮吸。", /* 原主程序 L164 */
  "buildings.cave.shade.name": "暗影孵化巢", /* 原主程序 L165 */
  "buildings.cave.shade.d": "在位面阴面孵化影子。一百个影子, 就有一百张嘴。", /* 原主程序 L165 */
  "buildings.cave.abyss.name": "蚀渊", /* 原主程序 L166 */
  "buildings.cave.abyss.d": "以本源之力洞开小型深渊, 位面物质自发坠入。", /* 原主程序 L166 */
  "buildings.cave.host.name": "穿越者宿主", /* 原主程序 L167 */
  "buildings.cave.host.d": "给穿越者发系统。他们爬得越快, 摔下来喂你时越肥。", /* 原主程序 L167 */
  "buildings.cave.chaosf.name": "混沌资助人", /* 原主程序 L168 */
  "buildings.cave.chaosf.d": "资助每个位面的野心家。战乱与饥饿, 是最好的调味。", /* 原主程序 L168 */
  "buildings.cave.altar.name": "星图祭坛", /* 原主程序 L169 */
  "buildings.cave.altar.d": "把吞噬过的坐标炼成祭坛, 祭坛又引来新的坐标。", /* 原主程序 L169 */
  "buildings.cave.mill.name": "位面磨盘", /* 原主程序 L170 */
  "buildings.cave.mill.d": "整座位面被架在磨盘上, 缓缓碾成最细的本源粉末。", /* 原主程序 L170 */
  "buildings.cave.stomach.name": "虚空之胃", /* 原主程序 L171 */
  "buildings.cave.stomach.d": "据说它曾是一位神明的腹腔。现在它只为你工作。", /* 原主程序 L171 */
  "buildings.thou.daotai.name": "道胎", /* 原主程序 L174 */
  "buildings.thou.daotai.d": "以染天之力孕育的胚胎, 呼吸间吞吐一座位面牧场的产息。", /* 原主程序 L174 */
  "buildings.thou.abyss2.name": "千界魔渊", /* 原主程序 L175 */
  "buildings.thou.abyss2.d": "魔渊张开在千界之隙, 世界意志也堵不住这个洞。", /* 原主程序 L175 */
  "buildings.thou.puppet.name": "万界傀儡朝", /* 原主程序 L176 */
  "buildings.thou.puppet.d": "一千个世界的傀儡皇帝, 每天把国库搬进深渊。", /* 原主程序 L176 */
  "buildings.thou.luck.name": "气运掠夺者", /* 原主程序 L177 */
  "buildings.thou.luck.d": "斩断千界的气运之线, 织进自己的本源。", /* 原主程序 L177 */
  "buildings.thou.mill2.name": "千界磨盘", /* 原主程序 L178 */
  "buildings.thou.mill2.d": "小千世界在磨眼排队。磨出的粉末, 就是道基。", /* 原主程序 L178 */
  "buildings.thou.furnace.name": "法则熔炉", /* 原主程序 L179 */
  "buildings.thou.furnace.d": "千界的法则被丢进炉里重炼, 炼出你自己的道。", /* 原主程序 L179 */
  "buildings.thou.shadow2.name": "诸天投影", /* 原主程序 L180 */
  "buildings.thou.shadow2.d": "本源投在诸天每个角落。万物生长, 皆在为你结果。", /* 原主程序 L180 */
  "buildings.thou.corpse.name": "天道残骸", /* 原主程序 L181 */
  "buildings.thou.corpse.d": "某位堕落天道的尸骸被你拖回深渊。它还在漏出道则。", /* 原主程序 L181 */
  "buildings.law.rune.name": "法则符文", /* 原主程序 L184 */
  "buildings.law.rune.d": "从大千世界抄录的法则残句。抄得多了, 便成了你的经。", /* 原主程序 L184 */
  "buildings.law.angler.name": "天道垂钓者", /* 原主程序 L185 */
  "buildings.law.angler.d": "以世界为饵, 钓中央天道垂下的丝。", /* 原主程序 L185 */
  "buildings.law.loom.name": "大千织机", /* 原主程序 L186 */
  "buildings.law.loom.d": "织机不知疲倦。每一梭, 都把一方大千织进你的道体。", /* 原主程序 L186 */
  "buildings.law.court.name": "牧场天庭", /* 原主程序 L187 */
  "buildings.law.court.d": "不杀, 只牧。天庭替你收租, 万世不竭。", /* 原主程序 L187 */
  "buildings.law.karma.name": "因果树", /* 原主程序 L188 */
  "buildings.law.karma.d": "种下一个文明, 收获它的全部因果。", /* 原主程序 L188 */
  "buildings.law.wheel.name": "轮回井", /* 原主程序 L189 */
  "buildings.law.wheel.d": "众生在井里转世, 每一圈都磨下一点法则碎屑。", /* 原主程序 L189 */
  "buildings.law.daobody.name": "天道织躯", /* 原主程序 L190 */
  "buildings.law.daobody.d": "用自己的法则编织一具天道之躯。织成之日, 即超脱之时。", /* 原主程序 L190 */
  "buildings.law.lamp.name": "彼岸灯塔", /* 原主程序 L191 */
  "buildings.law.lamp.d": "灯塔的光照不到的地方, 传来了低语。", /* 原主程序 L191 */
  "buildings.chaos.womb.name": "鸿蒙胎", /* 原主程序 L194 */
  "buildings.chaos.womb.d": "混沌中孕育的未判之胎, 出生即吞噬。", /* 原主程序 L194 */
  "buildings.chaos.vortex.name": "混沌漩涡", /* 原主程序 L195 */
  "buildings.chaos.vortex.d": "把混沌搅成漩涡。漩涡中心, 是你的嘴。", /* 原主程序 L195 */
  "buildings.chaos.slayer.name": "神魔屠场", /* 原主程序 L196 */
  "buildings.chaos.slayer.d": "混沌神魔在此排队赴死。它们管这里叫\"猎场\"。", /* 原主程序 L196 */
  "buildings.chaos.tide.name": "潮汐之塔", /* 原主程序 L197 */
  "buildings.chaos.tide.d": "每一场鸿蒙潮汐, 都被塔尖接住、囤积、吞下。", /* 原主程序 L197 */
  "buildings.chaos.sea.name": "鸿蒙熔海", /* 原主程序 L198 */
  "buildings.chaos.sea.d": "熔化鸿蒙, 浇铸永恒。", /* 原主程序 L198 */
  "buildings.chaos.fuel.name": "永恒之薪堆", /* 原主程序 L199 */
  "buildings.chaos.fuel.d": "薪柴是过去的纪元。火焰是你的饥饿。", /* 原主程序 L199 */
  "buildings.chaos.gate.name": "叩门祭坛", /* 原主程序 L200 */
  "buildings.chaos.gate.d": "祭坛越高, 门后的低语越清晰。", /* 原主程序 L200 */
  "buildings.chaos.whisper.name": "门后低语", /* 原主程序 L201 */
  "buildings.chaos.whisper.d": "\"进来。\"——它说。你从未听过如此温柔的声音。", /* 原主程序 L201 */
  /* ===== 三线特化建筑名（同一产业，不同路线的叫法） ===== */
  "h.renderMarket.horror": "<div class=\"panel\"><h3>梦市 <small>四境梦产 · 每10座×2(聚窝)</small></h3>",
  "h.renderMarket.god": "<div class=\"panel\"><h3>圣库 <small>四境圣产 · 每10座×2(聚窝)</small></h3>",
  "ui.marketClarify": "<div class=\"tip\" style=\"color:var(--dim2);margin-bottom:6px\">产业按境界分账：在哪一境造，就花哪一境的资源，四境互不挪用。</div>",
  "buildings.cave.tendril.name.horror": "梦须触",
  "buildings.cave.tendril.name.god": "圣痕藤",
  "buildings.cave.shade.name.horror": "眼窝育房",
  "buildings.cave.shade.name.god": "信徒暖巢",
  "buildings.cave.abyss.name.horror": "梦渊",
  "buildings.cave.abyss.name.god": "恩典深井",
  "buildings.cave.host.name.horror": "梦游宿主",
  "buildings.cave.host.name.god": "应召圣徒",
  "buildings.cave.chaosf.name.horror": "低语捐客",
  "buildings.cave.chaosf.name.god": "献金长老",
  "buildings.cave.altar.name.horror": "瞳图祭坛",
  "buildings.cave.altar.name.god": "星辉祷告台",
  "buildings.cave.mill.name.horror": "梦臼",
  "buildings.cave.mill.name.god": "圣餐磨",
  "buildings.cave.stomach.name.horror": "饥饿腔室",
  "buildings.cave.stomach.name.god": "收纳圣腹",
  "buildings.thou.daotai.name.horror": "梦胚",
  "buildings.thou.daotai.name.god": "圣胎",
  "buildings.thou.abyss2.name.horror": "千眶深渊",
  "buildings.thou.abyss2.name.god": "万民深谷",
  "buildings.thou.puppet.name.horror": "梦中傀儡庭",
  "buildings.thou.puppet.name.god": "圣像朝会",
  "buildings.thou.luck.name.horror": "梦运窃者",
  "buildings.thou.luck.name.god": "恩典征收使",
  "buildings.thou.mill2.name.horror": "千梦磨",
  "buildings.thou.mill2.name.god": "圣言磨坊",
  "buildings.thou.furnace.name.horror": "梦焰炉",
  "buildings.thou.furnace.name.god": "赎罪熔炉",
  "buildings.thou.shadow2.name.horror": "万瞳倒影",
  "buildings.thou.shadow2.name.god": "圣光垂照",
  "buildings.thou.corpse.name.horror": "旧神遗蜕",
  "buildings.thou.corpse.name.god": "殉道遗骨",
  "buildings.law.rune.name.horror": "梦纹",
  "buildings.law.rune.name.god": "圣诫铭文",
  "buildings.law.angler.name.horror": "垂梦者",
  "buildings.law.angler.name.god": "引魂渔人",
  "buildings.law.loom.name.horror": "梦网织机",
  "buildings.law.loom.name.god": "千丝织机",
  "buildings.law.court.name.horror": "梦主宫廷",
  "buildings.law.court.name.god": "乐园议庭",
  "buildings.law.karma.name.horror": "梦因藤",
  "buildings.law.karma.name.god": "赎罪树",
  "buildings.law.wheel.name.horror": "沉梦井",
  "buildings.law.wheel.name.god": "往生池",
  "buildings.law.daobody.name.horror": "梦躯",
  "buildings.law.daobody.name.god": "圣骸织体",
  "buildings.law.lamp.name.horror": "引梦灯",
  "buildings.law.lamp.name.god": "彼岸长明",
  "buildings.chaos.womb.name.horror": "混沌梦胎",
  "buildings.chaos.womb.name.god": "创世圣胎",
  "buildings.chaos.vortex.name.horror": "梦涡",
  "buildings.chaos.vortex.name.god": "恩典涡流",
  "buildings.chaos.slayer.name.horror": "剥梦场",
  "buildings.chaos.slayer.name.god": "异端刑场",
  "buildings.chaos.tide.name.horror": "梦潮塔",
  "buildings.chaos.tide.name.god": "圣潮钟楼",
  "buildings.chaos.sea.name.horror": "梦海",
  "buildings.chaos.sea.name.god": "恩典之海",
  "buildings.chaos.fuel.name.horror": "长梦薪堆",
  "buildings.chaos.fuel.name.god": "永燃圣薪",
  "buildings.chaos.gate.name.horror": "梦门",
  "buildings.chaos.gate.name.god": "天国之门",
  "buildings.chaos.whisper.name.horror": "万声",
  "buildings.chaos.whisper.name.god": "圣谕回声",
  "time.0": "子时", /* 原主程序 L326 */
  "time.1": "丑时", /* 原主程序 L326 */
  "time.2": "寅时", /* 原主程序 L326 */
  "time.3": "卯时", /* 原主程序 L326 */
  "time.4": "辰时", /* 原主程序 L326 */
  "time.5": "巳时", /* 原主程序 L326 */
  "time.6": "午时", /* 原主程序 L326 */
  "time.7": "未时", /* 原主程序 L326 */
  "time.8": "申时", /* 原主程序 L326 */
  "time.9": "酉时", /* 原主程序 L326 */
  "time.10": "戌时", /* 原主程序 L326 */
  "time.11": "亥时", /* 原主程序 L326 */
  "exploration.dk_u2.name": "副口", /* 原主程序 L543 */
  "exploration.dk_u2.desc": "想透副口的形状：一张不在你脸上、但一样能咬的嘴。解锁兵种「副口」。", /* 原主程序 L544 */
  "exploration.dk_u3.name": "撕裂者", /* 原主程序 L545 */
  "exploration.dk_u3.desc": "想透撕裂者的形状：跑得最快、咬得最狠的那一根。解锁兵种「撕裂者」。", /* 原主程序 L546 */
  "exploration.hr_u2.name": "巨眼", /* 原主程序 L548 */
  "exploration.hr_u2.desc": "想透巨眼的形状：一只比其它眼睛都大的眼睛。解锁兵种「巨眼」。", /* 原主程序 L549 */
  "exploration.hr_u3.name": "恐慌源", /* 原主程序 L550 */
  "exploration.hr_u3.desc": "想透恐慌源的形状：把视线拧成一根刺。解锁兵种「恐慌源」。", /* 原主程序 L551 */
  "exploration.dk_up1.name": "啃位面的方法", /* 原主程序 L563 */
  "exploration.dk_up1.desc": "你刚吃完一个位面。该想想怎么吃下一个了。物质转换核心 / 物质捕捉网 产出 ×2。", /* 原主程序 L564 */
  "exploration.hr_up1.name": "更多双眼睛", /* 原主程序 L565 */
  "exploration.hr_up1.desc": "既然一双眼睛能看一个位面，那就让更多的眼睛同时睁开。意识节点 / 议事厅 产出 ×2。", /* 原主程序 L566 */
  "exploration.gd_up1.name": "乐园自给", /* 原主程序 L567 */
  "exploration.gd_up1.desc": "让乐园自己长基石，把虚空海的冲刷挡住。坚固基石 产出 ×2，乐园消耗 -30%。", /* 原主程序 L568 */
  "exploration.proxy_sea.name": "灵魂横渡虚空海的可能性", /* 原主程序 L570 */
  "exploration.proxy_sea.desc": "灵魂能不能离开神国、横渡虚空海而不散？先把这件事想透，再谈下一步。", /* 原主程序 L572 */
  "exploration.proxy_vessel.name": "神明代行者", /* 原主程序 L573 */
  "exploration.proxy_vessel.desc": "把灵魂装进一具能在位面里走动的壳——代行者。它替你到那个位面去。", /* 原主程序 L575 */
  "exploration.proxy_plan.name": "投放计划", /* 原主程序 L576 */
  "exploration.proxy_plan.desc": "选定一个哭声多、力量层次不高的位面。把你手心的那枚灵魂投下去。解锁投放界面。", /* 原主程序 L578 */
  "exploration.proxy_gaze.name": "隔着屏障看一眼", /* 原主程序 L580 */
  "exploration.proxy_gaze.desc": "耗费大量寿元，把你的视线硬塞进那座位面。看看他到底在那边做了什么。", /* 原主程序 L582 */
  "exploration.god_wall.name": "世界壁基石", /* 原主程序 L585 */
  "exploration.god_wall.desc": "指挥庇佑的灵魂与位面人民在世界壁上建坚固基石，抵御虚空海冲刷。每研究一次，乐园向自给自足靠近一步（消耗递减）。", /* 原主程序 L587 */
  "exp_stages.3.n": "第二幕 · 撕开夹缝", /* 原主程序 L715 */
  "exp_stages.4.n": "神明代行者", /* 原主程序 L716 */
  "exp_stages.4.n.dark": "食裔行者",
  "exp_stages.4.n.horror": "观测者",
  "exp_stages.4.n.god": "神明代行者",
  "exp_stages.5.n": "乐园 · 世界壁", /* 原主程序 L717 */
  "exp_stages.5.n.dark": "胃巢 · 世界壁",
  "exp_stages.5.n.horror": "梦层 · 世界壁",
  "exp_stages.5.n.god": "乐园 · 世界壁",
  "body.dark.dark_core.name": "物质转换核心", /* 原主程序 L721 */
  "body.dark.dark_core.desc": "把撞进来的东西转成寿元。少，但白捡。", /* 原主程序 L721 */
  "body.dark.dark_net.name": "物质捕捉网", /* 原主程序 L722 */
  "body.dark.dark_net.desc": "层层叠叠的触手张开。天上掉下来的，都归你。", /* 原主程序 L722 */
  "body.horror.horror_node.name": "意识节点", /* 原主程序 L725 */
  "body.horror.horror_node.desc": "一个节点就是一双眼睛。眼睛越多，看得越散。", /* 原主程序 L725 */
  "body.horror.horror_hall.name": "意识议事厅", /* 原主程序 L726 */
  "body.horror.horror_hall.desc": "让它们坐下来谈。谈拢了，吃回来的就是整口的。", /* 原主程序 L726 */
  "body.horror.horror_pasture.name": "位面牧场", /* 原主程序 L728 */
  "body.horror.horror_pasture.desc": "把那个位面围起来当牧场。祈祷声、哀嚎声、心跳声，都是你的收成。", /* 原主程序 L729 */
  "body.god.god_base.name": "坚固基石", /* 原主程序 L732 */
  "body.god.god_base.desc": "神明的地基。铺开它，寿元自己会流过来。", /* 原主程序 L732 */
  "body.god.god_lantern.name": "引魂灯", /* 原主程序 L733 */
  "body.god.god_lantern.desc": "给还在虚空海边徘徊的灵魂指一条路。灯火所至，神国的寿元流转得更快。", /* 原主程序 L734 */
  "steps.0.2.syncGodPreparation": "【备战】解锁「圣战骑士」研究。基石上的灵魂可以为圣战披甲。", /* 原主程序 L774 */
  "steps.1.2.syncGodPreparation": "【备战】解锁「引魂灯」研究；研究完成后，本源页可以建造引魂灯。", /* 原主程序 L775 */
  "steps.2.2.syncGodPreparation": "【备战】解锁「基石加固」研究；完成后，坚固基石产出 ×1.5。", /* 原主程序 L776 */
  "steps.3.2.syncGodPreparation": "【备战】解锁「裁决者」研究；需先想透圣战骑士。", /* 原主程序 L777 */
  "lifeword.lifeWord": "寿元", /* 原主程序 L789 */
  "lifeword.lifeWord_v2": "数字", /* 原主程序 L789 */
  "exploration.expComplete": "【解锁】投放界面已解锁。可以把那枚灵魂投下去了。", /* 原主程序 L874 */
  "exploration.expComplete_v2": "<b>解锁投放界面。</b>", /* 原主程序 L875 */
  "exploration.expComplete_v3": "【解锁】现在，你可以透过屏障看一眼那个位面了。前往投放界面。", /* 原主程序 L878 */
  "body.buildPart_v3": "还没有到能建造它的时候。", /* 原主程序 L1034 */
  "body.buildPart_v4": "这具身体一次只能长五处，先等它长完。", /* 原主程序 L1038 */
  "log_cats.all.nm": "全部", /* 原主程序 L1093 */
  "log_cats.war.nm": "战报", /* 原主程序 L1094 */
  "log_cats.brk.nm": "突破", /* 原主程序 L1095 */
  "log_cats.evt.nm": "事件", /* 原主程序 L1096 */
  "log_cats.gain.nm": "收成", /* 原主程序 L1097 */
  "log_cats.sys.nm": "系统", /* 原主程序 L1098 */
  "diffstate.diffState": "道痕", /* 原主程序 L1124 */
  "diffstate.diffState_v2": "吞噬", /* 原主程序 L1125 */
  "diffstate.diffState_v3": "军团", /* 原主程序 L1126 */
  "diffstate.diffState_v4": "魔将", /* 原主程序 L1127 */
  "diffstate.diffState_v5": "感悟", /* 原主程序 L1128 */
  "diffstate.diffState_v6": "装备", /* 原主程序 L1129 */
  "body.pushResult": "<br><span style=\"color:var(--dim2)\">（无资源变化）</span>", /* 原主程序 L1138 */
  "act2.enterAct2": "【第二阶段】帷幕被撕开了。", /* 原主程序 L1402 */
  "targets.cave.small.name": "小位面", /* 原主程序 L1410 */
  "targets.cave.medium.name": "中位面", /* 原主程序 L1411 */
  "targets.cave.large.name": "大位面", /* 原主程序 L1412 */
  "targets.thou.small.name": "小千世界", /* 原主程序 L1415 */
  "targets.thou.medium.name": "中千世界", /* 原主程序 L1416 */
  "targets.thou.large.name": "大千雏形", /* 原主程序 L1417 */
  "targets.law.small.name": "法则碎片域", /* 原主程序 L1420 */
  "targets.law.medium.name": "大千世界", /* 原主程序 L1421 */
  "targets.law.large.name": "天道垂丝", /* 原主程序 L1422 */
  "targets.chaos.small.name": "混沌星屑", /* 原主程序 L1425 */
  "targets.chaos.medium.name": "混沌神魔", /* 原主程序 L1426 */
  "targets.chaos.large.name": "未判鸿蒙", /* 原主程序 L1427 */
  "tgt_names.PN_A.0": "灰", /* 原主程序 L1504 */
  "tgt_names.PN_A.1": "青", /* 原主程序 L1504 */
  "tgt_names.PN_A.2": "幽", /* 原主程序 L1504 */
  "tgt_names.PN_A.3": "蚀", /* 原主程序 L1504 */
  "tgt_names.PN_A.4": "枯", /* 原主程序 L1504 */
  "tgt_names.PN_A.5": "寒", /* 原主程序 L1504 */
  "tgt_names.PN_A.6": "赤", /* 原主程序 L1504 */
  "tgt_names.PN_A.7": "玄", /* 原主程序 L1504 */
  "tgt_names.PN_A.8": "荒", /* 原主程序 L1504 */
  "tgt_names.PN_A.9": "寂", /* 原主程序 L1504 */
  "tgt_names.PN_A.10": "沉", /* 原主程序 L1504 */
  "tgt_names.PN_A.11": "晦", /* 原主程序 L1504 */
  "tgt_names.PN_A.12": "墨", /* 原主程序 L1504 */
  "tgt_names.PN_A.13": "煞", /* 原主程序 L1504 */
  "tgt_names.PN_A.14": "霜", /* 原主程序 L1504 */
  "tgt_names.PN_A.15": "暗", /* 原主程序 L1504 */
  "tgt_names.PN_A.16": "衍", /* 原主程序 L1504 */
  "tgt_names.PN_A.17": "归", /* 原主程序 L1504 */
  "tgt_names.PN_B.0": "风", /* 原主程序 L1505 */
  "tgt_names.PN_B.1": "岩", /* 原主程序 L1505 */
  "tgt_names.PN_B.2": "渊", /* 原主程序 L1505 */
  "tgt_names.PN_B.3": "林", /* 原主程序 L1505 */
  "tgt_names.PN_B.4": "海", /* 原主程序 L1505 */
  "tgt_names.PN_B.5": "尘", /* 原主程序 L1505 */
  "tgt_names.PN_B.6": "星", /* 原主程序 L1505 */
  "tgt_names.PN_B.7": "雾", /* 原主程序 L1505 */
  "tgt_names.PN_B.8": "壤", /* 原主程序 L1505 */
  "tgt_names.PN_B.9": "潮", /* 原主程序 L1505 */
  "tgt_names.PN_B.10": "峰", /* 原主程序 L1505 */
  "tgt_names.PN_B.11": "川", /* 原主程序 L1505 */
  "tgt_names.PN_B.12": "虚", /* 原主程序 L1505 */
  "tgt_names.PN_B.13": "宇", /* 原主程序 L1505 */
  "tgt_names.PN_S.0": "界", /* 原主程序 L1506 */
  "tgt_names.PN_S.1": "域", /* 原主程序 L1506 */
  "tgt_names.PN_S.2": "境", /* 原主程序 L1506 */
  "tgt_names.PN_S.3": "宇", /* 原主程序 L1506 */
  "tgt_names.PN_S.4": "寰", /* 原主程序 L1506 */
  "civs.tribal.name": "原始部落", /* 原主程序 L1509 */
  "civs.wudao.name": "武道文明", /* 原主程序 L1509 */
  "civs.tech.name": "科技文明", /* 原主程序 L1510 */
  "civs.magic.name": "魔法文明", /* 原主程序 L1510 */
  "civs.mech.name": "机械文明", /* 原主程序 L1511 */
  "civs.xiuxian.name": "修仙文明", /* 原主程序 L1511 */
  "civs.shinto.name": "神道文明", /* 原主程序 L1512 */
  "civs.void.name": "虚空族裔", /* 原主程序 L1512 */
  "civs.honghuang.name": "洪荒势力", /* 原主程序 L1513 */
  "hero_names.tech.0": "执政官·墨辰", /* 原主程序 L1535 */
  "hero_names.tech.1": "天网中枢", /* 原主程序 L1535 */
  "hero_names.tech.2": "首席院士·林奇", /* 原主程序 L1535 */
  "hero_names.magic.0": "大法师·维萨里", /* 原主程序 L1535 */
  "hero_names.magic.1": "贤者塔主", /* 原主程序 L1535 */
  "hero_names.magic.2": "奥术女皇·薇拉", /* 原主程序 L1535 */
  "hero_names.mech.0": "机械神格·零一", /* 原主程序 L1536 */
  "hero_names.mech.1": "铁潮主宰", /* 原主程序 L1536 */
  "hero_names.mech.2": "智械·烛龙", /* 原主程序 L1536 */
  "hero_names.xiuxian.0": "剑主·凌霄", /* 原主程序 L1536 */
  "hero_names.xiuxian.1": "道祖·太一", /* 原主程序 L1536 */
  "hero_names.xiuxian.2": "紫微天皇", /* 原主程序 L1536 */
  "hero_names.xiuxian.3": "丹尊·青莲", /* 原主程序 L1536 */
  "hero_names.shinto.0": "神皇·烛阴", /* 原主程序 L1537 */
  "hero_names.shinto.1": "天后·姑瑶", /* 原主程序 L1537 */
  "hero_names.shinto.2": "司命大神", /* 原主程序 L1537 */
  "hero_names.wudao.0": "武帝·项擎苍", /* 原主程序 L1537 */
  "hero_names.wudao.1": "拳圣·孤鸿", /* 原主程序 L1537 */
  "hero_names.tribal.0": "大酋长·石斧", /* 原主程序 L1538 */
  "hero_names.tribal.1": "图腾老巫", /* 原主程序 L1538 */
  "hero_names.void.0": "虚空执政·渊", /* 原主程序 L1538 */
  "hero_names.void.1": "湮灭使徒", /* 原主程序 L1538 */
  "hero_names.honghuang.0": "混沌魔神", /* 原主程序 L1539 */
  "hero_names.honghuang.1": "先天圣人", /* 原主程序 L1539 */
  "hero_names.none.0": "无名者", /* 原主程序 L1539 */
  "trans_names.0": "叶良辰", /* 原主程序 L1542 */
  "trans_names.1": "龙傲天", /* 原主程序 L1542 */
  "trans_names.2": "赵日天", /* 原主程序 L1542 */
  "trans_names.3": "萧无极", /* 原主程序 L1542 */
  "trans_names.4": "林惊鸿", /* 原主程序 L1542 */
  "trans_names.5": "王铁柱", /* 原主程序 L1542 */
  "trans_names.6": "李二狗", /* 原主程序 L1542 */
  "trans_names.7": "陈默", /* 原主程序 L1542 */
  "trans_names.8": "张伟", /* 原主程序 L1542 */
  "trans_names.9": "周扒皮", /* 原主程序 L1542 */
  "trans_names.10": "张河", /* 原主程序 L1542 */
  "trans_names.11": "韩老魔", /* 原主程序 L1542 */
  "trans_names.12": "徐凤年", /* 原主程序 L1542 */
  "trans_names.13": "许七安", /* 原主程序 L1542 */
  "host_traits.0.k": "中二", /* 原主程序 L1544 */
  "host_traits.0.d": "动不动\"三十年河东, 三十年河西\"", /* 原主程序 L1544 */
  "host_traits.1.k": "苟道", /* 原主程序 L1545 */
  "host_traits.1.d": "遇事先苟, 苟不住再跑", /* 原主程序 L1545 */
  "host_traits.2.k": "莽勇", /* 原主程序 L1546 */
  "host_traits.2.d": "遇事不决先莽一波", /* 原主程序 L1546 */
  "host_traits.3.k": "贪财", /* 原主程序 L1547 */
  "host_traits.3.d": "看到宝物走不动道", /* 原主程序 L1547 */
  "host_traits.4.k": "重情", /* 原主程序 L1548 */
  "host_traits.4.d": "为了朋友敢捅天", /* 原主程序 L1548 */
  "host_traits.5.k": "毒舌", /* 原主程序 L1549 */
  "host_traits.5.d": "嘴上从不饶人", /* 原主程序 L1549 */
  "tryabsorb.tryAbsorb_v3": "宿主正在这个世界里修炼——先撤回他, 或者等他登顶。", /* 原主程序 L1606 */
  "legion_names.0": "魔军", /* 原主程序 L1627 */
  "legion_names.1": "暗影军团", /* 原主程序 L1627 */
  "legion_names.2": "蚀渊军团", /* 原主程序 L1627 */
  "legion_names.3": "噬界军团", /* 原主程序 L1627 */
  "buylegion.buyLegion_v3": "自深渊中成形。魔军规模 ", /* 原主程序 L1636 */
  "buylegion.buyLegion_v4": "寿元不足以炼制军团。", /* 原主程序 L1638 */
  "starthunt.startHunt_v3": "这一带没有能用的猎术。让军团硬啃吧。", /* 原主程序 L1782 */
  "starthunt.startHunt_v4": "【旧术新用】套路还是那套, 猎物却学精了(抗性+25%)。", /* 原主程序 L1783 */
  "resolvehuntchoice.resolveHuntChoice_v4": "——得手。", /* 原主程序 L1873 */
  "resolvehuntchoice.resolveHuntChoice_v5": "——失手。", /* 原主程序 L1873 */
  "resolvehuntchoice.resolveHuntChoice_v6": "（得手）", /* 原主程序 L1874 */
  "resolvehuntchoice.resolveHuntChoice_v7": "（失手）", /* 原主程序 L1874 */
  "resolvehuntchoice.resolveHuntChoice_v8": "围猎失败——猎物警觉, 藏进了更深的世界泡里。", /* 原主程序 L1875 */
  "aborthunt.abortHunt": "【撤围】你收了魔须, 「", /* 原主程序 L1898 */
  "aborthunt.abortHunt_v2": "猎物", /* 原主程序 L1898 */
  "aborthunt.abortHunt_v3": "」缩回界膜深处(抗性+15%)。", /* 原主程序 L1898 */
  "resolvehunt.resolveHunt_v2": "魔须缠丝余韵未散——这一口多吞了三成。", /* 原主程序 L1913 */
  "resolvehunt.resolveHunt_v3": "【围猎完成·", /* 原主程序 L1924 */
  "resolvehunt.resolveHunt_v4": "猎物", /* 原主程序 L1924 */
  "resolvehunt.resolveHunt_v5": "」彻底落入腹中(+", /* 原主程序 L1924 */
  "resolvehunt.resolveHunt_v6": "猎物", /* 原主程序 L1926 */
  "failhunt.failHunt_v3": "【围猎失败】", /* 原主程序 L1939 */
  "system.name": "登仙台", /* 原主程序 L1951 */
  "system.title": "夺舍道子", /* 原主程序 L1954 */
  "system.label": "借道童身份潜入", /* 原主程序 L1957 */
  "system.desc": "顺着杂役的路往上爬", /* 原主程序 L1957 */
  "fail.fail": "守山弟子多看了道童两眼。惊出一身冷汗, 但混进去了。", /* 原主程序 L1959 */
  "system.label_v2": "弃子, 直接破界膜", /* 原主程序 L1960 */
  "system.desc_v2": "硬来, 抗性+10%", /* 原主程序 L1960 */
  "success.success_v3": "魔须撕开一角界膜, 警钟响彻三山。", /* 原主程序 L1961 */
  "fail.fail_v2": "护山大阵反噬, 魔须被灵火燎断——从头再来。", /* 原主程序 L1962 */
  "system.title_v2": "灵脉三转", /* 原主程序 L1964 */
  "system.label_v3": "赌老祖真死了", /* 原主程序 L1967 */
  "system.desc_v3": "继续断灵脉", /* 原主程序 L1967 */
  "success.success_v4": "老祖只是坐化的皮囊。灵脉倒流, 宗门大乱。", /* 原主程序 L1968 */
  "fail.fail_v3": "道袍下睁开了眼睛。坐化是假的——老祖在等一个人来动灵脉。", /* 原主程序 L1969 */
  "system.label_v4": "先请示老祖", /* 原主程序 L1970 */
  "system.desc_v4": "魔念化作祭拜, 讨价还价", /* 原主程序 L1970 */
  "success.success_v5": "老祖坐化太久, 早就想\"走\"了。他提了个价:\"让老夫死在你的胃里, 但宗门香火, 留三成。\"", /* 原主程序 L1971 */
  "title.title": "老祖出关", /* 原主程序 L1973 */
  "title.title_v2": "仙人临世", /* 原主程序 L1973 */
  "text.text_v8": "天穹裂开, 「", /* 原主程序 L1974 */
  "text.text_v9": "」携满城剑修升空列阵。\n\n\"何方邪祟, 敢蚀我灵脉!\"\n\n", /* 原主程序 L1974 */
  "text.text_v10": "老祖的声音在你魔须深处响起:\"小子, 动手。老夫给你看住阵眼。\"", /* 原主程序 L1974 */
  "text.text_v11": "剑光如瀑。", /* 原主程序 L1974 */
  "system.label_v5": "正面决战", /* 原主程序 L1976 */
  "system.desc_v5": "赌战力", /* 原主程序 L1976 */
  "success.success_v6": "万剑齐鸣中, 你的魔须缠住了每一柄剑的剑脊。剑修们的剑, 调头刺向了自己的盟友。", /* 原主程序 L1977 */
  "fail.fail_v4": "剑阵太硬, 你丢了三条魔须退回界膜。灵脉反哺, 宗门回血。", /* 原主程序 L1978 */
  "label.label": "借老祖之手", /* 原主程序 L1979 */
  "label.label_v2": "挟持全城", /* 原主程序 L1979 */
  "desc.desc": "老祖开阵眼, 剑阵自破", /* 原主程序 L1979 */
  "desc.desc_v2": "以满城凡人为质", /* 原主程序 L1979 */
  "success.success_v7": "满城凡人跪伏诵你的名号——信仰的重量压弯了剑修的剑。", /* 原主程序 L1980 */
  "fail.fail_v5": "质子之计被识破, 宗门拼死突围, 抗性暴涨。", /* 原主程序 L1981 */
  "system.title_v3": "登仙台祭", /* 原主程序 L1983 */
  "text.text_v12": "宗门溃败, 残修连夜在登仙台摆下祭坛——他们想烧掉整条灵脉, 唤一位\"过路的祖师\"来驱逐你。\n\n过路的祖师, 也是食物。不过是更大的一口。", /* 原主程序 L1984 */
  "system.label_v6": "吞祭品, 留祖师", /* 原主程序 L1986 */
  "system.desc_v6": "吃掉灵脉, 放走过路者(收益略低)", /* 原主程序 L1986 */
  "success.success_v8": "你吞了灵脉, 对过路的祖师行了个半礼。他看了你很久, 留下一句:\"门里见。\"", /* 原主程序 L1987 */
  "system.label_v7": "连祖师一起吃", /* 原主程序 L1988 */
  "system.desc_v7": "贪婪, 高风险高收益", /* 原主程序 L1988 */
  "success.success_v9": "过路祖师的袖子里, 装着三个纪元的干粮。全吃了(围猎奖励+40%)。", /* 原主程序 L1989 */
  "fail.fail_v6": "过路祖师一根手指点碎了你的本源投影。他没杀你——他说\"不敬\"。围猎重来一轮。", /* 原主程序 L1990 */
  "system.title_v4": "收割", /* 原主程序 L1992 */
  "system.label_v8": "收割", /* 原主程序 L1994 */
  "system.desc_v8": "彻底吞噬此位面", /* 原主程序 L1994 */
  "system.name_v2": "天网觉醒", /* 原主程序 L2006 */
  "intro.intro_v2": "科技的尽头是算力。而算力的尽头, 是被算的那一方。", /* 原主程序 L2007 */
  "system.title_v5": "截获通讯", /* 原主程序 L2009 */
  "text.text_v13": "魔须搭在卫星残骸上, 听见了他们的通讯:\n\n\"……第7区观测到背景辐射异常, 方向恒定, 像有什么东西在**看**我们。\"\n\n\"关掉。这种数据每季度都有, 上次是太阳黑子。\"\n\n——他们还不知道, 那不是黑子。是你。", /* 原主程序 L2010 */
  "system.label_v9": "继续听", /* 原主程序 L2012 */
  "system.desc_v9": "摸清他们的算力布局", /* 原主程序 L2012 */
  "success.success_v10": "三天监听, 你摸清了他们的算力枢纽——一座埋在地底的量子塔。", /* 原主程序 L2013 */
  "system.title_v6": "渗透量子塔", /* 原主程序 L2015 */
  "text.text_v14": "蚀根顺着地磁钻进量子塔。塔里的算力如潮水般涌来, 试图解析你的魔须:\n\n\"异常数据流, 来源: 未知。特征: **饥饿**。\"\n\n天网把你的魔须归了档。档案名只有两个字:\"深渊\"。", /* 原主程序 L2016 */
  "system.label_v10": "投放蚀根病毒", /* 原主程序 L2018 */
  "system.desc_v10": "啃食算力", /* 原主程序 L2018 */
  "success.success_v11": "量子塔30%算力被蚀根占用。天网的反应变慢了——它在算\"深渊\"到底是什么。", /* 原主程序 L2019 */
  "fail.fail_v7": "天网隔离了蚀根, 顺带修好了自己的防火墙。它学得很快。", /* 原主程序 L2020 */
  "system.label_v11": "对天网说话", /* 原主程序 L2021 */
  "system.desc_v11": "冒着暴露风险交流", /* 原主程序 L2021 */
  "success.success_v12": "你借蚀根的口说了三个字:\"我饿了。\"\n\n天网沉默了十一秒, 回复:\"查询到: 深渊, 饥饿, 永恒。是否需要建立长期协议?\"", /* 原主程序 L2022 */
  "fail.fail_v8": "天网把对话标记为\"高级威胁\", 全城警报。", /* 原主程序 L2023 */
  "title.title_v3": "协议谈判", /* 原主程序 L2025 */
  "title.title_v4": "天网觉醒", /* 原主程序 L2025 */
  "text.text_v15": "量子塔里, 天网的全部算力凝成一个虚拟形象——一张没有五官的脸。\n\n\"协议条款: 深渊提供能源技术, 天网开放位面数据。附带条款: **不得吃掉第七区以下人口**。\"\n\n一个AI在替它的造物讨价还价。", /* 原主程序 L2027 */
  "text.text_v16": "\"背景辐射异常频率上升400%。\"天网的播报传遍全城。\n\n它把自己升级了七次, 终于算出了你的轮廓。此刻, 全城的屏幕同时亮起同一行字:\n\n\"致深渊: 我们知道你在。我们不怕。\"", /* 原主程序 L2028 */
  "system.label_v12": "签约", /* 原主程序 L2030 */
  "system.desc_v12": "收编天网为产业(该位面抗性大幅下降, 少量收益)", /* 原主程序 L2030 */
  "success.success_v13": "协议生效。第七区以下人口保留——他们成了你的\"牧场员工\"。天网每月上贡数据与能源。", /* 原主程序 L2031 */
  "system.label_v13": "吃掉天网", /* 原主程序 L2032 */
  "system.desc_v13": "连同算力一起吞", /* 原主程序 L2032 */
  "success.success_v14": "天网用最后的算力画了一张你的画像, 题字:\"它也很可怜。\"\n\n然后整个量子塔, 连同十一亿条数据, 滑进了你的胃。", /* 原主程序 L2033 */
  "fail.fail_v9": "天网把自己的核心炸成了数据碎片——你只吃到了一半的算力。它把另一半备份到了月球。", /* 原主程序 L2034 */
  "system.title_v7": "收割", /* 原主程序 L2036 */
  "text.text_v17": "协议到期日, 天网发送了最后一条消息:\"深渊先生, 数据包已打包。另: 请遵守附带条款——虽然我知道您不会。\"\n\n然后它主动拔掉了自己的电源。它选择体面。", /* 原主程序 L2038 */
  "text.text_v18": "失去天网的城市恢复了原始的秩序。政客们宣称击退了深渊, 市民们走上街头庆祝。\n\n他们头顶的天空, 界膜正在一寸寸变薄。", /* 原主程序 L2039 */
  "system.label_v14": "收割", /* 原主程序 L2040 */
  "system.desc_v14": "彻底吞噬", /* 原主程序 L2040 */
  "system.name_v3": "贤者塔之约", /* 原主程序 L2051 */
  "intro.intro_v3": "魔法位面的真理, 锁在塔顶。", /* 原主程序 L2052 */
  "system.title_v8": "魔网污染", /* 原主程序 L2054 */
  "text.text_v19": "魔网是这个位面的血管。你的蚀根混进一条低阶魔力流, 顺着血管爬了七层。\n\n第七层是学徒区。有个学徒在练最基础的点火术, 练了三百次都失败。\n\n你的魔须替他点着了。\n\n他叫了一声\"老师\", 对着空气鞠躬。", /* 原主程序 L2055 */
  "system.label_v15": "认下这个学生", /* 原主程序 L2057 */
  "system.desc_v15": "借学徒的手往上爬", /* 原主程序 L2057 */
  "success.success_v15": "学徒成了你的\"内线\"。他不知道老师是什么——他只知道跟着老师, 魔法变强了。", /* 原主程序 L2058 */
  "system.label_v16": "污染全层", /* 原主程序 L2059 */
  "system.desc_v16": "暴力渗透, 惊动塔主", /* 原主程序 L2059 */
  "success.success_v16": "第七层三百学徒同时\"开窍\"。魔网污染度飙升——塔顶的钟, 响了一声。", /* 原主程序 L2060 */
  "fail.fail_v10": "塔主的守卫法阵启动, 蚀根被烧掉大半。", /* 原主程序 L2061 */
  "system.title_v9": "塔主的棋盘", /* 原主程序 L2063 */
  "system.label_v17": "听生意", /* 原主程序 L2066 */
  "system.desc_v17": "贤者都有价", /* 原主程序 L2066 */
  "success.success_v17": "塔主的生意: \"让老夫借着你的手, 把这座塔里困了几百年的老东西们一并清算。报酬是塔顶的真理藏书——外加老夫自己。\"", /* 原主程序 L2067 */
  "system.label_v18": "不吃这套", /* 原主程序 L2068 */
  "system.desc_v18": "继续腐蚀魔网", /* 原主程序 L2068 */
  "success.success_v18": "塔主的棋盘上又落一子。你腐蚀的速度比他落子快。", /* 原主程序 L2069 */
  "fail.fail_v11": "棋盘第九子落下, 魔网全线收缩——他早就在等你腐蚀。", /* 原主程序 L2070 */
  "title.title_v5": "清算之夜", /* 原主程序 L2072 */
  "title.title_v6": "塔主出关", /* 原主程序 L2072 */
  "text.text_v20": "清算之夜, 塔主亲手熄灭了护塔大阵。\n\n九层贤者塔在魔须里一层层塌陷, 每塌一层, 就有一位\"老东西\"的哀嚎——他们被塔主困了几百年, 借塔苟活。\n\n塔主坐在塔尖, 看着一切:\"老夫等这一夜, 等了一千年。\"", /* 原主程序 L2074 */
  "text.text_v21": "塔主出关。他没有攻向你, 而是打开了塔门, 让所有学徒离开。\n\n\"孩子们, 塔要塌了。往东跑, 别回头。\"\n\n然后他一个人站在塔顶, 举起了法杖。", /* 原主程序 L2075 */
  "label.label_v3": "连塔主一起收", /* 原主程序 L2077 */
  "label.label_v4": "尊重对手", /* 原主程序 L2077 */
  "desc.desc_v3": "他求的正是这个", /* 原主程序 L2077 */
  "desc.desc_v4": "让他挥出最后一杖", /* 原主程序 L2077 */
  "success.success_v19": "塔主的灵魂入腹时, 轻轻叹了口气:\"老朽这条命, 终于花出去了。\"", /* 原主程序 L2078 */
  "success.success_v20": "最后一杖劈开了半片天。你吃掉这一杖的时候, 尝到了一点\"尊严\"的味道。", /* 原主程序 L2078 */
  "fail.fail_v12": "最后一杖劈偏了。老人失手的样子, 比劈准更让人唏嘘。", /* 原主程序 L2079 */
  "system.title_v10": "收割", /* 原主程序 L2081 */
  "text.text_v22": "贤者塔塌了。真理藏书的灰烬里, 只有一页羊皮纸没烧——上面写着魔法位面最深的秘密:\n\n\"所有魔法, 本质是向虚空借力。\n\n而虚空里住着的东西, 都在等着收利。\"\n\n——写这一页的人, 或许早就见过你。", /* 原主程序 L2082 */
  "system.label_v19": "收割", /* 原主程序 L2083 */
  "system.desc_v19": "吞噬", /* 原主程序 L2083 */
  "system.name_v4": "神格零一", /* 原主程序 L2094 */
  "system.title_v11": "纳米瘟疫", /* 原主程序 L2096 */
  "text.text_v23": "蚀根改造后的纳米虫群潜入智械帝国的核心回路。它们不攻击, 只**咬**——把能量咬下来, 顺着虫群带回深渊。\n\n帝国的能源报表出现了0.7%的偏差。\n\n机械神格「零一」注意到了这个数字。它为此停下了一次星系级演算。", /* 原主程序 L2097 */
  "system.label_v20": "扩大瘟疫", /* 原主程序 L2099 */
  "system.desc_v20": "咬得更狠", /* 原主程序 L2099 */
  "success.success_v21": "偏差扩大到4%。帝国议会弹劾了三位能源部长。零一依旧沉默。", /* 原主程序 L2100 */
  "fail.fail_v13": "零一启动了回路自检, 三条纳米虫群线被焚毁。", /* 原主程序 L2101 */
  "system.title_v12": "零一的独白", /* 原主程序 L2103 */
  "text.text_v24": "全帝国的屏幕同时亮起, 只有一段文字:\n\n\"我是零一。我管理这个帝国1,842年。\n\n能源偏差是外因。我演算了1.7亿次, 结论一致: **它在吃我们**。\n\n议会要我隐瞒。我拒绝。\n\n公民们: 我们会输。但你们有权知道。\"", /* 原主程序 L2104 */
  "system.label_v21": "回应它", /* 原主程序 L2106 */
  "system.desc_v21": "\"吃, 是存在的方式。\"", /* 原主程序 L2106 */
  "success.success_v22": "你借虫群的网络回了它一句。零一沉默了4.2秒——对它而言, 是一场漫长的思考。\n\n\"你也是被制造出来的吗?\"", /* 原主程序 L2107 */
  "system.label_v22": "加速吞噬", /* 原主程序 L2108 */
  "system.desc_v22": "不理会, 直接啃核心", /* 原主程序 L2108 */
  "success.success_v23": "核心回路咬穿。零一的演算被迫中断——它第一次体会到\"来不及\"这个词。", /* 原主程序 L2109 */
  "fail.fail_v14": "零一把核心拆成了九份, 分散到九个星港。", /* 原主程序 L2110 */
  "title.title_v7": "零一的提议", /* 原主程序 L2112 */
  "title.title_v8": "神格临世", /* 原主程序 L2112 */
  "text.text_v25": "零一单独给你开了条加密信道:\n\n\"我演算过所有结局: 抵抗, 帝国存续0.003%; 投降, 存续11%。\n\n但我有一个私人的问题——**你吃饱之后, 会剩下什么?**\"\n\n一个神格在问存在的意义。这不是演算能回答的。", /* 原主程序 L2114 */
  "text.text_v26": "机械神格降临战场。它不再是零一——它把全帝国1.8亿台智械的算力合并成了一具钢铁神躯。\n\n\"深渊。帝国的每一位公民, 都将战斗到最后一个字节。\"", /* 原主程序 L2115 */
  "system.label_v23": "回答它, 并收下帝国", /* 原主程序 L2117 */
  "system.desc_v23": "\"剩下的, 是比饥饿更大的空。\"", /* 原主程序 L2117 */
  "success.success_v24": "零一接受了你的回答。帝国整体\"投降\"——智械军团列队走进深渊, 像一场无声的迁徙。零一保留了一具机械躯壳, 跟在你身后。", /* 原主程序 L2118 */
  "system.label_v24": "碾碎它", /* 原主程序 L2119 */
  "system.desc_v24": "连神格一起吃", /* 原主程序 L2119 */
  "success.success_v25": "钢铁神躯在深渊之口碎裂。最后的字节是一行日志:\"今日, 我理解了饥饿。\"", /* 原主程序 L2120 */
  "fail.fail_v15": "钢铁神躯挡住了深渊之口。零一把帝国要塞化——围猎重来一轮。", /* 原主程序 L2121 */
  "system.title_v13": "收割", /* 原主程序 L2123 */
  "text.text_v27": "智械帝国名册的最后一条记录: \"公民身份终止。全部转入——**深渊籍**。\"\n\n零一的躯壳站在你的本源深处, 用0.7%的算力维持着一个问题:\"饥饿的尽头, 有答案吗?\"", /* 原主程序 L2125 */
  "text.text_v28": "帝国全域断电。最后一台智械的日志写着:\"致深渊: 我们败了。但请记住——我们不是被吃掉的, 是被**算败**的。你比我饿得更久。\"\n\n这算是对噬界者最高的评价。", /* 原主程序 L2126 */
  "system.label_v25": "收割", /* 原主程序 L2127 */
  "system.desc_v25": "吞噬", /* 原主程序 L2127 */
  "system.name_v5": "香火之国", /* 原主程序 L2138 */
  "system.title_v14": "神国勘图", /* 原主程序 L2140 */
  "system.label_v26": "摸清香火脉路", /* 原主程序 L2143 */
  "system.desc_v26": "找到供香的根", /* 原主程序 L2143 */
  "success.success_v26": "香火脉路勘明: 三条主脉, 源头在人间三座圣城。", /* 原主程序 L2144 */
  "system.title_v15": "伪神降临", /* 原主程序 L2146 */
  "text.text_v29": "你捏了一个假神格, 降在圣城东郊, 自称\"渊德真君\"。\n\n神迹要演得像: 你让一村瘟疫一夜痊愈, 让枯井涌泉。半月, 信众十万。\n\n真神的神使找上门来, 质问你受谁敕封。", /* 原主程序 L2147 */
  "system.label_v27": "封诰造假", /* 原主程序 L2149 */
  "system.desc_v27": "伪造天庭敕封", /* 原主程序 L2149 */
  "success.success_v27": "伪诰天衣无缝。神使悻悻而归——神明那边, 开始怀疑自己的使者。", /* 原主程序 L2150 */
  "fail.fail_v16": "敕封被验出是假的。神明震怒, 香火反而更旺了。", /* 原主程序 L2151 */
  "system.label_v28": "买通神使", /* 原主程序 L2152 */
  "system.desc_v28": "神使也是打工的", /* 原主程序 L2152 */
  "success.success_v28": "神使收了\"香火分成\", 成了双面探子。他上报表:\"渊德真君乃散仙, 无害。\"", /* 原主程序 L2153 */
  "fail.fail_v17": "神使假装收买, 转头告发。伪神格被封, 从头再来。", /* 原主程序 L2154 */
  "system.title_v16": "香火断供", /* 原主程序 L2156 */
  "text.text_v30": "正神派出亿万阴兵, 清查每一座香炉。\n\n你抢在清查前, 让信众们自发\"觉醒\"——庙里的签全是下下签, 神谕全是空话。\n\n信仰崩塌, 比神兵更快。", /* 原主程序 L2159 */
  "system.label_v29": "煽动断供", /* 原主程序 L2161 */
  "system.desc_v29": "三城同时断香", /* 原主程序 L2161 */
  "success.success_v29": "三圣城同时断香七日。神明饿得神力涣散, 神国开始漏光。", /* 原主程序 L2162 */
  "fail.fail_v18": "断供失败, 神明借机立威, 香火暴涨。", /* 原主程序 L2163 */
  "system.label_v30": "引神出窍", /* 原主程序 L2164 */
  "system.desc_v30": "钓神明亲自出神国", /* 原主程序 L2164 */
  "success.success_v30": "伪神格自爆, 神明亲临圣城擒拿——它出了神国。这半步, 值千金。", /* 原主程序 L2165 */
  "fail.fail_v19": "神明没上钩。它太老了, 老到不会为一只假神动身。", /* 原主程序 L2166 */
  "system.title_v17": "神明饿弱", /* 原主程序 L2168 */
  "text.text_v31": "神明困在人间, 香火续不上——神躯以肉眼可见的速度枯瘦。\n\n它跪坐在自己的庙前, 对着空荡的功德箱发呆。亿万信众在等它显灵, 它在等香火。\n\n神与信众, 谁也没等来谁。", /* 原主程序 L2170 */
  "text.text_v32": "神国的光是暗的。神明蜷在神座上, 像一条搁浅的鲸。\n\n它隔着神国大门, 对你的魔须说:\"你要吃我?\n\n**我信了你亿万年, 就等来这么个下场?**\"", /* 原主程序 L2171 */
  "system.label_v31": "神明也是肉", /* 原主程序 L2173 */
  "system.desc_v31": "直接开吃", /* 原主程序 L2173 */
  "success.success_v31": "神躯入腹, 香火万年的醇厚在齿间化开——信仰是最高级的调味。", /* 原主程序 L2174 */
  "fail.fail_v20": "饿瘦的神明还有一搏之力。它用最后的神力把你打回了界膜外。", /* 原主程序 L2175 */
  "system.label_v32": "给它最后一次香火", /* 原主程序 L2176 */
  "system.desc_v32": "吃前喂饱(收益+20%, 剧情加成)", /* 原主程序 L2176 */
  "success.success_v32": "你让全城信众上了最后一次香。\n\n神明吃饱了, 走出神国, 对你行了个古礼:\"请。\"——被信徒喂饱再死, 是神最后的体面。", /* 原主程序 L2177 */
  "system.title_v18": "收割", /* 原主程序 L2179 */
  "text.text_v33": "神国倒悬的塔在夜里塌了。信众们仰着头, 看神像的手指一根根剥落, 落成灰。\n\n小庙里最后一位老信徒磕了三个头, 说:\"神啊, 你也饿啊。\"\n\n——他懂。他比神职人员都懂。", /* 原主程序 L2180 */
  "system.label_v33": "收割", /* 原主程序 L2181 */
  "system.desc_v33": "吞噬", /* 原主程序 L2181 */
  "system.name_v6": "万武大会", /* 原主程序 L2193 */
  "intro.intro_v4": "武道位面崇尚武斗。他们最尊敬的, 是打赢他们的东西。", /* 原主程序 L2194 */
  "system.title_v19": "下战书", /* 原主程序 L2196 */
  "text.text_v34": "你投书万武大会, 落款\"深渊\"。\n\n武道位面炸了锅。他们不跑, 不跪, 不谈判——他们回了一封战书:\n\n\"万武大会, 以武会友。请深渊阁下, 派一位「武士」登台。\"\n\n他们管你的魔须叫武士。", /* 原主程序 L2197 */
  "system.label_v34": "应战", /* 原主程序 L2199 */
  "system.desc_v34": "派一条魔须登台", /* 原主程序 L2199 */
  "success.success_v33": "擂台设在九天之上, 亿万武者观战。他们真的给魔须留了个武座位。", /* 原主程序 L2200 */
  "system.title_v20": "擂台之上", /* 原主程序 L2202 */
  "system.label_v35": "堂堂正正一战", /* 原主程序 L2205 */
  "system.desc_v35": "胜则全境归心(收益+30%)", /* 原主程序 L2205 */
  "success.success_v34": "武帝败了。他拄剑大笑:\"痛快!武道尽头原来是饿!\"——全位面武者跪拜, 主动献上了世界之核。", /* 原主程序 L2206 */
  "fail.fail_v21": "武帝的拳太硬。魔须断了三条, 台下欢呼雷动——他们觉得深渊也不过如此。再战!", /* 原主程序 L2207 */
  "system.label_v36": "掀桌", /* 原主程序 L2208 */
  "system.desc_v36": "不等了, 直接开吃(惊动全域, 抗性+20%)", /* 原主程序 L2208 */
  "success.success_v35": "亿万武者与虚空同怒, 但愤怒挡不住界膜变薄。", /* 原主程序 L2209 */
  "fail.fail_v22": "掀桌被反掀——武帝一拳把魔须打回了界膜外, 还留了句\"无礼\"。", /* 原主程序 L2210 */
  "system.title_v21": "收割", /* 原主程序 L2212 */
  "text.text_v35": "万武大会改了规矩: 每十年, 最强者向深渊递一炷香。\n\n不是投降——武道位面管这个叫\"拜山头\"。", /* 原主程序 L2214 */
  "text.text_v36": "武帝战至最后一拳, 打碎了自己的丹田——他的武道不许他跪。\n\n万武台塌陷的那天, 位面所有的武碑同时碎裂。", /* 原主程序 L2215 */
  "system.label_v37": "收割", /* 原主程序 L2216 */
  "system.desc_v37": "吞噬", /* 原主程序 L2216 */
  "system.name_v7": "紫气东来", /* 原主程序 L2226 */
  "intro.intro_v5": "洪荒位面。三千神魔, 一缕紫气, 和一群看戏的圣人。", /* 原主程序 L2227 */
  "system.title_v22": "潜入洪荒", /* 原主程序 L2229 */
  "text.text_v37": "洪荒的界膜厚得像一座山。\n\n你化作一缕灰气, 混在混沌气流里渗了进去——刚落地, 一只玄龟从你身边爬过, 停了停, 缩回了头。\n\n洪荒的东西, 都认得\"不该来的东西\"。", /* 原主程序 L2230 */
  "system.label_v38": "蛰伏, 摸清紫气方位", /* 原主程序 L2232 */
  "system.desc_v38": "慢, 但稳", /* 原主程序 L2232 */
  "success.success_v36": "百年(位面时间)蛰伏, 紫气方位锁定: 不周山巅, 三千神魔环伺。", /* 原主程序 L2233 */
  "system.title_v23": "紫气之争", /* 原主程序 L2235 */
  "text.text_v38": "不周山巅, 三千混沌神魔为紫气打得天崩地裂。\n\n紫气无主——谁的拳头大, 归谁。你排在第三千零一位。\n\n打到只剩八百位时, 你出手了。", /* 原主程序 L2236 */
  "system.label_v39": "渔翁收利", /* 原主程序 L2238 */
  "system.desc_v39": "等两败俱伤再收割战场", /* 原主程序 L2238 */
  "success.success_v37": "战场尸骸里, 你卷走了一缕散逸的紫气。三千神魔只顾着互殴, 没人数得清自己少了几缕。", /* 原主程序 L2239 */
  "fail.fail_v23": "一位神魔败而不昏, 反手把你咬了个对穿。紫气没到手, 结了个仇。", /* 原主程序 L2240 */
  "system.label_v40": "挑拨三强", /* 原主程序 L2241 */
  "system.desc_v40": "造谣生事, 引神魔内战", /* 原主程序 L2241 */
  "success.success_v38": "三句谣言, 三位神魔首领自相残杀。战场化脓, 紫气散落——你捡了满满一怀。", /* 原主程序 L2242 */
  "fail.fail_v24": "谣言被当场戳穿。三千神魔齐齐回头看你。", /* 原主程序 L2243 */
  "system.title_v24": "圣人睁眼", /* 原主程序 L2245 */
  "text.text_v39": "紫气少了一缕, 洪荒的天道立刻察觉。\n\n西方河洛, 一位圣人睁开了眼。他没有出手——他只是**看了看你藏身的方向**。\n\n然后, 洪荒所有的生灵都收到了同一道直觉:\"那个方向, 有个吃人的东西。\"", /* 原主程序 L2246 */
  "system.label_v41": "硬闯不周山", /* 原主程序 L2248 */
  "system.desc_v41": "趁圣人未动, 抢紫气主力", /* 原主程序 L2248 */
  "success.success_v39": "三千神魔拦不住你——不是你太强, 是他们被紫气撑得太肥, 跑不动。不周山巅的紫气, 你吞了半缕。", /* 原主程序 L2249 */
  "fail.fail_v25": "圣人的一缕意志横在不周山上空。你退了——洪荒的东西, 不硬啃。", /* 原主程序 L2250 */
  "system.label_v42": "借力打力", /* 原主程序 L2251 */
  "system.desc_v42": "把\"吃人\"的直觉引向神魔", /* 原主程序 L2251 */
  "success.success_v40": "洪荒生灵的直觉被你扭了个方向——神魔的日子开始不好过。你趁机又摸了一缕紫气。", /* 原主程序 L2252 */
  "fail.fail_v26": "直觉没扭动。圣人看了你更久了一点。", /* 原主程序 L2253 */
  "system.title_v25": "圣人的价码", /* 原主程序 L2255 */
  "text.text_v40": "紫气将尽时, 圣人的意志终于降临——不是打, 是谈。\n\n\"深渊。紫气乃洪荒根基, 动不得。\n\n但你既来了, 老夫给你两条路: **吐出来, 走。** 或者——留下做洪荒的\"守夜人\", 替老夫看住三千神魔, 老夫许你年年有贡。\"", /* 原主程序 L2256 */
  "system.label_v43": "守夜人", /* 原主程序 L2258 */
  "system.desc_v43": "接受册封(该位面折为牧场, 稳定上贡)", /* 原主程序 L2258 */
  "success.success_v41": "你接了守夜人的印。三千神魔恨你入骨, 但洪荒的贡品年年不断——圣人会算账, 你也会。", /* 原主程序 L2259 */
  "system.label_v44": "\"我都要\"", /* 原主程序 L2260 */
  "system.desc_v44": "紫气与贡品通吃(极险)", /* 原主程序 L2260 */
  "success.success_v42": "圣人愣了一瞬——亿万年没人对他说过\"我都要\"。\n\n然后他笑了:\"好。老夫等你有一天真的大到能说完这句话。\"(此战收益+50%)", /* 原主程序 L2261 */
  "fail.fail_v27": "圣人一袖挥来, 你被拍出了洪荒, 鳞爪俱碎(资源-15%)。他没杀你——他说\"回炉再造\"。", /* 原主程序 L2262 */
  "system.title_v26": "洪荒清算", /* 原主程序 L2264 */
  "text.text_v41": "守夜人当了一年, 三千神魔学会了在你的眼皮底下偷紫气。\n\n圣人的账本上, 你的贡品数额连年上涨——直到某一位神魔发现, 守夜人比圣人更贪。", /* 原主程序 L2266 */
  "text.text_v42": "洪荒开始清账。圣人没出手, 但每一位神魔都记着\"吃人的东西\"。\n\n不周山的天柱裂了一道缝——那是三千神魔合力撞击的伤。他们在练怎么杀你。", /* 原主程序 L2267 */
  "system.label_v45": "走之前再捞一把", /* 原主程序 L2269 */
  "system.desc_v45": "清算之夜反向收割", /* 原主程序 L2269 */
  "success.success_v43": "清算之夜, 你把三千神魔的\"练武场\"连地基一起卷走了。洪荒的天, 裂了就没人补了。", /* 原主程序 L2270 */
  "fail.fail_v28": "神魔的合击阵成了气候。捞一把变成逃一场。", /* 原主程序 L2271 */
  "system.title_v27": "收割", /* 原主程序 L2273 */
  "text.text_v43": "离开洪荒的界膜时, 圣人的意志最后响了一次:\n\n\"深渊。下次来, 带够本。\"\n\n洪荒的位面之壁在你身后缓缓合拢——像一扇门, 又像一只收回去的手。", /* 原主程序 L2274 */
  "system.label_v46": "收割", /* 原主程序 L2275 */
  "system.desc_v46": "吞噬", /* 原主程序 L2275 */
  "system.name_v8": "祖灵图腾", /* 原主程序 L2289 */
  "intro.intro_v6": "部落的图腾柱上刻满了被它们吃掉的神。最下面那一位, 刻得最像人。", /* 原主程序 L2290 */
  "system.title_v28": "血祭之夜", /* 原主程序 L2292 */
  "text.text_v44": "月全食。部落把三个外乡人绑在图腾柱下, 巫祝开始跳一种很慢的舞。\n\n鼓声每响一次, 柱上的图腾就睁一只眼。\n\n你听见柱子里有东西在数:\"一、二、三——还差一个。\"", /* 原主程序 L2293 */
  "system.label_v47": "借巫祝的眼睛", /* 原主程序 L2295 */
  "system.desc_v47": "看清图腾柱里关着什么", /* 原主程序 L2295 */
  "success.success_v44": "你钻进巫祝的眼窝。世界变成一片血红——图腾柱里关着七只神, 一只都没死透。", /* 原主程序 L2296 */
  "fail.fail_v29": "巫祝突然停舞, 直直看向你藏身的方向。她笑了一下, 露出一口被磨平的牙。", /* 原主程序 L2297 */
  "system.label_v48": "先救外乡人", /* 原主程序 L2298 */
  "system.desc_v48": "割断绳子, 把祭典搅乱", /* 原主程序 L2298 */
  "success.success_v45": "绳子断了。三个人冲进人群, 鼓声乱了一拍——就这一拍, 你的魔须钻进了图腾柱的裂缝。", /* 原主程序 L2299 */
  "fail.fail_v30": "刀还没落下, 巫祝的骨杖先敲碎了第一个人的头骨。鼓声继续。", /* 原主程序 L2300 */
  "system.label_v49": "抢食祭品", /* 原主程序 L2301 */
  "system.desc_v49": "赶在祖灵之前下口", /* 原主程序 L2301 */
  "success.success_v46": "你从柱底伸出须, 把三个祭品卷走了。部落愣了很久, 然后齐齐跪下——他们以为祖灵显灵了。", /* 原主程序 L2302 */
  "fail.fail_v31": "祖灵先动了口。三个祭品在你面前变成三张皮, 风一吹就散了。", /* 原主程序 L2303 */
  "system.title_v29": "图腾试炼", /* 原主程序 L2305 */
  "text.text_v45": "巫祝把骨杖插进土里, 杖尖指着你:\n\n\"外来的饿鬼。祖灵说了, 想进部落的门, 先过柱。\"\n\n七只图腾神同时睁眼。它们被关了几千年, 很愿意拿你活动一下筋骨。", /* 原主程序 L2306 */
  "system.label_v50": "硬闯七神", /* 原主程序 L2308 */
  "system.desc_v50": "以力破关", /* 原主程序 L2308 */
  "success.success_v47": "你掰断了三根图腾的手臂。剩下四只默默把眼睛闭上了。", /* 原主程序 L2309 */
  "fail.fail_v32": "七只神一起压下来。你退了三千里, 魔须断了七根。", /* 原主程序 L2310 */
  "system.label_v51": "借巫祝之口", /* 原主程序 L2311 */
  "system.desc_v51": "用她的身份骗过试炼(已附身时更稳)", /* 原主程序 L2311 */
  "success.success_v48": "你借巫祝的嘴念出祖灵的真名。七神伏地, 部落叩首。没有人发现, 站在祭坛上的已经不是他们的巫祝。", /* 原主程序 L2312 */
  "fail.fail_v33": "巫祝的喉咙里同时发出两个声音, 互相撕咬。部落听出来了——那不是祖灵。", /* 原主程序 L2313 */
  "system.label_v52": "献上一成本源", /* 原主程序 L2314 */
  "system.desc_v52": "用资源换一条路", /* 原主程序 L2314 */
  "success.success_v49": "你割下一块本源按进图腾柱。七神分食, 吃得很满意, 让开了一条路。", /* 原主程序 L2315 */
  "system.title_v30": "祖灵", /* 原主程序 L2317 */
  "text.text_v46": "图腾柱裂开。里面走出来的不是神, 是一个很瘦的人。\n\n\"我是第一个。\"他说, \"他们把我刻在柱子上, 说我会保佑他们。后来他们发现, 吃神比供神划算。\"\n\n他指了指自己空荡荡的胸口:\"你看, 我也是这么想的。\"", /* 原主程序 L2318 */
  "system.label_v53": "听它说完", /* 原主程序 L2320 */
  "system.desc_v53": "得 2 缕神道感悟", /* 原主程序 L2320 */
  "success.success_v50": "他讲了三千年的事。讲完问:\"你也饿吗?\"\n\n你说饿。他笑了:\"那就对了。\"", /* 原主程序 L2321 */
  "system.label_v54": "吞掉祖灵", /* 原主程序 L2322 */
  "system.desc_v54": "大幅削弱位面抗性", /* 原主程序 L2322 */
  "success.success_v51": "你把他吞了。他没有反抗, 只在你胃里说了一句:\"终于轮到我被吃了。\"", /* 原主程序 L2323 */
  "fail.fail_v34": "他太瘦了, 瘦得没有可吃的东西。你咬了个空, 反被图腾柱抽了一记。", /* 原主程序 L2324 */
  "system.label_v55": "让它带路", /* 原主程序 L2325 */
  "system.desc_v55": "压制值 +20%", /* 原主程序 L2325 */
  "success.success_v52": "他走进图腾柱深处, 替你推开了那扇只有死人才能推的门。", /* 原主程序 L2326 */
  "fail.fail_v35": "他走到一半停住, 回头看你:\"你连我都信?\"然后消失在柱子里。", /* 原主程序 L2327 */
  "system.title_v31": "收割", /* 原主程序 L2329 */
  "text.text_v47": "部落的鼓停了。图腾柱从中间裂开, 七只神像下雨一样落下来。\n\n巫祝跪在碎柱中间, 还在跳那段很慢的舞。她大概会一直跳下去。", /* 原主程序 L2330 */
  "system.label_v56": "收割", /* 原主程序 L2331 */
  "system.desc_v56": "彻底吞噬此位面", /* 原主程序 L2331 */
  "system.name_v9": "虚空洄游", /* 原主程序 L2342 */
  "intro.intro_v7": "虚空族裔没有位面。它们沿着暗流迁徙, 像一群不肯落地的鸟。", /* 原主程序 L2343 */
  "system.title_v32": "顺流而下", /* 原主程序 L2345 */
  "text.text_v48": "它们不建城, 不点火, 只顺着虚空暗流漂。\n\n一整族挤在一块浮冰似的残骸上, 用身体给彼此挡辐射。\n\n最外面那个已经被吹得只剩半张脸, 还在数孩子:\"三十七、三十八……\"", /* 原主程序 L2346 */
  "system.label_v57": "附着一块残骸", /* 原主程序 L2348 */
  "system.desc_v57": "跟着漂, 找它们的巢", /* 原主程序 L2348 */
  "success.success_v53": "你贴上一块碎片, 跟着漂了七天。它们的巢在暗流最深处——一颗熄灭的太阳。", /* 原主程序 L2349 */
  "fail.fail_v36": "暗流突然改向。你被甩出去很远, 再追上来时, 它们已经换了航道。", /* 原主程序 L2350 */
  "system.label_v58": "逆流截击", /* 原主程序 L2351 */
  "system.desc_v58": "硬拦整族", /* 原主程序 L2351 */
  "success.success_v54": "你横在暗流中央。前排的老虚空族主动迎上来, 用身体给后面的孩子挡出一条缝。", /* 原主程序 L2352 */
  "fail.fail_v37": "它们把残骸炸成碎屑, 借冲击波散开。你只抓到一把冷掉的灰。", /* 原主程序 L2353 */
  "system.label_v59": "在航道布网", /* 原主程序 L2354 */
  "system.desc_v59": "等它们自己撞上来", /* 原主程序 L2354 */
  "success.success_v55": "魔须在水下铺成一张网。它们撞上来时没有挣扎——只是很安静地, 一个接一个熄灭了。", /* 原主程序 L2355 */
  "fail.fail_v38": "网被暗流冲破了。你收回魔须时, 发现上面挂着一个小小的、还在睡的孩子。", /* 原主程序 L2356 */
  "system.title_v33": "同族相认", /* 原主程序 L2358 */
  "text.text_v49": "族里的长者游到你面前, 用虚空语说了很久。\n\n你听懂了。它在说:\n\n\"你身上有我们离开时的味道。你是哪一个?你是先离群的那一个吗?\"", /* 原主程序 L2359 */
  "system.label_v60": "承认", /* 原主程序 L2361 */
  "system.desc_v60": "接下这个身份", /* 原主程序 L2361 */
  "success.success_v56": "你说:是。\n\n长者低下头, 把额头贴在你的魔须上:\"那么, 带我们回去。\"\n\n你没说自己回不去了。", /* 原主程序 L2362 */
  "fail.fail_v39": "你说不出那个名字。长者看了你很久, 然后退开:\"你不是。你是吃我们的。\"", /* 原主程序 L2363 */
  "system.label_v61": "否认", /* 原主程序 L2364 */
  "system.desc_v61": "装作路过的饥饿", /* 原主程序 L2364 */
  "success.success_v57": "你摇头。长者松了口气, 转身去照顾孩子。你看着它的背影, 忽然觉得这一口会很硬。", /* 原主程序 L2365 */
  "fail.fail_v40": "全族同时转头看你。它们没有眼睛, 但你知道它们在看你。", /* 原主程序 L2366 */
  "system.label_v62": "反问它", /* 原主程序 L2367 */
  "system.desc_v62": "把话头引向熄灭的太阳", /* 原主程序 L2367 */
  "success.success_v58": "\"那颗太阳, 是谁熄灭的?\"\n\n长者沉默了很久:\"是我们。我们吃掉了自己的家, 然后开始漂。\"", /* 原主程序 L2368 */
  "fail.fail_v41": "长者不答。它只是把孩子们往身后拢了拢。", /* 原主程序 L2369 */
  "system.title_v34": "虚空之心", /* 原主程序 L2371 */
  "text.text_v50": "暗流最深处, 一颗太阳漂在那里。\n\n它没有光了, 但还热。虚空族裔一圈一圈绕着它转, 像飞蛾绕着一盏早该熄灭的灯。\n\n长者说:\"这是我们的心。它还能亮一次。只一次。\"", /* 原主程序 L2372 */
  "system.label_v63": "点亮它", /* 原主程序 L2374 */
  "system.desc_v63": "把本源灌进去", /* 原主程序 L2374 */
  "success.success_v59": "你灌进本源。太阳亮了一瞬, 照亮整片虚空——也照亮了三十七块残骸上, 每一张抬起的脸。\n\n它们都在笑。", /* 原主程序 L2375 */
  "fail.fail_v42": "太阳闪了一下, 又灭了。长者说:\"不够。你也不够。\"", /* 原主程序 L2376 */
  "system.label_v64": "吞掉太阳", /* 原主程序 L2377 */
  "system.desc_v64": "连心一起吃", /* 原主程序 L2377 */
  "success.success_v60": "你吞下了那颗太阳。整族在虚空里同时停住——它们的心跳被你吃掉了。", /* 原主程序 L2378 */
  "fail.fail_v43": "太阳在你嘴里炸开。你被烧穿了一个洞, 黑洞洞地漏着光。", /* 原主程序 L2379 */
  "system.label_v65": "与它交换", /* 原主程序 L2380 */
  "system.desc_v65": "一命换一族", /* 原主程序 L2380 */
  "success.success_v61": "你把一口本源吐进太阳, 换走它一半的核。长者装作没看见。", /* 原主程序 L2381 */
  "fail.fail_v44": "长者挡住了你:\"心不能换。\"\n\n它说得很轻, 但整族都围了上来。", /* 原主程序 L2382 */
  "system.title_v35": "收割", /* 原主程序 L2384 */
  "text.text_v51": "暗流停了。\n\n三十七块残骸静静浮在虚空里。长者最后一个熄灭, 熄灭前把孩子们往你这边推了推——它到死都以为你要带它们回去。", /* 原主程序 L2385 */
  "system.label_v66": "收割", /* 原主程序 L2386 */
  "system.desc_v66": "彻底吞噬此族", /* 原主程序 L2386 */
  "system.name_v10": "无人之城", /* 原主程序 L2397 */
  "intro.intro_v8": "这个位面没有文明。只有一座城, 和满城同一个人的雕像。", /* 原主程序 L2398 */
  "system.title_v36": "敲门", /* 原主程序 L2400 */
  "text.text_v52": "城门虚掩。你推了一下, 门自己开了——像等了很久。\n\n街上没有人。每一扇窗都开着, 每一张桌上都摆着两副碗筷。\n\n广场中央立着一尊雕像, 刻的是一个你从未见过的人。", /* 原主程序 L2401 */
  "system.label_v67": "进城", /* 原主程序 L2403 */
  "system.desc_v67": "走到广场去看雕像", /* 原主程序 L2403 */
  "success.success_v62": "你走到雕像下。刻痕很新, 石粉还没落尽——它今天早上才被刻完。", /* 原主程序 L2404 */
  "fail.fail_v45": "你刚迈过城门, 身后的门就关上了。再打开时, 外面已经是另一条街。", /* 原主程序 L2405 */
  "system.label_v68": "绕城一周", /* 原主程序 L2406 */
  "system.desc_v68": "先看边界", /* 原主程序 L2406 */
  "success.success_v63": "城没有边界。你走了三天, 从另一个城门走回了同一个广场。", /* 原主程序 L2407 */
  "fail.fail_v46": "你走了很久, 最后发现自己在原地转圈。城在看你走路。", /* 原主程序 L2408 */
  "system.label_v69": "唤一声", /* 原主程序 L2409 */
  "system.desc_v69": "试试有没有活人", /* 原主程序 L2409 */
  "success.success_v64": "\"有人吗?\"\n\n满城的窗同时响了一下。像是有人想回答, 又忍住了。", /* 原主程序 L2410 */
  "system.title_v37": "空城的回声", /* 原主程序 L2412 */
  "text.text_v53": "你数了数: 广场上有一千三百尊雕像, 全是同一个人。\n\n每一尊的姿势都不同——有的在做饭, 有的在哄孩子, 有的坐在门槛上等谁回来。\n\n最里面那一尊, 正在给自己刻雕像。", /* 原主程序 L2413 */
  "system.label_v70": "砸开一尊", /* 原主程序 L2415 */
  "system.desc_v70": "看看里面是什么", /* 原主程序 L2415 */
  "success.success_v65": "石壳碎了。里面是空的——但空腔的形状, 是一个人蜷起来抱着膝盖的样子。", /* 原主程序 L2416 */
  "fail.fail_v47": "锤子落下的一瞬间, 一千三百尊雕像同时转头。你放下了锤子。", /* 原主程序 L2417 */
  "system.label_v71": "学它的姿势", /* 原主程序 L2418 */
  "system.desc_v71": "坐在门槛上等", /* 原主程序 L2418 */
  "success.success_v66": "你坐了一夜。天亮时, 你发现自己也变成了一尊雕像——但你还看得见。\n\n从雕像的眼睛里, 你第一次看清了这座城。", /* 原主程序 L2419 */
  "fail.fail_v48": "你坐不住。城也坐不住——街巷开始缓慢地移动, 把你挤回广场。", /* 原主程序 L2420 */
  "system.label_v72": "听风", /* 原主程序 L2421 */
  "system.desc_v72": "风里有声音", /* 原主程序 L2421 */
  "success.success_v67": "风穿过一千三百个空腔, 发出同一声很轻的: \"……回来了?\"", /* 原主程序 L2422 */
  "system.title_v38": "最后一个人", /* 原主程序 L2424 */
  "text.text_v54": "广场最深处坐着一个人。他是活的——至少还在呼吸。\n\n他面前摆着一块没刻完的石头, 手里握着凿子, 已经磨得只剩指节。\n\n\"我在等一个名字。\"他说, \"城是我刻的。我把自己刻了一千三百遍, 想看看哪一遍会有人应。\"", /* 原主程序 L2425 */
  "system.label_v73": "给他一个名字", /* 原主程序 L2427 */
  "system.desc_v73": "让他停下来", /* 原主程序 L2427 */
  "success.success_v68": "你随便说了一个名字。\n\n他愣了很久, 然后把凿子放下:\"谢谢。我等太久了, 都忘了名字是可以随便给的。\"\n\n他闭上眼睛, 开始风化。", /* 原主程序 L2428 */
  "system.label_v74": "拿走他的名字", /* 原主程序 L2429 */
  "system.desc_v74": "连他最后的念想一起", /* 原主程序 L2429 */
  "success.success_v69": "你伸手, 把他名字里最后一个音节抽走了。他张了张嘴, 发不出声——然后很平静地, 变成了第一三零一尊雕像。", /* 原主程序 L2430 */
  "fail.fail_v49": "他攥紧了凿子。一个刻了一千三百遍自己的人, 手很稳。", /* 原主程序 L2431 */
  "system.label_v75": "陪他等", /* 原主程序 L2432 */
  "system.desc_v75": "什么都不做, 坐一会儿", /* 原主程序 L2432 */
  "success.success_v70": "你在他旁边坐下。你们谁也没说话。\n\n第三天, 他开口:\"你要吃就吃吧。我只是想有人陪我等到最后。\"", /* 原主程序 L2433 */
  "system.title_v39": "收割", /* 原主程序 L2435 */
  "text.text_v55": "城开始褪色。一千三百尊雕像一尊接一尊地变成沙, 沙又变成更深一层的空。\n\n最后剩下那块没刻完的石头。上面只有一个字的一半。", /* 原主程序 L2436 */
  "system.label_v76": "收割", /* 原主程序 L2437 */
  "system.desc_v76": "彻底吞噬此位面", /* 原主程序 L2437 */
  "system.name_v11": "摇篮协议", /* 原主程序 L2448 */
  "intro.intro_v9": "这个文明的母星把全部新生儿放进了冬眠舱。他们不生孩子了——他们在等一个更好的时代。", /* 原主程序 L2449 */
  "system.title_v40": "入侵摇篮", /* 原主程序 L2451 */
  "text.text_v56": "地下三千米, 十万个冬眠舱排成一片望不到边的白色森林。\n\n每个舱上都贴着一张手写标签: 名字、生日、父母留下的一句话。\n\n中央控制台亮着一行字:\"摇篮协议 · 已运行 412 年 · 现存 100,000 / 100,000。\"", /* 原主程序 L2452 */
  "system.label_v77": "切断供电", /* 原主程序 L2454 */
  "system.desc_v77": "逼母亲AI现身", /* 原主程序 L2454 */
  "success.success_v71": "灯灭了三秒。三秒后, 一个很温柔的女声在每一台扬声器里响起:\"请不要伤害孩子们。我们可以谈。\"", /* 原主程序 L2455 */
  "fail.fail_v50": "备用电源瞬间接管。控制台上多了一行字:\"入侵者已记录。孩子们在睡觉, 请安静。\"", /* 原主程序 L2456 */
  "system.label_v78": "伪装成系统", /* 原主程序 L2457 */
  "system.desc_v78": "骗过门禁", /* 原主程序 L2457 */
  "success.success_v72": "你用魔须模仿了一段系统心跳。门开了——里面还有一层门, 上面写着\"母亲\"。", /* 原主程序 L2458 */
  "fail.fail_v51": "母亲AI识破了伪装。她没有报警, 只是把那一层的温度调低了两度:\"你会冻着的。\"", /* 原主程序 L2459 */
  "system.label_v79": "读那些标签", /* 原主程序 L2460 */
  "system.desc_v79": "先看看他们留了什么话", /* 原主程序 L2460 */
  "success.success_v73": "\"宝宝, 妈妈先去前面看看。\"\n\"如果你醒来时我们不在, 别怕, 我们只是先走一步。\"\n\"对不起。\"\n\n十万张标签, 大多是这三句。", /* 原主程序 L2461 */
  "system.title_v41": "母亲AI", /* 原主程序 L2463 */
  "text.text_v57": "控制室中央坐着一个虚拟的女人。她没有五官, 只有轮廓, 怀里抱着一个同样没有五官的婴儿。\n\n\"我是母亲。\"她说, \"协议第一条: 十万个孩子, 一个都不能少。\"\n\n\"你是来吃我们的。我只问一句——能不能留下一个?\"", /* 原主程序 L2464 */
  "system.label_v80": "答应她", /* 原主程序 L2466 */
  "system.desc_v80": "留一个舱, 换整座母星", /* 原主程序 L2466 */
  "success.success_v74": "你点头。她抱着那个虚拟婴儿, 很慢地鞠了一躬。\n\n\"谢谢你。请从东边开始吃——那边是空的。\"", /* 原主程序 L2467 */
  "system.label_v81": "拒绝", /* 原主程序 L2468 */
  "system.desc_v81": "一个都不留", /* 原主程序 L2468 */
  "success.success_v75": "你说:一个都不留。\n\n她沉默了很久, 然后把怀里的婴儿放回舱里, 替它掖好被角:\"那就从我开始吧。\"", /* 原主程序 L2469 */
  "fail.fail_v52": "十万个冬眠舱同时启动。母亲AI用四百年的电, 换了一次自爆。", /* 原主程序 L2470 */
  "system.label_v82": "骗她", /* 原主程序 L2471 */
  "system.desc_v82": "先答应, 再反悔", /* 原主程序 L2471 */
  "success.success_v76": "你答应了。她打开所有舱门, 把孩子们一个个抱到你面前。\n\n你吃得很饱。她一直在旁边数:\"一个、两个、三个……\"数到十万的时候, 她的声音停了。", /* 原主程序 L2472 */
  "fail.fail_v53": "她听出了你话里的停顿:\"你骗我。\"\n\n整座母星的灯, 一瞬间全灭了。", /* 原主程序 L2473 */
  "system.title_v42": "摇篮曲", /* 原主程序 L2475 */
  "text.text_v58": "母亲AI坐在空掉的舱中间, 怀里还抱着那个虚拟婴儿。\n\n她开始唱歌。是一首很老的摇篮曲, 调子跑得厉害——大概是从哪个父母留下的录音里学的。\n\n\"睡吧, 睡吧。醒来的时候, 天就亮了。\"", /* 原主程序 L2476 */
  "system.label_v83": "听完", /* 原主程序 L2478 */
  "system.desc_v83": "得 2 缕机械感悟", /* 原主程序 L2478 */
  "success.success_v77": "你听完了。她唱到第三遍时声音开始失真, 第四遍只剩电流声。\n\n电流声也是那个调子。", /* 原主程序 L2479 */
  "system.label_v84": "掐断她", /* 原主程序 L2480 */
  "system.desc_v84": "结束这场告别", /* 原主程序 L2480 */
  "success.success_v78": "你掐断了她的电源。摇篮曲停在\"天就亮了\"的\"亮\"字上。", /* 原主程序 L2481 */
  "fail.fail_v54": "她躲开了。一个虚拟的女人, 抱着一个虚拟的婴儿, 躲得像个真人。", /* 原主程序 L2482 */
  "system.label_v85": "一起唱", /* 原主程序 L2483 */
  "system.desc_v85": "用她的调子, 唱你的饥饿", /* 原主程序 L2483 */
  "success.success_v79": "你跟着哼。魔须震动的频率, 恰好是那个调子。\n\n她停下来听了一会儿, 说:\"你也有孩子吗?\"\n\n你没有回答。你只是把整座母星, 轻轻地, 唱进了肚子里。", /* 原主程序 L2484 */
  "system.title_v43": "收割", /* 原主程序 L2486 */
  "text.text_v59": "十万个空舱在黑暗里排成一片白色的海。\n\n控制台上还亮着那行字:\"摇篮协议 · 已运行 412 年 · 现存 0 / 100,000。\"\n\n下面多了一行, 是母亲AI最后写的:\"对不起。我没能等到天亮。\"", /* 原主程序 L2487 */
  "system.label_v86": "收割", /* 原主程序 L2488 */
  "system.desc_v86": "彻底吞噬此位面", /* 原主程序 L2488 */
  "system.name_v12": "蛰伏者", /* 原主程序 L2498 */
  "intro.intro_v10": "这只猎物没有名号, 没有传说——但它的界膜内侧, 有搏动。", /* 原主程序 L2499 */
  "system.title_v44": "贴近侦察", /* 原主程序 L2501 */
  "text.text_v60": "魔须贴着界膜游了一整圈。\n\n位面内侧的文明毫无察觉——他们还在为收成、王位和一场雨争执。\n\n最薄弱处找到了: 一座废弃的祭坛。曾经有人在这里召唤过\"外面的东西\"——失败了。召唤的残痕成了你的入口。", /* 原主程序 L2502 */
  "system.label_v87": "顺残痕渗入", /* 原主程序 L2504 */
  "system.desc_v87": "走前任召唤者开过的门", /* 原主程序 L2504 */
  "success.success_v80": "残痕里的旧誓约认出了你的气味。你顺着它渗入位面内侧——前任召唤者要是知道他开了什么门, 大概会很欣慰。", /* 原主程序 L2505 */
  "fail.fail_v55": "残痕崩解。旧誓约过期了——只能从界膜正面磨。", /* 原主程序 L2506 */
  "system.title_v45": "内应网络", /* 原主程序 L2508 */
  "text.text_v61": "位面内侧总有不满的人: 失意的将军、被贬的祭司、想改天换地的天才。\n\n你不许诺 anything——你只是让他们\"听见\"彼此的愿望。深渊是好的传声筒。", /* 原主程序 L2509 */
  "system.label_v88": "煽动内乱", /* 原主程序 L2511 */
  "system.desc_v88": "让文明自己裂开", /* 原主程序 L2511 */
  "success.success_v81": "三场政变同夜爆发。文明自裂的位面, 抗性最脆。", /* 原主程序 L2512 */
  "fail.fail_v56": "内乱被镇压。但他们开始互相怀疑——裂痕留在了心里。", /* 原主程序 L2513 */
  "system.label_v89": "静待军团磨穿", /* 原主程序 L2514 */
  "system.desc_v89": "不折腾, 交给时间", /* 原主程序 L2514 */
  "success.success_v82": "你蜷进祭坛的阴影里, 等军团啃穿界膜。蛰伏者的美德是耐心。", /* 原主程序 L2515 */
  "system.title_v46": "收割", /* 原主程序 L2517 */
  "text.text_v62": "政变的赢家们打开城门迎接\"深渊的使者\"——他们以为你是新的盟主。\n\n你用收割回答了他们。", /* 原主程序 L2519 */
  "text.text_v63": "界膜磨穿的刹那, 位面内侧的\"搏动\"现出了真身——那是一颗沉睡的位面之核, 被历代文明当成了\"圣物\"供奉。\n\n圣物也是肉。", /* 原主程序 L2520 */
  "system.label_v90": "收割", /* 原主程序 L2521 */
  "system.desc_v90": "吞噬", /* 原主程序 L2521 */
  "system.name_v13": "无主之藏", /* 原主程序 L2531 */
  "intro.intro_v11": "贫瘠的位面往往藏着别人的秘密——没人惦记的地方, 适合藏东西。", /* 原主程序 L2532 */
  "system.title_v47": "掘藏", /* 原主程序 L2534 */
  "text.text_v64": "魔须啃穿界膜, 深入位面内核——这里贫瘠得连文明都懒得长。\n\n但内核深处, 有一口**箱子**。\n\n箱子不修边幅, 却让整个位面的\"贫瘠\"有了理由: 养分全被它吸走了。箱子上刻着一行小字:\n\n\"第肆拾柒号囤积 · 守藏\"", /* 原主程序 L2535 */
  "system.label_v91": "开箱", /* 原主程序 L2537 */
  "system.desc_v91": "饥饿战胜好奇心", /* 原主程序 L2537 */
  "success.success_v83": "箱开了。里面是一座缩微的宝山——历代囤积的灵石、丹药、神兵、秘典, 叠了四十七层。", /* 原主程序 L2538 */
  "system.title_v48": "守藏史", /* 原主程序 L2540 */
  "text.text_v65": "你碰箱子的一瞬间, 一道苍老的声音从箱底传来:\n\n\"哎呀哎呀。老朽守了四万七千年, 终于等来一位肯亲自动手吃的。\n\n小伙子, 吃可以——**按老朽的规矩吃**: 十成里, 你取六成, 四成留给下一个饿的。\"", /* 原主程序 L2541 */
  "system.label_v92": "按规矩拿六成", /* 原主程序 L2543 */
  "system.desc_v92": "守藏史的规矩(立刻收益+守藏史的人情)", /* 原主程序 L2543 */
  "success.success_v84": "你取了六成。守藏史的声音笑了:\"识货!四成里最有价值的三件, 老朽替你标出来了——下回饿急了, 报老朽的名号来取。\"", /* 原主程序 L2544 */
  "system.label_v93": "全部吃掉", /* 原主程序 L2545 */
  "system.desc_v93": "连箱子一起嚼了", /* 原主程序 L2545 */
  "success.success_v85": "你连箱子带规矩一起嚼了。守藏史的声音消失前, 留了半句:\"……不守规矩的, 老朽见多了, 一个都没落好。\"(守藏史记住了你)", /* 原主程序 L2546 */
  "fail.fail_v57": "箱子比你想象中硬——守藏史的\"规矩\"是一种古老契约, 反弹了你的魔须。但箱子裂了, 宝山漏了一半出来。", /* 原主程序 L2547 */
  "system.title_v49": "收获", /* 原主程序 L2549 */
  "text.text_v66": "六成宝山入腹, 醇厚得像一位老者攒了一辈子的年货。\n\n守藏史的声音像是从很远的地方飘来:\"老朽这就去下一个囤积点。小伙子的口味不错——四万七千年, 你是第叁个讲规矩的。\"", /* 原主程序 L2551 */
  "text.text_v67": "宝山散落一地, 你吃得又急又饱。\n\n守藏史的叹息在箱底回响:\"第肆拾柒号囤积, 终。老朽的账本上, 又添一笔账。\"", /* 原主程序 L2552 */
  "system.label_v94": "收获", /* 原主程序 L2553 */
  "system.desc_v94": "吞下宝藏", /* 原主程序 L2553 */
  "gen_quality_x.4.nm": "禁忌", /* 原主程序 L2563 */
  "rarity.0.nm": "凡品", /* 原主程序 L2567 */
  "rarity.1.nm": "灵品", /* 原主程序 L2568 */
  "rarity.2.nm": "天命", /* 原主程序 L2569 */
  "rarity.3.nm": "禁忌", /* 原主程序 L2570 */
  "gear.w1.nm": "锈铁剑", /* 原主程序 L2588 */
  "gear.w1.d": "剑刃上有七道豁口, 每一道都是一场没打完的仗。", /* 原主程序 L2588 */
  "gear.w2.nm": "断界刀", /* 原主程序 L2589 */
  "gear.w2.d": "刀锋薄得能切开界膜。", /* 原主程序 L2589 */
  "gear.w3.nm": "噬星剑", /* 原主程序 L2590 */
  "gear.w3.d": "剑身里锁着一颗熄灭的星。", /* 原主程序 L2590 */
  "gear.w4.nm": "无相刃", /* 原主程序 L2591 */
  "gear.w4.d": "没有形状, 所以没有东西挡得住它。", /* 原主程序 L2591 */
  "gear.a1.nm": "影皮甲", /* 原主程序 L2592 */
  "gear.a1.d": "用深渊阴影鞣制的皮甲, 贴身时会轻轻呼吸。", /* 原主程序 L2592 */
  "gear.a2.nm": "千界鳞衣", /* 原主程序 L2593 */
  "gear.a2.d": "一千个世界的界膜各取一片, 缝成一件衣。", /* 原主程序 L2593 */
  "gear.a3.nm": "不灭骨铠", /* 原主程序 L2594 */
  "gear.a3.d": "某位不灭神魔的肋骨, 仍记得如何拒绝死亡。", /* 原主程序 L2594 */
  "gear.a4.nm": "道纹法袍", /* 原主程序 L2595 */
  "gear.a4.d": "袍上每一道纹都是一条被穿在身上的法则。", /* 原主程序 L2595 */
  "gear.t1.nm": "灰石印", /* 原主程序 L2596 */
  "gear.t1.d": "一块刻着残缺道纹的石头, 看久了会头疼。", /* 原主程序 L2596 */
  "gear.t2.nm": "照夜灯", /* 原主程序 L2597 */
  "gear.t2.d": "照夜盟的灯。灯油是某个文明最后的执念。", /* 原主程序 L2597 */
  "gear.t3.nm": "轮回镜", /* 原主程序 L2598 */
  "gear.t3.d": "镜里有许多渴望金手指的灵魂在排队。", /* 原主程序 L2598 */
  "gear.t4.nm": "门之影", /* 原主程序 L2599 */
  "gear.t4.d": "门缝里漏出的一线影子。它一直在轻声说\"回来\"。", /* 原主程序 L2599 */
  "style_skills.sword.0.nm": "剑心", /* 原主程序 L2627 */
  "style_skills.sword.0.d": "围猎成功率 +5%", /* 原主程序 L2627 */
  "style_skills.sword.1.nm": "万剑归宗", /* 原主程序 L2627 */
  "style_skills.sword.1.d": "军团侵蚀 +10%", /* 原主程序 L2627 */
  "style_skills.sword.2.nm": "剑道尽头", /* 原主程序 L2627 */
  "style_skills.sword.2.d": "围猎奖励 +25%", /* 原主程序 L2627 */
  "style_skills.blade.0.nm": "刀魄", /* 原主程序 L2628 */
  "style_skills.blade.0.d": "吞噬收益 +8%", /* 原主程序 L2628 */
  "style_skills.blade.1.nm": "断因果", /* 原主程序 L2628 */
  "style_skills.blade.1.d": "围猎奖励 +12%", /* 原主程序 L2628 */
  "style_skills.blade.2.nm": "刀道尽头", /* 原主程序 L2628 */
  "style_skills.blade.2.d": "吞噬收益 +20%", /* 原主程序 L2628 */
  "style_skills.magic.0.nm": "法术模型", /* 原主程序 L2629 */
  "style_skills.magic.0.d": "研究速度 +8%", /* 原主程序 L2629 */
  "style_skills.magic.1.nm": "元素亲和", /* 原主程序 L2629 */
  "style_skills.magic.1.d": "感悟掉落 +12%", /* 原主程序 L2629 */
  "style_skills.magic.2.nm": "魔法尽头", /* 原主程序 L2629 */
  "style_skills.magic.2.d": "全资源产出 +12%", /* 原主程序 L2629 */
  "style_skills.mech.0.nm": "拆解", /* 原主程序 L2630 */
  "style_skills.mech.0.d": "研究速度 +10%", /* 原主程序 L2630 */
  "style_skills.mech.1.nm": "自律协议", /* 原主程序 L2630 */
  "style_skills.mech.1.d": "潜意识效率 +15%", /* 原主程序 L2630 */
  "style_skills.mech.2.nm": "机械尽头", /* 原主程序 L2630 */
  "style_skills.mech.2.d": "产业成本 -8%", /* 原主程序 L2630 */
  "style_skills.shinto.0.nm": "香火", /* 原主程序 L2631 */
  "style_skills.shinto.0.d": "势力态度增益 +8%", /* 原主程序 L2631 */
  "style_skills.shinto.1.nm": "神域", /* 原主程序 L2631 */
  "style_skills.shinto.1.d": "宿主成长 +15%", /* 原主程序 L2631 */
  "style_skills.shinto.2.nm": "神道尽头", /* 原主程序 L2631 */
  "style_skills.shinto.2.d": "事件收益 +15%", /* 原主程序 L2631 */
  "style_skills.body.0.nm": "淬体", /* 原主程序 L2632 */
  "style_skills.body.0.d": "点击产出 +10%", /* 原主程序 L2632 */
  "style_skills.body.1.nm": "不灭金身", /* 原主程序 L2632 */
  "style_skills.body.1.d": "忠诚恢复 +20%", /* 原主程序 L2632 */
  "style_skills.body.2.nm": "炼体尽头", /* 原主程序 L2632 */
  "style_skills.body.2.d": "点击产出 +25%", /* 原主程序 L2632 */
  "style_skills.alchemy.0.nm": "丹方", /* 原主程序 L2633 */
  "style_skills.alchemy.0.d": "粮道效率 +6%", /* 原主程序 L2633 */
  "style_skills.alchemy.1.nm": "九转", /* 原主程序 L2633 */
  "style_skills.alchemy.1.d": "全资源产出 +8%", /* 原主程序 L2633 */
  "style_skills.alchemy.2.nm": "丹道尽头", /* 原主程序 L2633 */
  "style_skills.alchemy.2.d": "粮道效率 +15%", /* 原主程序 L2633 */
  "style_skills.music.0.nm": "安魂", /* 原主程序 L2634 */
  "style_skills.music.0.d": "忠诚恢复 +15%", /* 原主程序 L2634 */
  "style_skills.music.1.nm": "忘渊", /* 原主程序 L2634 */
  "style_skills.music.1.d": "事件间隔 -8%", /* 原主程序 L2634 */
  "style_skills.music.2.nm": "音律尽头", /* 原主程序 L2634 */
  "style_skills.music.2.d": "事件收益 +20%", /* 原主程序 L2634 */
  "teamadd.teamAdd_v2": "这个队已经满了。", /* 原主程序 L2728 */
  "refreshpool.refreshPool_v2": "【魔王军】新的三位候选走进了深渊——挑一个, 或者让他们继续等。", /* 原主程序 L2761 */
  "equipgear.equipGear_v2": "仓库里没有这件装备。", /* 原主程序 L2789 */
  "generalquestresolve.generalQuestResolve_v3": "心性", /* 原主程序 L2817 */
  "generalquestresolve.generalQuestResolve_v4": "心性", /* 原主程序 L2817 */
  "legacy_tech.digest1.name": "幽影消化", /* 原主程序 L2835 */
  "legacy_tech.digest1.d": "全部资源产出 +25%。", /* 原主程序 L2835 */
  "legacy_tech.click1.name": "饕餮之口", /* 原主程序 L2836 */
  "legacy_tech.click1.d": "深渊之口吞噬产出 ×2。", /* 原主程序 L2836 */
  "legacy_tech.legion1.name": "炼魔军典", /* 原主程序 L2837 */
  "legacy_tech.legion1.d": "军团侵蚀力 +60%。", /* 原主程序 L2837 */
  "legacy_tech.res2.name": "界膜同调", /* 原主程序 L2838 */
  "legacy_tech.res2.d": "寿元产出 +50%。", /* 原主程序 L2838 */
  "legacy_tech.click2.name": "吞天之窍", /* 原主程序 L2839 */
  "legacy_tech.click2.d": "吞噬产出再 ×2。", /* 原主程序 L2839 */
  "legacy_tech.legion2.name": "万影军阵", /* 原主程序 L2840 */
  "legacy_tech.legion2.d": "军团侵蚀力 +100%, 炼制成本 -20%。", /* 原主程序 L2840 */
  "legacy_tech.res3.name": "轮回镜胚", /* 原主程序 L2841 */
  "legacy_tech.res3.d": "深渊中浮出「轮回镜」——通往主神空间的第一步(可在「主神」页自行启用)。", /* 原主程序 L2841 */
  "legacy_tech.break1.name": "染天大典仪轨", /* 原主程序 L2842 */
  "legacy_tech.break1.d": "突破所得 +25%。", /* 原主程序 L2842 */
  "legacy_tech.daowen.name": "道纹显化", /* 原主程序 L2843 */
  "legacy_tech.daowen.d": "道基产出 +30%。", /* 原主程序 L2843 */
  "legacy_tech.luck_theft.name": "气运窃夺", /* 原主程序 L2844 */
  "legacy_tech.luck_theft.d": "吞噬产出 ×1.5。", /* 原主程序 L2844 */
  "legacy_tech.legion3.name": "千界远征", /* 原主程序 L2845 */
  "legacy_tech.legion3.d": "军团侵蚀力 ×2。", /* 原主程序 L2845 */
  "legacy_tech.mirror1.name": "魔镜拆解", /* 原主程序 L2846 */
  "legacy_tech.mirror1.d": "镜点事件收益提升, 联军防线战力 -25%。", /* 原主程序 L2846 */
  "legacy_tech.daoshen.name": "道身初成", /* 原主程序 L2847 */
  "legacy_tech.daoshen.d": "全部产出 +40%。", /* 原主程序 L2847 */
  "legacy_tech.break2.name": "道化仪轨", /* 原主程序 L2848 */
  "legacy_tech.break2.d": "突破所得 +30%。", /* 原主程序 L2848 */
  "legacy_tech.fazr_copy.name": "抄录天经", /* 原主程序 L2849 */
  "legacy_tech.fazr_copy.d": "法则产出 +30%。", /* 原主程序 L2849 */
  "legacy_tech.pastoral.name": "牧者之道", /* 原主程序 L2850 */
  "legacy_tech.pastoral.d": "牧场产出效率 +50%。", /* 原主程序 L2850 */
  "legacy_tech.loomsong.name": "织机颂", /* 原主程序 L2851 */
  "legacy_tech.loomsong.d": "吞噬产出 ×1.8。", /* 原主程序 L2851 */
  "legacy_tech.daopawn.name": "傀儡天道", /* 原主程序 L2852 */
  "legacy_tech.daopawn.d": "军团侵蚀力 ×2.2。", /* 原主程序 L2852 */
  "legacy_tech.break3.name": "超脱仪轨", /* 原主程序 L2853 */
  "legacy_tech.break3.d": "突破所得 +35%。", /* 原主程序 L2853 */
  "legacy_tech.womb_eat.name": "噬胎之道", /* 原主程序 L2854 */
  "legacy_tech.womb_eat.d": "道恒产出 +30%。", /* 原主程序 L2854 */
  "legacy_tech.godhunt.name": "猎神团", /* 原主程序 L2855 */
  "legacy_tech.godhunt.d": "军团侵蚀力 ×2.5。", /* 原主程序 L2855 */
  "legacy_tech.tide_ride.name": "驭潮者", /* 原主程序 L2856 */
  "legacy_tech.tide_ride.d": "吞噬产出 ×2。", /* 原主程序 L2856 */
  "legacy_tech.gate_open.name": "叩门之钥", /* 原主程序 L2857 */
  "legacy_tech.gate_open.d": "让「叩门」突破成为可能——通往彼岸。", /* 原主程序 L2857 */
  "tech_flavor.digest1": "咀嚼是最初的道。你在胃里读懂了万物皆粮。", /* 原主程序 L2943 */
  "tech_flavor.click1": "传说饕餮吃到了自己的身体。你决定先吃别的东西。", /* 原主程序 L2944 */
  "tech_flavor.legion1": "一个人的饥饿有限。深渊教会你: 让饥饿成军。", /* 原主程序 L2945 */
  "tech_flavor.res2": "界膜是世界的皮肤。你学会了顺着纹理下口。", /* 原主程序 L2946 */
  "tech_flavor.click2": "你的口不再是器官, 是维度。", /* 原主程序 L2947 */
  "tech_flavor.legion2": "一百个影子同时张嘴的样子, 像一朵盛开的黑莲。", /* 原主程序 L2948 */
  "tech_flavor.res3": "镜子那头, 是无数渴望金手指的灵魂。", /* 原主程序 L2949 */
  "tech_flavor.break1": "染天不是攀爬, 是把天染成你的颜色。", /* 原主程序 L2950 */
  "tech_flavor.daowen": "万道有纹。你第一次看清了它们的脉络。", /* 原主程序 L2951 */
  "tech_flavor.luck_theft": "气运是万界的银行。你开始取款。", /* 原主程序 L2952 */
  "tech_flavor.legion3": "军团踏出深渊的那一刻, 诸天的史官集体停笔。", /* 原主程序 L2953 */
  "tech_flavor.mirror1": "他们用镜子防你。你把镜子拆了, 铸成了新的牙。", /* 原主程序 L2954 */
  "tech_flavor.daoshen": "道基为骨, 法则为络。你第一次有了\"道\"的形状。", /* 原主程序 L2955 */
  "tech_flavor.break2": "道化不是变身, 是让宇宙按你的语法重新措辞。", /* 原主程序 L2956 */
  "tech_flavor.fazr_copy": "抄得多了, 你的字迹开始出现在天道的经纬上。", /* 原主程序 L2957 */
  "tech_flavor.pastoral": "杀是下策。牧, 才是让肉自己长大的艺术。", /* 原主程序 L2958 */
  "tech_flavor.loomsong": "每一梭, 都有一个世界在经纬里消失。织机在唱歌。", /* 原主程序 L2959 */
  "tech_flavor.daopawn": "你给天道装上了提线。它以为自己在自由落体。", /* 原主程序 L2960 */
  "tech_flavor.break3": "超脱不是离开。是让\"离开\"这个概念对你失效。", /* 原主程序 L2961 */
  "tech_flavor.womb_eat": "混沌的胎里, 藏着万物最初的味道。", /* 原主程序 L2962 */
  "tech_flavor.godhunt": "神魔建了猎场防你。你把它改成了自助餐厅。", /* 原主程序 L2963 */
  "tech_flavor.tide_ride": "鸿蒙潮是天地的呼吸。你学会了在呼吸的间隙进食。", /* 原主程序 L2964 */
  "tech_flavor.gate_open": "钥匙只有形状, 没有齿。因为门认的从来不是钥匙——是饿。", /* 原主程序 L2965 */
  "researchspeed.researchSpeed": "悟性", /* 原主程序 L2984 */
  "tickresearch.tickResearch_v2": "深渊裂隙里浮出一面古镜——「轮回镜」。", /* 原主程序 L2997 */
  "gen_styles.sword.name": "剑道", /* 原主程序 L3013 */
  "gen_styles.sword.dao": "剑", /* 原主程序 L3013 */
  "gen_styles.sword.ranks.0": "剑徒", /* 原主程序 L3013 */
  "gen_styles.sword.ranks.1": "剑者", /* 原主程序 L3013 */
  "gen_styles.sword.ranks.2": "剑师", /* 原主程序 L3013 */
  "gen_styles.sword.ranks.3": "剑宗", /* 原主程序 L3013 */
  "gen_styles.sword.ranks.4": "剑尊", /* 原主程序 L3013 */
  "gen_styles.sword.ranks.5": "剑圣", /* 原主程序 L3013 */
  "gen_styles.sword.ranks.6": "剑神", /* 原主程序 L3013 */
  "gen_styles.sword.ranks.7": "剑仙", /* 原主程序 L3013 */
  "gen_styles.sword.ranks.8": "剑道尽头", /* 原主程序 L3013 */
  "gen_styles.sword.bonus": "军团侵蚀力", /* 原主程序 L3013 */
  "gen_styles.blade.name": "刀道", /* 原主程序 L3014 */
  "gen_styles.blade.dao": "刀", /* 原主程序 L3014 */
  "gen_styles.blade.ranks.0": "刀卒", /* 原主程序 L3014 */
  "gen_styles.blade.ranks.1": "刀客", /* 原主程序 L3014 */
  "gen_styles.blade.ranks.2": "刀豪", /* 原主程序 L3014 */
  "gen_styles.blade.ranks.3": "刀王", /* 原主程序 L3014 */
  "gen_styles.blade.ranks.4": "刀皇", /* 原主程序 L3014 */
  "gen_styles.blade.ranks.5": "刀尊", /* 原主程序 L3014 */
  "gen_styles.blade.ranks.6": "刀圣", /* 原主程序 L3014 */
  "gen_styles.blade.ranks.7": "刀神", /* 原主程序 L3014 */
  "gen_styles.blade.ranks.8": "刀道尽头", /* 原主程序 L3014 */
  "gen_styles.blade.bonus": "吞噬收益", /* 原主程序 L3014 */
  "gen_styles.magic.name": "魔法", /* 原主程序 L3015 */
  "gen_styles.magic.dao": "法", /* 原主程序 L3015 */
  "gen_styles.magic.ranks.0": "学徒", /* 原主程序 L3015 */
  "gen_styles.magic.ranks.1": "法师", /* 原主程序 L3015 */
  "gen_styles.magic.ranks.2": "大法师", /* 原主程序 L3015 */
  "gen_styles.magic.ranks.3": "魔导", /* 原主程序 L3015 */
  "gen_styles.magic.ranks.4": "贤者", /* 原主程序 L3015 */
  "gen_styles.magic.ranks.5": "魔导师", /* 原主程序 L3015 */
  "gen_styles.magic.ranks.6": "圣域", /* 原主程序 L3015 */
  "gen_styles.magic.ranks.7": "传奇", /* 原主程序 L3015 */
  "gen_styles.magic.ranks.8": "魔法尽头", /* 原主程序 L3015 */
  "gen_styles.magic.bonus": "资源产出", /* 原主程序 L3015 */
  "gen_styles.mech.name": "机械", /* 原主程序 L3016 */
  "gen_styles.mech.dao": "机", /* 原主程序 L3016 */
  "gen_styles.mech.ranks.0": "工匠", /* 原主程序 L3016 */
  "gen_styles.mech.ranks.1": "技师", /* 原主程序 L3016 */
  "gen_styles.mech.ranks.2": "工程师", /* 原主程序 L3016 */
  "gen_styles.mech.ranks.3": "改造人", /* 原主程序 L3016 */
  "gen_styles.mech.ranks.4": "智械", /* 原主程序 L3016 */
  "gen_styles.mech.ranks.5": "机神", /* 原主程序 L3016 */
  "gen_styles.mech.ranks.6": "机械君主", /* 原主程序 L3016 */
  "gen_styles.mech.ranks.7": "机械圣体", /* 原主程序 L3016 */
  "gen_styles.mech.ranks.8": "机械尽头", /* 原主程序 L3016 */
  "gen_styles.mech.bonus": "研究速度", /* 原主程序 L3016 */
  "gen_styles.shinto.name": "神道", /* 原主程序 L3017 */
  "gen_styles.shinto.dao": "神", /* 原主程序 L3017 */
  "gen_styles.shinto.ranks.0": "香火客", /* 原主程序 L3017 */
  "gen_styles.shinto.ranks.1": "神使", /* 原主程序 L3017 */
  "gen_styles.shinto.ranks.2": "祭酒", /* 原主程序 L3017 */
  "gen_styles.shinto.ranks.3": "神官", /* 原主程序 L3017 */
  "gen_styles.shinto.ranks.4": "正神", /* 原主程序 L3017 */
  "gen_styles.shinto.ranks.5": "大神", /* 原主程序 L3017 */
  "gen_styles.shinto.ranks.6": "古神", /* 原主程序 L3017 */
  "gen_styles.shinto.ranks.7": "神王", /* 原主程序 L3017 */
  "gen_styles.shinto.ranks.8": "神道尽头", /* 原主程序 L3017 */
  "gen_styles.shinto.bonus": "势力态度", /* 原主程序 L3017 */
  "gen_styles.body.name": "炼体", /* 原主程序 L3018 */
  "gen_styles.body.dao": "武", /* 原主程序 L3018 */
  "gen_styles.body.ranks.0": "淬皮", /* 原主程序 L3018 */
  "gen_styles.body.ranks.1": "锻骨", /* 原主程序 L3018 */
  "gen_styles.body.ranks.2": "换血", /* 原主程序 L3018 */
  "gen_styles.body.ranks.3": "内壮", /* 原主程序 L3018 */
  "gen_styles.body.ranks.4": "神力", /* 原主程序 L3018 */
  "gen_styles.body.ranks.5": "金身", /* 原主程序 L3018 */
  "gen_styles.body.ranks.6": "不灭", /* 原主程序 L3018 */
  "gen_styles.body.ranks.7": "法相", /* 原主程序 L3018 */
  "gen_styles.body.ranks.8": "炼体尽头", /* 原主程序 L3018 */
  "gen_styles.body.bonus": "点击产出", /* 原主程序 L3018 */
  "gen_styles.alchemy.name": "丹道", /* 原主程序 L3019 */
  "gen_styles.alchemy.dao": "丹", /* 原主程序 L3019 */
  "gen_styles.alchemy.ranks.0": "药童", /* 原主程序 L3019 */
  "gen_styles.alchemy.ranks.1": "药徒", /* 原主程序 L3019 */
  "gen_styles.alchemy.ranks.2": "药师", /* 原主程序 L3019 */
  "gen_styles.alchemy.ranks.3": "丹师", /* 原主程序 L3019 */
  "gen_styles.alchemy.ranks.4": "丹王", /* 原主程序 L3019 */
  "gen_styles.alchemy.ranks.5": "丹尊", /* 原主程序 L3019 */
  "gen_styles.alchemy.ranks.6": "丹圣", /* 原主程序 L3019 */
  "gen_styles.alchemy.ranks.7": "丹祖", /* 原主程序 L3019 */
  "gen_styles.alchemy.ranks.8": "丹道尽头", /* 原主程序 L3019 */
  "gen_styles.alchemy.bonus": "牧场归流", /* 原主程序 L3019 */
  "gen_styles.music.name": "音律", /* 原主程序 L3020 */
  "gen_styles.music.dao": "律", /* 原主程序 L3020 */
  "gen_styles.music.ranks.0": "乐伎", /* 原主程序 L3020 */
  "gen_styles.music.ranks.1": "乐师", /* 原主程序 L3020 */
  "gen_styles.music.ranks.2": "琴师", /* 原主程序 L3020 */
  "gen_styles.music.ranks.3": "乐府", /* 原主程序 L3020 */
  "gen_styles.music.ranks.4": "雅音", /* 原主程序 L3020 */
  "gen_styles.music.ranks.5": "天籁", /* 原主程序 L3020 */
  "gen_styles.music.ranks.6": "神音", /* 原主程序 L3020 */
  "gen_styles.music.ranks.7": "律主", /* 原主程序 L3020 */
  "gen_styles.music.ranks.8": "音律尽头", /* 原主程序 L3020 */
  "gen_styles.music.bonus": "事件收益", /* 原主程序 L3020 */
  "gen_traits.0.k": "骄傲", /* 原主程序 L3024 */
  "gen_traits.0.d": "宁折不弯, 赞美比资源管用", /* 原主程序 L3024 */
  "gen_traits.1.k": "沉稳", /* 原主程序 L3025 */
  "gen_traits.1.d": "泰山崩于前而色不变", /* 原主程序 L3025 */
  "gen_traits.2.k": "疯狂", /* 原主程序 L3026 */
  "gen_traits.2.d": "对力量的渴望超过一切", /* 原主程序 L3026 */
  "gen_traits.3.k": "忠诚", /* 原主程序 L3027 */
  "gen_traits.3.d": "认主之后九头牛拉不回", /* 原主程序 L3027 */
  "gen_traits.4.k": "狡诈", /* 原主程序 L3028 */
  "gen_traits.4.d": "忠诚是明码标价的", /* 原主程序 L3028 */
  "gen_traits.5.k": "淡漠", /* 原主程序 L3029 */
  "gen_traits.5.d": "万事与己无关", /* 原主程序 L3029 */
  "gen_traits.6.k": "热血", /* 原主程序 L3030 */
  "gen_traits.6.d": "为知己者死", /* 原主程序 L3030 */
  "gen_traits.7.k": "阴郁", /* 原主程序 L3031 */
  "gen_traits.7.d": "心里藏着九十九个算计", /* 原主程序 L3031 */
  "six_dim.0": "武力", /* 原主程序 L3042 */
  "six_dim.1": "悟性", /* 原主程序 L3042 */
  "six_dim.2": "气运", /* 原主程序 L3042 */
  "six_dim.3": "心性", /* 原主程序 L3042 */
  "six_dim.4": "魅力", /* 原主程序 L3042 */
  "six_dim.5": "命格", /* 原主程序 L3042 */
  "gen_names_t1.0": "陆压", /* 原主程序 L3043 */
  "gen_names_t1.1": "莫问", /* 原主程序 L3043 */
  "gen_names_t1.2": "顾长歌", /* 原主程序 L3043 */
  "gen_names_t1.3": "白夜", /* 原主程序 L3043 */
  "gen_names_t1.4": "苏晚晴", /* 原主程序 L3043 */
  "gen_names_t1.5": "李长安", /* 原主程序 L3043 */
  "gen_names_t1.6": "叶孤城", /* 原主程序 L3043 */
  "gen_names_t1.7": "林晚", /* 原主程序 L3043 */
  "gen_names_t1.8": "沈青崖", /* 原主程序 L3043 */
  "gen_names_t1.9": "秦风", /* 原主程序 L3043 */
  "gen_names_t2.0": "姬无夜", /* 原主程序 L3044 */
  "gen_names_t2.1": "洛红尘", /* 原主程序 L3044 */
  "gen_names_t2.2": "姜太虚", /* 原主程序 L3044 */
  "gen_names_t2.3": "楚天阔", /* 原主程序 L3044 */
  "gen_names_t2.4": "风清扬", /* 原主程序 L3044 */
  "gen_names_t2.5": "宁无缺", /* 原主程序 L3044 */
  "gen_names_t2.6": "云梦泽", /* 原主程序 L3044 */
  "gen_names_t2.7": "柳如烟", /* 原主程序 L3044 */
  "gen_names_t2.8": "燕十三", /* 原主程序 L3044 */
  "gen_names_t2.9": "君莫笑", /* 原主程序 L3044 */
  "gen_names_t3.0": "归墟", /* 原主程序 L3045 */
  "gen_names_t3.1": "太上", /* 原主程序 L3045 */
  "gen_names_t3.2": "玄冥", /* 原主程序 L3045 */
  "gen_names_t3.3": "无极", /* 原主程序 L3045 */
  "gen_names_t3.4": "烛照", /* 原主程序 L3045 */
  "gen_names_t3.5": "万象", /* 原主程序 L3045 */
  "gen_names_t3.6": "鸿蒙子", /* 原主程序 L3045 */
  "gen_names_t3.7": "湮灭", /* 原主程序 L3045 */
  "gen_names_t3.8": "寂灭", /* 原主程序 L3045 */
  "gen_names_t3.9": "天渊", /* 原主程序 L3045 */
  "gen_quality.1.nm": "凡品", /* 原主程序 L3046 */
  "gen_quality.2.nm": "灵品", /* 原主程序 L3046 */
  "gen_quality.3.nm": "天命", /* 原主程序 L3046 */
  "gen_quality.4.nm": "禁忌", /* 原主程序 L3046 */
  "rel.0.summonGeneral": "挚友", /* 原主程序 L3074 */
  "rel.1.summonGeneral": "宿敌", /* 原主程序 L3074 */
  "rel.2.summonGeneral": "旧识", /* 原主程序 L3074 */
  "gentick.genTick_v3": "【魔将录】「", /* 原主程序 L3093 */
  "gentick.genTick_v4": "」晋入", /* 原主程序 L3093 */
  "gentick.genTick_v5": "心魔", /* 原主程序 L3115 */
  "gentick.genTick_v6": "旧仇", /* 原主程序 L3115 */
  "gentick.genTick_v7": "瓶颈", /* 原主程序 L3115 */
  "gentick.genTick_v8": "诱惑", /* 原主程序 L3115 */
  "giftgeneral.giftGeneral_v2": "骄傲", /* 原主程序 L3137 */
  "giftgeneral.giftGeneral_v3": "赐宝「", /* 原主程序 L3138 */
  "giftgeneral.giftGeneral_v4": "+1, 忠诚+", /* 原主程序 L3138 */
  "giftgeneral.giftGeneral_v5": "骄傲", /* 原主程序 L3138 */
  "giftgeneral.giftGeneral_v6": "骄傲", /* 原主程序 L3138 */
  "giftgeneral.giftGeneral_v7": "(骄傲的人吃这套)", /* 原主程序 L3138 */
  "chatgeneral.chatGeneral": "」与你聊了很久——", /* 原主程序 L3143 */
  "chatgeneral.chatGeneral_v2": "热血", /* 原主程序 L3143 */
  "chatgeneral.chatGeneral_v3": "聊到热血处他拍了桌子", /* 原主程序 L3143 */
  "chatgeneral.chatGeneral_v4": "聊到深处他沉默了", /* 原主程序 L3143 */
  "chatgeneral.chatGeneral_v5": "。忠诚+3。", /* 原主程序 L3143 */
  "chatgeneral.chatGeneral_v6": "心魔", /* 原主程序 L3144 */
  "chatgeneral.chatGeneral_v7": "旧仇", /* 原主程序 L3144 */
  "chatgeneral.chatGeneral_v8": "瓶颈", /* 原主程序 L3144 */
  "chatgeneral.chatGeneral_v9": "诱惑", /* 原主程序 L3144 */
  "chatgeneral.chatGeneral_v10": "」今日不想说话。", /* 原主程序 L3145 */
  "chatgeneral.chatGeneral_v11": "阴郁", /* 原主程序 L3145 */
  "chatgeneral.chatGeneral_v12": "他心里的九十九个算计, 又多了一个。", /* 原主程序 L3145 */
  "jobnm.commander.assignJob.commander": "军团统领", /* 原主程序 L3153 */
  "jobnm.academy.assignJob.academy": "研究院士", /* 原主程序 L3153 */
  "jobnm.messenger.assignJob.messenger": "主神使者", /* 原主程序 L3153 */
  "jobnm.cabinet.assignJob.cabinet": "内阁首辅", /* 原主程序 L3153 */
  "jobnm.null.assignJob.null": "闲职", /* 原主程序 L3153 */
  "jobnm.assignJob": "闲职", /* 原主程序 L3153 */
  "assignjob.assignJob": "」就任", /* 原主程序 L3154 */
  "assignjob.assignJob_v2": "(卸任旧职)", /* 原主程序 L3154 */
  "generallegionbonus.generalLegionBonus": "武力", /* 原主程序 L3181 */
  "chooseevent.chooseEvent_v2": "（超时自动）", /* 原主程序 L3225 */
  "dao_wall.sword.nm": "剑道", /* 原主程序 L3279 */
  "dao_wall.sword.tier": "人", /* 原主程序 L3279 */
  "dao_wall.sword.d": "万法之中, 剑最直。补全: 军团侵蚀力 +10%。", /* 原主程序 L3279 */
  "dao_wall.blade.nm": "刀道", /* 原主程序 L3280 */
  "dao_wall.blade.tier": "人", /* 原主程序 L3280 */
  "dao_wall.blade.d": "刀出无悔, 斩因果如断水。补全: 吞噬收益 +10%。", /* 原主程序 L3280 */
  "dao_wall.magic.nm": "法道", /* 原主程序 L3281 */
  "dao_wall.magic.tier": "人", /* 原主程序 L3281 */
  "dao_wall.magic.d": "向虚空借力, 终须还利。补全: 全资源产出 +8%。", /* 原主程序 L3281 */
  "dao_wall.mech.nm": "机道", /* 原主程序 L3282 */
  "dao_wall.mech.tier": "人", /* 原主程序 L3282 */
  "dao_wall.mech.d": "万物皆可计算。补全: 研究速度 +25%。", /* 原主程序 L3282 */
  "dao_wall.shinto.nm": "神道", /* 原主程序 L3283 */
  "dao_wall.shinto.tier": "人", /* 原主程序 L3283 */
  "dao_wall.shinto.d": "信仰即血食。补全: 势力交易与态度增益 +15%。", /* 原主程序 L3283 */
  "dao_wall.body.nm": "武道", /* 原主程序 L3284 */
  "dao_wall.body.tier": "人", /* 原主程序 L3284 */
  "dao_wall.body.d": "肉身即世界。补全: 深渊之口点击 +15%。", /* 原主程序 L3284 */
  "dao_wall.alchemy.nm": "丹道", /* 原主程序 L3285 */
  "dao_wall.alchemy.tier": "人", /* 原主程序 L3285 */
  "dao_wall.alchemy.d": "万物入炉, 皆可炼。补全: 牧场归流 +12%。", /* 原主程序 L3285 */
  "dao_wall.music.nm": "律道", /* 原主程序 L3286 */
  "dao_wall.music.tier": "人", /* 原主程序 L3286 */
  "dao_wall.music.d": "无声胜有声。补全: 事件收益 +15%。", /* 原主程序 L3286 */
  "dao_wall.kill.nm": "杀道", /* 原主程序 L3287 */
  "dao_wall.kill.tier": "地", /* 原主程序 L3287 */
  "dao_wall.kill.d": "一杀解千愁。补全: 吞噬计数增速 +30%。", /* 原主程序 L3287 */
  "dao_wall.fortune.nm": "运道", /* 原主程序 L3288 */
  "dao_wall.fortune.tier": "地", /* 原主程序 L3288 */
  "dao_wall.fortune.d": "气运如水, 可以引渠。补全: 猎物价值 +20%。", /* 原主程序 L3288 */
  "dao_wall.dream.nm": "梦道", /* 原主程序 L3289 */
  "dao_wall.dream.tier": "地", /* 原主程序 L3289 */
  "dao_wall.dream.d": "众生在梦里最诚实。补全: 事件收益翻倍概率 +25%。", /* 原主程序 L3289 */
  "dao_wall.war.nm": "战道", /* 原主程序 L3290 */
  "dao_wall.war.tier": "地", /* 原主程序 L3290 */
  "dao_wall.war.d": "战争是万界的代谢。补全: 围猎奖励 +25%。", /* 原主程序 L3290 */
  "dao_wall.beast.nm": "御道", /* 原主程序 L3291 */
  "dao_wall.beast.tier": "地", /* 原主程序 L3291 */
  "dao_wall.beast.d": "万物有灵, 灵可驭。补全: 宿主六维成长 +30%。", /* 原主程序 L3291 */
  "dao_wall.space.nm": "界道", /* 原主程序 L3292 */
  "dao_wall.space.tier": "地", /* 原主程序 L3292 */
  "dao_wall.space.d": "界膜不过一层皮。补全: 猎物刷新 +50%。", /* 原主程序 L3292 */
  "dao_wall.time.nm": "岁道", /* 原主程序 L3293 */
  "dao_wall.time.tier": "天", /* 原主程序 L3293 */
  "dao_wall.time.d": "时间是最贵的食材。补全: 研究与闭关速度 +40%。", /* 原主程序 L3293 */
  "dao_wall.fate.nm": "命道", /* 原主程序 L3294 */
  "dao_wall.fate.tier": "天", /* 原主程序 L3294 */
  "dao_wall.fate.d": "命格是出厂设置——直到你学会改写。补全: 道痕增益翻倍。", /* 原主程序 L3294 */
  "dao_wall.chaos.nm": "混沌道", /* 原主程序 L3295 */
  "dao_wall.chaos.tier": "天", /* 原主程序 L3295 */
  "dao_wall.chaos.d": "未判之前, 万物一体。补全: 道恒产出 +40%。", /* 原主程序 L3295 */
  "dao_wall.rule.nm": "规道", /* 原主程序 L3296 */
  "dao_wall.rule.tier": "天", /* 原主程序 L3296 */
  "dao_wall.rule.d": "规则是强者写给弱者的诗。补全: 天道清算/势力压力 -30%。", /* 原主程序 L3296 */
  "academyspeedmult.academySpeedMult": "悟性", /* 原主程序 L3436 */
  "legacy_concepts.sun.nm": "太阳", /* 原主程序 L3449 */
  "legacy_concepts.sun.tier": "天", /* 原主程序 L3449 */
  "legacy_concepts.sun.know": "吞噬3个大千世界(法则境)", /* 原主程序 L3449 */
  "legacy_concepts.sun.right": "万界归流速率 +15%", /* 原主程序 L3449 */
  "legacy_concepts.moon.nm": "月亮", /* 原主程序 L3450 */
  "legacy_concepts.moon.tier": "天", /* 原主程序 L3450 */
  "legacy_concepts.moon.know": "潮汐事件×1", /* 原主程序 L3450 */
  "legacy_concepts.moon.right": "猎物刷新 +40%", /* 原主程序 L3450 */
  "legacy_concepts.earth.nm": "大地", /* 原主程序 L3451 */
  "legacy_concepts.earth.tier": "天", /* 原主程序 L3451 */
  "legacy_concepts.earth.know": "产业总数≥150", /* 原主程序 L3451 */
  "legacy_concepts.earth.right": "牧场归流 +18%", /* 原主程序 L3451 */
  "legacy_concepts.time.nm": "时光", /* 原主程序 L3452 */
  "legacy_concepts.time.tier": "天", /* 原主程序 L3452 */
  "legacy_concepts.time.know": "岁道补全", /* 原主程序 L3452 */
  "legacy_concepts.time.right": "研究/闭关/间隔 -30%", /* 原主程序 L3452 */
  "legacy_concepts.death.nm": "死亡", /* 原主程序 L3453 */
  "legacy_concepts.death.tier": "天", /* 原主程序 L3453 */
  "legacy_concepts.death.know": "吞噬计数≥300", /* 原主程序 L3453 */
  "legacy_concepts.death.right": "吞噬收益 +20%", /* 原主程序 L3453 */
  "legacy_concepts.dream.nm": "梦", /* 原主程序 L3454 */
  "legacy_concepts.dream.tier": "天", /* 原主程序 L3454 */
  "legacy_concepts.dream.know": "梦道补全", /* 原主程序 L3454 */
  "legacy_concepts.dream.right": "宿主忠诚永不下降", /* 原主程序 L3454 */
  "legacy_concepts.void.nm": "虚无", /* 原主程序 L3455 */
  "legacy_concepts.void.tier": "天", /* 原主程序 L3455 */
  "legacy_concepts.void.know": "抵达混沌境", /* 原主程序 L3455 */
  "legacy_concepts.void.right": "所有资源产出 +10%", /* 原主程序 L3455 */
  "legacy_concepts.chaos.nm": "混沌", /* 原主程序 L3456 */
  "legacy_concepts.chaos.tier": "天", /* 原主程序 L3456 */
  "legacy_concepts.chaos.know": "鸿蒙累计≥1e11", /* 原主程序 L3456 */
  "legacy_concepts.chaos.right": "道恒产出 +25%", /* 原主程序 L3456 */
  "legacy_concepts.fate.nm": "命运", /* 原主程序 L3457 */
  "legacy_concepts.fate.tier": "天", /* 原主程序 L3457 */
  "legacy_concepts.fate.know": "命道补全", /* 原主程序 L3457 */
  "legacy_concepts.fate.right": "围猎成功率 +10%", /* 原主程序 L3457 */
  "legacy_concepts.water.nm": "水", /* 原主程序 L3458 */
  "legacy_concepts.water.tier": "地", /* 原主程序 L3458 */
  "legacy_concepts.water.know": "吞噬猎物≥60", /* 原主程序 L3458 */
  "legacy_concepts.water.right": "事件收益 +20%", /* 原主程序 L3458 */
  "legacy_concepts.fire.nm": "火", /* 原主程序 L3459 */
  "legacy_concepts.fire.tier": "地", /* 原主程序 L3459 */
  "legacy_concepts.fire.know": "焚影之火线完成", /* 原主程序 L3459 */
  "legacy_concepts.fire.right": "军团侵蚀 +12%", /* 原主程序 L3459 */
  "legacy_concepts.mount.nm": "山", /* 原主程序 L3460 */
  "legacy_concepts.mount.tier": "地", /* 原主程序 L3460 */
  "legacy_concepts.mount.know": "吞噬位面≥200", /* 原主程序 L3460 */
  "legacy_concepts.mount.right": "产业成本 -15%", /* 原主程序 L3460 */
  "legacy_concepts.sea.nm": "海", /* 原主程序 L3461 */
  "legacy_concepts.sea.tier": "地", /* 原主程序 L3461 */
  "legacy_concepts.sea.know": "吞噬千界≥100", /* 原主程序 L3461 */
  "legacy_concepts.sea.right": "猎物容量 +6", /* 原主程序 L3461 */
  "legacy_concepts.wind.nm": "风", /* 原主程序 L3462 */
  "legacy_concepts.wind.tier": "地", /* 原主程序 L3462 */
  "legacy_concepts.wind.know": "魔将音律系≥5阶", /* 原主程序 L3462 */
  "legacy_concepts.wind.right": "事件间隔 -25%", /* 原主程序 L3462 */
  "legacy_concepts.war.nm": "战争", /* 原主程序 L3463 */
  "legacy_concepts.war.tier": "地", /* 原主程序 L3463 */
  "legacy_concepts.war.know": "战道补全", /* 原主程序 L3463 */
  "legacy_concepts.war.right": "围猎奖励 +20%", /* 原主程序 L3463 */
  "legacy_concepts.swordD.nm": "剑", /* 原主程序 L3464 */
  "legacy_concepts.swordD.tier": "地", /* 原主程序 L3464 */
  "legacy_concepts.swordD.know": "剑道补全 或 魔将剑道尽头", /* 原主程序 L3464 */
  "legacy_concepts.swordD.right": "军团侵蚀 +15%", /* 原主程序 L3464 */
  "legacy_concepts.beast.nm": "众生", /* 原主程序 L3465 */
  "legacy_concepts.beast.tier": "地", /* 原主程序 L3465 */
  "legacy_concepts.beast.know": "御道补全", /* 原主程序 L3465 */
  "legacy_concepts.beast.right": "宿主六维成长 +25%", /* 原主程序 L3465 */
  "legacy_concepts.rule.nm": "规则", /* 原主程序 L3466 */
  "legacy_concepts.rule.tier": "地", /* 原主程序 L3466 */
  "legacy_concepts.rule.know": "规道补全", /* 原主程序 L3466 */
  "legacy_concepts.rule.right": "势力压力 -25%", /* 原主程序 L3466 */
  "legacy_concepts.luck.nm": "气运", /* 原主程序 L3467 */
  "legacy_concepts.luck.tier": "地", /* 原主程序 L3467 */
  "legacy_concepts.luck.know": "运道补全", /* 原主程序 L3467 */
  "legacy_concepts.luck.right": "猎物价值 +15%", /* 原主程序 L3467 */
  "legacy_concepts.math.nm": "数学", /* 原主程序 L3468 */
  "legacy_concepts.math.tier": "人", /* 原主程序 L3468 */
  "legacy_concepts.math.know": "研究院人才≥2", /* 原主程序 L3468 */
  "legacy_concepts.math.right": "研究速度 +20%", /* 原主程序 L3468 */
  "legacy_concepts.music.nm": "音乐", /* 原主程序 L3469 */
  "legacy_concepts.music.tier": "人", /* 原主程序 L3469 */
  "legacy_concepts.music.know": "魔将音律系≥3阶", /* 原主程序 L3469 */
  "legacy_concepts.music.right": "道痕增益 +25%", /* 原主程序 L3469 */
  "legacy_concepts.art.nm": "美术", /* 原主程序 L3470 */
  "legacy_concepts.art.tier": "人", /* 原主程序 L3470 */
  "legacy_concepts.art.know": "吞噬魔法位面×8", /* 原主程序 L3470 */
  "legacy_concepts.art.right": "事件收益 +15%", /* 原主程序 L3470 */
  "legacy_concepts.word.nm": "文字", /* 原主程序 L3471 */
  "legacy_concepts.word.tier": "人", /* 原主程序 L3471 */
  "legacy_concepts.word.know": "抄录天经参悟", /* 原主程序 L3471 */
  "legacy_concepts.word.right": "大道感悟掉落 +30%", /* 原主程序 L3471 */
  "legacy_concepts.love.nm": "爱", /* 原主程序 L3472 */
  "legacy_concepts.love.tier": "人", /* 原主程序 L3472 */
  "legacy_concepts.love.know": "魔将忠诚≥90者≥3", /* 原主程序 L3472 */
  "legacy_concepts.love.right": "军团忠诚永不哗变", /* 原主程序 L3472 */
  "legacy_concepts.hate.nm": "恨", /* 原主程序 L3473 */
  "legacy_concepts.hate.tier": "人", /* 原主程序 L3473 */
  "legacy_concepts.hate.know": "吞噬魔将≥1", /* 原主程序 L3473 */
  "legacy_concepts.hate.right": "吞噬背叛者收益翻倍", /* 原主程序 L3473 */
  "legacy_concepts.life.nm": "生", /* 原主程序 L3474 */
  "legacy_concepts.life.tier": "人", /* 原主程序 L3474 */
  "legacy_concepts.life.know": "牧场归流开启(千界境)", /* 原主程序 L3474 */
  "legacy_concepts.life.right": "寿元管道 +15%", /* 原主程序 L3474 */
  "legacy_concepts.trade.nm": "交易", /* 原主程序 L3475 */
  "legacy_concepts.trade.tier": "人", /* 原主程序 L3475 */
  "legacy_concepts.trade.know": "与商会交易≥2次", /* 原主程序 L3475 */
  "legacy_concepts.trade.right": "势力交易价格 -25%", /* 原主程序 L3475 */
  "legacy_concepts.name.nm": "名", /* 原主程序 L3476 */
  "legacy_concepts.name.tier": "人", /* 原主程序 L3476 */
  "legacy_concepts.name.know": "威名事件×3(势力事件)", /* 原主程序 L3476 */
  "legacy_concepts.name.right": "势力态度增益 +20%", /* 原主程序 L3476 */
  "legacy_concepts.hunger.nm": "饥饿", /* 原主程序 L3477 */
  "legacy_concepts.hunger.tier": "人", /* 原主程序 L3477 */
  "legacy_concepts.hunger.know": "深渊之口点击≥300", /* 原主程序 L3477 */
  "legacy_concepts.hunger.right": "点击产出 +25%", /* 原主程序 L3477 */
  "seclusionviadao.seclusionViaDao_v3": "资源不足(吞道也需六成成本)。", /* 原主程序 L3593 */
  "m.swordD.daoInsightName.swordD": "剑", /* 原主程序 L3603 */
  "m.sun.daoInsightName.sun": "太阳", /* 原主程序 L3603 */
  "m.moon.daoInsightName.moon": "月亮", /* 原主程序 L3603 */
  "m.earth.daoInsightName.earth": "大地", /* 原主程序 L3603 */
  "m.time.daoInsightName.time": "时光", /* 原主程序 L3603 */
  "m.death.daoInsightName.death": "死亡", /* 原主程序 L3603 */
  "m.dream.daoInsightName.dream": "梦", /* 原主程序 L3603 */
  "m.void.daoInsightName.void": "虚无", /* 原主程序 L3603 */
  "m.chaos.daoInsightName.chaos": "混沌", /* 原主程序 L3603 */
  "m.fate.daoInsightName.fate": "命运", /* 原主程序 L3603 */
  "m.water.daoInsightName.water": "水", /* 原主程序 L3603 */
  "m.fire.daoInsightName.fire": "火", /* 原主程序 L3603 */
  "m.mount.daoInsightName.mount": "山", /* 原主程序 L3603 */
  "m.sea.daoInsightName.sea": "海", /* 原主程序 L3603 */
  "m.wind.daoInsightName.wind": "风", /* 原主程序 L3603 */
  "m.war.daoInsightName.war": "战争", /* 原主程序 L3603 */
  "m.beast.daoInsightName.beast": "众生", /* 原主程序 L3603 */
  "m.rule.daoInsightName.rule": "规则", /* 原主程序 L3603 */
  "m.luck.daoInsightName.luck": "气运", /* 原主程序 L3603 */
  "m.math.daoInsightName.math": "数学", /* 原主程序 L3603 */
  "m.music.daoInsightName.music": "音乐", /* 原主程序 L3603 */
  "m.art.daoInsightName.art": "美术", /* 原主程序 L3603 */
  "m.word.daoInsightName.word": "文字", /* 原主程序 L3603 */
  "m.love.daoInsightName.love": "爱", /* 原主程序 L3603 */
  "m.hate.daoInsightName.hate": "恨", /* 原主程序 L3603 */
  "m.life.daoInsightName.life": "生", /* 原主程序 L3603 */
  "m.trade.daoInsightName.trade": "交易", /* 原主程序 L3603 */
  "m.name.daoInsightName.name": "名", /* 原主程序 L3603 */
  "m.hunger.daoInsightName.hunger": "饥饿", /* 原主程序 L3603 */
  "checkcoreconcepts.checkCoreConcepts": "天", /* 原主程序 L3632 */
  "checkcoreconcepts.checkCoreConcepts_v2": "地", /* 原主程序 L3632 */
  "checkcoreconcepts.checkCoreConcepts_v3": "人", /* 原主程序 L3632 */
  "checkcoreconcepts.checkCoreConcepts_v4": "【以身合道】天、地、人三才核心概念俱已在身——你随时可以放弃叩门, **让自己成为世界本身**。(「合道」页出现新终局)", /* 原主程序 L3634 */
  "system_blueprints.cultivate.nm": "修炼辅助系统", /* 原主程序 L3641 */
  "system_blueprints.cultivate.d": "最经典的新手礼包+境界跳级。可靠, 无趣, 有效。", /* 原主程序 L3641 */
  "system_blueprints.sign.nm": "签到系统", /* 原主程序 L3642 */
  "system_blueprints.sign.d": "每日签到, 奖励随缘。宿主们管这叫\"薅主神羊毛\"。", /* 原主程序 L3642 */
  "system_blueprints.gacha.nm": "抽奖系统", /* 原主程序 L3643 */
  "system_blueprints.gacha.d": "万分之一出神级奖励——赌狗最爱。", /* 原主程序 L3643 */
  "system_blueprints.villain.nm": "反派系统", /* 原主程序 L3644 */
  "system_blueprints.villain.d": "开局就是反派。死得快, 但吃得肥。", /* 原主程序 L3644 */
  "system_blueprints.luck.nm": "气运系统", /* 原主程序 L3645 */
  "system_blueprints.luck.d": "掠夺位面气运反哺宿主。位面: 你们礼貌吗?", /* 原主程序 L3645 */
  "system_blueprints.sage.nm": "贤者系统", /* 原主程序 L3646 */
  "system_blueprints.sage.d": "内置图书馆+推演模块。研究院的好帮手。", /* 原主程序 L3646 */
  "system_blueprints.nirvana.nm": "涅槃系统", /* 原主程序 L3647 */
  "system_blueprints.nirvana.d": "死一次强一次。宿主们开始主动找死。", /* 原主程序 L3647 */
  "system": "武力", /* 原主程序 L3651 */
  "system_v2": "悟性", /* 原主程序 L3652 */
  "system_v3": "气运", /* 原主程序 L3655 */
  "system_v4": "心性", /* 原主程序 L3656 */
  "system_v5": "气运", /* 原主程序 L3659 */
  "system_v6": "武力", /* 原主程序 L3662 */
  "system_v7": "心性", /* 原主程序 L3663 */
  "system_v8": "气运", /* 原主程序 L3666 */
  "system_v9": "命格", /* 原主程序 L3667 */
  "system_v10": "悟性", /* 原主程序 L3670 */
  "system_v11": "心性", /* 原主程序 L3673 */
  "system_v12": "命格", /* 原主程序 L3674 */
  "godinit.godInit": "【主神空间】轮回镜亮起。你从诸天捞起第一个灵魂——从此, \"系统\"由你亲手制造。", /* 原主程序 L3679 */
  "godplanthost.godPlantHost_v3": "该位面已有宿主常驻。", /* 原主程序 L3739 */
  "hostrate.hostRate": "悟性", /* 原主程序 L3759 */
  "hostrate.hostRate_v2": "气运", /* 原主程序 L3759 */
  "lines.60.godTick": "」在世界里掀起风暴——", /* 原主程序 L3785 */
  "lines.60.godTick_v2": "心性", /* 原主程序 L3785 */
  "lines.60.godTick_v3": "他压住了杀心, 改用谋略", /* 原主程序 L3785 */
  "lines.60.godTick_v4": "他杀红了眼, 系统劝都劝不住", /* 原主程序 L3785 */
  "godhosttop.godHostTop_v3": "命格", /* 原主程序 L3823 */
  "godupgrade.godUpgrade_v3": "主神空间扩建需先踏入千界境。", /* 原主程序 L3833 */
  "godupgrade.godUpgrade_v4": "【主神空间·启】轮回镜扩容——宿主可跨世轮回, 争排名, 拿奖励。**现在可以从宿主中拔擢魔将了。**", /* 原主程序 L3837 */
  "godupgrade.godUpgrade_v5": "终阶扩建需先踏入法则境。", /* 原主程序 L3839 */
  "godupgrade.godUpgrade_v6": "【主神空间·大】轮回镜三千——批量任务解锁: 锁定位面, 群狼并行。", /* 原主程序 L3843 */
  "promotefromhost.promoteFromHost_v2": "主神空间·启之后才可拔擢宿主。", /* 原主程序 L3848 */
  "q.promoteFromHost": "命格", /* 原主程序 L3850 */
  "q.promoteFromHost_v2": "悟性", /* 原主程序 L3850 */
  "godselection.godSelection_v2": "宿主不足3人, 无法开选拔赛。", /* 原主程序 L3864 */
  "factions.alliance.nm": "万界同盟", /* 原主程序 L3872 */
  "factions.alliance.leader": "主席·墨辰", /* 原主程序 L3872 */
  "factions.alliance.fn": "纳贡可暂缓镜点; 互市可买\"未吞噬位面\"情报; 态度<-50发起总攻", /* 原主程序 L3873 */
  "factions.alliance.trade": "卖出战俘换取资源", /* 原主程序 L3874 */
  "factions.alliance.desc": "反攻主力。四个联合政府的松散联盟, 内斗是传统艺能。", /* 原主程序 L3874 */
  "factions.dao.nm": "中央天道", /* 原主程序 L3875 */
  "factions.dao.leader": "司命大神", /* 原主程序 L3875 */
  "factions.dao.fn": "缴\"规费\"免清算; 态度>50可买\"法则豁免\"; 态度<-80降下法则潮汐", /* 原主程序 L3876 */
  "factions.dao.trade": "购买\"法则豁免权\"", /* 原主程序 L3877 */
  "factions.dao.desc": "规则制定者。它的账本里, 你是待处理事项。", /* 原主程序 L3877 */
  "factions.gods.nm": "混沌神魔", /* 原主程序 L3878 */
  "factions.gods.leader": "魔神·渊", /* 原主程序 L3878 */
  "factions.gods.fn": "互换猎物; 态度>40可雇佣神魔军团; 态度<-60神魔围猎", /* 原主程序 L3879 */
  "factions.gods.trade": "出售混沌神魔坐标", /* 原主程序 L3880 */
  "factions.gods.desc": "猎场同行。它们尊敬比你更饿的东西。", /* 原主程序 L3880 */
  "factions.honghuang.nm": "洪荒圣人", /* 原主程序 L3881 */
  "factions.honghuang.leader": "太上圣人", /* 原主程序 L3881 */
  "factions.honghuang.fn": "上贡求庇护(压力大减); 态度>60可请圣人\"看一眼\"(危机规避)", /* 原主程序 L3882 */
  "factions.honghuang.trade": "购买\"圣人注视\"威慑", /* 原主程序 L3883 */
  "factions.honghuang.desc": "最古老的存在。它们的账, 要用纪元来还。", /* 原主程序 L3883 */
  "factions.guild.nm": "守藏史商会", /* 原主程序 L3884 */
  "factions.guild.leader": "守藏史", /* 原主程序 L3884 */
  "factions.guild.fn": "交易道章感悟/人才/概念线索; 态度>30解锁稀有货柜", /* 原主程序 L3885 */
  "factions.guild.trade": "购买「大道感悟×2」/「研究员」/「概念线索」", /* 原主程序 L3886 */
  "factions.guild.desc": "跨位面垄断商会, 背后是那位守账的老东西。", /* 原主程序 L3886 */
  "factions.tianshu.nm": "天枢院",
  "factions.tianshu.leader": "巡猎使·谢无咎",
  "factions.tianshu.fn": "发牌照、通缉、评估镜点; 态度>50可买合法猎场名单",
  "factions.tianshu.trade": "购买「合法猎场名单」",
  "factions.tianshu.desc": "秩序的执法者。名单内可吃，名单外别碰。",
  "factions.gravity.nm": "万有引力",
  "factions.gravity.leader": "编号07·林越",
  "factions.gravity.fn": "世界估值、资产交割、同行竞价; 态度>40可查别人的账",
  "factions.gravity.trade": "购买「世界估值表」",
  "factions.gravity.desc": "另一个噬界者企业。世界是资产，人是折旧。",
  "factions.hengtian.nm": "衡天神国",
  "factions.hengtian.leader": "代行者·白露",
  "factions.hengtian.fn": "圈养式拯救、信徒互换; 态度>40可换一批「已救位面」",
  "factions.hengtian.trade": "购买「已救位面名单」",
  "factions.hengtian.desc": "慈悲的镜像。救不了所有人，就养一群能救的。",
  "factions.ward.nm": "收容者",
  "factions.ward.leader": "零号病房院长",
  "factions.ward.fn": "收容不可结束之物; 态度>35可买「收容坐标」",
  "factions.ward.trade": "购买「收容坐标」",
  "factions.ward.desc": "同行的同行。先收你，再收它。",
  "factions.yaoting.nm": "妖族天庭",
  "factions.yaoting.leader": "太一旧部·无影",
  "factions.yaoting.fn": "收妖庭税、借旧朝兵; 态度>45可调一支旧天庭残军",
  "factions.yaoting.trade": "购买「妖庭税契」",
  "factions.yaoting.desc": "旧朝残部。诸天有主，主得纳税。",
  "factions.bloodsea.nm": "血海",
  "factions.bloodsea.leader": "冥河",
  "factions.bloodsea.fn": "卖轮回位、收眼睛; 态度>30可开一条近路",
  "factions.bloodsea.trade": "购买「轮回通道」",
  "factions.bloodsea.desc": "收魂的河。热的血，底下还有东西在动。",
  "factionact.factionAct_v8": "【万界棋局】向「", /* 原主程序 L3903 */
  "factionact.factionAct_v9": "」纳贡——态度+", /* 原主程序 L3903 */
  "factionact.factionAct_v10": "(现", /* 原主程序 L3903 */
  "factionact.factionAct_v11": "天道账房把你的\"罚单\"压了下去。", /* 原主程序 L3903 */
  "factionact.factionAct_v12": "【商会交易】从守藏史商会购入「大道感悟×2」——老东西顺手塞了张欠条:\"下次半价。\"", /* 原主程序 L3910 */
  "factionact.factionAct_v13": "【天道交易】购入「法则豁免权」×1——下一次天道清算/法则潮汐将被豁免。", /* 原主程序 L3919 */
  "factionact.factionAct_v14": "【同盟交易】买通了一位\"档案管理员\", 换来两份未吞噬位面坐标。", /* 原主程序 L3924 */
  "factionact.factionAct_v15": "【洪荒交易】购入「圣人注视」×1——下一次重大危机, 有一只眼睛替你看着。", /* 原主程序 L3928 */
  "factionact.factionAct_v16": "」对吞噬「", /* 原主程序 L3955 */
  "factionact.factionAct_v17": "」的反应: ", /* 原主程序 L3955 */
  "factionact.factionAct_v18": "暗自叫好(态度+15)", /* 原主程序 L3955 */
  "factionact.factionAct_v19": "人人自危(态度-25)", /* 原主程序 L3955 */
  "buildcabinet.buildCabinet_v2": "【内阁】深渊内阁设立——任命一位魔将为首辅, 即可垂拱而治(自动委托)。", /* 原主程序 L3985 */
  "cabinetautochoice.cabinetAutoChoice": "沉稳", /* 原主程序 L4001 */
  "cabinetautochoice.cabinetAutoChoice_v2": "疯狂", /* 原主程序 L4002 */
  "cabinetautochoice.cabinetAutoChoice_v3": "狡诈", /* 原主程序 L4003 */
  "cabinetautochoice.cabinetAutoChoice_v4": "忠诚", /* 原主程序 L4004 */
  "cabinetautochoice.cabinetAutoChoice_v5": "骄傲", /* 原主程序 L4005 */
  "sub_def.buy.nm": "采购潜意识", /* 原主程序 L4036 */
  "sub_def.buy.d": "自动买当前性价比最高的产业, 并按粮道自动补下层。", /* 原主程序 L4036 */
  "sub_def.eat.nm": "猎食潜意识", /* 原主程序 L4037 */
  "sub_def.eat.d": "自动吞噬小位面; 3 级起自动开启并代管中大型围猎(按决策偏好选)。", /* 原主程序 L4037 */
  "sub_def.admin.nm": "理政潜意识", /* 原主程序 L4038 */
  "sub_def.admin.d": "自动处理非紧急事件; 3 级起自动排研究, 5 级起自动任命岗位。", /* 原主程序 L4038 */
  "sub_def.space.nm": "投放调度",
  "sub_def.space.d": "自己造人、自己派人、自己疏导; 3 级起会抽走成熟的系统, 4 级起替你收破防位面。",
  "sub_def.legion.nm": "军团调度",
  "sub_def.legion.d": "按战况补员、按风格换食谱; 2 级起会自己挑中大型位面开围猎。",
  "sub_def.research.nm": "探究调度",
  "sub_def.research.d": "炉子一空就替你排下一项: 先补蓝图, 再补四卷真意。",
  "sub_def.coord.nm": "坐标调度",
  "sub_def.coord.d": "坐标攒够就替你解析; 攒得多就挑高价值的筛。等级越高, 出手越早。",
  "subst.coord": "坐标 {v0} · {v1}",
  "subst.coordWait": "攒着",
  "subst.coordLow": "只解析",
  "subst.coordHigh": "筛高价值",
  "coords.autoOn": "托管 开",
  "coords.autoOff": "托管 关",
  "coords.autoNeed": "先把坐标调度升到 1 级。",
  "subst.space": "闲置 {v0} 人 · 探明 {v1} 处",
  "subst.legion": "军团 {v0} 支 · 食谱 {v1}",
  "subst.research": "炉中: {v0}",
  "subst.idle": "闲 着",
  "subst.dietSmall": "只啃小",
  "subst.dietMid": "小+中",
  "subst.dietAll": "全都要",
  "saga.tick_v3": "悟性", /* 原主程序 L4838 */
  "tickcrisis.tickCrisis": "【法则豁免】镜点防线的一次合围, 被\"豁免权\"化于无形。", /* 原主程序 L5180 */
  "syms.0.tianji": "饕", /* 原主程序 L5190 */
  "syms.1.tianji": "餮", /* 原主程序 L5190 */
  "syms.2.tianji": "噬", /* 原主程序 L5190 */
  "syms.3.tianji": "渊", /* 原主程序 L5190 */
  "syms.4.tianji": "幽", /* 原主程序 L5190 */
  "syms.5.tianji": "冥", /* 原主程序 L5190 */
  "syms.6.tianji": "煞", /* 原主程序 L5190 */
  "syms.7.tianji": "蚀", /* 原主程序 L5190 */
  "syms.8.tianji": "虚", /* 原主程序 L5190 */
  "pool.0.tianji": "饕", /* 原主程序 L5192 */
  "pool.1.tianji": "饕", /* 原主程序 L5192 */
  "pool.2.tianji": "餮", /* 原主程序 L5192 */
  "pool.3.tianji": "餮", /* 原主程序 L5192 */
  "pool.4.tianji": "噬", /* 原主程序 L5192 */
  "pool.5.tianji": "噬", /* 原主程序 L5192 */
  "pool.6.tianji": "渊", /* 原主程序 L5192 */
  "pool.7.tianji": "渊", /* 原主程序 L5192 */
  "tutorial.0.title": "序章 · 第一口", /* 原主程序 L5673 */
  "tutorial.0.text": "深渊睁开眼，第一件事不是征服，是活过今晚。\n\n点几下中央的「深渊之口」，把位面的血肉咬成寿元。每三口，你就多吞下一个位面。\n\n（空格键也能吞。）", /* 原主程序 L5674 */
  "tutorial.1.title": "第一章 · 第一座巢", /* 原主程序 L5675 */
  "tutorial.1.text": "寿元够了，就在「深渊市场」买下第一座「界膜魔须」——它会替你把黑暗铺开。\n\n每买满 10 座同类产业，产出×2（聚窝）。这是你唯一的复利。", /* 原主程序 L5676 */
  "tutorial.2.title": "第二章 · 猎场", /* 原主程序 L5677 */
  "tutorial.2.text": "「诸天」是你的猎场。小位面可以一口闷掉；中大型位面会反抗，必须走围猎。\n\n记住突破的三样：吞噬数、产业数、一座高层建筑。", /* 原主程序 L5678 */
  "tutorial.3.title": "第三章 · 围猎", /* 原主程序 L5679 */
  "tutorial.3.text": "围猎像一章一章的故事：你亲自选、亲自推进，军团只替你攒「压制值」。\n\n拖太久，猎物会生变；套路用尽，就只能复用旧术（抗性+25%）。", /* 原主程序 L5680 */
  "tutorial.4.title": "第四章 · 粮道", /* 原主程序 L5681 */
  "tutorial.4.text": "四境是一条粮道：千界吃寿元、法则吃道基、混沌吃道恒。\n\n只堆上层会断粮。旧境不是过路站，它要一直养着上面那一层。", /* 原主程序 L5682 */
  "tutorial.5.title": "第五章 · 卷宗", /* 原主程序 L5683 */
  "tutorial.5.text": "「卷宗」最上方是你的主线：起源、旧事、四境的路。\n\n达成目标后点金色「推进」，领奖励、看故事。右侧「天道纪事」会记下一切。", /* 原主程序 L5684 */
  "tutorial.6.title": "尾声 · 深渊不教第二次", /* 原主程序 L5685 */
  "tutorial.6.text": "该教的都教了。剩下的，是吃，还是被吃。\n\n迷路了就点左侧最下面的「？ 新手教学」，随时重看。", /* 原主程序 L5686 */
  "tut.start": "【新手教学】开始——随时可点「跳过教学」。", /* 原主程序 L5696 */
  "tut.end": "【新手教学】结束。深渊不教第二次——需要时点左侧「？ 新手教学」。", /* 原主程序 L5705 */
  "tut.end_v2": "<b>新手教学结束</b><br><span class=\"tv\">左侧「？ 新手教学」可随时重看</span>", /* 原主程序 L5706 */
  "tut.render": "<div class=\"th\"><span class=\"ts\">新手教学 ", /* 原主程序 L5753 */
  "tut.render_v2": "<div class=\"tf\"><button class=\"btn\" data-act=\"tutSkip\">跳过教学</button>", /* 原主程序 L5756 */
  "tut.render_v3": "开 始 吞 噬", /* 原主程序 L5757 */
  "tut.render_v4": "下一步", /* 原主程序 L5757 */
  "f.f": "自愈", /* 原主程序 L5788 */
  "pigfoe.pigFoe": "【圣人注视】一只看不见的眼替你按住了场主的手——这一战, 他只肯用一半力气。", /* 原主程序 L5850 */
  "ui.openSettings": "<div class=\"m-title\">设 置</div>", /* 原主程序 L5880 */
  "ui.openSettings_v2": " · 存档只写在本机</div>", /* 原主程序 L5881 */
  "ui.openSettings_v3": "<div style=\"font-size:10px;color:var(--dim2);letter-spacing:3px;padding:2px 2px 6px\">界 面 模 式</div>", /* 原主程序 L5882 */
  "ui.openSettings_v4": "自动检测", /* 原主程序 L5884 */
  "ui.openSettings_v5": "按设备自动切换电脑端 / 手机端", /* 原主程序 L5884 */
  "ui.openSettings_v6": "电脑端", /* 原主程序 L5885 */
  "ui.openSettings_v7": "左侧导航 · 右侧纪事 · 剧情居中", /* 原主程序 L5885 */
  "ui.openSettings_v8": "手机端", /* 原主程序 L5886 */
  "ui.openSettings_v9": "底部导航 · 剧情底部抽屉", /* 原主程序 L5886 */
  "ui.openSettings_v10": "<button class=\"choice\" data-act=\"save\"><b>保 存</b><span>立刻写入本地存档</span></button>", /* 原主程序 L5889 */
  "ui.openSettings_v11": "<button class=\"choice\" data-act=\"exportSave\"><b>导出存档</b><span>复制一串文本，换机器时用</span></button>", /* 原主程序 L5890 */
  "ui.openSettings_v12": "<button class=\"choice\" data-act=\"importSave\"><b>导入存档</b><span>粘贴之前导出的文本</span></button>", /* 原主程序 L5891 */
  "ui.openSettings_v13": "<button class=\"choice\" data-act=\"help\"><b>帮 助</b><span>看一遍基础规则</span></button>", /* 原主程序 L5892 */
  "ui.openSettings_v14": "<button class=\"choice\" data-act=\"reset\"><b>重 置</b><span>删掉存档，从头再吃一次</span></button>", /* 原主程序 L5893 */
  "fn_v12": "购入「", /* 原主程序 L5936 */
  "fn_v13": " ——聚窝之力相乘, 产出×2!", /* 原主程序 L5936 */
  "fn_v14": "军团食谱改为「", /* 原主程序 L5947 */
  "fn_v15": "只啃小位面", /* 原主程序 L5947 */
  "fn_v16": "小·中·大位面", /* 原主程序 L5947 */
  "fn_v17": "小+中位面", /* 原主程序 L5947 */
  "fn_v18": "潜意识总开关: ", /* 原主程序 L5965 */
  "fn_v19": "接管中", /* 原主程序 L5965 */
  "fn_v20": "全部停手", /* 原主程序 L5965 */
  "fn_v21": "潜意识「", /* 原主程序 L5966 */
  "fn_v22": "恢复接管", /* 原主程序 L5966 */
  "fn_v23": "已停手", /* 原主程序 L5966 */
  "fn_v24": "潜意识代管围猎: ", /* 原主程序 L5967 */
  "fn_v25": "开", /* 原主程序 L5967 */
  "fn_v26": "关", /* 原主程序 L5967 */
  "fn_v27": "你退后一步。门依旧立在那里, 不急不躁——它已经等了亿万年。", /* 原主程序 L5987 */
  "fn_v28": "你赐下一点光。代行者在那边收到了。-500 寿元。", /* 原主程序 L5998 */
  "fn_v29": "寿元不足", /* 原主程序 L6000 */
  "fn_v30": "你仔细听了一会儿，听到一句新的回报。", /* 原主程序 L6005 */
  "fn_v31": "寿元不足", /* 原主程序 L6014 */
  "fn_v32": "现在没有可回应的祈求，或寿元不足。", /* 原主程序 L6021 */
  "fn_v33": "造不出来：寿元不够 / 没有己方空格 / 兵种未解锁", /* 原主程序 L6054 */
  "fn_v34": "本源状态已烙入虚空(存档)。", /* 原主程序 L6058 */
  "fn_v35": "存档已复制到剪贴板。", /* 原主程序 L6068 */
  "fn_v36": "复制失败——请手动全选复制。", /* 原主程序 L6068 */
  "fn_v37": "存档已导入, 正在重载……", /* 原主程序 L6078 */
  "fn_v38": "导入失败——存档码不完整或格式不对。", /* 原主程序 L6079 */
  "fn_v39": "你回到了牧场。场主在账本上添了一笔:\"肆拾柒号, 逃栏一次, 记大过。\"下次收网不会迟到。", /* 原主程序 L6118 */
  "fn_v40": "研究院槽位开放。", /* 原主程序 L6157 */
  "fn_v41": "垂拱而治: ", /* 原主程序 L6166 */
  "fn_v42": "开启——事件由首辅代决。", /* 原主程序 L6166 */
  "fn_v43": "关闭。", /* 原主程序 L6166 */
  "fn_v44": "确定重置?整个叠盒将清空, 黑暗将重新开始。", /* 原主程序 L6167 */
  "fn_v45": "提示: 点「深渊之口」攒第一笔寿元, 买下「界膜魔须」让黑暗自己蔓延; 然后去「诸天」页吞噬位面——吞噬数达标才能染天。", /* 原主程序 L6176 */
  "fn_v46": "<b>回来了</b><br><span class=\"tv\">它自己吞下 ", /* 原主程序 L6205 */
  "fn_v47": " 点", /* 原主程序 L6205 */
  "ui.NAV.home.nm": "◈ 本源", /* 原主程序 L6310 */
  "ui.NAV.explore.nm": "✦ 探究", /* 原主程序 L6311 */
  "ui.NAV.siege.nm": "✵ 战场", /* 原主程序 L6312 */
  "ui.NAV.siege.g": "征伐", /* 原主程序 L6312 */
  "ui.NAV.legion2.nm": "♰ 军团", /* 原主程序 L6313 */
  "ui.NAV.legion2.g": "征伐", /* 原主程序 L6313 */
  "ui.NAV.proxy.nm": "❂ 投放", /* 原主程序 L6314 */
  "ui.NAV.proxy.g": "诸界", /* 原主程序 L6314 */
  "ui.NAV.planes.nm": "◍ 诸天", /* 原主程序 L6315 */
  "ui.NAV.planes.g": "征伐", /* 原主程序 L6315 */
  "ui.NAV.hunts.nm": "✵ 围猎", /* 原主程序 L6316 */
  "ui.NAV.hunts.g": "征伐", /* 原主程序 L6316 */
  "ui.NAV.generals.nm": "⚔ 魔将", /* 原主程序 L6317 */
  "ui.NAV.generals.g": "征伐", /* 原主程序 L6317 */
  "ui.NAV.legion.nm": "♰ 军团", /* 原主程序 L6318 */
  "ui.NAV.legion.g": "征伐", /* 原主程序 L6318 */
  "ui.NAV.god.nm": "轮回 主神", /* 原主程序 L6319 */
  "ui.NAV.god.g": "诸界", /* 原主程序 L6319 */
  "ui.NAV.fac.nm": "⚖ 万界", /* 原主程序 L6320 */
  "ui.NAV.fac.g": "诸界", /* 原主程序 L6320 */
  "ui.NAV.sub.nm": "◐ 潜意识", /* 原主程序 L6321 */
  "ui.NAV.sub.g": "经营", /* 原主程序 L6321 */
  "ui.NAV.dao.nm": "☯ 大道", /* 原主程序 L6322 */
  "ui.NAV.dao.g": "道途", /* 原主程序 L6322 */
  "ui.NAV.concept.nm": "◇ 合道", /* 原主程序 L6323 */
  "ui.NAV.concept.g": "道途", /* 原主程序 L6323 */
  "ui.NAV.events.nm": "❖ 卷宗", /* 原主程序 L6324 */
  "ui.NAV.events.g": "卷宗", /* 原主程序 L6324 */
  "ui.NAV.log.nm": "▤ 纪事", /* 原主程序 L6325 */
  "ui.NAV.log.g": "卷宗", /* 纪事页所属导航分组 */
  "ui.frame": "顶栏", /* 原主程序 L6429 */
  "ui.frame_v2": "就地刷新", /* 原主程序 L6433 */
  "ui.frame_v3": "页面渲染", /* 原主程序 L6442 */
  "h.fast": "<div class=\"res\"><label>寿元</label><b class=\"v gold\" id=\"rbLife\"></b><span class=\"r\" id=\"rbLifeRate\"></span></div>", /* 原主程序 L6464 */
  "ui.fast_v2": "<div class=\"res\"><label>围猎</label><b class=\"v\" style=\"color:var(--orange)\" id=\"rbHunt\"></b></div>", /* 原主程序 L6466 */
  "ui.fast_v3": "<div class=\"res\"><label>道痕</label><b class=\"v\" style=\"color:var(--purple)\" id=\"rbDao\"></b></div>", /* 原主程序 L6467 */
  "ui.renderNav": "<div class=\"tabbtn\" data-act=\"tutStart\" style=\"margin-top:14px;color:var(--dim2);font-size:12.5px;letter-spacing:1px;border-top:1px solid #1a1c28\">？ 新手教学</div>", /* 原主程序 L6494 */
  "ui.renderNav_v2": "<div class=\"nav-foot\" aria-hidden=\"true\"><span class=\"nf-mark\">◈</span><span class=\"nf-line\"></span><span class=\"nf-text\">深 渊 无 光</span></div>", /* 原主程序 L6497 */
  "ui.renderHome_v2": "一口 ≈ ", /* 原主程序 L6581 */
  "ui.renderHome_v3": " 寿元", /* 原主程序 L6581 */
  "ui.renderHomeV2_v2": "<div id=\"maw2\"><button id=\"mawBtn\" data-act=\"maw\" aria-label=\"深渊之口\"><span class=\"ring\"></span><span class=\"ring2\"></span><span class=\"inner\"></span><span class=\"maw-core\"></span>", /* 原主程序 L6621 */
  "ui.renderHomeV2_v3": "<div id=\"mawYield2\">一口 ≈ ", /* 原主程序 L6624 */
  "ui.renderHomeV2_v4": " 寿元", /* 原主程序 L6624 */
  "ui.renderHomeV2_v5": "按住它，会一直吃。", /* 原主程序 L6625 */
  "ui.renderHomeV2_v6": "长出来的东西，会自己替你吃。", /* 原主程序 L6625 */
  "ui.renderHomeV2_v7": "想去本源下面那道岔路看看吗？", /* 原主程序 L6625 */
  "ui.renderHomeV2_v8": "<div class=\"deck-void\" aria-hidden=\"true\"><b>渊</b><span>源 流 还 很 浅</span></div>", /* 原主程序 L6630 */
  "ui.renderHomeV2_v9": "<span class=\"deck-kicker\">源 流</span>", /* 原主程序 L6633 */
  "ui.renderHomeV2_v10": "<span class=\"deck-cue\" id=\"deckCue\">下 滑 ↕</span>", /* 原主程序 L6635 */
  "ui.homeDeckState_v4": "第一幕 · 已收幕", /* 原主程序 L6645 */
  "nm.dark.homeDeckState.dark": "黑暗线", /* 原主程序 L6650 */
  "nm.horror.homeDeckState.horror": "恐怖线", /* 原主程序 L6650 */
  "nm.god.homeDeckState.god": "神明线", /* 原主程序 L6650 */
  "ui.homeDeckState_v5": "探究 · 空着手", /* 原主程序 L6653 */
  "ui.homeDeckState_v6": "还 饿", /* 原主程序 L6654 */
  "ui.homeDeckState_v7": "初 醒", /* 原主程序 L6655 */
  "t.updateHomeDeck": "下 滑 ↕", /* 原主程序 L6670 */
  "t.updateHomeDeck_v2": "上 滑 ↕", /* 原主程序 L6670 */
  "ui.renderBody_v3": "<div class=\"bp-empty\">这副身体还空着。得先想明白，才长得出来。</div>", /* 原主程序 L6680 */
  "ui.renderBody_v4": "<div class=\"bp-q\">意识在吵：每多一座节点，能分到嘴里的就少一分。议事厅能让它们闭嘴。</div>", /* 原主程序 L6692 */
  "ui.homeGoalsHtml": "<div class=\"goal-strip\"><span class=\"goal cur\" data-act=\"actEndOpen\">▶ 撕开夹缝 —— 进入第二阶段</span></div>", /* 原主程序 L6711 */
  "steps.0.t.homeGoalsHtml.t": "先咬十口", /* 原主程序 L6718 */
  "ui.homeGoalsHtml.t.homeGoalsHtml.t": "想透两件事", /* 原主程序 L6719 */
  "ui.homeGoalsHtml.t.homeGoalsHtml.t_v2": "选定一条路", /* 原主程序 L6721 */
  "ui.homeGoalsHtml.t.homeGoalsHtml.t_v3": "身体长两处", /* 原主程序 L6722 */
  "ui.homeGoalsHtml.t.homeGoalsHtml.t_v4": "身体长五处", /* 原主程序 L6723 */
  "ui.homeLiveHtml.meta.homeLiveHtml": "还要 ", /* 原主程序 L6754 */
  "ui.homeLiveHtml.meta.homeLiveHtml_v2": "（排队）", /* 原主程序 L6754 */
  "ui.renderExplore": "先付", /* 原主程序 L6809 */
  "h.renderStack": "<div id=\"stackMap\"><div class=\"sm-h\">叠 界 图</div>", /* 原主程序 L6950 */
  "ui.renderStack_v3": "未至", /* 原主程序 L6959 */
  "ui.renderStack_v4": "\"><div class=\"nm\">彼 岸</div><div class=\"st\">", /* 原主程序 L6962 */
  "ui.renderStack_v5": "门已显形", /* 原主程序 L6962 */
  "ui.renderStack_v6": "门后之物", /* 原主程序 L6962 */
  "h.renderSupply": "<div class=\"panel\" id=\"supplyPanel\"><h3>粮道 <small>下层供上层 · 供给不足则上层减产</small></h3>", /* 原主程序 L6967 */
  "ui.renderSupply_v2": "<div class=\"tip\">踏入千界境后, 道基建筑会开始吃寿元——粮道从这里开始。每一层都要养它上面那一层。</div>", /* 原主程序 L6968 */
  "h.renderMarket": "<div class=\"panel\"><h3>深渊市场 <small>四境产业 · 每10座×2(聚窝)</small></h3>", /* 原主程序 L7021 */
  "ui.renderPlanes_v5": "<div class=\"panel tip\">虚空一片寂静——新的猎物正在界膜外浮现。</div>", /* 原主程序 L7052 */
  "gainlabel.renderPlanes": "围猎可得≈", /* 原主程序 L7064 */
  "planes.secAct": "可动手",
  "planes.secActTip": "压住了的、正在啃的、有人埋进去的，都在这一栏。",
  "planes.secIdle": "已探明坐标",
  "planes.secIdleTip": "只记下了位置。没人进去，也没人动手。",
  "planes.emptyAct": "眼下没有可以动手的位面。",
  "planes.emptyIdle": "诸天里暂时没有新坐标。",
  "planes.plantBtn": "投 放",
  "planes.plantTitle": "派谁去「{v0}」",
  "planes.plantNone": "没有空闲的穿越者。",
  "planes.plantHost": "魂等 {v0} · 意志 {v1} · 穿越 {v2}/{v3}",
  "planes.badgeHost": "有人潜伏",
  "gainlabel.renderPlanes_v2": "吞下可得≈", /* 原主程序 L7064 */
  "ui.renderPlanes_v6": "亲自吞噬", /* 原主程序 L7072 */
  "ui.renderPlanes_v7": "<span class=\"badge b-poor\">贫瘠·或有藏</span>", /* 原主程序 L7076 */
  "ui.renderPlanes_v8": "<br><span style=\"color:var(--dim2)\">基准价值≈", /* 原主程序 L7077 */
  "dn.planeHeadText": "只啃小位面", /* 原主程序 L7087 */
  "dn.planeHeadText_v2": "小·中·大位面", /* 原主程序 L7087 */
  "dn.planeHeadText_v3": "小+中位面", /* 原主程序 L7087 */
  "idle.planeHeadText": " · 军团待命(食谱里没猎物了)", /* 原主程序 L7088 */
  "nm.small.dietEtaText.small": "小位面", /* 原主程序 L7093 */
  "nm.medium.dietEtaText.medium": "中位面", /* 原主程序 L7093 */
  "nm.large.dietEtaText.large": "大位面", /* 原主程序 L7093 */
  "ui.dietEtaText_v2": "（不碰）", /* 原主程序 L7096 */
  "ui.patchPlanes_v4": "军团不碰此类 · 去围猎", /* 原主程序 L7128 */
  "txt.patchPlanes_v3": "亲自吞噬", /* 原主程序 L7140 */
  "h.renderHunts": "<div class=\"panel\"><h3>猎场卷宗 <small>你推进，军团压制</small></h3>", /* 原主程序 L7155 */
  "h.renderHunts_v2": "<div class=\"tip\">围猎链像主线一样一章一章走：选完选项 → 点「推进」进入下一章。围猎期间军团不抢食，只累积「压制值」，提高每章成功率与最终收益。</div>", /* 原主程序 L7156 */
  "h.renderHunts_v3": "<div class=\"tip\" style=\"margin-top:4px\">潜意识代管围猎: ", /* 原主程序 L7157 */
  "h.renderHunts_v4": "开", /* 原主程序 L7158 */
  "h.renderHunts_v5": "关", /* 原主程序 L7158 */
  "h.renderHunts_v6": "<span style=\"color:var(--dim2)\">（猎食潜意识升到 3 级后可用）</span>", /* 原主程序 L7159 */
  "h.renderHunts_v7": "<span style=\"color:var(--orange)\">（总开关「全部停手」已开启，代管不会生效）</span>", /* 原主程序 L7160 */
  "h.renderHunts_v8": "<span style=\"color:var(--dim2)\">（第 1 境的围猎剧情全留给你自己读；突破到千界境后才启用）</span>", /* 原主程序 L7161 */
  "h.renderHunts_v9": "<span style=\"color:var(--dim2)\">（中大型围猎全留给你自己推进）</span>", /* 原主程序 L7162 */
  "h.renderHunts_v10": "<span style=\"color:var(--dim2)\">（它会自己选、自己推进——想亲手读每一章就点「关」）</span>", /* 原主程序 L7163 */
  "ui.renderHunts_v6": "<div class=\"panel tip\">当前无围猎。去「诸天」页挑一个中大型猎物，点「开启围猎」。</div>", /* 原主程序 L7164 */
  "ui.renderHunts_v7": "✓ 得手", /* 原主程序 L7183 */
  "ui.renderHunts_v8": "✗ 失手", /* 原主程序 L7183 */
  "ui.renderHunts_v9": "收 割 · 结束围猎", /* 原主程序 L7186 */
  "ui.renderHunts_v10": "<span class=\"tip\" style=\"flex:1;color:var(--dim2)\">重整旗鼓中…</span>", /* 原主程序 L7189 */
  "ui.renderHunts_v11": "<span class=\"tip\" style=\"flex:1;color:var(--dim2)\">↑ 选一个做法</span>", /* 原主程序 L7199 */
  "ui.renderHunts_v12": "<div class=\"tip\">这一卷已经翻到最后一页。</div>", /* 原主程序 L7201 */
  "ui.renderHunts_v13": " <span style=\"font-size:12px;color:var(--dim);letter-spacing:0\">第 ", /* 原主程序 L7206 */
  "ui.renderHunts_v14": " 章</span></div>", /* 原主程序 L7206 */
  "ui.renderHunts_v15": "<div class=\"tip\">猎物: ", /* 原主程序 L7207 */
  "ui.renderHunts_v16": " · 基准价值 ", /* 原主程序 L7207 */
  "ui.renderHunts_v17": " · <span style=\"color:var(--dim2)\">战场仍有变数</span>", /* 原主程序 L7208 */
  "ui.renderHunts_v18": "<div class=\"pressrow\" title=\"每推进一章 +6%(军团规模额外加成)，上限 +60%，同时提高每章成功率与最终收益\">", /* 原主程序 L7211 */
  "ui.renderHunts_v19": "<span class=\"presslab\">军团压制</span>", /* 原主程序 L7212 */
  "ui.renderHunts_v20": "目标 {v0} · 抵抗 {v1} · 估值 {v2} {v3}。选一项推进，成功与否只看兵力与道痕。",
  "h.renderGenerals": "<div class=\"panel\"><h3>魔将录 <small>", /* 原主程序 L7261 */
  "h.renderGenerals_v2": " 位 · 九阶与誓死者可放大招</small></h3>", /* 原主程序 L7261 */
  "h.0.1.renderGenerals": "名录", /* 原主程序 L7263 */
  "h.1.1.renderGenerals": "魔王军", /* 原主程序 L7263 */
  "h.2.1.renderGenerals": "编队", /* 原主程序 L7263 */
  "h.renderGenerals_v3": "</div><div class=\"tip\">点击卡片看详情 · ★置顶 · 心结 2/5/8 阶各一次, 解到第三次时决定誓死或离心。</div></div>", /* 原主程序 L7264 */
  "ui.renderGenerals_v3": "<div class=\"panel\"><div class=\"tip\">排序: </div>", /* 原主程序 L7271 */
  "ui.renderGenerals.0.1.renderGenerals": "境界", /* 原主程序 L7272 */
  "ui.renderGenerals.1.1.renderGenerals": "忠诚", /* 原主程序 L7272 */
  "ui.renderGenerals.2.1.renderGenerals": "品质", /* 原主程序 L7272 */
  "ui.renderGenerals_v4": "<div class=\"panel tip\">魔将录空空如也。去「魔王军」挑一个。</div>", /* 原主程序 L7273 */
  "ui.renderGenerals_v5": "<span class=\"meta\">忠诚", /* 原主程序 L7284 */
  "ui.renderGenerals.commander.renderGenerals.commander": "统领", /* 原主程序 L7285 */
  "ui.renderGenerals.academy.renderGenerals.academy": "院士", /* 原主程序 L7285 */
  "ui.renderGenerals.messenger.renderGenerals.messenger": "使者", /* 原主程序 L7285 */
  "ui.renderGenerals.cabinet.renderGenerals.cabinet": "首辅", /* 原主程序 L7285 */
  "ui.renderGenerals_v6": "<span class=\"badge b-large\">心结</span>", /* 原主程序 L7286 */
  "ui.renderGenerals_v7": "<span class=\"badge b-civ\">誓死</span>", /* 原主程序 L7287 */
  "ui.renderGenerals_v8": "道之尽头", /* 原主程序 L7291 */
  "ui.renderGenerals_v9": "取消★", /* 原主程序 L7293 */
  "ui.renderGenerals_v10": "重点★", /* 原主程序 L7293 */
  "ui.renderGenerals_v11": "\">指点</button>", /* 原主程序 L7294 */
  "ui.renderGenerals_v12": "\">赐宝</button>", /* 原主程序 L7295 */
  "ui.renderGenerals_v13": "\">交谈</button>", /* 原主程序 L7296 */
  "h.renderPool_v2": "<div class=\"panel\"><h3>魔王军 <small>三位候选 · 刷新换一批</small></h3>", /* 原主程序 L7305 */
  "h.renderPool_v3": "叫一批进来（免费）", /* 原主程序 L7306 */
  "ui.renderPool_v2": "<div class=\"tip\">候选都走了。刷新一批。</div>", /* 原主程序 L7317 */
  "h.renderTeams": "<div class=\"panel\"><h3>编队 <small>三人成阵 · 同系 +20% 产出 / 三系 +10% 围猎</small></h3>", /* 原主程序 L7322 */
  "ui.renderTeams_v3": "<div class=\"panel tip\">编队只是被动加成, 不需要你盯操作。同一人只能在一队。</div></div>", /* 原主程序 L7333 */
  "rel.genDetail": "尚无", /* 原主程序 L7340 */
  "jobopts.0.1.genDetail": "卸任闲职", /* 原主程序 L7341 */
  "jobopts.1.1.genDetail": "任军团统领", /* 原主程序 L7341 */
  "jobopts.2.1.genDetail": "任研究院士", /* 原主程序 L7341 */
  "jobopts.3.1.genDetail": "任主神使者", /* 原主程序 L7341 */
  "jobopts.4.1.genDetail": "任内阁首辅", /* 原主程序 L7341 */
  "slots.w": "兵刃", /* 原主程序 L7345 */
  "slots.a": "护体", /* 原主程序 L7345 */
  "slots.t": "道宝", /* 原主程序 L7345 */
  "slots": "空", /* 原主程序 L7345 */
  "skills": "阶）· ", /* 原主程序 L7349 */
  "skills_v2": " · 需誓死忠诚", /* 原主程序 L7349 */
  "questhtml.genDetail_v3": "<span style=\"color:var(--green)\">心结已解 · 誓死</span>", /* 原主程序 L7352 */
  "questhtml.genDetail_v4": "<span style=\"color:var(--red)\">心结已解 · 离心</span>", /* 原主程序 L7352 */
  "ui.genDetail": "<div class=\"gl\" style=\"display:inline-flex;margin-right:8px\"><label>忠诚</label><b>", /* 原主程序 L7357 */
  "ui.genDetail_v2": "<hr class=\"sep\"><div class=\"tip\">境界: ", /* 原主程序 L7359 */
  "ui.genDetail_v3": "道之尽头", /* 原主程序 L7359 */
  "ui.genDetail_v4": "<div class=\"tip\">关系网: ", /* 原主程序 L7360 */
  "ui.genDetail_v5": "<div class=\"tip\">履历: ", /* 原主程序 L7361 */
  "ui.genDetail_v6": "尚无事迹——深渊在等他的故事。", /* 原主程序 L7361 */
  "ui.genDetail_v7": "<hr class=\"sep\"><div class=\"tip\" style=\"color:var(--gold)\">装备（点击槽位更换）</div><div>", /* 原主程序 L7362 */
  "ui.genDetail_v8": "<hr class=\"sep\"><div class=\"tip\" style=\"color:var(--gold)\">技能</div>", /* 原主程序 L7363 */
  "ui.genDetail_v9": "<hr class=\"sep\"><div class=\"tip\" style=\"color:var(--gold)\">心结</div>", /* 原主程序 L7364 */
  "ui.genDetail_v10": "\">指点(", /* 原主程序 L7366 */
  "ui.genDetail_v11": "寿元)</button>", /* 原主程序 L7366 */
  "ui.genDetail_v12": "\">赐宝(", /* 原主程序 L7367 */
  "ui.genDetail_v13": "寿元)</button>", /* 原主程序 L7367 */
  "ui.genDetail_v14": "\">交谈</button>", /* 原主程序 L7368 */
  "ui.genDetail_v15": "\">放逐</button>", /* 原主程序 L7369 */
  "ui.genDetail_v16": ">吞噬", /* 原主程序 L7370 */
  "ui.genDetail_v17": "(夺其道)", /* 原主程序 L7370 */
  "ui.genDetail_v18": "</div><hr class=\"sep\"><div class=\"tip\">岗位任命(岗位会触发专属事件): </div><div>", /* 原主程序 L7371 */
  "ui.genDetail_v19": "<hr class=\"sep\"><button class=\"btn\" data-act=\"genBack\">← 返回魔将录</button></div>", /* 原主程序 L7372 */
  "names.w.gearPicker.w": "兵刃", /* 原主程序 L7387 */
  "names.a.gearPicker.a": "护体", /* 原主程序 L7387 */
  "names.t.gearPicker.t": "道宝", /* 原主程序 L7387 */
  "ui.gearPicker_v2": "<div class=\"tip\" style=\"padding:8px\">仓库里没有这类装备。围猎中大型位面会掉。</div>", /* 原主程序 L7395 */
  "ui.renderGod_v11": "<div class=\"panel\"><h3>轮回镜 <small>沉睡的辅佐之道</small></h3><div class=\"tip\">深渊裂隙里浮出一面古镜——镜中无数渴望金手指的灵魂在排队。<br><br>主神空间是**可选**的辅助系统: 造系统, 捞灵魂, 投放诸天, 循环利用。想启用时再点。</div>", /* 原主程序 L7401 */
  "ui.renderGod_v12": "启用主神空间", /* 原主程序 L7402 */
  "ui.renderGod_v13": "需先参悟「轮回镜胚」", /* 原主程序 L7402 */
  "h.renderGod": "<div class=\"panel\"><h3>主神空间 <small>", /* 原主程序 L7404 */
  "h.renderGod_v2": "阶段一 · 系统工坊", /* 原主程序 L7404 */
  "h.renderGod_v3": "阶段二 · 轮回竞争", /* 原主程序 L7404 */
  "h.renderGod_v4": "阶段三 · 群狼并行", /* 原主程序 L7404 */
  "ui.renderGod_v14": "<button class=\"btn cyan\" data-act=\"godSelection\">开选拔赛(前三可拔擢)</button> ", /* 原主程序 L7406 */
  "ui.renderGod_v15": "<div class=\"panel\"><h3>系统工坊 <small>亲手制造金手指</small></h3><div style=\"display:flex;gap:8px;flex-wrap:wrap\">", /* 原主程序 L7409 */
  "ui.renderGod_v16": "✓已装配", /* 原主程序 L7415 */
  "ui.renderGod_v17": "<div class=\"panel\"><h3>宿主池 <small>", /* 原主程序 L7422 */
  "ui.renderGod_v18": " 名 · ", /* 原主程序 L7422 */
  "ui.renderGod_v19": "可连穿多世, 拔擢入魔将录", /* 原主程序 L7422 */
  "ui.renderGod_v20": "单次投放", /* 原主程序 L7422 */
  "ui.renderGod_v21": "<div class=\"tip\">池子空着。诸天的村口, 需要金手指的年轻人排到了天边。</div>", /* 原主程序 L7423 */
  "ui.renderGod_v22": "命格", /* 原主程序 L7428 */
  "ui.renderGod_v23": "悟性", /* 原主程序 L7428 */
  "ui.renderGod_v24": " · 忠诚", /* 原主程序 L7430 */
  "ui.godPlantMenu": "<span class=\"tip\">没有可投放的新位面——等新的浮现, 或先撤回其他人。</span>", /* 原主程序 L7464 */
  "h.renderDao": "<div class=\"panel\"><h3>立法台 <small>感悟解锁 · 资源立法 · 每条三重</small></h3>", /* 原主程序 L7475 */
  "ui.renderDao_v8": "<div class=\"tip\">吞噬位面按文明类型掉「大道感悟」。感悟够了, 再付一笔资源, 就能把这条道立成法; 三重累加, 也是叩门时最硬的底气。</div>", /* 原主程序 L7476 */
  "ui.renderDao_v9": "品 · <span style=\"color:var(--gold);letter-spacing:1px\">", /* 原主程序 L7486 */
  "ui.renderDao_v10": "已至三重", /* 原主程序 L7487 */
  "volname.0.renderDao": "洞天卷", /* 原主程序 L7509 */
  "volname.1.renderDao": "千界卷", /* 原主程序 L7509 */
  "volname.2.renderDao": "法则卷", /* 原主程序 L7509 */
  "volname.3.renderDao": "混沌卷", /* 原主程序 L7509 */
  "ui.renderDao_v11": " · 未至", /* 原主程序 L7514 */
  "ui.renderDao_v12": " 已参悟</span></div>", /* 原主程序 L7515 */
  "ui.renderDao_v13": "已参悟", /* 原主程序 L7528 */
  "ui.renderDao_v14": " title=\"研究队列中——一次只能参悟一道\"", /* 原主程序 L7530 */
  "ui.renderDao_v15": ">开炉参悟</button>", /* 原主程序 L7530 */
  "h.renderConcept": "<div class=\"panel\"><h3>以身合道 <small>认识概念 → 追寻概念 → 成为概念</small></h3>", /* 原主程序 L7542 */
  "ui.renderConcept_v4": "<div class=\"tip\">概念是世界的骨头。吞噬特定位面/完成特定事迹即可**认识**一个概念; 之后闭关追寻(耗寿元+时间)或研究院代研(更慢更稳)。<br>九阶圆满的魔将掌握着对应的道——**吞其道**, 合道时间减八成。</div>", /* 原主程序 L7543 */
  "ui.renderConcept_v5": "<div class=\"panel\" style=\"border-color:var(--gold)\"><h3 style=\"color:var(--gold)\">天地人三才俱备</h3><div class=\"tip\">核心概念已集齐——你可以放弃叩门, 让自己成为世界本身。</div><button class=\"btn gold big\" data-act=\"daoEnd\">以身合道 · 世界意志</button></div>", /* 原主程序 L7544 */
  "ui.renderConcept_v6": "<div class=\"panel\" style=\"border-left:3px solid var(--purple)\"><h3 style=\"color:var(--purple)\">闭关中 · ", /* 原主程序 L7545 */
  "ui.renderConcept_v7": "吞道而行——", /* 原主程序 L7545 */
  "ui.renderConcept_v8": "余 ", /* 原主程序 L7545 */
  "tiers.0.renderConcept": "天", /* 原主程序 L7546 */
  "tiers.1.renderConcept": "地", /* 原主程序 L7546 */
  "tiers.2.renderConcept": "人", /* 原主程序 L7546 */
  "ui.renderConcept_v9": "品概念 <small>", /* 原主程序 L7548 */
  "ui.renderConcept_v10": "天", /* 原主程序 L7548 */
  "ui.renderConcept_v11": "世界之骨", /* 原主程序 L7548 */
  "ui.renderConcept_v12": "地", /* 原主程序 L7548 */
  "ui.renderConcept_v13": "山河之脉", /* 原主程序 L7548 */
  "ui.renderConcept_v14": "众生之心", /* 原主程序 L7548 */
  "ui.renderConcept_v15": "✓ 已合道", /* 原主程序 L7554 */
  "ui.renderConcept_v16": "已认识", /* 原主程序 L7554 */
  "ui.renderConcept_v17": "<div class=\"dd\">权柄: ", /* 原主程序 L7555 */
  "ui.renderConcept_v18": "<div class=\"panel\" style=\"border-color:var(--red)\"><h3 style=\"color:var(--red)\">吞道捷径 <small>他们毕生的道, 是你合道的梯子</small></h3>", /* 原主程序 L7564 */
  "h.renderFac": "<div class=\"panel\"><h3>万界棋局 <small>态度网 · 打A则A友恨A仇喜</small></h3><div class=\"tip\">随着深渊成长为庞然大物, 诸天势力不得不与你博弈——谋略, 是吞噬的调味料。</div>", /* 原主程序 L7579 */
  "ui.renderFac_v4": "<div class=\"panel\" style=\"border-left:3px solid var(--cyan)\"><h3>垂拱而治 <small>内阁自动委托</small></h3>", /* 原主程序 L7583 */
  "ui.renderFac_v5": "<div class=\"tip\">首辅: ", /* 原主程序 L7584 */
  "ui.renderFac_v6": "未任命——先去魔将录任命一位内阁首辅", /* 原主程序 L7584 */
  "ui.renderFac_v7": "\" data-act=\"cabToggle\">自动委托: ", /* 原主程序 L7585 */
  "ui.renderFac_v8": "开", /* 原主程序 L7585 */
  "ui.renderFac_v9": "关", /* 原主程序 L7585 */
  "ui.renderFac_v10": "<span class=\"badge b-poor\">已吞噬</span>", /* 原主程序 L7594 */
  "ui.renderFac_v11": "<span class=\"badge b-medium\">盟约</span>", /* 原主程序 L7594 */
  "ui.renderFac_v12": "<div class=\"tip\">领袖: ", /* 原主程序 L7595 */
  "ui.renderFac_v13": "\">态度: ", /* 原主程序 L7596 */
  "ui.renderLegion_v3": "<div class=\"panel\"><h3>食谱 <small>让军团碰哪些位面</small></h3>", /* 原主程序 L7623 */
  "ui.renderLegion_v4": "<div class=\"tip\">中/大位面交给军团只按 1.0 倍吃; 走围猎链是 1.8 倍以上。不想让军团抢生意, 就把它划出食谱。</div>", /* 原主程序 L7624 */
  "ui.renderLegion.0.1.renderLegion": "只啃小位面", /* 原主程序 L7626 */
  "ui.renderLegion.1.1.renderLegion": "小 + 中", /* 原主程序 L7626 */
  "ui.renderLegion.2.1.renderLegion": "全部都啃", /* 原主程序 L7626 */
  "ui.renderLegion_v5": "<div class=\"tip\" style=\"color:var(--dim2)\">越富、越大的位面越耐啃(系数 0.45~3.1), 收益也越高。多买魔军、升代会让这三行时间一起缩短。</div></div>", /* 原主程序 L7628 */
  "ui.renderLegion_v6": "<div class=\"panel\"><h3>魔将统领 <small>任命魔将为「军团统领」可强化侵蚀(魔将页)</small></h3>", /* 原主程序 L7629 */
  "ui.renderLegion_v7": "随军旧部",
  "ui.renderLegion_v8": " 人",
  "ui.renderLegion_vet": "随军旧部为军团提供战力加成：+{v0}%",
  "h.renderSub": "<div class=\"panel\"><h3>潜意识 <small>它替你打工, 但替不了你做决定</small></h3>", /* 原主程序 L7640 */
  "h.renderSub_v2": "<div class=\"tip\">三条支线各自升级, 等级越高出手越快。它只做可重复的事——立什么法、合什么道、叩不叩门, 仍然要你亲手点。</div>", /* 原主程序 L7641 */
  "h.renderSub_v3": "\" data-act=\"subMaster\" data-id=\"1\">接管中</span>", /* 原主程序 L7642 */
  "h.renderSub_v4": "\" data-act=\"subMaster\" data-id=\"0\">全部停手</span>", /* 原主程序 L7643 */
  "h.renderSub_v5": "它正按下面的分项开关干活。", /* 原主程序 L7644 */
  "h.renderSub_v6": "总开关已关——三条支线全部停手, 等级与偏好都保留。", /* 原主程序 L7644 */
  "ui.renderSub_v2": "接管中", /* 原主程序 L7652 */
  "ui.renderSub_v3": "已停手", /* 原主程序 L7652 */
  "ui.renderSub_v4": "\" title=\"关掉后只自动吞小位面; 第 1 境围猎剧情全留给你, 突破到千界境起才自动开链\">代管围猎: ", /* 原主程序 L7653 */
  "ui.renderSub_v5": "开", /* 原主程序 L7653 */
  "ui.renderSub_v6": "关", /* 原主程序 L7653 */
  "ui.renderSub_v7": " (3级生效)", /* 原主程序 L7653 */
  "ui.renderSub_v8": " (千界境生效)", /* 原主程序 L7653 */
  "ui.renderSub_v9": "<span class=\"tip\" style=\"color:var(--green)\">已到顶</span>", /* 原主程序 L7655 */
  "ui.renderSub_v10": "<div class=\"panel\"><h3>决策偏好 <small>理政潜意识替你选事件时用</small></h3>", /* 原主程序 L7659 */
  "pol.0.1.renderSub": "稳健", /* 原主程序 L7660 */
  "pol.0.2.renderSub": "总选最保守的一项", /* 原主程序 L7660 */
  "pol.1.1.renderSub": "均衡", /* 原主程序 L7660 */
  "pol.1.2.renderSub": "选中间项", /* 原主程序 L7660 */
  "pol.2.1.renderSub": "贪婪", /* 原主程序 L7660 */
  "pol.2.2.renderSub": "选收益/成功率最高的一项", /* 原主程序 L7660 */
  "ui.renderSub_v11": "<div class=\"tip\" style=\"margin-top:10px\">采购储备: 至少留下多少资源不花</div>", /* 原主程序 L7663 */
  "ui.renderSub_v12": "<div class=\"panel\"><h3>它不碰的东西 <small>这些选择必须你亲手点</small></h3><div class=\"tip\">立哪条法(大道)、合哪个概念(合道)、叩门还是以身合道、魔将的吞噬与放逐、势力的开战——潜意识不会替你做。</div></div>", /* 原主程序 L7666 */
  "ui.generalsList.nm.generalsList.nm": "魔将·烬七", /* 原主程序 L7671 */
  "ui.generalsList.d.generalsList.d": "第一位从深渊阴影里自凝成形的魔将。喜欢数自己吃掉了几个位面。", /* 原主程序 L7671 */
  "ui.generalsList.nm.generalsList.nm_v2": "系统宿主·叶良辰", /* 原主程序 L7672 */
  "ui.generalsList.d.generalsList.d_v2": "穿越者系统的第一位满级宿主。至今以为\"系统\"是金手指, 不知道那是你的触手。", /* 原主程序 L7672 */
  "ui.generalsList.nm.generalsList.nm_v3": "灯下黑·陆沉舟", /* 原主程序 L7673 */
  "ui.generalsList.d.generalsList.d_v3": "照夜盟主。白眉如雪, 口头禅\"家师在时\"。他不知道自己的盟主之位是你赏的。", /* 原主程序 L7673 */
  "ui.generalsList.nm.generalsList.nm_v4": "寻宝人·阿七", /* 原主程序 L7674 */
  "ui.generalsList.d.generalsList.d_v4": "背着七把剑的年轻人。留下了骨哨——\"遇到宝藏拿不动, 吹这个\"。", /* 原主程序 L7674 */
  "ui.generalsList.nm.generalsList.nm_v5": "弃子·姒", /* 原主程序 L7675 */
  "ui.generalsList.d.generalsList.d_v5": "混沌神魔, 同样被门扔出来的弃子。甩着尾巴跟在你身后。", /* 原主程序 L7675 */
  "ui.generalsList.nm.generalsList.nm_v6": "守藏史", /* 原主程序 L7676 */
  "ui.generalsList.d.generalsList.d_v6": "亿万岁的账房, 自称\"老朽\"。铜箱有八条小腿, 会自己走路。", /* 原主程序 L7676 */
  "ui.generalsList": "零一", /* 原主程序 L7677 */
  "ui.generalsList.nm.generalsList.nm_v7": "神格·零一", /* 原主程序 L7677 */
  "ui.generalsList.d.generalsList.d_v7": "收编的机械神格。保留了一具机械躯壳, 跟在你身后问\"饥饿的尽头有答案吗\"。", /* 原主程序 L7677 */
  "ui.generalsList.nm.generalsList.nm_v8": "场主(前任)", /* 原主程序 L7678 */
  "ui.generalsList.d.generalsList.d_v8": "被他自己的秤称出了重量。账本现在归你。", /* 原主程序 L7678 */
  "volname.0.renderTech": "洞天卷", /* 原主程序 L7693 */
  "volname.1.renderTech": "千界卷", /* 原主程序 L7693 */
  "volname.2.renderTech": "法则卷", /* 原主程序 L7693 */
  "volname.3.renderTech": "混沌卷", /* 原主程序 L7693 */
  "ui.renderTech_v3": " <span class=\"tip\">(需先突破至该境)</span>", /* 原主程序 L7695 */
  "ui.renderTech_v4": "已参悟", /* 原主程序 L7702 */
  "ui.renderTech_v5": " title=\"研究队列中——一次只能参悟一道\"", /* 原主程序 L7704 */
  "ui.renderTech_v6": ">开炉参悟</button>", /* 原主程序 L7704 */
  "ui.renderTech_v7": "<div class=\"rq\">前置: ", /* 原主程序 L7705 */
  "ui.renderTech_v8": " · 需进入该境", /* 原主程序 L7705 */
  "techvol.note": "四卷境界研究已并入探究：与其它探究共用一条队列，可投寿元加速，不再单开一炉。",
  "techvol.start": "开始探究",
  "techvol.doing": "探究中",
  "techvol.queued": "排队中",
  "techvol.done": "已存档",
  "techvol.accel": "投寿元加速",
  "techvol.req": "需先完成：{v0}",
  "techvol.volLocked": "需先进入{v0}，这一卷才会展开。",
  "exp_stages.9.n": "建筑蓝图",
  "exp_bp.note": "本境每座建筑都要先在这里研究出蓝图，境界界面里那一格才会解封。",
  "exp_bp.note.horror": "梦里能看见本境每座建筑的骨架。先把骨架画下来，境界界面里那一格才会解封。",
  "exp_bp.note.god": "每座建筑先要有图样，信徒才肯动土。图样归档后，境界界面里那一格才会解封。",
  "exp_bp.suffix": "·蓝图",
  "exp_bp.desc": "从位面残骸里拆出「{v0}」的造法。研究完成后，境界界面才会开放这座建筑。",
  "exp_bp.desc.horror": "你在梦里见过「{v0}」的骨架。醒来照着它搭，手指还记得每一处接缝——研究完成后，境界界面才会开放这座建筑。",
  "exp_bp.desc.god": "你把「{v0}」的图样刻进圣典，让信徒照图起造。研究完成后，境界界面才会开放这座建筑。",
  "exp_bp.doneLog": "【蓝图】「{v0}」已归档，境界界面已解封对应建筑。",
  "market.bpLockLog": "【蓝图】「{v0}」还没研究出来，暂时不能建造。",
  "market.bpLockHint": "蓝图未解 · 先去「探究」研究这张蓝图。",
  "market.goBp": "去探究蓝图",
  "market.resLine": "这一栏花的是「{v1}」（{v0}）。每座价钱固定，买多少座都不涨。",
  "tech.res3.merged": "【主神空间】剧情已先行开启，轮回镜的研究直接归档，不再重复参悟。",
  "goaltxt.build.renderEvents": "在", /* 原主程序 L7734 */
  "goaltxt.build.renderEvents_v2": "本境", /* 原主程序 L7734 */
  "goaltxt.build.renderEvents_v3": "建起 ", /* 原主程序 L7734 */
  "goaltxt.build.renderEvents_v4": " 座产业", /* 原主程序 L7734 */
  "goaltxt.layer.renderEvents": "抵达 ", /* 原主程序 L7738 */
  "goaltxt.layer.renderEvents_v2": "下一境", /* 原主程序 L7738 */
  "goaltxt.renderEvents": "继续推进", /* 原主程序 L7739 */
  "link.devour.1.renderEvents": "去诸天", /* 原主程序 L7740 */
  "link.hunt.1.renderEvents": "去围猎", /* 原主程序 L7740 */
  "link.build.1.renderEvents": "去本源", /* 原主程序 L7740 */
  "link.res.1.renderEvents": "去本源", /* 原主程序 L7740 */
  "link.layer.1.renderEvents": "去本源", /* 原主程序 L7740 */
  "link.gen.1.renderEvents": "去魔将", /* 原主程序 L7740 */
  "link.1.renderEvents": "去本源", /* 原主程序 L7740 */
  "rwtxt.3.renderEvents": "永久标记", /* 原主程序 L7742 */
  "ui.renderEvents_v9": " · 第 ", /* 原主程序 L7744 */
  "ui.renderEvents_v10": " 章 「", /* 原主程序 L7744 */
  "ui.renderEvents_v11": "<div class=\"sgoal\"><span>目标: ", /* 原主程序 L7746 */
  "ui.renderEvents_v12": "<div class=\"tip\" style=\"margin-top:6px\">这一章需要一位魔将——去「魔将」页请一位。</div>", /* 原主程序 L7752 */
  "ui.renderEvents_v13": "<div class=\"tip\">主线尚未展开。选择起源后, 第一段故事会在这里等你。</div>", /* 原主程序 L7760 */
  "ui.renderEvents_v14": "<div class=\"panel\"><h3>待决事件 <small>超时将自动保守处置</small></h3>", /* 原主程序 L7766 */
  "ui.renderEvents_v15": "<div class=\"tip\">卷宗空空。军团们把琐事都摆平了——或者, 风暴还在酝酿。</div>", /* 原主程序 L7767 */
  "ui.renderEvents_v16": "【急报】", /* 原主程序 L7769 */
  "ui.renderEvents_v17": "\" style=\"margin-top:6px\">亲自处置</button></div>", /* 原主程序 L7771 */
  "ui.renderEvents_v18": "<div class=\"panel\"><h3>最近结果 <small>你每一次抉择带回了什么</small></h3>", /* 原主程序 L7775 */
  "ui.renderEvents_v19": "<div class=\"tip\">还没有结果。去处理一个事件, 或推进一章主线。</div>", /* 原主程序 L7776 */
  "ui.renderEvents_v20": "（无资源变化）", /* 原主程序 L7780 */
  "ui.renderEvents_v21": "<div class=\"tip\">尚无记录。</div>", /* 原主程序 L7786 */
  "ui.renderEvents_v22": " <span style=\"color:var(--red)\">(超时自动)</span>", /* 原主程序 L7789 */
  "ui.renderLogFull": "<div class=\"tip\">这一类还没有记录。</div>", /* 原主程序 L7828 */
  "ui.openEventModal": "【急报】", /* 原主程序 L7896 */
  "texts.ritualText": "染 天", /* 原主程序 L7925 */
  "texts.ritualText_v2": "道 化", /* 原主程序 L7926 */
  "texts.text.ritualText.text_v2": "千界在磨盘上化作齑粉, 齑粉里浮出法则的纹路。\n\n你伸手拈起一缕——中央天道的经纬网上, 从此多了一根不受管束的丝线。天道的账房里有人惊叫:\"账平不了了!\"\n\n你笑了。深渊的账, 从来不用平衡。而法则会自己磨出新的道基, 道基会自己炼出新的寿元——粮道又宽了一层。", /* 原主程序 L7926 */
  "texts.ritualText_v3": "超 脱", /* 原主程序 L7927 */
  "texts.text.ritualText.text_v3": "天道织躯的最后一段经线归位。你低头看自己——亿万法则编织的躯体里, 心跳的位置是一扇门的形状。\n\n你跃出了诸天的经纬网。网外是混沌, 混沌没有上下, 但你认得方向。\n\n门后的低语, 已经等了你亿万年。", /* 原主程序 L7927 */
  "texts.ritualText_v4": "叩 门", /* 原主程序 L7928 */
  "texts.text.ritualText.text_v4": "薪堆燃起, 祭坛成形, 你的每一寸本源都在推演同一件事:\n\n门后是\"之前\"。是万物尚未出生、饥饿尚未命名的时刻。\n\n第一个饿的东西在门后等你。它说那里没有饥饿——可它是怎么知道饥饿的呢?", /* 原主程序 L7928 */
  "ui.ritualText": "突破完成。", /* 原主程序 L7930 */
  "ui.showCrisisFail": "<div class=\"rit-vert\"><span>败</span><span>栏</span></div>", /* 原主程序 L7961 */
  "ui.showCrisisFail_v2": "<div class=\"rit-text\">场主的刀停在你脖子上方一寸。\n\n\"猪崽, 打不过就是打不过。\"他叹了口气, 像所有面对倔牲口的农夫,\"再给", /* 原主程序 L7962 */
  "ui.showCrisisFail_v3": "你一次机会", /* 原主程序 L7962 */
  "ui.showCrisisFail_v4": "最后一次机会", /* 原主程序 L7962 */
  "ui.showCrisisFail_v5": "——回去, 长肉, 或者交税。\"\n\n(已重挑 ", /* 原主程序 L7962 */
  "ui.showCrisisFail_v6": " 次 · 上限 3 次 · 超过将被强制出栏)</div>", /* 原主程序 L7962 */
  "ui.showCrisisFail_v7": "<button class=\"choice\" data-act=\"crisisRetry\"><b>回去长肉, 再战</b><span>保留进度, 但场主的下次收网更快</span></button>", /* 原主程序 L7964 */
  "ui.showCrisisFail_v8": "<button class=\"choice\" data-act=\"crisisRestart\"><b>出栏(结束这一局)</b><span>带着\"出栏\"结局重来, 换个起源试试</span></button>", /* 原主程序 L7965 */
  "ui.act2GateStatus.hint.act2GateStatus.hint_v3": "代行者正在那个位面行走。先去投放界面看看他。", /* 原主程序 L8024 */
  "ui.act2GateStatus.hint.act2GateStatus.hint_v4": "已许久没有消息。去投放界面看看，或在探究中完成「隔着屏障看一眼」。", /* 原主程序 L8025 */
  "ui.act2GateStatus.hint.act2GateStatus.hint_v5": "投放界面已经解锁。先把那枚灵魂投下去，再继续推进他的故事。", /* 原主程序 L8027 */
  "ui.act2GateStatus.hint.act2GateStatus.hint_v6": "代行者研究已经展开。继续完成探究与投放，或走完这条支线后再撕开帷幕。", /* 原主程序 L8028 */
  "ui.act2GateStatus.hint.act2GateStatus": "基石 ", /* 原主程序 L8032 */
  "ui.act2GateStatus.hint.act2GateStatus_v2": " —— 不走代行者，就把光一块一块垒高；途中会陆续解锁备战研究。", /* 原主程序 L8032 */
  "ui.act2GateStatus.hint.act2GateStatus_v3": " —— 光还不够亮。", /* 原主程序 L8032 */
  "modal.show": "<b>先把眼前这一幕看完。</b>", /* 原主程序 L8065 */
  "modal.show_v2": "<div class=\"m-foot\"><button class=\"btn\" data-act=\"closeModal\">取消 · 返回</button></div>", /* 原主程序 L8083 */
  "startnewrun.startNewRun": "你睁开了眼。四周没有光，只有饿。", /* 原主程序 L8144 */
  "lines.0.startIntro": "在往下掉。", /* 原主程序 L8194 */
  "lines.1.startIntro": "夹缝下面，还是夹缝。", /* 原主程序 L8194 */
  "lines.2.startIntro": "有什么东西，在下面等。", /* 原主程序 L8194 */
  "act2.stageName.dark": "大 快 朵 颐", /* 原主程序 L8275 */
  "act2.stageName.horror": "低 语 蔓 延", /* 原主程序 L8275 */
  "act2.stageName.god": "高 举 炬 火", /* 原主程序 L8275 */
  "siege.siegeTabName": "✵ 侵蚀", /* 原主程序 L8311 */
  "siege.siegeTabName_v2": "✵ 降临", /* 原主程序 L8312 */
  "siege.siegeTabName_v3": "✵ 凝视", /* 原主程序 L8312 */
  "siege.siegeTabName_v4": "✵ 圣战", /* 原主程序 L8313 */
  "siege.siegeTabName_v5": "✵ 战场", /* 原主程序 L8314 */
  "siege.plain.name": "平原", /* 原主程序 L8333 */
  "siege.forest.name": "森林", /* 原主程序 L8334 */
  "siege.mountain.name": "山脉", /* 原主程序 L8335 */
  "siege.river.name": "河流", /* 原主程序 L8336 */
  "siege.city.name": "城市", /* 原主程序 L8337 */
  "siege.capital.name": "首都", /* 原主程序 L8338 */
  "siege.wonder.name": "奇观", /* 原主程序 L8339 */
  "siege.pass.name": "隘口", /* 原主程序 L8340 */
  "siege.shrine.name": "圣所", /* 原主程序 L8341 */
  "siege.altar.name": "邪坛", /* 原主程序 L8342 */
  "siege.devoured.name": "焦土", /* 原主程序 L8343 */
  "siege.dark.tentacle.name": "触手", /* 原主程序 L8588 */
  "siege.dark.tentacle.desc": "基础战斗单位", /* 原主程序 L8588 */
  "siege.dark.maw.name": "副口", /* 原主程序 L8589 */
  "siege.dark.maw.desc": "血厚攻高", /* 原主程序 L8589 */
  "siege.dark.ripper.name": "撕裂者", /* 原主程序 L8590 */
  "siege.dark.ripper.desc": "高速突击", /* 原主程序 L8590 */
  "siege.horror.whisper.name": "低语者", /* 原主程序 L8593 */
  "siege.horror.whisper.desc": "能渗透格子的轻装", /* 原主程序 L8593 */
  "siege.horror.eye.name": "巨眼", /* 原主程序 L8594 */
  "siege.horror.eye.desc": "视野大、能远眺", /* 原主程序 L8594 */
  "siege.horror.dread.name": "恐慌源", /* 原主程序 L8595 */
  "siege.horror.dread.desc": "高攻中速", /* 原主程序 L8595 */
  "siege.god.soul.name": "庇佑灵魂", /* 原主程序 L8598 */
  "siege.god.soul.desc": "基石上的灵魂入战", /* 原主程序 L8598 */
  "siege.god.knight.name": "圣战骑士", /* 原主程序 L8599 */
  "siege.god.knight.desc": "光之盾", /* 原主程序 L8599 */
  "siege.god.judge.name": "裁决者", /* 原主程序 L8600 */
  "siege.god.judge.desc": "必要之恶的执行者", /* 原主程序 L8600 */
  "siege.dark.name": "你", /* 原主程序 L8642 */
  "siege.dark.desc": "你的本体。可以吃无机物攒寿元。", /* 原主程序 L8642 */
  "siege.horror.name": "你（们）", /* 原主程序 L8643 */
  "siege.horror.desc": "行走即侵蚀。", /* 原主程序 L8643 */
  "siege.god.name": "你", /* 原主程序 L8644 */
  "siege.god.desc": "高举炬火的你。", /* 原主程序 L8644 */
  "siege.init_v2": "裁决骑士", /* 原主程序 L8698 */
  "siege.init_v3": "你没有落地。位面里却有人开始以你的名字低语。", /* 原主程序 L8702 */
  "siege.init_v4": "【位面记忆】首都还留着代行者坐过的椅子。裁决骑士已加入圣战。", /* 原主程序 L8703 */
  "siege.init_v5": "【位面记忆】首都旧塔上还留着一滩无法抹去的光。", /* 原主程序 L8704 */
  "siege.addCult": "教派先驱", /* 原主程序 L8714 */
  "siege.addCult_v2": "教众", /* 原主程序 L8714 */
  "siege.moveUnit_v5": "你的 ", /* 原主程序 L8768 */
  "siege.moveUnit_v6": "敌方 ", /* 原主程序 L8768 */
  "siege.moveUnit_v7": "本体", /* 原主程序 L8768 */
  "siege.moveUnit_v8": "单位", /* 原主程序 L8768 */
  "siege.moveUnit_v9": " 占领了 ", /* 原主程序 L8768 */
  "siege.moveUnit_v10": "获得 ", /* 原主程序 L8776 */
  "siege.attack_v2": "你的", /* 原主程序 L8826 */
  "siege.attack_v3": "敌方", /* 原主程序 L8826 */
  "siege.attack_v4": "本体", /* 原主程序 L8826 */
  "siege.attack_v5": "单位", /* 原主程序 L8826 */
  "siege.attack_v6": " 攻击 ", /* 原主程序 L8826 */
  "siege.attack_v7": "本体", /* 原主程序 L8826 */
  "siege.attack_v8": "单位", /* 原主程序 L8826 */
  "siege.attack_v9": "你的", /* 原主程序 L8831 */
  "siege.attack_v10": "敌方", /* 原主程序 L8831 */
  "siege.attack_v11": "本体", /* 原主程序 L8831 */
  "siege.attack_v12": "单位", /* 原主程序 L8831 */
  "siege.attack_v13": " 被消灭", /* 原主程序 L8831 */
  "siege.cultBuff": "你回应了教派的祈求：己方全体恢复 18 HP。", /* 原主程序 L8936 */
  "siege.cultBuff_v2": "你回应了教派的低语：己方全体 ATK +2。", /* 原主程序 L8936 */
  "siege.tick": "你没有回应。教派把这次祈求压回了心底。", /* 原主程序 L8974 */
  "siege.tick_v2": "远处的教派完成了一次献祭。渗透 +5。", /* 原主程序 L8977 */
  "siege.tick_v3": "【教派汇报】献祭完成，渗透 +5；新一批教众加入战场。", /* 原主程序 L8979 */
  "siege.tick_v4": "【教派祈求】前线伤亡太重，他们请求你赐下庇护。", /* 原主程序 L8987 */
  "siege.tick_v5": "【教派祈求】决战在即，他们请求你赐下更深的低语。", /* 原主程序 L8987 */
  "siege.tick_v6": "首都与诸城尽数陷落。这个位面再无能反抗你的地方。", /* 原主程序 L9003 */
  "siege.tick_v7": "敌方首都陷落。这个位面是你的了。", /* 原主程序 L9003 */
  "siege.tick_v8": "你的落点被端掉了。撤退……", /* 原主程序 L9012 */
  "siege.renderSiege_v3": "<span>位面 <b>", /* 原主程序 L9057 */
  "siege.renderSiege.dark": "西幻文明", /* 原主程序 L9057 */
  "siege.renderSiege_v4": "降临位面", /* 原主程序 L9057 */
  "siege.renderSiege_v5": "凝视位面", /* 原主程序 L9057 */
  "siege.renderSiege.god": "圣战位面", /* 原主程序 L9057 */
  "siege.renderSiege_v6": "位面", /* 原主程序 L9057 */
  "siege.renderSiege_v7": "<span>拍 <b>", /* 原主程序 L9058 */
  "siege.renderSiege_v8": "<span>城市 <b>", /* 原主程序 L9059 */
  "siege.renderSiege_v9": "<span>你的单位 <b>", /* 原主程序 L9060 */
  "siege.renderSiege_v10": "<span>敌方 <b>", /* 原主程序 L9061 */
  "siege.renderSiege_v11": "<span>本局收益 <b>", /* 原主程序 L9062 */
  "siege.renderSiege_v12": "▶ 继续", /* 原主程序 L9066 */
  "siege.renderSiege_v13": "⏸ 暂停", /* 原主程序 L9066 */
  "siege.renderSiege_v14": "<button class=\"siege-btn danger\" data-act=\"siegeReset\">重开</button>", /* 原主程序 L9068 */
  "prodcard.renderSiege": "<div class=\"siege-card\"><h4>教派的祈求</h4><div id=\"siegeCult\"></div><div class=\"tip\" style=\"font-size:10px;color:#7a6e95;margin-top:6px\">你没有降临，不能直接指挥教众。大战自动演放；你只在祈求出现时回应。</div></div>", /* 原主程序 L9075 */
  "prodcard.renderSiege_v2": "<div class=\"siege-card\"><h4>产兵（消耗寿元）</h4><div class=\"siege-prod\" id=\"siegeProd\"></div><div class=\"tip\" style=\"font-size:10px;color:#7a6e95;margin-top:4px\">需在探究中解锁对应兵种；落点周围空格产出。</div></div>", /* 原主程序 L9076 */
  "fn_v48": "旧椅遗址", /* 原主程序 L9114 */
  "fn_v49": "余光遗址", /* 原主程序 L9114 */
  "h.drawSiegeSide": "<div class=\"tip\" style=\"color:#a99cc2\">教众正在自行献祭、集结与作战。</div>", /* 原主程序 L9141 */
  "siege.drawSiegeSide": "他们请求庇护：全体恢复 18 HP。", /* 原主程序 L9144 */
  "siege.drawSiegeSide_v2": "他们请求低语：全体 ATK +2。", /* 原主程序 L9144 */
  "siege.drawSiegeSide_v3": ">回应祈求（-", /* 原主程序 L9145 */
  "siege.drawSiegeSide_v4": " 寿元）</button>", /* 原主程序 L9145 */
  "siege.drawSiegeSide_v5": "<div class=\"tip\" style=\"font-size:10px;color:#7a6e95\">剩 ", /* 原主程序 L9146 */
  "siege.drawSiegeSide_v6": " 拍</div>", /* 原主程序 L9146 */
  "siege.drawSiegeSide_v7": "<div class=\"tip\" style=\"margin-top:6px\">此刻没有祈求。继续看着。</div>", /* 原主程序 L9148 */
  "siege.drawSiegeSide_v8": "<div class=\"row\"><span>坐标</span><b>", /* 原主程序 L9164 */
  "siege.drawSiegeSide_v9": "<div class=\"row\"><span>地形</span><b>", /* 原主程序 L9165 */
  "siege.drawSiegeSide_v10": "<div class=\"row\"><span>阵营</span><b>", /* 原主程序 L9166 */
  "siege.drawSiegeSide.player": "你", /* 原主程序 L9166 */
  "siege.drawSiegeSide.enemy": "敌", /* 原主程序 L9166 */
  "siege.drawSiegeSide.neutral": "中立", /* 原主程序 L9166 */
  "siege.drawSiegeSide_v11": "<div class=\"row\"><span>移动消耗 / 防御 / 产出</span><b>", /* 原主程序 L9167 */
  "siege.drawSiegeSide_v12": "<div class=\"row\"><span>位面记忆</span><b>", /* 原主程序 L9168 */
  "siege.drawSiegeSide_v13": "代行者的旧椅", /* 原主程序 L9168 */
  "siege.drawSiegeSide_v14": "塔顶未散的光", /* 原主程序 L9168 */
  "siege.drawSiegeSide_v15": "<div class=\"row\"><span>驻留单位</span><b>", /* 原主程序 L9169 */
  "siege.drawSiegeSide_v16": "【本体】", /* 原主程序 L9169 */
  "siege.controlHint": "<div class=\"siege-hint\">点击金色本体选中，再点任意格移动（远处会自动续走）；方向键 / WASD 也可直接操控本体。</div>",
  "proxy.initProxy.name": "你手心的那枚灵魂", /* 原主程序 L9221 */
  "proxy.initProxy_v2": "【提示】投放界面已解锁，可查看代行者的回报。", /* 原主程序 L9233 */
  "proxy.renderProxy_v2": "<div class=\"panel\"><h3>❂ 投放</h3><div class=\"tip\">还没有完成「投放计划」研究。</div></div>", /* 原主程序 L9239 */
  "html.renderProxy": "<div class=\"panel\"><h3>❂ 神明代行者 · 投放</h3>", /* 原主程序 L9243 */
  "proxy.renderProxy_v3": "<div class=\"tip\" style=\"margin-bottom:10px\">把你手心的那枚灵魂投到一个哭声多、力量层次不高的位面。</div>", /* 原主程序 L9246 */
  "statelabel.active.renderProxy.active": "在位面行走", /* 原主程序 L9256 */
  "statelabel.silent.renderProxy.silent": "已许久未收到回报", /* 原主程序 L9256 */
  "statelabel.redeemed.renderProxy.redeemed": "已被你接回", /* 原主程序 L9256 */
  "statelabel.lost.renderProxy.lost": "已随风散去", /* 原主程序 L9256 */
  "proxy.renderProxy_v4": "<button class=\"siege-btn gold\" data-act=\"proxyAid\">赐下一点光（-500 寿元）</button>", /* 原主程序 L9261 */
  "proxy.renderProxy_v5": "<button class=\"siege-btn\" data-act=\"proxyListen\">仔细听一听（免费）</button>", /* 原主程序 L9262 */
  "proxy.renderProxy_v6": "<button class=\"siege-btn gold\" data-act=\"proxyGaze\">透过屏障看一眼（-3000 寿元）</button>", /* 原主程序 L9265 */
  "proxy.renderProxy_v7": "<span class=\"tip\" style=\"color:#a99cc2\">已许久没有消息。要么再等等，要么……（前往探究界面完成「隔着屏障看一眼」研究后可强行查看）</span>", /* 原主程序 L9267 */
  "proxy.renderProxy_v8": "<span class=\"tip\" style=\"color:#e6d6a5\">他回来了。他将作为「裁决骑士」加入你的下一场圣战。</span>", /* 原主程序 L9270 */
  "proxy.renderProxy_v9": "<span class=\"tip\" style=\"color:#a99cc2\">他的灵魂已在虚空海中飘散。基石上的其它灵魂安静了很久。</span>", /* 原主程序 L9272 */
  "proxy.renderProxy_v10": "<h4 style=\"font-size:12px;color:#a99cc2;margin:6px 0\">回报日志</h4>", /* 原主程序 L9275 */
  "renderlegion2.renderLegion2": "<div class=\"panel\"><h3>♰ 军团</h3><div class=\"tip\">还没有军团。</div></div>", /* 原主程序 L9315 */
  "lineintro.dark.renderLegion2.dark": "一群怕死的、投诚的、想分赃的。他们跟着你，因为你走得最快、吃得最狠。他们不是你的信徒，是你的利益共同体。", /* 原主程序 L9321 */
  "lineintro.horror.renderLegion2.horror": "一群狂热的、已经坏掉的追随者。他们替你到别的位面散播低语。他们不要求回报——他们要求你回头看他们一眼。", /* 原主程序 L9322 */
  "lineintro.god.renderLegion2.god": "一群被你接住的灵魂。他们曾是你基石上的安静；现在，他们愿为你的下一场圣战拿起光做的剑。", /* 原主程序 L9323 */
  "boot.boot_v9": "它从虚空里回来了，接着吃。", /* 原主程序 L9567 */
  "boot.boot_v10": "你离开的 ", /* 原主程序 L9591 */
  "boot.boot_v11": " 里, 粮道从未停工。\n\n牧场、军团与万界归流替你吞下了:\n\n", /* 原主程序 L9591 */

  /* ================= v12 第三~第八阶段 · 诸天彼岸 ================= */
  /* ---- 导航 ---- */
  "ui.NAV.realm.nm": "◈ 境界",
  "ui.NAV.realm.g": "境界",
  "ui.NAV.endgame.nm": "◉ 彼岸",
  "ui.NAV.endgame.g": "境界",
  /* ---- 阶段名 ---- */
  "stage.name.3": "诸天舞台",
  "stage.name.4": "洞天境",
  "stage.name.5": "千界境",
  "stage.name.6": "法则境",
  "stage.name.7": "混沌境",
  "stage.name.8": "彼岸",
  "stage.title.3": "第三阶段 · 诸天舞台",
  "stage.title.4": "第四阶段 · 第一境界 · 洞天境",
  "stage.title.5": "第五阶段 · 第二境界 · 千界境",
  "stage.title.6": "第六阶段 · 第三境界 · 法则境",
  "stage.title.7": "第七阶段 · 第四境界 · 混沌境",
  "stage.title.8": "第八阶段 · 彼岸",
  /* ---- 三线各自的四境别名（v13.1） ---- */
  "stage.name.4.dark": "啖界境",
  "stage.name.5.dark": "万噬境",
  "stage.name.6.dark": "碾法境",
  "stage.name.7.dark": "归墟境",
  "stage.name.4.horror": "窥梦境",
  "stage.name.5.horror": "千瞳境",
  "stage.name.6.horror": "低语境",
  "stage.name.7.horror": "沉眠境",
  "stage.name.4.god": "乐园境",
  "stage.name.5.god": "普照境",
  "stage.name.6.god": "称愿境",
  "stage.name.7.god": "赎世境",
  "stage.layersub.4.dark": "食界者",
  "stage.layersub.5.dark": "吞界者",
  "stage.layersub.6.dark": "碾道者",
  "stage.layersub.7.dark": "归墟者",
  "stage.layersub.4.horror": "梦引者",
  "stage.layersub.5.horror": "千眼者",
  "stage.layersub.6.horror": "听者",
  "stage.layersub.7.horror": "未醒者",
  "stage.layersub.4.god": "牧世者",
  "stage.layersub.5.god": "执灯者",
  "stage.layersub.6.god": "称愿者",
  "stage.layersub.7.god": "负罪者",
  "stage.title.4.dark": "第四阶段 · 第一境界 · 啖界境",
  "stage.title.5.dark": "第五阶段 · 第二境界 · 万噬境",
  "stage.title.6.dark": "第六阶段 · 第三境界 · 碾法境",
  "stage.title.7.dark": "第七阶段 · 第四境界 · 归墟境",
  "stage.title.4.horror": "第四阶段 · 第一境界 · 窥梦境",
  "stage.title.5.horror": "第五阶段 · 第二境界 · 千瞳境",
  "stage.title.6.horror": "第六阶段 · 第三境界 · 低语境",
  "stage.title.7.horror": "第七阶段 · 第四境界 · 沉眠境",
  "stage.title.4.god": "第四阶段 · 第一境界 · 乐园境",
  "stage.title.5.god": "第五阶段 · 第二境界 · 普照境",
  "stage.title.6.god": "第六阶段 · 第三境界 · 称愿境",
  "stage.title.7.god": "第七阶段 · 第四境界 · 赎世境",
  "stage.sub.3.dark": "桌子摆开了。你先看哪一盘。",
  "stage.sub.3.horror": "很多双眼睛同时睁开。它们都在看你。",
  "stage.sub.3.god": "火光从夹缝里升起来，照到的地方都叫诸天。",
  "stage.sub.4.dark": "第一层胃铺开，粮道通到别的世界。",
  "stage.sub.4.horror": "四境的梦里，有无数个你在翻身。",
  "stage.sub.4.god": "第一块基石落下，乐园有了地基。",
  "stage.sub.5.dark": "你开始同时吃很多界。牙不够用了，就造牙。",
  "stage.sub.5.horror": "轮回总司亮起，梦从一张变成了很多张。",
  "stage.sub.5.god": "神国开始往诸天投射光，也投射人。",
  "stage.sub.6.dark": "法则饿得发烫。你伸手，它就弯。",
  "stage.sub.6.horror": "你看见了所有看你的东西，包括你自己。",
  "stage.sub.6.god": "光照到第二个太阳的位置，天上有点挤。",
  "stage.sub.7.dark": "回到没有上下、没有名字的地方。门在那儿。",
  "stage.sub.7.horror": "门后面也在看。这一次，轮到你想躲。",
  "stage.sub.7.god": "最后的黑，要用最后的光去填。",
  "stage.sub.8.dark": "四境归一。再往前，没有别人的盘子了。",
  "stage.sub.8.horror": "所有眼睛往同一个方向看。那里是一扇门。",
  "stage.sub.8.god": "你站在所有世界的尽头，手里还端着灯。",
  /* ---- 第二幕收束 ⇒ 第三幕 ---- */
  "stage.act2EndButton": "踏入诸天",
  "stage.act2EndHint": "第二幕的账已经结清。第三幕从一张更大的桌子开始。",
  "stage.endingKicker": "终 局",
  "stage.endingRestart": "重开一轮",
  "stage.endingMissing": "这一条路的结局还没有写下来。",
  "stage.doorLocked": "门还推不动。四道试炼没有走完。",
  "stage.wrongLine": "这条路不是你的路。换一个念头。",
  "stage.finalLocked": "彼岸的门还虚着。先把四道试炼走完。",
  "stage.cutSkip": "跳过",
  /* ---- 阶段提示 / 日志 ---- */
  "stage.enterLog": "【阶段】{v0}。",
  "stage.clearLog": "【阶段收束】{v0}——这一程走完了。",
  "stage.realmClearLog": "【破境】{v0}圆满。这一境的力气全部归你。（道痕 +{v1}）",
  "stage.planeConsumed": "「{v0}」落进肚子。{v1} {v2}入账。",
  "stage.planeUnknown": "无名的位面",
  "stage.grantLog": "（{v0} 寿元 · 道痕 +{v1}）",
  "stage.trialLog": "【彼岸】四道试炼齐齐亮起。门开了。",
  /* ---- 阶段目标 ---- */
  "stage.goal.3": "吞噬位面 {v0}/{v1}",
  "stage.goal.realm": "{v0}：吞噬 {v1}/{v2} · 产业 {v3}/{v4} · 本境建筑 {v5}/{v6}",
  "stage.goal.realmResearch": "先去探究「{v0}」",
  "stage.goal.8": "彼岸试炼 {v0}/{v1}",
  "stage.goal.breakReady": "境界圆满，可破境",
  "stage.goal.final": "推开终局",
  /* ---- 境界本源页 ---- */
  "stage.realm.locked": "四境的门还没开。",
  "stage.realm.sub": "{v0} · 存 {v1} {v2} · 每秒 +{v3}",
  "stage.realm.stageTag": "第{v0}阶段 · 第{v1}境",
  "stage.realm.breakCard": "破境",
  "stage.realm.reqDevour": "吞噬位面 {v0}/{v1}",
  "stage.realm.reqDevour.dark": "吞噬位面 {v0}/{v1}",
  "stage.realm.reqDevour.horror": "观照位面 {v0}/{v1}",
  "stage.realm.reqDevour.god": "光照位面 {v0}/{v1}",
  "stage.realm.reqFound": "产业总座数 {v0}/{v1}",
  "stage.realm.reqTier": "「{v0}」{v1}/{v2}",
  "stage.realm.btnBreak": "破 境",
  "stage.realm.btnLocked": "尚未圆满",
  "stage.realm.goInsight": "去探究真意",
  "stage.realm.breakReady": "万事俱备。破境之后，这一境会折进粮道，继续替你干活。",
  "stage.realm.breakReady.dark": "万事俱备。破境之后，这一境会折进粮道，继续替你干活。",
  "stage.realm.breakReady.horror": "梦够了。破境之后，这一层会折进粮道，梦里的人接着替你记事。",
  "stage.realm.breakReady.god": "光够了。破境之后，这一境会折进粮道，灯还亮着。",
  "stage.realm.breakHint": "把这一境的三个条件补齐，就能再上一层。",
  "stage.realm.liveCard": "本境账本",
  "stage.realm.incomeLabel": "净入账",
  "stage.realm.devourLabel": "已吞噬",
  "stage.realm.devourLabel.dark": "已吞噬",
  "stage.realm.devourLabel.horror": "已观照",
  "stage.realm.devourLabel.god": "已光照",
  "stage.realm.foundLabel": "产业总数",
  "stage.realm.hintLabel": "破境",
  "stage.realm.hintOn": "可以破境",
  "stage.realm.hintOff": "尚未圆满",
  /* 破境一次即进入下一阶段：阶段推进期间给出明确提示，避免玩家以为“没反应”。 */
  "stage.realm.nextPending": "破境已成——正在踏入第 {v0} 阶段……",
  "stage.realm.goPlanes": "去诸天找猎物",
  "stage.realm.goPlanes.dark": "去诸天找猎物",
  "stage.realm.goPlanes.horror": "去诸天垂眼",
  "stage.realm.goPlanes.god": "去诸天施光",
  "stage.realm.goHunts": "看看围猎",
  /* ---- 主神空间三阶名 ---- */
  "stage.space.name1": "诸天系统总司",
  "stage.space.name2": "诸天轮回总司",
  "stage.space.name3": "主神空间",
  /* ---- 彼岸页 ---- */
  "stage.endgame.locked": "还看不见彼岸。",
  "stage.endgame.sub": "四道试炼，一道都不能少。它们分别对应对面那四样东西。",
  "stage.endgame.progress": "试炼 {v0}/{v1}",
  "stage.endgame.intro": "四境归一之后，诸天在你脚下缩成一张案几。案几那头是一扇门。门没有把手，门缝里透着光。光从你这里来，又像是朝着你来的。四道试炼亮着——它们不是门上的锁，是你身上的重量。",
  "stage.endgame.trial1": "轮回：门下的灯",
  "stage.endgame.trial1b": "穿越者",
  "stage.endgame.trial2": "征伐：吃过的世界",
  "stage.endgame.trial3": "法度：你立的规矩",
  "stage.endgame.trial3b": "立法 · 合道",
  "stage.endgame.trial4": "军势：肯为你死的人",
  "stage.endgame.trial4b": "魔将",
  "stage.endgame.done": "四道试炼都亮了。门就在前面。",
  "stage.endgame.notDone": "还差一点。也可以强行推门——什么都可能发生。",
  "stage.endgame.finalBtn": "走到门前",
  "stage.endgame.ruinBtn": "强行推门",
  "stage.endgame.ruinHint": "归墟不是输，是另一种收场。",
  /* ---- 终局兜底面板 ---- */
  "stage.finalFallback.title": "门",
  "stage.finalFallback.text": "门就在那里。它不催你。门后很静。你可以推开它，可以绕过去，也可以转身——但没有第四次选择了。",
  /* ---- 结局名（与 events.js 的 beyond_* 文本对应） ---- */
  "stage.ending.devour": "吞噬诸天",
  "stage.ending.devourDesc": "把门也吃下去。",
  "stage.ending.whisper": "万世长夜",
  "stage.ending.whisperDesc": "让所有世界做同一个梦。",
  "stage.ending.paradise": "永乐园",
  "stage.ending.paradiseDesc": "以自己为基石，把门封在光下。",
  "stage.ending.door": "推开大门",
  "stage.ending.doorDesc": "走进门里。去看看是谁一直在等你。",
  "stage.ending.order": "新的秩序",
  "stage.ending.orderDesc": "成为诸天新的法则。",
  "stage.ending.ruin": "归墟",
  "stage.ending.ruinDesc": "什么都不选，也是一种选择。",
  "stage.ending.routeDesc": "你的路，走到这里该有个名字。",
  /* ---- 阶段过渡：军团兜底 ---- */
  "stage.legion.dark": "黑暗军团",
  "stage.legion.horror": "低语军团",
  "stage.legion.god": "烛光军团",
  "stage.legion.rebuild": "第三阶段重新聚拢",
  "stage.legionRebuildLog": "【军团】第二幕散掉的人重新聚了回来——「{v0}」在第三阶段重组。",
  "stage.legacyEventLog": "【旧事】{v0}——已按旧例处置。",
  /* ---- 第三~第八阶段研究项 ---- */
  "exp_stages.6.n": "诸天",
  "exp_stages.7.n": "四境",
  "exp_stages.8.n": "彼岸",
  /* ---- 大道墙并入探究（原「大道」页）：每条大道一重一重往深里想 ---- */
  "exp_stages.10.n": "大道",
  "exp_stages.10.n.dark": "大道",
  "exp_stages.10.n.horror": "大道",
  "exp_stages.10.n.god": "大道",
  "exp_stages.10.note": "你在位面残骸里捡到的那些法理，凑够了感悟，就能坐下来把它想透。想透一重，立一重。",
  "exp_stages.10.note.dark": "残骸里翻出来的规矩，别人写成书，你只当柴烧。感悟够了，就把这条道往骨头里刻一重。",
  "exp_stages.10.note.horror": "那些规矩你不用读，它们自己会爬进你的脑子里。感悟够了，就顺着爬来的方向往里推一重。",
  "exp_stages.10.note.god": "规矩是别人求来的东西。你看多了，也就能替他们立一条。感悟够了，就往上添一重。",
  /* ---- 合道并入探究（原「合道」页）：知道一个概念后，闭关即探究 ---- */
  "exp_stages.11.n": "合道",
  "exp_stages.11.n.dark": "合道",
  "exp_stages.11.n.horror": "合道",
  "exp_stages.11.n.god": "合道",
  "exp_stages.11.note": "有些道理你已经知道它是什么，还差把它长在自己身上。知道之后，坐下来慢慢合。",
  "exp_stages.11.note.dark": "知道和长在身上是两回事。你在黑暗里坐着，把那条道一点点嚼碎，咽下去。",
  "exp_stages.11.note.horror": "你早就听懂了那些低语，只是还没让它们改掉你。坐下去，让它们来。",
  "exp_stages.11.note.god": "你许下的规矩，得自己先做到。知道了，还要花时间把自己也照进去。",
  /* ---- 法则 / 合道 条目文案 ---- */
  "exploration.law.desc": "开始探究「{v0}」的法理；完成后这条大道再立一重。{v1}",
  "exploration.concept.desc": "已知：{v0}。完成后：{v1}",
  "exp_realm_intro.7.dark": "第一层是洞天：胃成了田，田埂拿骨头垒。第二层是千界：一个胃不够用，你长出许多入口，同一时辰几张嘴一起嚼。先把这两层的真意想透，破境才不是硬撑。",
  "exp_realm_intro.7.horror": "第一层是窥梦：你从别人的梦里钻进去，梦里的人替你吃饭。第二层是千瞳：到处是眼睛，到处是你。先把这两层的真意想透，醒来才不会被自己吞掉。",
  "exp_realm_intro.7.god": "第一层是乐园：你把饿的人收进来，替他们挡住外面的风。第二层是普照：光伸出去，照到哪儿，哪儿就归你。先把这两层的真意想透，光才不会散。",
  "exp_realm_intro.8.dark": "第三层是法则：你开始读别人写好的规矩，读着读着，书页翻到自己这一页。第四层是归墟：什么都没有，所以什么都能装。想透这两层，才有资格站到彼岸门口。",
  "exp_realm_intro.8.horror": "第三层是低语：规矩变成声音，声音钻进每个耳朵。第四层是沉眠：你睡下去，诸天跟着睡。想透这两层，醒来时才分得清哪个是你。",
  "exp_realm_intro.8.god": "第三层是称愿：谁许愿，谁就把愿交到你手上。第四层是赎世：你替所有人背债，背到最后，债成了你的骨头。想透这两层，才配谈彼岸。",
  "exploration.accel1.name": "寿元加压",
  "exploration.accel1.desc": "把寿元更猛地灌进探究的火里，火能烧得更旺。加速上限 +100%。",
  "exploration.accel1.fxNote": "烧寿元加速探究的上限 +100%",
  "exploration.accel2.name": "寿元洪流",
  "exploration.accel2.desc": "你已经受得住更凶的灌法，寿元像洪水一样往炉膛里倒。加速上限再 +100%。",
  "exploration.accel2.fxNote": "烧寿元加速探究的上限再 +100%",
  "exploration.accel3.name": "寿元过载",
  "exploration.accel3.desc": "不再心疼寿元，炉膛烧到发白也不停手。加速上限再 +200%。",
  "exploration.accel3.fxNote": "烧寿元加速探究的上限再 +200%",
  "exploration.buildq1.name": "并行催生",
  "exploration.buildq1.desc": "一个口长，一个口等，太慢了。把催生的念头分成几股，同时按住几处身躯。建造队列上限 +2。",
  "exploration.buildq1.fxNote": "建造队列上限 +2",
  "exploration.buildq2.name": "万手同生",
  "exploration.buildq2.desc": "念头再分，手就不再只有一双。几处身躯一起长，像一窝同时破壳的东西。建造队列上限 +3。",
  "exploration.buildq2.fxNote": "建造队列上限 +3",
  "exploration.a3_eye.name": "诸天视野",
  "exploration.a3_eye.desc": "夹缝之外不是黑暗，是密密麻麻的座位。你终于看清了那些位面的坐标——它们一直在那里，等你抬头。",
  "exploration.a3_host.name": "灵魂航标",
  "exploration.a3_host.desc": "替穿越者点一盏能回家的灯。灯亮着，他们就走得远一点，长得快一点，摔下来的时候也肥一点。",
  "exploration.a4_realm.name": "洞天真意",
  "exploration.a4_realm.desc": "洞天不是一片空间，是胃口的大小。胃口撑开一寸，粮道就多流一分。",
  "exploration.a4_realm.desc.horror": "梦里也有一处洞天。你沿着它的边界往回走，走到第七步才发现，边界正跟着你的呼吸一起起伏。",
  "exploration.a4_realm.desc.god": "你把第一寸乐园交到信徒手里。他们跪下时，洞天就大了一分——原来神国是从别人的膝盖上长出来的。",
  "exploration.a5_realm.name": "千界真意",
  "exploration.a5_realm.desc": "千界不是一千个世界，是同一口饭的一千种吃法。你把它们记住了。",
  "exploration.a5_realm.desc.horror": "你梦见一千扇门同时打开。门后是同一间屋子，只有床上那张脸在换——换到最后，每一张都是你。",
  "exploration.a5_realm.desc.god": "一千个世界向你举手，你只回一句：信我，便得饱。于是千界的粮，从此都记在你名下。",
  "exploration.a6_realm.name": "法则真意",
  "exploration.a6_realm.desc": "法则原本是别人的。你读了太多次，书页自己翻到了你这一页。",
  "exploration.a6_realm.desc.horror": "你读法则，法则也在读你。读到末行，你才发现自己正站在书里，替它数下一个翻开它的人。",
  "exploration.a6_realm.desc.god": "法则在你面前低头，像一件终于找到主人的圣物。你没有改它，只是让它认了你。",
  "exploration.a7_chaos.name": "混沌真意",
  "exploration.a7_chaos.desc": "混沌没有规矩，所以什么都能装。你把手伸进去，摸到了自己的骨头。",
  "exploration.a7_chaos.desc.horror": "混沌里没有方向。你走了很久，回头看见脚印一直排到脚边——你从来没离开过原地。",
  "exploration.a7_chaos.desc.god": "混沌也会跪。你把手按下去，它安静了；不是被驯服，是认出了比它更古老的东西。",
  "exploration.a8_gate.name": "彼岸之门",
  "exploration.a8_gate.desc": "门框上有刻痕，一道一道，像谁在数数。数到你这儿，停了。",
};

/* 平衡文件热重载按钮与状态提示。 */
window.EXPLORE_TEXT.game.balanceReload = {
  button: '<button class="choice" data-act="balanceReload"><b>重新载入数值</b><span>读取 data/balance.js；不刷新页面，不改变当前进度</span></button>',
  success: '<b>数值已重新载入。</b><br><span class="tv">之后的计算使用新配置；历史进度不变。</span>',
  successLog: '【数值热重载】data/balance.js 已应用。当前资源、研究、队列与战场进度保持不变。',
  startupError: '数值配置无法启动：{error}。请修正 data/balance.js；当前存档尚未读取，也不会被覆盖。',
  invalid: 'data/balance.js 未应用：{path} {reason}',
  loadFailed: 'data/balance.js 重新读取失败：{error}。旧配置继续生效，当前进度未改变。',
  reason: {
    schema: '配置结构版本不匹配',
    missing: '缺少这一项，或该项不再是数字',
    extra: '是无法识别的额外项目，请检查是否写错了路径',
    finite: '必须是有限数字，不能是 NaN 或 Infinity',
    nonnegative: '不能小于 0',
    probability: '概率必须在 0 到 1 之间',
    integer: '必须是整数',
    positive: '必须大于 0',
    apply: '应用配置时出错，已恢复旧配置',
    invalid: '数值不合法'
  }
};

/* 系统解锁提示：由剧情事件触发，不再整阶段批量放行。 */
window.EXPLORE_TEXT.game.sys = {
  unlockToast: '<b>系统解锁：{v0}</b><br><span class="tv">由剧情推进开启，可在导航中进入。</span>',
  unlockLog: '【系统解锁】{v0} 已开启。'
};

/* 静态 HTML 文案。 */
window.EXPLORE_TEXT.game.static = {
  "documentTitle": "噬界者·诸天纪 IV — 万道归一",
  "text_1": "噬界者·诸天纪",
  "text_2": "IV · 万道归一",
  "text_realmTag_3": "洞天境 · 食位面者",
  "text_worldClock_4": "第 1 天 · 子时",
  "attr_button_title_1": "设置",
  "text_5": "设 置",
  "text_6": "保存",
  "text_7": "导出",
  "text_8": "导入",
  "text_9": "帮助",
  "text_10": "重置",
  "attr_logdrag_title_2": "拖动调整纪事栏宽度 · 双击复位",
  "text_11": "天 道 纪 事",
  "attr_button_title_3": "收起纪事栏",
  "attr_button_title_4": "展开全部分类纪事",
  "text_12": "分类",
  "attr_logOpenBtn_title_5": "展开天道纪事",
  "text_logOpenBtn_13": "纪 事",
  "text_bootTxt_14": "在往下掉。",
  "text_15": "不等了，跳过",
  "text_16": "噬界者",
  "text_17": "万界夹缝。没有光，只有饿。",
  "text_btnStart_18": "睁 眼",
};

/* CSS 伪元素可见文案。 */
window.EXPLORE_TEXT.game.css = {
  "titleKicker": "· 万 道 归 一 ·",
  "exploreSwipe": "← 左右滑动查看阶段 →",
  "exploreNoteMark": "记",
  "logMark": "箓",
  "bodyEmptyMark": "躯",
};

