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
