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
