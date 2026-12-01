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
          '有时候商量完了才告诉你们，有时候不告诉。你们在桌边听见自己的名字被提起来，又放下去。',
          '你们看了很久。看着看着，发现自己也坐在桌边。',
          '门离得很远，又很近。它在你们眼底留下一点白。'
        ];
        if(choice === 'close'){
          lines.push('你们闭过的那只眼，一直没再睁开。门缝里的白，落在闭着的那只眼上，照不进去。');
        }else if(choice === 'all'){
          lines.push('所有借出去的眼睛，都在替你们盯着门。它们同时看见门，也同时看见彼此。');
        }else{
          lines.push('你们从来不闭眼。门缝里那点动静，被你们看得很清楚。');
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
          log('event','你们先看桌子。桌上的人正在商量，商量的是你们还没问的事。门在你们身后，一直没走。');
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
        lines.push('你们醒来，账已经记好了。桌边坐着内阁。');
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
        lines.push('桌边的人都在等你们说话。账本放在桌子最边上，压着一枚很旧的印，角上有一滴没干透的墨。墨还是湿的。');
        return lines;
      },
      choices: [
        { label: '翻账', desc: '看他们背着你做过什么', act: function(){
          Stage.flag('s7_horror_cabinet','review');
          log('event','你们把内阁的账翻了一遍。账很厚，字很密，有一页被折了角。');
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
          '她坐在门的影子里，尾巴从裙摆下面伸出来，慢慢摇。她看见你们，先笑了。',
          '「又来了一个。」她说，「门扔出来的东西，都长一个样：饿，还爱看。」',
          '「问你个事。你觉得门是眼睛，还是嘴？」她没有等你们答，先自己说起来。「我猜是眼睛。它把你们扔出去，就为了看你们能长成什么样。」',
          '「我也猜是嘴。它把你们扔出去，是等你们长肥了自己回来。」她说完，自己先笑了，「我猜了几亿年，没猜出来。」',
          '你们朝门看过去。门没有回看，只是把缝开得更细了一点。再睁眼时，眼底多了一道刻痕。',
          '门缝里没有光，也没有黑。只有一种很旧的安静。像有什么东西贴着缝往里看。那东西没有呼吸。',
          '你们第一次想躲。把视线挪开半寸，又偷偷看回来。门后传来一声很轻的笑：「别躲。你们躲起来的样子，最好看。」'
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
        '你们第一次犹豫。',
        '门缝在门中间，门没有把手，也没有合页。缝很细，细得像一只闭着的眼睛，只留了一线眼白。',
        '门后有什么贴着那一线往外看。你们和它对了很久的眼。它先动了。',
        '钻进去，就是回到被扔出来之前。缝上，就是让门永远闭着。眨一下，就是告诉门后：我看见你了。',
        '姒在远处看着。她没有说话，也没有靠近。',
        '瞽在你们身后，把内阁的人都赶远了。',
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
        lines.push('瞽说，内阁把门的事记了下来，记在一本新的账上。第一页只有一行：门闭上了。');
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
          '混沌快合上了。四境在你们脚下慢慢叠成一块。',
          '叠的时候很慢，像有人在收拾一张摊了太久的床。',
          '门变大了。不是它长，是你们变小了，小到刚好能塞进那道缝。',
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
          lines.push('内阁在你们身后跪着。瞽在最前，还是侧着头听。你们翻过的那些账，他一笔一笔都记着。');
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
          '门在你们面前。它没有门框，没有墙，比诸天还安静。安静得能听见你们自己眨眼。',
          '门里递出四样东西。它们一样一样落在你们脚边。',
          '第一样是一份很旧的名单。名单上是你们吃过的位面，一个一个，连顺序都记着。门说：数一遍。',
          '名单很沉。摊开的时候，纸边割破了你们的手。血滴在名单上，名字一个一个亮起来。',
          '第二样是一排空椅子。椅子有高有矮，有的腿上还挂着一截断掉的剑穗。门说：把他们叫来。',
          '椅子腿上的剑穗还在轻轻晃。晃的方向，和门缝一个方向。',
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
        lines.push('椅子坐满了。军团、魔将、教派的人，一个一个坐上去。坐上去的人，都已经被你们看过。坐在最边上的人，一直没有抬头。');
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
          '第二个名字有风声。第三个名字里有一队人在排队，队很长，拐了两道弯。',
          '念到中间，你们发现有两个名字是同一天被划掉的。你们停了一下，把那两行看了很久。',
          '回声一段一段接上，像有人在很远的地方替你们数。数到后来，你们分不清是你们在念，还是名单在自己念。',
          '数到最后一个，名单自己卷起来，卷成一卷，落进你们袖子里。',
          '袖子里很黑。名单在黑里还在轻轻响。',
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
          '第二个坐上来的人，手里还捏着半截烧掉的账本。',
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
          '第二条写：被看过的，会自己走过来。刻到一半，石板下面有东西动了一下，停住。',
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
          '暗天里慢慢浮出一扇门。门很小，小得只有指甲盖大。',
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
          log('event','你们把碎片收进袖子。碎片在袖子里轻轻碰了一下，像有人在里面眨眼。');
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
          '所有被你们看过的位面，所有看着你们的人，所有梦，所有还没醒的眼睛。',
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
          lines.push('内阁的人在身后跪着。你们翻过的那些账，这会儿都在瞽的袖子里，一页也没少。');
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
      { t:'门立在那里。\n没有门框，没有墙。', fx:'rift' },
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
          ps.push('梦里没有天。所有人睡得第一次不用抬头。你们把抬头这件事，替他们关掉了。');
        }else{
          ps.push('梦里偶尔有人看见一只眼睛。他们不怕那只眼睛。他们只是看一眼，再睡过去。');
        }
        if(gate === 'open'){
          ps.push('门上留了一线缝。缝里没有光，可梦的最深处，总有人朝那道缝走过去，走到跟前，又停下。');
        }else{
          ps.push('守门的那队人还面朝门站着。他们背对诸天，站成了梦里最安静的一圈影子。');
        }
        ps.push('万世很长。长夜里只有你们醒着。');
        ps.push('他们醒不过来。你们也终于不用再被谁看见。');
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
          ps.push('被你们降临过的那个位面，第一个看见了那点白。殿里那具身体抬起头，和它对上，然后不动了。');
        }else if(gaze === 'mirror'){
          ps.push('那两个互相看过几十年的位面，同时看见了那点白。他们停了手，一起抬头，第一次看同一个方向。');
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
          ps.push('你们的手还记着门缝里那只手的温度。你们把手按在膝上，让那点温度慢慢散掉。');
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
          '教派还在外面念。念到第三遍，他们忘了念的是谁。念到第七遍，他们连念这件事本身也忘了。',
          '诸天里再没有人抬头。不是不敢，是想不起来要抬头。',
          '位面照常天亮。孩子哭，大人吵架，钟按时敲。没有人少，也没有人多。',
          '你们在柜子里，眼睛还睁着。睁着，但看不见外面。',
          '看不见，就不算看。不算看，就没人被看。',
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
