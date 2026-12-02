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
