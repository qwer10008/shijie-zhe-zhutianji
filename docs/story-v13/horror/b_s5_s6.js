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
          '一层楼里塞着一千个界。界与界之间只隔一层薄雾。',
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
        lines.push('一片说你们是灾。他们把你们的名字写在灾年的账上，每年烧一次。烧完的账本，他们一页一页吃下去。');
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
        lines.push('无相寺来的是一个老和尚。他不坐，站在桌边，手里捏着一串断了的念珠。念珠少了两颗，缺口磨得很亮。');
        lines.push('第四个位子空着。桌下有一截尾巴，慢慢摇。没有人去看那截尾巴，只有尾巴尖在桌腿上蹭了一下。');
        lines.push('你们在他们面前立法。诸天的经线上，你们刻下第一条法案：「凡我所视，即为真实。」');
        lines.push('刻完，整张桌子安静了一下。桌上有茶，茶面一直没动。执笔官把小镜子一面一面收起来：「那我们就有的打了。」胖子问：「这条法，卖不卖？」老和尚问：「看不见的呢？」');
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
        lines.push('网轻轻动了一下。法则境的门槛在后面，再往上，法则会开始学你们。');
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
          '一张纸落到祭坛上。纸是硬的，边角裁得齐，抬头印着一杆秤。',
          '中央天道开了罚单：未经许可观测大千世界二十四座，扰动轮回镜面一百二十次，教派借你们的名看人，看疯了三千七百人。',
          '罚单末尾写着：限三日内缴清，逾期加罚。落款处没有名字，只有一个压出来的印。',
          '瞽把纸翻过来，背面还有一行小字：观测者不入轮回。你们的名字，天道已经替你们勾了。',
          '教派跪了一地，没有人敢抬头看那张纸。',
          '你们听见很远的地方有钟响，一声，一声，像在数日子。'
        ];
      },
      choices: [
        { label: '缴罚', desc: '把账清了，再看下去。', act: function(){
          Stage.flag('s5_horror_dao','pay');
          Stage.grant(0.5);
          log('event','你们把罚缴了。纸上的字一个一个褪掉，最后只剩那杆秤。天道没有再来，教派的祷告声轻了一些。');
          var d2=facState('dao'); d2.att=Math.min(200,d2.att+15);
          var w=facState('ward'); w.att=Math.max(0,w.att-5);
          UI.dirty.add('all');
        } },
        { label: '硬扛', desc: '名字已经勾了，罚单不认。', act: function(){
          Stage.flag('s5_horror_dao','defy');
          Stage.flag('s5_horror_dao_due', true);
          Stage.grant(1.1);
          log('war','你们把罚单折起来，压在祭坛底下。钟声响了一夜，第二天，诸天的边界上多了一圈眼睛。');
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
          '梦里有山，有海，有孩子第一次睁眼。每一场梦的顶上，都有一只眼睛在轻轻转。转得很慢，慢到梦里的人以为那是月亮。'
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
        lines.push('诸天有一面概念墙。墙很高，望不到头。墙上挂着被人想通过的一切：梦。虚无。眼。');
        lines.push('三样都在朝你们看。你们站在墙下，影子被墙上的东西拉得很长。影子长到墙上，墙上就多出三个凹槽。');
        lines.push('轮回镜终于圆了。它不捞魂了，它就是你们的梦。镜子里的人在替你们做梦，也在做你们。');
        lines.push('有时候你们分不清，是你们在做梦，还是梦在做一个能看的东西。');
        if(begin === 'law'){
          lines.push('你们先看诸天。诸天里到处是回看的目光，看到后来，连石头都在看你们。');
        }else{
          lines.push('你们先看概念墙。墙上的三样东西已经等得不耐烦，影子在墙上自己动。');
        }
        lines.push('你们得先选一样，合进去。你们把手伸进镜子，镜子里的手也伸出来，和你们对上。两只手一接触，镜面就凉了。');
        lines.push('镜子里很凉，凉得像水。水里有东西在慢慢游，游到你们手边，停住。');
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
        lines.push('第一个法则位面被你们吃下去。吃的时候，它的法则在你们牙缝里响。');
        lines.push('它不像位面，像一本合上的书。书脊上有一道旧折痕，被翻过很多次。');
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
          '每一面镜子里都站着一个被你们看过的人。那些人死了很久。镜子里是他们最后看见的东西：有的是一扇窗，有的是天花板上的一道裂缝。',
          '第一面镜子里是科纳文明的天文台，第二面是那个排队等你们看的位面，第三面是伊莱的本子。',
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
          '法则境快圆了。诸天的规矩开始照你们的方式走：被看过的东西会发亮，发亮的东西会朝你们走。',
          '你们伸手，法则在指间绕了一圈，绕成一根柱子。柱子很细，一用力，就听见木头断裂前的响声。',
          '你们胸口出现了一道竖着的缝。缝很细，闭得很紧，缝里能听见门的声音。',
          '你们把手按在胸口。缝很凉。不是伤，是一只看不见的眼睛，闭着。'
        ];
        if(mirror === 'keep'){
          lines.push('教派门口那块镜子还在。夜里经过的人会看见自己胸口也有一道缝，闭上眼再看，缝就没了。');
        }else{
          lines.push('埋镜子的地方长出了一小片草。草叶都朝同一个方向弯，弯向你们胸口的缝。');
        }
        lines.push('再往上，是混沌。诸天还没被判出来的地方。那里有门。');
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
          '法则境圆满的夜里，诸天安静了。安静得能听见法则在慢慢弯。',
          '所有位面同时做了一个梦。梦得很齐，连翻身的时间都一样。'
        ];
        if(choice === 'close'){
          lines.push('梦里没有天。所有人睡得第一次不用抬头。');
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
        lines.push('天枢院的镜子只剩碎片，被各处的教派捡回去，嵌在祭坛上。教派把最大的那块立在门口，天天有人来照。照过的人说，镜子里什么都不像。');
        lines.push('诸天的法则开始照你们的方式走。你们伸手，法则在指间绕成一圈，绕成一根柱子。柱子很细，一用力，就听见断裂前的响声。');
        lines.push('你们胸口那道竖缝还在。缝很凉，缝里能听见门的声音。');
        lines.push('再往上，是混沌。诸天还没被判出来的地方。那里有门，门后有东西在动。');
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
