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
