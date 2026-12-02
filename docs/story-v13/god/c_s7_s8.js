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
