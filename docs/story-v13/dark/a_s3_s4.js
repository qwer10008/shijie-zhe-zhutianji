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

