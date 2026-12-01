window.GAME_BALANCE_LOAD_ID=(window.GAME_BALANCE_LOAD_ID||0)+1;
/* 噬界者诸天纪：全部可调玩法数值（唯一数值来源）。
 * 修改后回到游戏「设置 → 重新载入数值」，立即生效且不改变当前进度。
 * 每个数值后面的注释依次是：作用说明 ｜ 指向（实际读取它的对象或主程序位置）。
 * 说明列按「所属体系·实体：属性」书写，便于按玩法查找。
 */
window.GAME_BALANCE = {
  "schemaVersion": 1, /* 配置结构版本：热重载时校验，必须保持为 1，请勿修改 ｜ 指向 启动时的配置结构校验 */
  "legacy": {
    "concepts": {
      "sun": {
        "buffPct": 0.15, /* 概念「太阳」：增益比例（0~1） ｜ 指向 CONCEPTS[0].buffPct */
        "cost": 800000000000, /* 概念「太阳」：建造花费 ｜ 指向 CONCEPTS[0].cost */
        "time": 300, /* 概念「太阳」：耗时（秒） ｜ 指向 CONCEPTS[0].time */
        "chk": {
          "S_devoured_2_": 3, /* 概念「太阳」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[0].chk.S_devoured_2_ */
        },
      },
      "moon": {
        "buffPct": 0.4, /* 概念「月亮」：增益比例（0~1） ｜ 指向 CONCEPTS[1].buffPct */
        "cost": 600000000000, /* 概念「月亮」：建造花费 ｜ 指向 CONCEPTS[1].cost */
        "time": 280, /* 概念「月亮」：耗时（秒） ｜ 指向 CONCEPTS[1].time */
        "chk": {
          "operand": 1, /* 概念「月亮」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[1].chk.operand */
          "S_layer_": 3, /* 概念「月亮」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[1].chk.S_layer_ */
        },
      },
      "earth": {
        "buffPct": 0.18, /* 概念「大地」：增益比例（0~1） ｜ 指向 CONCEPTS[2].buffPct */
        "cost": 900000000000, /* 概念「大地」：建造花费 ｜ 指向 CONCEPTS[2].cost */
        "time": 360, /* 概念「大地」：耗时（秒） ｜ 指向 CONCEPTS[2].time */
        "chk": {
          "foundCountArg1": 0, /* 概念「大地」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[2].chk.foundCountArg1 */
          "foundCountArg1_v2": 1, /* 概念「大地」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[2].chk.foundCountArg1_v2 */
          "foundCountArg1_v3": 2, /* 概念「大地」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[2].chk.foundCountArg1_v3 */
          "operand": 150, /* 概念「大地」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[2].chk.operand */
        },
      },
      "time": {
        "buffPct": 0.3, /* 概念「时光」：增益比例（0~1） ｜ 指向 CONCEPTS[3].buffPct */
        "cost": 1200000000000, /* 概念「时光」：建造花费 ｜ 指向 CONCEPTS[3].cost */
        "time": 420, /* 概念「时光」：耗时（秒） ｜ 指向 CONCEPTS[3].time */
      },
      "death": {
        "buffPct": 0.2, /* 概念「死亡」：增益比例（0~1） ｜ 指向 CONCEPTS[4].buffPct */
        "cost": 1000000000000, /* 概念「死亡」：建造花费 ｜ 指向 CONCEPTS[4].cost */
        "time": 380, /* 概念「死亡」：耗时（秒） ｜ 指向 CONCEPTS[4].time */
        "chk": {
          "operand": 300, /* 概念「死亡」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[4].chk.operand */
        },
      },
      "dream": {
        "buffPct": 0, /* 概念「梦」：增益比例（0~1） ｜ 指向 CONCEPTS[5].buffPct */
        "cost": 700000000000, /* 概念「梦」：建造花费 ｜ 指向 CONCEPTS[5].cost */
        "time": 320, /* 概念「梦」：耗时（秒） ｜ 指向 CONCEPTS[5].time */
      },
      "void": {
        "buffPct": 0.1, /* 概念「虚无」：增益比例（0~1） ｜ 指向 CONCEPTS[6].buffPct */
        "cost": 1500000000000, /* 概念「虚无」：建造花费 ｜ 指向 CONCEPTS[6].cost */
        "time": 450, /* 概念「虚无」：耗时（秒） ｜ 指向 CONCEPTS[6].time */
        "chk": {
          "S_layer_": 3, /* 概念「虚无」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[6].chk.S_layer_ */
        },
      },
      "chaos": {
        "buffPct": 0.25, /* 概念「混沌」：增益比例（0~1） ｜ 指向 CONCEPTS[7].buffPct */
        "cost": 1400000000000, /* 概念「混沌」：建造花费 ｜ 指向 CONCEPTS[7].cost */
        "time": 440, /* 概念「混沌」：耗时（秒） ｜ 指向 CONCEPTS[7].time */
        "chk": {
          "S_totalEarned_3_": 100000000000, /* 概念「混沌」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[7].chk.S_totalEarned_3_ */
        },
      },
      "fate": {
        "buffPct": 0.1, /* 概念「命运」：增益比例（0~1） ｜ 指向 CONCEPTS[8].buffPct */
        "cost": 1300000000000, /* 概念「命运」：建造花费 ｜ 指向 CONCEPTS[8].cost */
        "time": 400, /* 概念「命运」：耗时（秒） ｜ 指向 CONCEPTS[8].time */
      },
      "water": {
        "buffPct": 0.2, /* 概念「水」：增益比例（0~1） ｜ 指向 CONCEPTS[9].buffPct */
        "cost": 300000000000, /* 概念「水」：建造花费 ｜ 指向 CONCEPTS[9].cost */
        "time": 200, /* 概念「水」：耗时（秒） ｜ 指向 CONCEPTS[9].time */
        "chk": {
          "operand": 60, /* 概念「水」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[9].chk.operand */
        },
      },
      "fire": {
        "buffPct": 0.12, /* 概念「火」：增益比例（0~1） ｜ 指向 CONCEPTS[10].buffPct */
        "cost": 300000000000, /* 概念「火」：建造花费 ｜ 指向 CONCEPTS[10].cost */
        "time": 200, /* 概念「火」：耗时（秒） ｜ 指向 CONCEPTS[10].time */
      },
      "mount": {
        "buffPct": 0.15, /* 概念「山」：增益比例（0~1） ｜ 指向 CONCEPTS[11].buffPct */
        "cost": 400000000000, /* 概念「山」：建造花费 ｜ 指向 CONCEPTS[11].cost */
        "time": 240, /* 概念「山」：耗时（秒） ｜ 指向 CONCEPTS[11].time */
        "chk": {
          "operand": 200, /* 概念「山」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[11].chk.operand */
        },
      },
      "sea": {
        "buffPct": 0, /* 概念「海」：增益比例（0~1） ｜ 指向 CONCEPTS[12].buffPct */
        "cost": 400000000000, /* 概念「海」：建造花费 ｜ 指向 CONCEPTS[12].cost */
        "time": 240, /* 概念「海」：耗时（秒） ｜ 指向 CONCEPTS[12].time */
        "chk": {
          "S_devoured_1_": 100, /* 概念「海」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[12].chk.S_devoured_1_ */
        },
      },
      "wind": {
        "buffPct": 0.25, /* 概念「风」：增益比例（0~1） ｜ 指向 CONCEPTS[13].buffPct */
        "cost": 250000000000, /* 概念「风」：建造花费 ｜ 指向 CONCEPTS[13].cost */
        "time": 180, /* 概念「风」：耗时（秒） ｜ 指向 CONCEPTS[13].time */
        "chk": {
          "g_rank_": 5, /* 概念「风」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[13].chk.g_rank_ */
        },
      },
      "war": {
        "buffPct": 0.2, /* 概念「战争」：增益比例（0~1） ｜ 指向 CONCEPTS[14].buffPct */
        "cost": 500000000000, /* 概念「战争」：建造花费 ｜ 指向 CONCEPTS[14].cost */
        "time": 260, /* 概念「战争」：耗时（秒） ｜ 指向 CONCEPTS[14].time */
      },
      "swordD": {
        "buffPct": 0.15, /* 概念「剑」：增益比例（0~1） ｜ 指向 CONCEPTS[15].buffPct */
        "cost": 500000000000, /* 概念「剑」：建造花费 ｜ 指向 CONCEPTS[15].cost */
        "time": 260, /* 概念「剑」：耗时（秒） ｜ 指向 CONCEPTS[15].time */
        "chk": {
          "g_rank_": 8, /* 概念「剑」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[15].chk.g_rank_ */
        },
      },
      "beast": {
        "buffPct": 0.25, /* 概念「众生」：增益比例（0~1） ｜ 指向 CONCEPTS[16].buffPct */
        "cost": 400000000000, /* 概念「众生」：建造花费 ｜ 指向 CONCEPTS[16].cost */
        "time": 250, /* 概念「众生」：耗时（秒） ｜ 指向 CONCEPTS[16].time */
      },
      "rule": {
        "buffPct": 0.25, /* 概念「规则」：增益比例（0~1） ｜ 指向 CONCEPTS[17].buffPct */
        "cost": 600000000000, /* 概念「规则」：建造花费 ｜ 指向 CONCEPTS[17].cost */
        "time": 280, /* 概念「规则」：耗时（秒） ｜ 指向 CONCEPTS[17].time */
      },
      "luck": {
        "buffPct": 0.15, /* 概念「气运」：增益比例（0~1） ｜ 指向 CONCEPTS[18].buffPct */
        "cost": 500000000000, /* 概念「气运」：建造花费 ｜ 指向 CONCEPTS[18].cost */
        "time": 260, /* 概念「气运」：耗时（秒） ｜ 指向 CONCEPTS[18].time */
      },
      "math": {
        "buffPct": 0.2, /* 概念「数学」：增益比例（0~1） ｜ 指向 CONCEPTS[19].buffPct */
        "cost": 200000000000, /* 概念「数学」：建造花费 ｜ 指向 CONCEPTS[19].cost */
        "time": 180, /* 概念「数学」：耗时（秒） ｜ 指向 CONCEPTS[19].time */
        "chk": {
          "S_academy_talents_": 2, /* 概念「数学」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[19].chk.S_academy_talents_ */
        },
      },
      "music": {
        "buffPct": 0.25, /* 概念「音乐」：增益比例（0~1） ｜ 指向 CONCEPTS[20].buffPct */
        "cost": 200000000000, /* 概念「音乐」：建造花费 ｜ 指向 CONCEPTS[20].cost，与同阶概念保持同一数量级 */
        "time": 150, /* 概念「音乐」：耗时（秒） ｜ 指向 CONCEPTS[20].time */
        "chk": {
          "g_rank_": 3, /* 概念「音乐」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[20].chk.g_rank_ */
        },
      },
      "art": {
        "buffPct": 0.15, /* 概念「美术」：增益比例（0~1） ｜ 指向 CONCEPTS[21].buffPct */
        "cost": 200000000000, /* 概念「美术」：建造花费 ｜ 指向 CONCEPTS[21].cost，与同阶概念保持同一数量级 */
        "time": 150, /* 概念「美术」：耗时（秒） ｜ 指向 CONCEPTS[21].time */
        "chk": {
          "operand": 8, /* 概念「美术」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[21].chk.operand */
        },
      },
      "word": {
        "buffPct": 0.3, /* 概念「文字」：增益比例（0~1） ｜ 指向 CONCEPTS[22].buffPct */
        "cost": 200000000000, /* 概念「文字」：建造花费 ｜ 指向 CONCEPTS[22].cost，与同阶概念保持同一数量级 */
        "time": 150, /* 概念「文字」：耗时（秒） ｜ 指向 CONCEPTS[22].time */
      },
      "love": {
        "buffPct": 0, /* 概念「爱」：增益比例（0~1） ｜ 指向 CONCEPTS[23].buffPct */
        "cost": 200000000000, /* 概念「爱」：建造花费 ｜ 指向 CONCEPTS[23].cost */
        "time": 170, /* 概念「爱」：耗时（秒） ｜ 指向 CONCEPTS[23].time */
        "chk": {
          "g_loyal_": 90, /* 概念「爱」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[23].chk.g_loyal_ */
          "Object_values_S_generals_filter_g_g_loyal_90_length_": 3, /* 概念「爱」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[23].chk.Object_values_S_generals_filter_g_g_loyal_90_length_ */
        },
      },
      "hate": {
        "buffPct": 0, /* 概念「恨」：增益比例（0~1） ｜ 指向 CONCEPTS[24].buffPct */
        "cost": 200000000000, /* 概念「恨」：建造花费 ｜ 指向 CONCEPTS[24].cost */
        "time": 170, /* 概念「恨」：耗时（秒） ｜ 指向 CONCEPTS[24].time */
        "chk": {
          "operand": 1, /* 概念「恨」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[24].chk.operand */
        },
      },
      "life": {
        "buffPct": 0.15, /* 概念「生」：增益比例（0~1） ｜ 指向 CONCEPTS[25].buffPct */
        "cost": 300000000000, /* 概念「生」：建造花费 ｜ 指向 CONCEPTS[25].cost */
        "time": 190, /* 概念「生」：耗时（秒） ｜ 指向 CONCEPTS[25].time */
        "chk": {
          "S_layer_": 1, /* 概念「生」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[25].chk.S_layer_ */
          "S_folded_length_": 1, /* 概念「生」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[25].chk.S_folded_length_ */
        },
      },
      "trade": {
        "buffPct": 0.25, /* 概念「交易」：增益比例（0~1） ｜ 指向 CONCEPTS[26].buffPct */
        "cost": 200000000000, /* 概念「交易」：建造花费 ｜ 指向 CONCEPTS[26].cost */
        "time": 170, /* 概念「交易」：耗时（秒） ｜ 指向 CONCEPTS[26].time */
        "chk": {
          "operand": 1, /* 概念「交易」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[26].chk.operand */
        },
      },
      "name": {
        "buffPct": 0.2, /* 概念「名」：增益比例（0~1） ｜ 指向 CONCEPTS[27].buffPct */
        "cost": 200000000000, /* 概念「名」：建造花费 ｜ 指向 CONCEPTS[27].cost，与同阶概念保持同一数量级 */
        "time": 160, /* 概念「名」：耗时（秒） ｜ 指向 CONCEPTS[27].time */
        "chk": {
          "operand": 1, /* 概念「名」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[27].chk.operand */
        },
      },
      "hunger": {
        "buffPct": 0.25, /* 概念「饥饿」：增益比例（0~1） ｜ 指向 CONCEPTS[28].buffPct */
        "cost": 200000000000, /* 概念「饥饿」：建造花费 ｜ 指向 CONCEPTS[28].cost，与同阶概念保持同一数量级 */
        "time": 120, /* 概念「饥饿」：耗时（秒） ｜ 指向 CONCEPTS[28].time */
        "chk": {
          "operand": 300, /* 概念「饥饿」：概念解锁条件中的数值 ｜ 指向 CONCEPTS[28].chk.operand */
        },
      },
    },
    "syncGodPreparation": {
      "value": 12, /* 旧流程·syncGodPreparation()：公式数值项〔字段 value〕 ｜ 指向 主程序 L2455 */
      "value_v2": 16, /* 旧流程·syncGodPreparation()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L2456 */
      "value_v3": 20, /* 旧流程·syncGodPreparation()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L2457 */
      "value_v4": 24, /* 旧流程·syncGodPreparation()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L2458 */
    },
    /* v16: 四卷探究造价按境界量级递增——洞天·亿 / 千界·百亿 / 法则·百兆 / 混沌·百京。
       每卷内按 1.35~1.8 倍逐项抬升，卷与卷之间直接换量级，避免像旧值那样互相重叠。
       （相对 v13 整体 ×100：同阶段解锁的投入项统一抬两个数量级，压住位面收益膨胀。） */
    "techs": {
      "digest1": {
        "vol": 0, /* 旧流程·techs()：音量 ｜ 指向 TECHS[0].vol */
        "cost": 100000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[0].cost */
        "fx": {
          "convert": 1.25, /* 旧流程·techs()：公式参数 convert〔字段 convert〕 ｜ 指向 TECHS[0].fx.convert */
        },
      },
      "click1": {
        "vol": 0, /* 旧流程·techs()：音量 ｜ 指向 TECHS[1].vol */
        "cost": 135000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[1].cost */
        "fx": {
          "clickMult": 2, /* 旧流程·techs()：公式参数 clickMult〔字段 clickMult〕 ｜ 指向 TECHS[1].fx.clickMult */
        },
      },
      "legion1": {
        "vol": 0, /* 旧流程·techs()：音量 ｜ 指向 TECHS[2].vol */
        "cost": 182000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[2].cost */
        "fx": {
          "legionPow": 1.6, /* 旧流程·techs()：公式参数 legionPow〔字段 legionPow〕 ｜ 指向 TECHS[2].fx.legionPow */
        },
      },
      "res2": {
        "vol": 0, /* 旧流程·techs()：音量 ｜ 指向 TECHS[3].vol */
        "cost": 246000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[3].cost */
        "fx": {
          "resMult": {
            "0": 0.5, /* 旧流程·techs()：公式参数 0〔字段 0〕 ｜ 指向 TECHS[3].fx.resMult.0 */
            "1": 0, /* 旧流程·techs()：公式参数 1〔字段 1〕 ｜ 指向 TECHS[3].fx.resMult.1 */
            "2": 0, /* 旧流程·techs()：公式参数 2〔字段 2〕 ｜ 指向 TECHS[3].fx.resMult.2 */
            "3": 0, /* 旧流程·techs()：公式参数 3〔字段 3〕 ｜ 指向 TECHS[3].fx.resMult.3 */
          },
        },
      },
      "click2": {
        "vol": 0, /* 旧流程·techs()：音量 ｜ 指向 TECHS[4].vol */
        "cost": 332000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[4].cost */
        "fx": {
          "clickMult": 2, /* 旧流程·techs()：公式参数 clickMult〔字段 clickMult〕 ｜ 指向 TECHS[4].fx.clickMult */
        },
      },
      "legion2": {
        "vol": 0, /* 旧流程·techs()：音量 ｜ 指向 TECHS[5].vol */
        "cost": 448000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[5].cost */
        "fx": {
          "legionPow": 2, /* 旧流程·techs()：公式参数 legionPow〔字段 legionPow〕 ｜ 指向 TECHS[5].fx.legionPow */
          "legionCostMult": 0.8, /* 旧流程·techs()：公式参数 legionCostMult〔字段 legionCostMult〕 ｜ 指向 TECHS[5].fx.legionCostMult */
        },
      },
      "res3": {
        "vol": 0, /* 旧流程·techs()：音量 ｜ 指向 TECHS[6].vol */
        "cost": 605000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[6].cost */
      },
      "break1": {
        "vol": 0, /* 旧流程·techs()：音量 ｜ 指向 TECHS[7].vol */
        "cost": 817000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[7].cost */
        "fx": {
          "breakBoost": 1.25, /* 旧流程·techs()：突破收益加成 ｜ 指向 TECHS[7].fx.breakBoost */
        },
      },
      "daowen": {
        "vol": 1, /* 旧流程·techs()：音量 ｜ 指向 TECHS[8].vol */
        "cost": 10000000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[8].cost */
        "fx": {
          "resMult": {
            "0": 0, /* 旧流程·techs()：公式参数 0〔字段 0〕 ｜ 指向 TECHS[8].fx.resMult.0 */
            "1": 0.3, /* 旧流程·techs()：公式参数 1〔字段 1〕 ｜ 指向 TECHS[8].fx.resMult.1 */
            "2": 0, /* 旧流程·techs()：公式参数 2〔字段 2〕 ｜ 指向 TECHS[8].fx.resMult.2 */
            "3": 0, /* 旧流程·techs()：公式参数 3〔字段 3〕 ｜ 指向 TECHS[8].fx.resMult.3 */
          },
        },
      },
      "luck_theft": {
        "vol": 1, /* 旧流程·techs()：音量 ｜ 指向 TECHS[9].vol */
        "cost": 15000000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[9].cost */
        "fx": {
          "clickMult": 1.5, /* 旧流程·techs()：公式参数 clickMult〔字段 clickMult〕 ｜ 指向 TECHS[9].fx.clickMult */
        },
      },
      "legion3": {
        "vol": 1, /* 旧流程·techs()：音量 ｜ 指向 TECHS[10].vol */
        "cost": 22500000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[10].cost */
        "fx": {
          "legionPow": 2, /* 旧流程·techs()：公式参数 legionPow〔字段 legionPow〕 ｜ 指向 TECHS[10].fx.legionPow */
        },
      },
      "mirror1": {
        "vol": 1, /* 旧流程·techs()：音量 ｜ 指向 TECHS[11].vol */
        "cost": 33800000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[11].cost */
        "fx": {
          "mirKiller": 1.25, /* 旧流程·techs()：公式参数 mirKiller〔字段 mirKiller〕 ｜ 指向 TECHS[11].fx.mirKiller */
        },
      },
      "daoshen": {
        "vol": 1, /* 旧流程·techs()：音量 ｜ 指向 TECHS[12].vol */
        "cost": 50600000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[12].cost */
        "fx": {
          "convert": 1.4, /* 旧流程·techs()：公式参数 convert〔字段 convert〕 ｜ 指向 TECHS[12].fx.convert */
        },
      },
      "break2": {
        "vol": 1, /* 旧流程·techs()：音量 ｜ 指向 TECHS[13].vol */
        "cost": 76000000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[13].cost */
        "fx": {
          "breakBoost": 1.3, /* 旧流程·techs()：突破收益加成 ｜ 指向 TECHS[13].fx.breakBoost */
        },
      },
      "fazr_copy": {
        "vol": 2, /* 旧流程·techs()：音量 ｜ 指向 TECHS[14].vol */
        "cost": 100000000000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[14].cost */
        "fx": {
          "resMult": {
            "0": 0, /* 旧流程·techs()：公式参数 0〔字段 0〕 ｜ 指向 TECHS[14].fx.resMult.0 */
            "1": 0, /* 旧流程·techs()：公式参数 1〔字段 1〕 ｜ 指向 TECHS[14].fx.resMult.1 */
            "2": 0.3, /* 旧流程·techs()：公式参数 2〔字段 2〕 ｜ 指向 TECHS[14].fx.resMult.2 */
            "3": 0, /* 旧流程·techs()：公式参数 3〔字段 3〕 ｜ 指向 TECHS[14].fx.resMult.3 */
          },
        },
      },
      "pastoral": {
        "vol": 2, /* 旧流程·techs()：音量 ｜ 指向 TECHS[15].vol */
        "cost": 160000000000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[15].cost */
        "fx": {
          "convert": 1.5, /* 旧流程·techs()：公式参数 convert〔字段 convert〕 ｜ 指向 TECHS[15].fx.convert */
        },
      },
      "loomsong": {
        "vol": 2, /* 旧流程·techs()：音量 ｜ 指向 TECHS[16].vol */
        "cost": 256000000000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[16].cost */
        "fx": {
          "clickMult": 1.8, /* 旧流程·techs()：公式参数 clickMult〔字段 clickMult〕 ｜ 指向 TECHS[16].fx.clickMult */
        },
      },
      "daopawn": {
        "vol": 2, /* 旧流程·techs()：音量 ｜ 指向 TECHS[17].vol */
        "cost": 410000000000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[17].cost */
        "fx": {
          "legionPow": 2.2, /* 旧流程·techs()：公式参数 legionPow〔字段 legionPow〕 ｜ 指向 TECHS[17].fx.legionPow */
        },
      },
      "break3": {
        "vol": 2, /* 旧流程·techs()：音量 ｜ 指向 TECHS[18].vol */
        "cost": 655000000000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[18].cost */
        "fx": {
          "breakBoost": 1.35, /* 旧流程·techs()：突破收益加成 ｜ 指向 TECHS[18].fx.breakBoost */
        },
      },
      "womb_eat": {
        "vol": 3, /* 旧流程·techs()：音量 ｜ 指向 TECHS[19].vol */
        "cost": 1000000000000000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[19].cost */
        "fx": {
          "resMult": {
            "0": 0, /* 旧流程·techs()：公式参数 0〔字段 0〕 ｜ 指向 TECHS[19].fx.resMult.0 */
            "1": 0, /* 旧流程·techs()：公式参数 1〔字段 1〕 ｜ 指向 TECHS[19].fx.resMult.1 */
            "2": 0, /* 旧流程·techs()：公式参数 2〔字段 2〕 ｜ 指向 TECHS[19].fx.resMult.2 */
            "3": 0.3, /* 旧流程·techs()：公式参数 3〔字段 3〕 ｜ 指向 TECHS[19].fx.resMult.3 */
          },
        },
      },
      "godhunt": {
        "vol": 3, /* 旧流程·techs()：音量 ｜ 指向 TECHS[20].vol */
        "cost": 1800000000000000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[20].cost */
        "fx": {
          "legionPow": 2.5, /* 旧流程·techs()：公式参数 legionPow〔字段 legionPow〕 ｜ 指向 TECHS[20].fx.legionPow */
        },
      },
      "tide_ride": {
        "vol": 3, /* 旧流程·techs()：音量 ｜ 指向 TECHS[21].vol */
        "cost": 3240000000000000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[21].cost */
        "fx": {
          "clickMult": 2, /* 旧流程·techs()：公式参数 clickMult〔字段 clickMult〕 ｜ 指向 TECHS[21].fx.clickMult */
        },
      },
      "gate_open": {
        "vol": 3, /* 旧流程·techs()：音量 ｜ 指向 TECHS[22].vol */
        "cost": 5830000000000000000, /* 旧流程·techs()：建造花费 ｜ 指向 TECHS[22].cost */
      },
    },
    "startResearch": {
      "maxArg1": 14, /* 旧流程·startResearch()：上限参数1〔字段 maxArg1〕 ｜ 指向 主程序 L4304 */
      "t_vol_": 20, /* 旧流程·startResearch()：目标属性：vol_〔字段 t_vol_〕 ｜ 指向 主程序 L4304 */
      "operand": 20, /* 旧流程·startResearch()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4304 */
      "value": 0.7, /* 旧流程·startResearch()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4304 */
      "value_v2": 1, /* 旧流程·startResearch()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L4304 */
    },
    "researchSpeed": {
      "s": 1, /* 旧流程·researchSpeed()：公式参数 s〔字段 s〕 ｜ 指向 主程序 L4310 */
      "bonus": 0, /* 旧流程·researchSpeed()：公式参数 bonus〔字段 bonus〕 ｜ 指向 主程序 L4312 */
      "g_rank_": 0.06, /* 旧流程·researchSpeed()：公式参数 g_rank_〔字段 g_rank_〕 ｜ 指向 主程序 L4313 */
      "operand": 1, /* 旧流程·researchSpeed()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4313 */
      "g_dims_": 0.05, /* 旧流程·researchSpeed()：公式参数 g_dims_〔字段 g_dims_〕 ｜ 指向 主程序 L4313 */
    },
    "daoWall": {
      "sword": {
        "need": 6, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.sword.need */
      },
      "blade": {
        "need": 6, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.blade.need */
      },
      "magic": {
        "need": 5, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.magic.need */
      },
      "mech": {
        "need": 5, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.mech.need */
      },
      "shinto": {
        "need": 5, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.shinto.need */
      },
      "body": {
        "need": 6, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.body.need */
      },
      "alchemy": {
        "need": 4, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.alchemy.need */
      },
      "music": {
        "need": 4, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.music.need */
      },
      "kill": {
        "need": 8, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.kill.need */
      },
      "fortune": {
        "need": 7, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.fortune.need */
      },
      "dream": {
        "need": 6, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.dream.need */
      },
      "war": {
        "need": 7, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.war.need */
      },
      "beast": {
        "need": 6, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.beast.need */
      },
      "space": {
        "need": 7, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.space.need */
      },
      "time": {
        "need": 9, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.time.need */
      },
      "fate": {
        "need": 9, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.fate.need */
      },
      "chaos": {
        "need": 10, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.chaos.need */
      },
      "rule": {
        "need": 10, /* 旧流程·daoWall()：需求门槛 ｜ 指向 DAO_WALL.rule.need */
      },
    },
    "laws": {
      "sword": {
        "per": 0.05, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.sword.per */
        "base": 80000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.sword.base */
      },
      "blade": {
        "per": 0.05, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.blade.per */
        "base": 80000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.blade.base */
      },
      "magic": {
        "per": 0.04, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.magic.per */
        "base": 90000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.magic.base */
      },
      "mech": {
        "per": 0.08, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.mech.per */
        "base": 90000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.mech.base */
      },
      "shinto": {
        "per": 0.05, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.shinto.per */
        "base": 90000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.shinto.base */
      },
      "body": {
        "per": 0.05, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.body.per */
        "base": 70000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.body.base */
      },
      "alchemy": {
        "per": 0.04, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.alchemy.per */
        "base": 70000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.alchemy.base */
      },
      "music": {
        "per": 0.05, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.music.per */
        "base": 80000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.music.base */
      },
      "kill": {
        "per": 0.1, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.kill.per */
        "base": 120000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.kill.base */
      },
      "fortune": {
        "per": 0.07, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.fortune.per */
        "base": 120000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.fortune.base */
      },
      "dream": {
        "per": 0.05, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.dream.per */
        "base": 120000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.dream.base */
      },
      "war": {
        "per": 0.08, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.war.per */
        "base": 140000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.war.base */
      },
      "beast": {
        "per": 0.1, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.beast.per */
        "base": 120000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.beast.base */
      },
      "space": {
        "per": 0.15, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.space.per */
        "base": 120000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.space.base */
      },
      "time": {
        "per": 0.12, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.time.per */
        "base": 200000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.time.base */
      },
      "fate": {
        "per": 0.15, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.fate.per */
        "base": 240000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.fate.base */
      },
      "chaos": {
        "per": 0.15, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.chaos.per */
        "base": 240000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.chaos.base */
      },
      "rule": {
        "per": 0.1, /* 旧流程·laws()：每次数量 ｜ 指向 LAW_DEF.rule.per */
        "base": 240000, /* 旧流程·laws()：基础值 ｜ 指向 LAW_DEF.rule.base */
      },
    },
    "lawNeed": {
      "value": 5, /* 旧流程·lawNeed()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4637 */
      "operand": 1, /* 旧流程·lawNeed()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4637 */
    },
    "lawCost": {
      "base": 80000, /* 旧流程·lawCost()：基础值 ｜ 指向 主程序 L4639 */
      "powArg1": 1.6, /* 旧流程·lawCost()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L4640，三重累计 ≤ 3 倍，与同阶大道保持同一数量级 */
      "operand": 1, /* 旧流程·lawCost()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4640 */
      "S_layer_": 0.6, /* 旧流程·lawCost()：状态/资源门槛：layer〔字段 S_layer_〕 ｜ 指向 主程序 L4640 */
    },
    "enactLaw": {
      "operand": 3, /* 旧流程·enactLaw()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4645 */
      "operand_v2": 1, /* 旧流程·enactLaw()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L4650 */
      "operand_v3": 0, /* 旧流程·enactLaw()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L4651 */
      "operand_v4": 1, /* 旧流程·enactLaw()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L4652 */
      "operand_v5": 1, /* 旧流程·enactLaw()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L4653 */
    },
    "daoClickMult": {
      "operand": 1, /* 旧流程·daoClickMult()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4690 */
      "value": 0.15, /* 旧流程·daoClickMult()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4690 */
      "value_v2": 0, /* 旧流程·daoClickMult()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L4690 */
    },
    "academyCap": {
      "operand": 2, /* 旧流程·academyCap()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4692 */
      "S_layer_": 2, /* 旧流程·academyCap()：状态/资源门槛：layer〔字段 S_layer_〕 ｜ 指向 主程序 L4692 */
      "value": 2, /* 旧流程·academyCap()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4692 */
      "value_v2": 0, /* 旧流程·academyCap()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L4692 */
    },
    "academySpeedMult": {
      "s": 1, /* 旧流程·academySpeedMult()：公式参数 s〔字段 s〕 ｜ 指向 主程序 L4694 */
      "g_rank_": 0.08, /* 旧流程·academySpeedMult()：公式参数 g_rank_〔字段 g_rank_〕 ｜ 指向 主程序 L4695 */
      "operand": 1, /* 旧流程·academySpeedMult()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4695 */
      "g_dims_": 0.06, /* 旧流程·academySpeedMult()：公式参数 g_dims_〔字段 g_dims_〕 ｜ 指向 主程序 L4695 */
      "value": 1.25, /* 旧流程·academySpeedMult()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4696 */
      "value_v2": 1, /* 旧流程·academySpeedMult()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L4696 */
    },
    "startSeclusion": {
      "operand": 1, /* 旧流程·startSeclusion()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4751 */
      "value": 1.4, /* 旧流程·startSeclusion()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4751 */
      "value_v2": 1, /* 旧流程·startSeclusion()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L4751 */
    },
    "seclusionViaDao": {
      "g_rank_": 8, /* 旧流程·seclusionViaDao()：公式参数 g_rank_〔字段 g_rank_〕 ｜ 指向 主程序 L4761 */
      "c_cost_": 0.6, /* 旧流程·seclusionViaDao()：公式参数 c_cost_〔字段 c_cost_〕 ｜ 指向 主程序 L4764 */
      "c_time_": 0.2, /* 旧流程·seclusionViaDao()：公式参数 c_time_〔字段 c_time_〕 ｜ 指向 主程序 L4765 */
      "o_loyal_": 20, /* 旧流程·seclusionViaDao()：公式参数 o_loyal_〔字段 o_loyal_〕 ｜ 指向 主程序 L4769 */
      "clampArg2": 0, /* 旧流程·seclusionViaDao()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L4769 */
      "clampArg3": 100, /* 旧流程·seclusionViaDao()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L4769 */
    },
    "conceptConvertMult": {
      "operand": 1, /* 旧流程·conceptConvertMult()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4796 */
    },
    "checkCoreConcepts": {
      "operand": 3, /* 旧流程·checkCoreConcepts()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4803 */
      "operand_v2": 3, /* 旧流程·checkCoreConcepts()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L4803 */
      "operand_v3": 3, /* 旧流程·checkCoreConcepts()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L4803 */
    },
    "systemBlueprints": {
      "cultivate": {
        "cost": 50000, /* 旧流程·systemBlueprints()：建造花费 ｜ 指向 SYSTEM_BLUEPRINTS[0].cost */
        "dims": {
          "value": 2, /* 旧流程·systemBlueprints()：公式数值项〔字段 value〕 ｜ 指向 SYSTEM_BLUEPRINTS[0].dims.武力 */
          "value_v2": 1, /* 旧流程·systemBlueprints()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 SYSTEM_BLUEPRINTS[0].dims.悟性 */
        },
        "jobBoost": 1.2, /* 旧流程·systemBlueprints()：公式参数 jobBoost〔字段 jobBoost〕 ｜ 指向 SYSTEM_BLUEPRINTS[0].jobBoost */
      },
      "sign": {
        "cost": 120000, /* 旧流程·systemBlueprints()：建造花费 ｜ 指向 SYSTEM_BLUEPRINTS[1].cost */
        "dims": {
          "value": 2, /* 旧流程·systemBlueprints()：公式数值项〔字段 value〕 ｜ 指向 SYSTEM_BLUEPRINTS[1].dims.气运 */
          "value_v2": 1, /* 旧流程·systemBlueprints()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 SYSTEM_BLUEPRINTS[1].dims.心性 */
        },
        "jobBoost": 1.35, /* 旧流程·systemBlueprints()：公式参数 jobBoost〔字段 jobBoost〕 ｜ 指向 SYSTEM_BLUEPRINTS[1].jobBoost */
      },
      "gacha": {
        "cost": 300000, /* 旧流程·systemBlueprints()：建造花费 ｜ 指向 SYSTEM_BLUEPRINTS[2].cost */
        "dims": {
          "value": 3, /* 旧流程·systemBlueprints()：公式数值项〔字段 value〕 ｜ 指向 SYSTEM_BLUEPRINTS[2].dims.气运 */
        },
        "jobBoost": 1.3, /* 旧流程·systemBlueprints()：公式参数 jobBoost〔字段 jobBoost〕 ｜ 指向 SYSTEM_BLUEPRINTS[2].jobBoost */
      },
      "villain": {
        "cost": 800000, /* 旧流程·systemBlueprints()：建造花费 ｜ 指向 SYSTEM_BLUEPRINTS[3].cost */
        "dims": {
          "value": 3, /* 旧流程·systemBlueprints()：公式数值项〔字段 value〕 ｜ 指向 SYSTEM_BLUEPRINTS[3].dims.武力 */
          "value_v2": -1, /* 旧流程·systemBlueprints()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 SYSTEM_BLUEPRINTS[3].dims.心性 */
        },
        "jobBoost": 1.6, /* 旧流程·systemBlueprints()：公式参数 jobBoost〔字段 jobBoost〕 ｜ 指向 SYSTEM_BLUEPRINTS[3].jobBoost */
      },
      "luck": {
        "cost": 2000000, /* 旧流程·systemBlueprints()：建造花费 ｜ 指向 SYSTEM_BLUEPRINTS[4].cost */
        "dims": {
          "value": 2, /* 旧流程·systemBlueprints()：公式数值项〔字段 value〕 ｜ 指向 SYSTEM_BLUEPRINTS[4].dims.气运 */
          "value_v2": 2, /* 旧流程·systemBlueprints()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 SYSTEM_BLUEPRINTS[4].dims.命格 */
        },
        "jobBoost": 1.5, /* 旧流程·systemBlueprints()：公式参数 jobBoost〔字段 jobBoost〕 ｜ 指向 SYSTEM_BLUEPRINTS[4].jobBoost */
      },
      "sage": {
        "cost": 6000000, /* 旧流程·systemBlueprints()：建造花费 ｜ 指向 SYSTEM_BLUEPRINTS[5].cost */
        "dims": {
          "value": 3, /* 旧流程·systemBlueprints()：公式数值项〔字段 value〕 ｜ 指向 SYSTEM_BLUEPRINTS[5].dims.悟性 */
        },
        "jobBoost": 1.45, /* 旧流程·systemBlueprints()：公式参数 jobBoost〔字段 jobBoost〕 ｜ 指向 SYSTEM_BLUEPRINTS[5].jobBoost */
      },
      "nirvana": {
        "cost": 20000000, /* 旧流程·systemBlueprints()：建造花费 ｜ 指向 SYSTEM_BLUEPRINTS[6].cost */
        "dims": {
          "value": 2, /* 旧流程·systemBlueprints()：公式数值项〔字段 value〕 ｜ 指向 SYSTEM_BLUEPRINTS[6].dims.心性 */
          "value_v2": 1, /* 旧流程·systemBlueprints()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 SYSTEM_BLUEPRINTS[6].dims.命格 */
        },
        "jobBoost": 1.7, /* 旧流程·systemBlueprints()：公式参数 jobBoost〔字段 jobBoost〕 ｜ 指向 SYSTEM_BLUEPRINTS[6].jobBoost */
      },
    },
    "godInit": {
      "stage": 1, /* 旧流程·godInit()：所属阶段 ｜ 指向 主程序 L4822 */
    },
    "godCatchSoul": {
      "min": 1, /* 旧流程·godCatchSoul()：下限 ｜ 指向 主程序 L4832 */
      "max": 6, /* 旧流程·godCatchSoul()：上限 ｜ 指向 主程序 L4832 */
    },
    "soulScore": {
      "operand": 10, /* 旧流程·soulScore()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4838 */
      "operand_v2": 10, /* 旧流程·soulScore()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L4841 */
      "operand_v3": 10, /* 旧流程·soulScore()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L4841 */
    },
    "godPickSoul": {
      "rank": 0, /* 旧流程·godPickSoul()：公式参数 rank〔字段 rank〕 ｜ 指向 主程序 L4861 */
      "min": 50, /* 旧流程·godPickSoul()：下限 ｜ 指向 主程序 L4861 */
      "max": 70, /* 旧流程·godPickSoul()：上限 ｜ 指向 主程序 L4861 */
    },
    "craftBlueprint": {
      "powArg1": 2.5, /* 旧流程·craftBlueprint()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L4874 */
      "spendResArg1": 0, /* 旧流程·craftBlueprint()：公式参数 spendResArg1〔字段 spendResArg1〕 ｜ 指向 主程序 L4875 */
    },
    "godPlantHost": {
      "h_prog": 0, /* 旧流程·godPlantHost()：公式参数 h_prog〔字段 h_prog〕 ｜ 指向 主程序 L4885 */
    },
    "godRecall": {
      "h_prog": 0, /* 旧流程·godRecall()：公式参数 h_prog〔字段 h_prog〕 ｜ 指向 主程序 L4896 */
    },
    "hostRate": {
      "jobBoost": 1, /* 旧流程·hostRate()：公式参数 jobBoost〔字段 jobBoost〕 ｜ 指向 主程序 L4902 */
      "operand": 0.8, /* 旧流程·hostRate()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4903 */
      "operand_v2": 0.12, /* 旧流程·hostRate()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L4903 */
      "operand_v3": 0.08, /* 旧流程·hostRate()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L4903 */
      "value": 1.3, /* 旧流程·hostRate()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4903 */
      "value_v2": 1, /* 旧流程·hostRate()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L4903 */
      "value_v3": 1.25, /* 旧流程·hostRate()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L4903 */
      "value_v4": 1, /* 旧流程·hostRate()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L4903 */
    },
    "godTick": {
      "value": 25, /* 旧流程·godTick()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4924 */
      "value_v2": 60, /* 旧流程·godTick()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L4924 */
      "value_v3": 90, /* 旧流程·godTick()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L4924 */
      "h_dims_": 4, /* 旧流程·godTick()：公式参数 h_dims_〔字段 h_dims_〕 ｜ 指向 主程序 L4929 */
      "h_prog_": 120, /* 旧流程·godTick()：公式参数 h_prog_〔字段 h_prog_〕 ｜ 指向 主程序 L4934 */
    },
    "godHostTop": {
      "h_loyal_": 6, /* 旧流程·godHostTop()：公式参数 h_loyal_〔字段 h_loyal_〕 ｜ 指向 主程序 L4962 */
    },
    "godUpgrade": {
      "cost": 500000000, /* 旧流程·godUpgrade()：建造花费 ｜ 指向 主程序 L4978 */
      "cost_v2": 20000000000, /* 旧流程·godUpgrade()：建造花费 ｜ 指向 主程序 L4984 */
    },
    "factions": {
      "alliance": {
        "att": 0, /* 旧流程·factions()：公式参数 att〔字段 att〕 ｜ 指向 FACTIONS[0].att */
      },
      "dao": {
        "att": 0, /* 旧流程·factions()：公式参数 att〔字段 att〕 ｜ 指向 FACTIONS[1].att */
      },
      "gods": {
        "att": 10, /* 旧流程·factions()：公式参数 att〔字段 att〕 ｜ 指向 FACTIONS[2].att */
      },
      "honghuang": {
        "att": -20, /* 旧流程·factions()：公式参数 att〔字段 att〕 ｜ 指向 FACTIONS[3].att */
      },
      "guild": {
        "att": 20, /* 旧流程·factions()：公式参数 att〔字段 att〕 ｜ 指向 FACTIONS[4].att */
      },
    },
    "factionAct": {
      "operand": 20000, /* 旧流程·factionAct()：公式系数〔字段 operand〕 ｜ 指向 主程序 L5037 */
      "powArg1": 6, /* 旧流程·factionAct()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L5037 */
      "S_layer_": 1, /* 旧流程·factionAct()：状态/资源门槛：layer〔字段 S_layer_〕 ｜ 指向 主程序 L5037 */
      "spendResArg1": 0, /* 旧流程·factionAct()：公式参数 spendResArg1〔字段 spendResArg1〕 ｜ 指向 主程序 L5039 */
      "operand_v2": 3, /* 旧流程·factionAct()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L5039 */
      "operand_v3": 15, /* 旧流程·factionAct()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L5040 */
      "clampArg2": -100, /* 旧流程·factionAct()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L5040 */
      "clampArg3": 100, /* 旧流程·factionAct()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L5040 */
      "operand_v4": 15, /* 旧流程·factionAct()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L5041 */
      "st_att_": 20, /* 旧流程·factionAct()：公式参数 st_att_〔字段 st_att_〕 ｜ 指向 主程序 L5043 */
      "operand_v5": 4, /* 旧流程·factionAct()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L5045 */
      "spendResArg1_v2": 0, /* 旧流程·factionAct()：公式参数 spendResArg1_v2〔字段 spendResArg1_v2〕 ｜ 指向 主程序 L5046 */
      "value": 0.85, /* 旧流程·factionAct()：公式数值项〔字段 value〕 ｜ 指向 主程序 L5046 */
      "value_v2": 1, /* 旧流程·factionAct()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L5046 */
      "gainInsightArg2": 2, /* 旧流程·factionAct()：公式参数 gainInsightArg2〔字段 gainInsightArg2〕 ｜ 指向 主程序 L5047 */
      "spendResArg1_v3": 0, /* 旧流程·factionAct()：公式参数 spendResArg1_v3〔字段 spendResArg1_v3〕 ｜ 指向 主程序 L5050 */
      "operand_v6": 2, /* 旧流程·factionAct()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L5050 */
      "spendResArg1_v4": 0, /* 旧流程·factionAct()：公式参数 spendResArg1_v4〔字段 spendResArg1_v4〕 ｜ 指向 主程序 L5055 */
      "operand_v7": 5, /* 旧流程·factionAct()：公式系数（第7个）〔字段 operand_v7〕 ｜ 指向 主程序 L5055 */
      "operand_v8": 1, /* 旧流程·factionAct()：公式系数（第8个）〔字段 operand_v8〕 ｜ 指向 主程序 L5056 */
      "spendResArg1_v5": 0, /* 旧流程·factionAct()：公式参数 spendResArg1_v5〔字段 spendResArg1_v5〕 ｜ 指向 主程序 L5059 */
      "operand_v9": 2, /* 旧流程·factionAct()：公式系数（第9个）〔字段 operand_v9〕 ｜ 指向 主程序 L5059 */
      "spendResArg1_v6": 0, /* 旧流程·factionAct()：公式参数 spendResArg1_v6〔字段 spendResArg1_v6〕 ｜ 指向 主程序 L5064 */
      "operand_v10": 6, /* 旧流程·factionAct()：公式系数（第10个）〔字段 operand_v10〕 ｜ 指向 主程序 L5064 */
      "operand_v11": 1, /* 旧流程·factionAct()：公式系数（第11个）〔字段 operand_v11〕 ｜ 指向 主程序 L5065 */
      "operand_v12": 5, /* 旧流程·factionAct()：公式系数（第12个）〔字段 operand_v12〕 ｜ 指向 主程序 L5068 */
      "clampArg2_v2": -100, /* 旧流程·factionAct()：公式参数 clampArg2_v2〔字段 clampArg2_v2〕 ｜ 指向 主程序 L5068 */
      "clampArg3_v2": 100, /* 旧流程·factionAct()：公式参数 clampArg3_v2〔字段 clampArg3_v2〕 ｜ 指向 主程序 L5068 */
      "spendResArg1_v7": 0, /* 旧流程·factionAct()：公式参数 spendResArg1_v7〔字段 spendResArg1_v7〕 ｜ 指向 主程序 L5070 */
      "spendResArg2": 0, /* 旧流程·factionAct()：公式参数 spendResArg2〔字段 spendResArg2〕 ｜ 指向 主程序 L5070 */
      "st_att__v2": 20, /* 旧流程·factionAct()：公式参数 st_att__v2〔字段 st_att__v2〕 ｜ 指向 主程序 L5072 */
      "clampArg2_v3": -100, /* 旧流程·factionAct()：公式参数 clampArg2_v3〔字段 clampArg2_v3〕 ｜ 指向 主程序 L5072 */
      "clampArg3_v3": 100, /* 旧流程·factionAct()：公式参数 clampArg3_v3〔字段 clampArg3_v3〕 ｜ 指向 主程序 L5072 */
      "value_v3": 4, /* 旧流程·factionAct()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L5076 */
      "value_v4": 2, /* 旧流程·factionAct()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L5076 */
      "clampArg2_v4": -100, /* 旧流程·factionAct()：公式参数 clampArg2_v4〔字段 clampArg2_v4〕 ｜ 指向 主程序 L5076 */
      "clampArg3_v4": 100, /* 旧流程·factionAct()：公式参数 clampArg3_v4〔字段 clampArg3_v4〕 ｜ 指向 主程序 L5076 */
      "S_devoured_S_layer_": 10, /* 旧流程·factionAct()：状态/资源门槛：devoured_S_layer〔字段 S_devoured_S_layer_〕 ｜ 指向 主程序 L5080 */
      "powArg2": 1.6, /* 旧流程·factionAct()：幂运算参数2〔字段 powArg2〕 ｜ 指向 主程序 L5080 */
      "value_v5": 400, /* 旧流程·factionAct()：公式数值项（第5个）〔字段 value_v5〕 ｜ 指向 主程序 L5080 */
      "value_v6": 300, /* 旧流程·factionAct()：公式数值项（第6个）〔字段 value_v6〕 ｜ 指向 主程序 L5080 */
      "value_v7": 200, /* 旧流程·factionAct()：公式数值项（第7个）〔字段 value_v7〕 ｜ 指向 主程序 L5080 */
      "value_v8": 150, /* 旧流程·factionAct()：公式数值项（第8个）〔字段 value_v8〕 ｜ 指向 主程序 L5080 */
      "operand_v13": 1.4, /* 旧流程·factionAct()：公式系数（第13个）〔字段 operand_v13〕 ｜ 指向 主程序 L5081 */
      "operand_v14": 600, /* 旧流程·factionAct()：公式系数（第14个）〔字段 operand_v14〕 ｜ 指向 主程序 L5085 */
      "S_res_S_layer_": 0.3, /* 旧流程·factionAct()：状态/资源门槛：res_S_layer〔字段 S_res_S_layer_〕 ｜ 指向 主程序 L5085 */
      "st_att": -100, /* 旧流程·factionAct()：公式参数 st_att〔字段 st_att〕 ｜ 指向 主程序 L5087 */
      "value_v9": 15, /* 旧流程·factionAct()：公式数值项（第9个）〔字段 value_v9〕 ｜ 指向 主程序 L5092 */
      "value_v10": -25, /* 旧流程·factionAct()：公式数值项（第10个）〔字段 value_v10〕 ｜ 指向 主程序 L5092 */
      "clampArg2_v5": -100, /* 旧流程·factionAct()：公式参数 clampArg2_v5〔字段 clampArg2_v5〕 ｜ 指向 主程序 L5092 */
      "clampArg3_v5": 100, /* 旧流程·factionAct()：公式参数 clampArg3_v5〔字段 clampArg3_v5〕 ｜ 指向 主程序 L5092 */
      "laterArg2": 120, /* 旧流程·factionAct()：公式参数 laterArg2〔字段 laterArg2〕 ｜ 指向 主程序 L5097 */
      "st_att__v3": 40, /* 旧流程·factionAct()：公式参数 st_att__v3〔字段 st_att__v3〕 ｜ 指向 主程序 L5099 */
      "clampArg2_v6": -100, /* 旧流程·factionAct()：公式参数 clampArg2_v6〔字段 clampArg2_v6〕 ｜ 指向 主程序 L5099 */
      "clampArg3_v6": 100, /* 旧流程·factionAct()：公式参数 clampArg3_v6〔字段 clampArg3_v6〕 ｜ 指向 主程序 L5099 */
      "S_res_S_layer__v2": 0.2, /* 旧流程·factionAct()：公式参数 S_res_S_layer__v2〔字段 S_res_S_layer__v2〕 ｜ 指向 主程序 L5100 */
      "S_legion_count_": 3, /* 旧流程·factionAct()：状态/资源门槛：legion_count〔字段 S_legion_count_〕 ｜ 指向 主程序 L5101 */
    },
    "tickFactions": {
      "st_att_": -80, /* 旧流程·tickFactions()：公式参数 st_att_〔字段 st_att_〕 ｜ 指向 主程序 L5112 */
      "operand": 0.02, /* 旧流程·tickFactions()：公式系数〔字段 operand〕 ｜ 指向 主程序 L5112 */
      "st_att__v2": 80, /* 旧流程·tickFactions()：公式参数 st_att__v2〔字段 st_att__v2〕 ｜ 指向 主程序 L5113 */
      "operand_v2": 0.015, /* 旧流程·tickFactions()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L5113 */
    },
    "buildCabinet": {
      "cost": 500000, /* 旧流程·buildCabinet()：建造花费 ｜ 指向 主程序 L5120 */
      "spendResArg1": 0, /* 旧流程·buildCabinet()：公式参数 spendResArg1〔字段 spendResArg1〕 ｜ 指向 主程序 L5121 */
    },
    "cabinetAutoChoice": {
      "operand": 2, /* 旧流程·cabinetAutoChoice()：公式系数〔字段 operand〕 ｜ 指向 主程序 L5137 */
      "operand_v2": 1, /* 旧流程·cabinetAutoChoice()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L5140 */
      "operand_v3": 1, /* 旧流程·cabinetAutoChoice()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L5141 */
      "operand_v4": 2, /* 旧流程·cabinetAutoChoice()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L5144 */
    },
    "cabinetTick": {
      "value": 3, /* 旧流程·cabinetTick()：公式数值项〔字段 value〕 ｜ 指向 主程序 L5153 */
      "it_autoCd_": 0, /* 旧流程·cabinetTick()：公式参数 it_autoCd_〔字段 it_autoCd_〕 ｜ 指向 主程序 L5154 */
      "S_evHistory_length_": 40, /* 旧流程·cabinetTick()：状态/资源门槛：evHistory_length〔字段 S_evHistory_length_〕 ｜ 指向 主程序 L5158 */
    },
    "subCost": {
      "powArg1": 4, /* 旧流程·subCost()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L5178 */
    },
    "upgradeSub": {
      "operand": 5, /* 旧流程·upgradeSub()：公式系数〔字段 operand〕 ｜ 指向 主程序 L5182 */
      "spendResArg1": 0, /* 旧流程·upgradeSub()：公式参数 spendResArg1〔字段 spendResArg1〕 ｜ 指向 主程序 L5184 */
      "operand_v2": 1, /* 旧流程·upgradeSub()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L5185 */
    },
    "subBuy": {
      "value": 30, /* 旧流程·subBuy()：公式数值项〔字段 value〕 ｜ 指向 主程序 L5191 */
      "operand": 100, /* 旧流程·subBuy()：公式系数〔字段 operand〕 ｜ 指向 主程序 L5191 */
      "clampArg2": 0, /* 旧流程·subBuy()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L5191 */
      "clampArg3": 0.9, /* 旧流程·subBuy()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L5191 */
      "operand_v2": 1, /* 旧流程·subBuy()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L5197 */
      "operand_v3": 1, /* 旧流程·subBuy()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L5200 */
      "operand_v4": 1, /* 旧流程·subBuy()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L5206 */
      "operand_v5": 1, /* 旧流程·subBuy()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L5208 */
      "operand_v6": 1, /* 旧流程·subBuy()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L5208 */
      "operand_v7": 1, /* 旧流程·subBuy()：公式系数（第7个）〔字段 operand_v7〕 ｜ 指向 主程序 L5214 */
    },
    "subEat": {
      "S_absorbCd_": 0, /* 旧流程·subEat()：状态/资源门槛：absorbCd〔字段 S_absorbCd_〕 ｜ 指向 主程序 L5221 */
      "active_length_": 2, /* 旧流程·subEat()：公式参数 active_length_〔字段 active_length_〕 ｜ 指向 主程序 L5236 */
      "maxArg1": 6, /* 旧流程·subEat()：上限参数1〔字段 maxArg1〕 ｜ 指向 主程序 L5247 */
      "operand": 16, /* 旧流程·subEat()：公式系数〔字段 operand〕 ｜ 指向 主程序 L5247 */
      "S_sub_eat_": 2, /* 旧流程·subEat()：状态/资源门槛：sub_eat〔字段 S_sub_eat_〕 ｜ 指向 主程序 L5247 */
      "operand_v2": 0, /* 旧流程·subEat()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L5253 */
    },
    "subAdmin": {
      "it_choices_length_": 1, /* 旧流程·subAdmin()：公式参数 it_choices_length_〔字段 it_choices_length_〕 ｜ 指向 主程序 L5277 */
      "value": 0, /* 旧流程·subAdmin()：公式数值项〔字段 value〕 ｜ 指向 主程序 L5277 */
      "it_choices_length__v2": 2, /* 旧流程·subAdmin()：公式参数 it_choices_length__v2〔字段 it_choices_length__v2〕 ｜ 指向 主程序 L5277 */
      "best": -1, /* 旧流程·subAdmin()：公式参数 best〔字段 best〕 ｜ 指向 主程序 L5279 */
      "bestI": 0, /* 旧流程·subAdmin()：公式参数 bestI〔字段 bestI〕 ｜ 指向 主程序 L5279 */
      "operand": 0, /* 旧流程·subAdmin()：公式系数〔字段 operand〕 ｜ 指向 主程序 L5281 */
      "operand_v2": 3, /* 旧流程·subAdmin()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L5285 */
      "operand_v3": 5, /* 旧流程·subAdmin()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L5289 */
    },
    "tickSub": {
      "sb_buy_": 0, /* 旧流程·tickSub()：公式参数 sb_buy_〔字段 sb_buy_〕 ｜ 指向 主程序 L5300 */
      "sb_buyT_": 0, /* 旧流程·tickSub()：公式参数 sb_buyT_〔字段 sb_buyT_〕 ｜ 指向 主程序 L5302 */
      "operand": 9, /* 旧流程·tickSub()：公式系数〔字段 operand〕 ｜ 指向 主程序 L5302 */
      "sb_buy__v2": 1.5, /* 旧流程·tickSub()：公式参数 sb_buy__v2〔字段 sb_buy__v2〕 ｜ 指向 主程序 L5302 */
      "sb_eat_": 0, /* 旧流程·tickSub()：公式参数 sb_eat_〔字段 sb_eat_〕 ｜ 指向 主程序 L5304 */
      "sb_eatT_": 0, /* 旧流程·tickSub()：公式参数 sb_eatT_〔字段 sb_eatT_〕 ｜ 指向 主程序 L5306 */
      "maxArg1": 1.5, /* 旧流程·tickSub()：上限参数1〔字段 maxArg1〕 ｜ 指向 主程序 L5306 */
      "operand_v2": 12, /* 旧流程·tickSub()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L5306 */
      "sb_eat__v2": 2, /* 旧流程·tickSub()：公式参数 sb_eat__v2〔字段 sb_eat__v2〕 ｜ 指向 主程序 L5306 */
      "sb_admin_": 0, /* 旧流程·tickSub()：公式参数 sb_admin_〔字段 sb_admin_〕 ｜ 指向 主程序 L5308 */
      "sb_adminT_": 0, /* 旧流程·tickSub()：公式参数 sb_adminT_〔字段 sb_adminT_〕 ｜ 指向 主程序 L5310 */
      "maxArg1_v2": 1.5, /* 旧流程·tickSub()：公式参数 maxArg1_v2〔字段 maxArg1_v2〕 ｜ 指向 主程序 L5310 */
      "operand_v3": 8, /* 旧流程·tickSub()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L5310 */
      "sb_admin__v2": 1.2, /* 旧流程·tickSub()：公式参数 sb_admin__v2〔字段 sb_admin__v2〕 ｜ 指向 主程序 L5310 */
    },
    "wanderTick": {
      "S_wanderCd_": 0, /* 旧流程·wanderTick()：状态/资源门槛：wanderCd〔字段 S_wanderCd_〕 ｜ 指向 主程序 L5325 */
      "min": 200, /* 旧流程·wanderTick()：下限 ｜ 指向 主程序 L5326 */
      "max": 400, /* 旧流程·wanderTick()：上限 ｜ 指向 主程序 L5326 */
      "operand": 0.6, /* 旧流程·wanderTick()：公式系数〔字段 operand〕 ｜ 指向 主程序 L5327 */
    },
    "gateMine": {
      "operand": 2, /* 旧流程·gateMine()：公式系数〔字段 operand〕 ｜ 指向 主程序 L6779 */
      "powArg2": 2.3, /* 旧流程·gateMine()：幂运算参数2〔字段 powArg2〕 ｜ 指向 主程序 L6779 */
      "operand_v2": 46, /* 旧流程·gateMine()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L6779 */
      "powArg2_v2": 0.3, /* 旧流程·gateMine()：公式参数 powArg2_v2〔字段 powArg2_v2〕 ｜ 指向 主程序 L6779 */
      "operand_v3": 40, /* 旧流程·gateMine()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L6779 */
      "powArg2_v3": 2, /* 旧流程·gateMine()：公式参数 powArg2_v3〔字段 powArg2_v3〕 ｜ 指向 主程序 L6779 */
      "operand_v4": 120, /* 旧流程·gateMine()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L6779 */
    },
    "pigFoe": {
      "operand": 1000000000, /* 旧流程·pigFoe()：公式系数〔字段 operand〕 ｜ 指向 主程序 L6783 */
      "operand_v2": 1.35, /* 旧流程·pigFoe()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L6784 */
      "S_daohen_": 0.01, /* 旧流程·pigFoe()：状态/资源门槛：daohen〔字段 S_daohen_〕 ｜ 指向 主程序 L6784 */
      "clampArg2": 0.65, /* 旧流程·pigFoe()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L6784 */
      "clampArg3": 1.35, /* 旧流程·pigFoe()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L6784 */
      "powArg2": 0.42, /* 旧流程·pigFoe()：幂运算参数2〔字段 powArg2〕 ｜ 指向 主程序 L6785 */
      "operand_v3": 18, /* 旧流程·pigFoe()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L6785 */
      "S_flags_saintGaze_": 0, /* 旧流程·pigFoe()：状态/资源门槛：flags_saintGaze〔字段 S_flags_saintGaze_〕 ｜ 指向 主程序 L6786 */
      "f": 0.5, /* 旧流程·pigFoe()：公式参数 f〔字段 f〕 ｜ 指向 主程序 L6788 */
    },
    "gateNeedDaohen": {
      "powArg2": 0.3, /* 旧流程·gateNeedDaohen()：幂运算参数2〔字段 powArg2〕 ｜ 指向 主程序 L6794 */
      "operand": 40, /* 旧流程·gateNeedDaohen()：公式系数〔字段 operand〕 ｜ 指向 主程序 L6795 */
      "S_legion_count_": 682, /* 旧流程·gateNeedDaohen()：状态/资源门槛：legion_count〔字段 S_legion_count_〕 ｜ 指向 主程序 L6795 */
      "powArg2_v2": 2, /* 旧流程·gateNeedDaohen()：公式参数 powArg2_v2〔字段 powArg2_v2〕 ｜ 指向 主程序 L6795 */
      "operand_v2": 120, /* 旧流程·gateNeedDaohen()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L6795 */
      "operand_v3": 0, /* 旧流程·gateNeedDaohen()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L6796 */
      "operand_v4": 46, /* 旧流程·gateNeedDaohen()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L6797 */
      "operand_v5": 1, /* 旧流程·gateNeedDaohen()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L6797 */
      "operand_v6": 2.3, /* 旧流程·gateNeedDaohen()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L6797 */
    },
    "renderGod": {
      "powArg1": 2.5, /* 旧流程·renderGod()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L8352 */
      "x_prog_": 120, /* 旧流程·renderGod()：公式参数 x_prog_〔字段 x_prog_〕 ｜ 指向 主程序 L8365 */
      "operand": 100, /* 旧流程·renderGod()：公式系数〔字段 operand〕 ｜ 指向 主程序 L8365 */
    },
    "renderDao": {
      "operand": 3, /* 旧流程·renderDao()：公式系数〔字段 operand〕 ｜ 指向 主程序 L8420 */
      "operand_v2": 3, /* 旧流程·renderDao()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L8421 */
      "operand_v3": 0, /* 旧流程·renderDao()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L8421 */
    },
    "renderSub": {
      "buy": 0, /* 旧流程·renderSub()：公式参数 buy〔字段 buy〕 ｜ 指向 主程序 L8577 */
      "eat": 0, /* 旧流程·renderSub()：公式参数 eat〔字段 eat〕 ｜ 指向 主程序 L8577 */
      "admin": 0, /* 旧流程·renderSub()：公式参数 admin〔字段 admin〕 ｜ 指向 主程序 L8577 */
      "reserve": 30, /* 旧流程·renderSub()：公式参数 reserve〔字段 reserve〕 ｜ 指向 主程序 L8577 */
    },
    "showGateChoice": {
      "operand": 100, /* 旧流程·showGateChoice()：公式系数〔字段 operand〕 ｜ 指向 主程序 L8876 */
      "clampArg2": 0, /* 旧流程·showGateChoice()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L8876 */
      "clampArg3": 999, /* 旧流程·showGateChoice()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L8876 */
    },
  },
  "core": {
    "num": {
      "i": -1, /* 核心机制·num()：万进单位起始序号（0=从「万」开始） ｜ 指向 主程序 L1999 */
    },
    "time": {
      "operand": 3600, /* 核心机制·time()：秒→时的换算除数（每小时 3600 秒） ｜ 指向 主程序 L2004 */
      "operand_v2": 3600, /* 核心机制·time()：取模后再除以它，得到分钟（每小时 3600 秒） ｜ 指向 主程序 L2004 */
      "operand_v3": 60, /* 核心机制·time()：秒→分的换算除数（每分钟 60 秒） ｜ 指向 主程序 L2004 */
      "operand_v4": 60, /* 核心机制·time()：取模后再除以它，得到秒数（每分钟 60 秒） ｜ 指向 主程序 L2004 */
      "secPerShichen": 5, /* 核心机制·time()：每时辰对应的现实秒数（5 秒/时辰） ｜ 指向 SEC_PER_SC */
      "shichenPerDay": 12, /* 核心机制·time()：每天的时辰数（12 时辰/天） ｜ 指向 SEC_PER_DAY（派生值） */
    },
    "denMult": {
      "powArg1": 2, /* 核心机制·denMult()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L2097 */
      "operand": 10, /* 核心机制·denMult()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2097 */
    },
    "denNext": {
      "operand": 10, /* 核心机制·denNext()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2098 */
      "operand_v2": 10, /* 核心机制·denNext()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2098 */
    },
    "tickTime": {
      "operand": 240, /* 核心机制·tickTime()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2159 */
      "S_time_sc_": 12, /* 核心机制·tickTime()：状态/资源门槛：time_sc〔字段 S_time_sc_〕 ｜ 指向 主程序 L2162 */
      "S_time_sc": 0, /* 核心机制·tickTime()：公式参数 S_time_sc〔字段 S_time_sc〕 ｜ 指向 主程序 L2162 */
    },
    "setInterval": {
      "operand": 1000, /* 核心机制·setInterval()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2290 */
      "operand_v2": 0, /* 核心机制·setInterval()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2291 */
      "operand_v3": 2, /* 核心机制·setInterval()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L2291 */
      "dt": 0.25, /* 核心机制·setInterval()：公式参数 dt〔字段 dt〕 ｜ 指向 主程序 L2291 */
      "operand_v4": 0, /* 核心机制·setInterval()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L2300 */
      "gainResArg1": 0, /* 核心机制·setInterval()：公式参数 gainResArg1〔字段 gainResArg1〕 ｜ 指向 主程序 L2300 */
      "S_paradise_level_": 0, /* 核心机制·setInterval()：状态/资源门槛：paradise_level〔字段 S_paradise_level_〕 ｜ 指向 主程序 L2302 */
      "drainMult": 1, /* 核心机制·setInterval()：公式参数 drainMult〔字段 drainMult〕 ｜ 指向 主程序 L2303 */
      "operand_v5": 0, /* 核心机制·setInterval()：乐园自给研究：消耗 -30% ｜ 指向 主程序 L2304 */
      "drainMult_v2": 0.7, /* 核心机制·setInterval()：乐园自给研究：消耗 -30% ｜ 指向 主程序 L2304 */
      "maxArg1": 0.2, /* 核心机制·setInterval()：每级世界壁基石 -8%，最低 -80% ｜ 指向 主程序 L2306 */
      "operand_v6": 1, /* 核心机制·setInterval()：每级世界壁基石 -8%，最低 -80% ｜ 指向 主程序 L2306 */
      "operand_v7": 0.08, /* 核心机制·setInterval()：每级世界壁基石 -8%，最低 -80% ｜ 指向 主程序 L2306 */
      "operand_v8": 0.032, /* 核心机制·setInterval()：公式系数（第8个）〔字段 operand_v8〕 ｜ 指向 主程序 L9166 */
      "operand_v9": 1, /* 核心机制·setInterval()：公式系数（第9个）〔字段 operand_v9〕 ｜ 指向 主程序 L9168 */
      "target": 0, /* 核心机制·setInterval()：公式参数 target〔字段 target〕 ｜ 指向 主程序 L10234 */
      "minArg1": 30, /* 核心机制·setInterval()：下限参数1〔字段 minArg1〕 ｜ 指向 主程序 L10237 */
      "operand_v10": 1.5, /* 核心机制·setInterval()：公式系数（第10个）〔字段 operand_v10〕 ｜ 指向 主程序 L10237 */
      "minArg1_v2": 20, /* 核心机制·setInterval()：公式参数 minArg1_v2〔字段 minArg1_v2〕 ｜ 指向 主程序 L10243 */
      "operand_v11": 0.8, /* 核心机制·setInterval()：公式系数（第11个）〔字段 operand_v11〕 ｜ 指向 主程序 L10243 */
      "operand_v12": 0.05, /* 核心机制·setInterval()：公式系数（第12个）〔字段 operand_v12〕 ｜ 指向 主程序 L10243 */
      "minArg1_v3": 12, /* 核心机制·setInterval()：公式参数 minArg1_v3〔字段 minArg1_v3〕 ｜ 指向 主程序 L10248 */
      "operand_v13": 2, /* 核心机制·setInterval()：公式系数（第13个）〔字段 operand_v13〕 ｜ 指向 主程序 L10248 */
      "operand_v14": 800, /* 核心机制·setInterval()：公式系数（第14个）〔字段 operand_v14〕 ｜ 指向 主程序 L10248 */
    },
    "every": {
      "operand": 0, /* 核心机制·every()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2448 */
    },
    "tickExplore": {
      "ex_burnShown": 0, /* 核心机制·tickExplore()：公式参数 ex_burnShown〔字段 ex_burnShown〕 ｜ 指向 主程序 L2593 */
      "ex_pool_": 0, /* 核心机制·tickExplore()：公式参数 ex_pool_〔字段 ex_pool_〕 ｜ 指向 主程序 L2599 */
      "operand": 0, /* 核心机制·tickExplore()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2602 */
      "ex_pool__v2": 0, /* 核心机制·tickExplore()：公式参数 ex_pool__v2〔字段 ex_pool__v2〕 ｜ 指向 主程序 L2603 */
      "ex_pool": 0, /* 核心机制·tickExplore()：公式参数 ex_pool〔字段 ex_pool〕 ｜ 指向 主程序 L2604 */
      "ex_burnAcc": 0, /* 核心机制·tickExplore()：公式参数 ex_burnAcc〔字段 ex_burnAcc〕 ｜ 指向 主程序 L2604 */
      "ex_burnAcc_v2": 0, /* 核心机制·tickExplore()：公式参数 ex_burnAcc_v2〔字段 ex_burnAcc_v2〕 ｜ 指向 主程序 L2608 */
      "operand_v2": 0.9, /* 核心机制·tickExplore()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2612 */
      "operand_v3": 0.2, /* 核心机制·tickExplore()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L2612 */
      "S_t_": 0.5, /* 核心机制·tickExplore()：状态/资源门槛：t〔字段 S_t_〕 ｜ 指向 主程序 L2613 */
      "operand_v4": 1, /* 核心机制·tickExplore()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L2616 */
      "operand_v5": 100, /* 核心机制·tickExplore()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L2616 */
    },
    "filter": {
      "operand": 0, /* 核心机制·filter()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2670 */
      "t_cost_": 1.5, /* 核心机制·filter()：目标属性：cost_〔字段 t_cost_〕 ｜ 指向 主程序 L5286 */
      "st_p_": 1, /* 核心机制·filter()：公式参数 st_p_〔字段 st_p_〕 ｜ 指向 主程序 L7426 */
      "S_gear_k_": 0, /* 核心机制·filter()：状态/资源门槛：gear_k〔字段 S_gear_k_〕 ｜ 指向 主程序 L8327 */
      "g_rank_": 8, /* 核心机制·filter()：公式参数 g_rank_〔字段 g_rank_〕 ｜ 指向 主程序 L8501 */
      "operand_v3": 15, /* 核心机制·filter()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L8753 */
      "operand_v4": 0, /* 核心机制·filter()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L8912 */
      "operand_v5": 2, /* 核心机制·filter()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L9383 */
      "operand_v6": 2, /* 核心机制·filter()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L9516 */
    },
    "horrorSplitMult": {
      "maxArg1": 0.35, /* 核心机制·horrorSplitMult()：上限参数1〔字段 maxArg1〕 ｜ 指向 主程序 L2695 */
      "operand": 1, /* 核心机制·horrorSplitMult()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2695 */
      "operand_v2": 1, /* 核心机制·horrorSplitMult()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2695 */
      "operand_v3": 0.12, /* 核心机制·horrorSplitMult()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L2695 */
      "operand_v4": 0.2, /* 核心机制·horrorSplitMult()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L2695 */
    },
    "liveBarHtml": {
      "minArg1": 100, /* 核心机制·liveBarHtml()：下限参数1〔字段 minArg1〕 ｜ 指向 主程序 L2745 */
      "operand": 100, /* 核心机制·liveBarHtml()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2745 */
      "b_endAt_": 30, /* 核心机制·liveBarHtml()：公式参数 b_endAt_〔字段 b_endAt_〕 ｜ 指向 主程序 L2750 */
      "minArg1_v2": 100, /* 核心机制·liveBarHtml()：公式参数 minArg1_v2〔字段 minArg1_v2〕 ｜ 指向 主程序 L2751 */
      "operand_v2": 100, /* 核心机制·liveBarHtml()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2751 */
      "operand_v3": 100, /* 核心机制·liveBarHtml()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L2751 */
    },
    "log": {
      "operand": 5, /* 核心机制·log()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2783 */
      "operand_v2": 1, /* 核心机制·log()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2784 */
      "operand_v3": 1, /* 核心机制·log()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L2784 */
      "operand_v4": 1, /* 核心机制·log()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L2788 */
      "n": 1, /* 核心机制·log()：数量 ｜ 指向 主程序 L2788 */
      "S_log_length_": 260, /* 核心机制·log()：状态/资源门槛：log_length〔字段 S_log_length_〕 ｜ 指向 主程序 L2789 */
      "spliceArg1": 0, /* 核心机制·log()：公式参数 spliceArg1〔字段 spliceArg1〕 ｜ 指向 主程序 L2789 */
      "S_log_length__v2": 260, /* 核心机制·log()：公式参数 S_log_length__v2〔字段 S_log_length__v2〕 ｜ 指向 主程序 L2789 */
    },
    "snapState": {
      "reduceArg2": 0, /* 核心机制·snapState()：减免参数2〔字段 reduceArg2〕 ｜ 指向 主程序 L2796 */
      "reduceArg2_v2": 0, /* 核心机制·snapState()：公式参数 reduceArg2_v2〔字段 reduceArg2_v2〕 ｜ 指向 主程序 L2797 */
      "value": 0, /* 核心机制·snapState()：公式数值项〔字段 value〕 ｜ 指向 主程序 L2798 */
    },
    "add": {
      "operand": 0.5, /* 核心机制·add()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2802 */
      "operand_v2": 0, /* 核心机制·add()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2802 */
    },
    "diffState": {
      "reduceArg2": 0, /* 核心机制·diffState()：减免参数2〔字段 reduceArg2〕 ｜ 指向 主程序 L2808 */
      "reduceArg2_v2": 0, /* 核心机制·diffState()：公式参数 reduceArg2_v2〔字段 reduceArg2_v2〕 ｜ 指向 主程序 L2809 */
    },
    "pushResult": {
      "S_results_length_": 20, /* 核心机制·pushResult()：状态/资源门槛：results_length〔字段 S_results_length_〕 ｜ 指向 主程序 L2815 */
    },
    "recalcFX": {
      "convert": 1, /* 核心机制·recalcFX()：公式参数 convert〔字段 convert〕 ｜ 指向 主程序 L2826 */
      "clickMult": 1, /* 核心机制·recalcFX()：公式参数 clickMult〔字段 clickMult〕 ｜ 指向 主程序 L2826 */
      "legionPow": 1, /* 核心机制·recalcFX()：公式参数 legionPow〔字段 legionPow〕 ｜ 指向 主程序 L2826 */
      "legionCostMult": 1, /* 核心机制·recalcFX()：公式参数 legionCostMult〔字段 legionCostMult〕 ｜ 指向 主程序 L2826 */
      "value": 1, /* 核心机制·recalcFX()：公式数值项〔字段 value〕 ｜ 指向 主程序 L2826 */
      "value_v2": 1, /* 核心机制·recalcFX()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L2826 */
      "value_v3": 1, /* 核心机制·recalcFX()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L2826 */
      "value_v4": 1, /* 核心机制·recalcFX()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L2826 */
      "breakBoost": 1, /* 核心机制·recalcFX()：突破收益加成 ｜ 指向 主程序 L2826 */
      "mirKiller": 1, /* 核心机制·recalcFX()：公式参数 mirKiller〔字段 mirKiller〕 ｜ 指向 主程序 L2826 */
      "hostRate": 1, /* 核心机制·recalcFX()：公式参数 hostRate〔字段 hostRate〕 ｜ 指向 主程序 L2826 */
      "eventGain": 1, /* 核心机制·recalcFX()：公式参数 eventGain〔字段 eventGain〕 ｜ 指向 主程序 L2827 */
      "eventDouble": 0, /* 核心机制·recalcFX()：公式参数 eventDouble〔字段 eventDouble〕 ｜ 指向 主程序 L2827 */
      "bCostMult": 1, /* 核心机制·recalcFX()：公式参数 bCostMult〔字段 bCostMult〕 ｜ 指向 主程序 L2827 */
      "preyVal": 1, /* 核心机制·recalcFX()：公式参数 preyVal〔字段 preyVal〕 ｜ 指向 主程序 L2827 */
      "spawnRate": 1, /* 核心机制·recalcFX()：公式参数 spawnRate〔字段 spawnRate〕 ｜ 指向 主程序 L2827 */
      "huntRate": 1, /* 核心机制·recalcFX()：公式参数 huntRate〔字段 huntRate〕 ｜ 指向 主程序 L2827 */
      "huntReward": 1, /* 核心机制·recalcFX()：公式参数 huntReward〔字段 huntReward〕 ｜ 指向 主程序 L2827 */
      "insightGain": 1, /* 核心机制·recalcFX()：公式参数 insightGain〔字段 insightGain〕 ｜ 指向 主程序 L2827 */
      "hostGrow": 1, /* 核心机制·recalcFX()：公式参数 hostGrow〔字段 hostGrow〕 ｜ 指向 主程序 L2828 */
      "capBonus": 0, /* 核心机制·recalcFX()：公式参数 capBonus〔字段 capBonus〕 ｜ 指向 主程序 L2828 */
      "daohenMult": 1, /* 核心机制·recalcFX()：公式参数 daohenMult〔字段 daohenMult〕 ｜ 指向 主程序 L2828 */
      "pipeMult": 1, /* 核心机制·recalcFX()：公式参数 pipeMult〔字段 pipeMult〕 ｜ 指向 主程序 L2828 */
      "devourBonus": 0, /* 核心机制·recalcFX()：公式参数 devourBonus〔字段 devourBonus〕 ｜ 指向 主程序 L2828 */
      "pressureMult": 1, /* 核心机制·recalcFX()：公式参数 pressureMult〔字段 pressureMult〕 ｜ 指向 主程序 L2828 */
      "speedMult": 1, /* 核心机制·recalcFX()：公式参数 speedMult〔字段 speedMult〕 ｜ 指向 主程序 L2828 */
      "facGain": 1, /* 核心机制·recalcFX()：公式参数 facGain〔字段 facGain〕 ｜ 指向 主程序 L2828 */
      "subBoost": 1, /* 核心机制·recalcFX()：公式参数 subBoost〔字段 subBoost〕 ｜ 指向 主程序 L2828 */
      "loyalGain": 1, /* 核心机制·recalcFX()：公式参数 loyalGain〔字段 loyalGain〕 ｜ 指向 主程序 L2828 */
      "betrayMult": 1, /* 核心机制·recalcFX()：公式参数 betrayMult〔字段 betrayMult〕 ｜ 指向 主程序 L2828 */
      "a_convert": 1.1, /* 核心机制·recalcFX()：公式参数 a_convert〔字段 a_convert〕 ｜ 指向 主程序 L2829 */
      "a_breakBoost": 1.15, /* 核心机制·recalcFX()：公式参数 a_breakBoost〔字段 a_breakBoost〕 ｜ 指向 主程序 L2830 */
      "a_clickMult": 1.15, /* 核心机制·recalcFX()：公式参数 a_clickMult〔字段 a_clickMult〕 ｜ 指向 主程序 L2831 */
      "operand": 1, /* 核心机制·recalcFX()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2834 */
      "S_flags_treeConvert_": 1, /* 核心机制·recalcFX()：状态/资源门槛：flags_treeConvert〔字段 S_flags_treeConvert_〕 ｜ 指向 主程序 L2839 */
      "S_flags_pastoralBonus_": 1, /* 核心机制·recalcFX()：状态/资源门槛：flags_pastoralBonus〔字段 S_flags_pastoralBonus_〕 ｜ 指向 主程序 L2840 */
      "S_flags_tideFuel_": 1, /* 核心机制·recalcFX()：状态/资源门槛：flags_tideFuel〔字段 S_flags_tideFuel_〕 ｜ 指向 主程序 L2841 */
      "operand_v2": 1, /* 核心机制·recalcFX()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2843 */
      "S_flags_cultFeed_": 0.02, /* 核心机制·recalcFX()：状态/资源门槛：flags_cultFeed〔字段 S_flags_cultFeed_〕 ｜ 指向 主程序 L2843 */
      "gb_atk_": 1, /* 核心机制·recalcFX()：公式参数 gb_atk_〔字段 gb_atk_〕 ｜ 指向 主程序 L2846 */
      "sb_convert_": 1, /* 核心机制·recalcFX()：公式参数 sb_convert_〔字段 sb_convert_〕 ｜ 指向 主程序 L2847 */
      "sb_huntRate_": 1, /* 核心机制·recalcFX()：公式参数 sb_huntRate_〔字段 sb_huntRate_〕 ｜ 指向 主程序 L2848 */
      "sb_huntReward_": 1, /* 核心机制·recalcFX()：公式参数 sb_huntReward_〔字段 sb_huntReward_〕 ｜ 指向 主程序 L2849 */
      "sb_click_": 1, /* 核心机制·recalcFX()：公式参数 sb_click_〔字段 sb_click_〕 ｜ 指向 主程序 L2850 */
      "sb_speed_": 1, /* 核心机制·recalcFX()：公式参数 sb_speed_〔字段 sb_speed_〕 ｜ 指向 主程序 L2851 */
      "gb_ins_": 0.5, /* 核心机制·recalcFX()：公式参数 gb_ins_〔字段 gb_ins_〕 ｜ 指向 主程序 L2851 */
      "sb_insight_": 1, /* 核心机制·recalcFX()：公式参数 sb_insight_〔字段 sb_insight_〕 ｜ 指向 主程序 L2852 */
      "maxArg1": 0.5, /* 核心机制·recalcFX()：上限参数1〔字段 maxArg1〕 ｜ 指向 主程序 L2853 */
      "sb_cost_": 1, /* 核心机制·recalcFX()：公式参数 sb_cost_〔字段 sb_cost_〕 ｜ 指向 主程序 L2853 */
      "sb_fac_": 1, /* 核心机制·recalcFX()：公式参数 sb_fac_〔字段 sb_fac_〕 ｜ 指向 主程序 L2854 */
      "sb_host_": 1, /* 核心机制·recalcFX()：公式参数 sb_host_〔字段 sb_host_〕 ｜ 指向 主程序 L2855 */
      "sb_event_": 1, /* 核心机制·recalcFX()：公式参数 sb_event_〔字段 sb_event_〕 ｜ 指向 主程序 L2856 */
      "sb_sub_": 1, /* 核心机制·recalcFX()：公式参数 sb_sub_〔字段 sb_sub_〕 ｜ 指向 主程序 L2857 */
      "sb_loyal_": 1, /* 核心机制·recalcFX()：公式参数 sb_loyal_〔字段 sb_loyal_〕 ｜ 指向 主程序 L2858 */
      "maxArg1_v2": 0.2, /* 核心机制·recalcFX()：公式参数 maxArg1_v2〔字段 maxArg1_v2〕 ｜ 指向 主程序 L2859 */
      "gb_def_": 1, /* 核心机制·recalcFX()：公式参数 gb_def_〔字段 gb_def_〕 ｜ 指向 主程序 L2859 */
      "operand_v3": 1, /* 核心机制·recalcFX()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L2867 */
      "operand_v4": 1, /* 核心机制·recalcFX()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L2868 */
      "operand_v5": 1, /* 核心机制·recalcFX()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L2869 */
      "operand_v6": 1, /* 核心机制·recalcFX()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L2870 */
      "operand_v7": 1, /* 核心机制·recalcFX()：公式系数（第7个）〔字段 operand_v7〕 ｜ 指向 主程序 L2871 */
      "operand_v8": 1, /* 核心机制·recalcFX()：公式系数（第8个）〔字段 operand_v8〕 ｜ 指向 主程序 L2872 */
      "operand_v9": 1, /* 核心机制·recalcFX()：公式系数（第9个）〔字段 operand_v9〕 ｜ 指向 主程序 L2873 */
      "operand_v10": 1, /* 核心机制·recalcFX()：公式系数（第10个）〔字段 operand_v10〕 ｜ 指向 主程序 L2875 */
      "operand_v11": 1, /* 核心机制·recalcFX()：公式系数（第11个）〔字段 operand_v11〕 ｜ 指向 主程序 L2877 */
      "operand_v12": 1, /* 核心机制·recalcFX()：公式系数（第12个）〔字段 operand_v12〕 ｜ 指向 主程序 L2878 */
      "operand_v13": 1, /* 核心机制·recalcFX()：公式系数（第13个）〔字段 operand_v13〕 ｜ 指向 主程序 L2879 */
      "operand_v14": 1, /* 核心机制·recalcFX()：公式系数（第14个）〔字段 operand_v14〕 ｜ 指向 主程序 L2881 */
      "operand_v15": 1, /* 核心机制·recalcFX()：公式系数（第15个）〔字段 operand_v15〕 ｜ 指向 主程序 L2882 */
      "operand_v16": 1, /* 核心机制·recalcFX()：公式系数（第16个）〔字段 operand_v16〕 ｜ 指向 主程序 L2893 */
      "operand_v17": 1, /* 核心机制·recalcFX()：公式系数（第17个）〔字段 operand_v17〕 ｜ 指向 主程序 L2894 */
      "operand_v18": 1, /* 核心机制·recalcFX()：公式系数（第18个）〔字段 operand_v18〕 ｜ 指向 主程序 L2895 */
      "operand_v19": 1, /* 核心机制·recalcFX()：公式系数（第19个）〔字段 operand_v19〕 ｜ 指向 主程序 L2896 */
      "operand_v20": 1, /* 核心机制·recalcFX()：公式系数（第20个）〔字段 operand_v20〕 ｜ 指向 主程序 L2896 */
      "operand_v21": 1, /* 核心机制·recalcFX()：公式系数（第21个）〔字段 operand_v21〕 ｜ 指向 主程序 L2897 */
      "operand_v22": 1, /* 核心机制·recalcFX()：公式系数（第22个）〔字段 operand_v22〕 ｜ 指向 主程序 L2898 */
      "operand_v23": 1, /* 核心机制·recalcFX()：公式系数（第23个）〔字段 operand_v23〕 ｜ 指向 主程序 L2899 */
      "operand_v24": 1, /* 核心机制·recalcFX()：公式系数（第24个）〔字段 operand_v24〕 ｜ 指向 主程序 L2900 */
      "operand_v25": 100, /* 核心机制·recalcFX()：公式系数（第25个）〔字段 operand_v25〕 ｜ 指向 主程序 L2901 */
      "operand_v26": 1, /* 核心机制·recalcFX()：公式系数（第26个）〔字段 operand_v26〕 ｜ 指向 主程序 L2902 */
      "operand_v27": 1, /* 核心机制·recalcFX()：公式系数（第27个）〔字段 operand_v27〕 ｜ 指向 主程序 L2903 */
      "operand_v28": 1, /* 核心机制·recalcFX()：公式系数（第28个）〔字段 operand_v28〕 ｜ 指向 主程序 L2904 */
      "operand_v29": 1, /* 核心机制·recalcFX()：公式系数（第29个）〔字段 operand_v29〕 ｜ 指向 主程序 L2905 */
      "operand_v30": 1, /* 核心机制·recalcFX()：公式系数（第30个）〔字段 operand_v30〕 ｜ 指向 主程序 L2905 */
      "operand_v31": 0.6, /* 核心机制·recalcFX()：公式系数（第31个）〔字段 operand_v31〕 ｜ 指向 主程序 L2905 */
    },
    "dhMult": {
      "operand": 1, /* 核心机制·dhMult()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2911 */
      "S_daohen_": 0.02, /* 核心机制·dhMult()：状态/资源门槛：daohen〔字段 S_daohen_〕 ｜ 指向 主程序 L2911 */
    },
    "supplyR": {
      "0": 0, /* 核心机制·supplyR()：公式参数 0〔字段 0〕 ｜ 指向 SUPPLY_R.0 */
      "1": 30, /* 核心机制·supplyR()：公式参数 1〔字段 1〕 ｜ 指向 SUPPLY_R.1 */
      "2": 60, /* 核心机制·supplyR()：公式参数 2〔字段 2〕 ｜ 指向 SUPPLY_R.2 */
      "3": 120, /* 核心机制·supplyR()：公式参数 3〔字段 3〕 ｜ 指向 SUPPLY_R.3 */
    },
    "rawRate": {
      "operand": 0, /* 核心机制·rawRate()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2918 */
      "s": 0, /* 核心机制·rawRate()：公式参数 s〔字段 s〕 ｜ 指向 主程序 L2919 */
    },
    "demandOf": {
      "operand": 0, /* 核心机制·demandOf()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2928 */
    },
    "effOf": {
      "operand": 0, /* 核心机制·effOf()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2933 */
      "operand_v2": 1e-9, /* 核心机制·effOf()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2935 */
      "operand_v3": 1, /* 核心机制·effOf()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L2936 */
      "operand_v4": 1, /* 核心机制·effOf()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L2936 */
      "clampArg2": 0.05, /* 核心机制·effOf()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L2937 */
      "clampArg3": 1, /* 核心机制·effOf()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L2937 */
    },
    "netRate": {
      "operand": 1, /* 核心机制·netRate()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2952 */
    },
    "lifePerSec": {
      "netRateArg1": 0, /* 核心机制·lifePerSec()：公式参数 netRateArg1〔字段 netRateArg1〕 ｜ 指向 主程序 L2957 */
    },
    "gainRes": {
      "operand": 0, /* 核心机制·gainRes()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2960 */
      "x": 2, /* 核心机制·gainRes()：公式参数 x〔字段 x〕 ｜ 指向 主程序 L2963 */
    },
    "mawYield": {
      "value": 5, /* 核心机制·mawYield()：深渊之口每口基础收益 ｜ 指向 主程序 L2976 */
      "operand": 1, /* 核心机制·mawYield()：旧流程：吞噬数对收益的加成基数 ｜ 指向 主程序 L2979 */
      "S_devoured_L_": 0.01, /* 核心机制·mawYield()：旧流程：每吞噬 1 个位面增加的收益比例 ｜ 指向 主程序 L2979 */
      "operand_v2": 0.15, /* 核心机制·mawYield()：旧流程：建筑产出转化为点击收益的比例 ｜ 指向 主程序 L2979 */
    },
    "clickMaw": {
      "operand": 1, /* 核心机制·clickMaw()：每次点击累计的点击次数 ｜ 指向 主程序 L2986 */
    },
    "checkAct1End": {
      "reduceArg2": 0, /* 核心机制·checkAct1End()：减免参数2〔字段 reduceArg2〕 ｜ 指向 主程序 L3014 */
      "operand": 2, /* 核心机制·checkAct1End()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3015 */
    },
    "planeName": {
      "operand": 0.7, /* 核心机制·planeName()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3136 */
    },
    "medianValue": {
      "value": 0, /* 核心机制·medianValue()：公式数值项〔字段 value〕 ｜ 指向 主程序 L3177 */
    },
    "tierCount": {
      "value": 0, /* 核心机制·tierCount()：公式数值项〔字段 value〕 ｜ 指向 主程序 L3290 */
    },
    "ratePw": {
      "operand": 0.22, /* 核心机制·ratePw()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3527 */
      "S_legion_count_": 0.006, /* 核心机制·ratePw()：状态/资源门槛：legion_count〔字段 S_legion_count_〕 ｜ 指向 主程序 L3527 */
      "S_daohen_": 0.002, /* 核心机制·ratePw()：状态/资源门槛：daohen〔字段 S_daohen_〕 ｜ 指向 主程序 L3527 */
      "value": 1.2, /* 核心机制·ratePw()：公式数值项〔字段 value〕 ｜ 指向 主程序 L3527 */
      "clampArg2": 0.15, /* 核心机制·ratePw()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L3527 */
      "clampArg3": 0.9, /* 核心机制·ratePw()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L3527 */
    },
    "fireEvent": {
      "value": 50, /* 核心机制·fireEvent()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4517 */
    },
    "chooseEvent": {
      "operand": 0, /* 核心机制·chooseEvent()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4525 */
      "S_evHistory_length_": 40, /* 核心机制·chooseEvent()：状态/资源门槛：evHistory_length〔字段 S_evHistory_length_〕 ｜ 指向 主程序 L4535 */
      "operand_v2": 1, /* 核心机制·chooseEvent()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L4543 */
      "spliceArg2": 1, /* 核心机制·chooseEvent()：公式参数 spliceArg2〔字段 spliceArg2〕 ｜ 指向 主程序 L4547 */
    },
    "tick": {
      "S_evCd_": 0, /* 核心机制·tick()：状态/资源门槛：evCd〔字段 S_evCd_〕 ｜ 指向 主程序 L4555 */
      "min": 24, /* 核心机制·tick()：下限 ｜ 指向 主程序 L4556 */
      "max": 42, /* 核心机制·tick()：上限 ｜ 指向 主程序 L4556 */
      "operand": 0.6, /* 核心机制·tick()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4557 */
      "EV_it_evId_choices_length_": 1, /* 核心机制·tick()：公式参数 EV_it_evId_choices_length_〔字段 EV_it_evId_choices_length_〕 ｜ 指向 主程序 L4566 */
      "value": 0, /* 核心机制·tick()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4566 */
      "st_at": 0, /* 核心机制·tick()：公式参数 st_at〔字段 st_at〕 ｜ 指向 主程序 L5588 */
      "maxArg2": 45, /* 核心机制·tick()：上限参数2〔字段 maxArg2〕 ｜ 指向 主程序 L5594 */
      "value_v2": 45, /* 核心机制·tick()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L5594 */
      "operand_v2": 1, /* 核心机制·tick()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L5825 */
      "gr_rank_": 0.08, /* 核心机制·tick()：公式参数 gr_rank_〔字段 gr_rank_〕 ｜ 指向 主程序 L5825 */
      "operand_v3": 1, /* 核心机制·tick()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L5825 */
      "gr_dims_": 0.02, /* 核心机制·tick()：公式参数 gr_dims_〔字段 gr_dims_〕 ｜ 指向 主程序 L5825 */
      "clampArg2": 0, /* 核心机制·tick()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L5825 */
      "clampArg3": 1, /* 核心机制·tick()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L5825 */
      "clampArg2_v2": 0, /* 核心机制·tick()：公式参数 clampArg2_v2〔字段 clampArg2_v2〕 ｜ 指向 主程序 L5828 */
      "clampArg3_v2": 1, /* 核心机制·tick()：公式参数 clampArg3_v2〔字段 clampArg3_v2〕 ｜ 指向 主程序 L5828 */
      "clampArg2_v3": 0, /* 核心机制·tick()：公式参数 clampArg2_v3〔字段 clampArg2_v3〕 ｜ 指向 主程序 L5830 */
      "clampArg3_v3": 1, /* 核心机制·tick()：公式参数 clampArg3_v3〔字段 clampArg3_v3〕 ｜ 指向 主程序 L5830 */
      "clampArg2_v4": 0, /* 核心机制·tick()：公式参数 clampArg2_v4〔字段 clampArg2_v4〕 ｜ 指向 主程序 L5832 */
      "clampArg3_v4": 1, /* 核心机制·tick()：公式参数 clampArg3_v4〔字段 clampArg3_v4〕 ｜ 指向 主程序 L5832 */
      "clampArg2_v5": 0, /* 核心机制·tick()：公式参数 clampArg2_v5〔字段 clampArg2_v5〕 ｜ 指向 主程序 L5834 */
      "value_v3": 1, /* 核心机制·tick()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L5836 */
      "value_v4": 0, /* 核心机制·tick()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L5836 */
      "st_p_": 1, /* 核心机制·tick()：公式参数 st_p_〔字段 st_p_〕 ｜ 指向 主程序 L5838 */
      "S_saveCd_": 0, /* 核心机制·tick()：状态/资源门槛：saveCd〔字段 S_saveCd_〕 ｜ 指向 主程序 L6583 */
      "S_saveCd": 20, /* 核心机制·tick()：公式参数 S_saveCd〔字段 S_saveCd〕 ｜ 指向 主程序 L6583 */
      "operand_v4": 0, /* 核心机制·tick()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L6589 */
      "S_absorbCd_": 0, /* 核心机制·tick()：状态/资源门槛：absorbCd〔字段 S_absorbCd_〕 ｜ 指向 主程序 L6605 */
      "S_saveCd__v2": 0, /* 核心机制·tick()：公式参数 S_saveCd__v2〔字段 S_saveCd__v2〕 ｜ 指向 主程序 L6607 */
      "S_saveCd_v2": 20, /* 核心机制·tick()：公式参数 S_saveCd_v2〔字段 S_saveCd_v2〕 ｜ 指向 主程序 L6607 */
      "value_v5": 30, /* 核心机制·tick()：公式数值项（第5个）〔字段 value_v5〕 ｜ 指向 主程序 L9805 */
      "value_v6": 60, /* 核心机制·tick()：公式数值项（第6个）〔字段 value_v6〕 ｜ 指向 主程序 L9805 */
      "value_v7": 90, /* 核心机制·tick()：公式数值项（第7个）〔字段 value_v7〕 ｜ 指向 主程序 L9805 */
      "value_v8": 120, /* 核心机制·tick()：公式数值项（第8个）〔字段 value_v8〕 ｜ 指向 主程序 L9805 */
      "operand_v5": 1, /* 核心机制·tick()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L9813 */
      "operand_v6": 0, /* 核心机制·tick()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L9817 */
      "st_infiltration": 4, /* 核心机制·tick()：公式参数 st_infiltration〔字段 st_infiltration〕 ｜ 指向 主程序 L9819 */
      "ACT2_unitCap_": 2, /* 核心机制·tick()：公式参数 ACT2_unitCap_〔字段 ACT2_unitCap_〕 ｜ 指向 主程序 L9823 */
      "operand_v7": 0, /* 核心机制·tick()：公式系数（第7个）〔字段 operand_v7〕 ｜ 指向 主程序 L9825 */
      "operand_v8": 2, /* 核心机制·tick()：公式系数（第8个）〔字段 operand_v8〕 ｜ 指向 主程序 L9826 */
      "st_tick_": 10, /* 核心机制·tick()：公式参数 st_tick_〔字段 st_tick_〕 ｜ 指向 主程序 L9833 */
      "operand_v9": 0, /* 核心机制·tick()：公式系数（第9个）〔字段 operand_v9〕 ｜ 指向 主程序 L9833 */
      "operand_v10": 1, /* 核心机制·tick()：公式系数（第10个）〔字段 operand_v10〕 ｜ 指向 主程序 L9834 */
      "operand_v11": 0, /* 核心机制·tick()：公式系数（第11个）〔字段 operand_v11〕 ｜ 指向 主程序 L9842 */
    },
    "roll": {
      "def_weight_": 0, /* 核心机制·roll()：公式参数 def_weight_〔字段 def_weight_〕 ｜ 指向 主程序 L4575 */
      "powArg1": 0.4, /* 核心机制·roll()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L4580 */
      "operand": 0.01, /* 核心机制·roll()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4581 */
      "operand_v2": 0, /* 核心机制·roll()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L4587 */
    },
    "gainInsightFromKill": {
      "operand": 1, /* 核心机制·gainInsightFromKill()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4682 */
      "value": 3, /* 核心机制·gainInsightFromKill()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4684 */
      "value_v2": 2, /* 核心机制·gainInsightFromKill()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L4684 */
      "value_v3": 1, /* 核心机制·gainInsightFromKill()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L4684 */
      "value_v4": 0.5, /* 核心机制·gainInsightFromKill()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L4685 */
      "value_v5": 1, /* 核心机制·gainInsightFromKill()：公式数值项（第5个）〔字段 value_v5〕 ｜ 指向 主程序 L4685 */
      "operand_v2": 2, /* 核心机制·gainInsightFromKill()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L4688 */
      "operand_v3": 0.3, /* 核心机制·gainInsightFromKill()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L4688 */
      "gainInsightArg2": 1, /* 核心机制·gainInsightFromKill()：公式参数 gainInsightArg2〔字段 gainInsightArg2〕 ｜ 指向 主程序 L4688 */
    },
    "forEach": {
      "clampArg2": 0.05, /* 核心机制·forEach()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L5165 */
      "clampArg3": 0.95, /* 核心机制·forEach()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L5165 */
      "value": -1, /* 核心机制·forEach()：公式数值项〔字段 value〕 ｜ 指向 主程序 L5165 */
      "t_ids_length_": 3, /* 核心机制·forEach()：目标属性：ids_length_〔字段 t_ids_length_〕 ｜ 指向 主程序 L6359 */
      "operand": 0, /* 核心机制·forEach()：公式系数〔字段 operand〕 ｜ 指向 主程序 L9312 */
      "ridgePath_length_": 1, /* 核心机制·forEach()：公式参数 ridgePath_length_〔字段 ridgePath_length_〕 ｜ 指向 主程序 L9312 */
      "operand_v2": 0.2, /* 核心机制·forEach()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L9315 */
      "operand_v3": 0.7, /* 核心机制·forEach()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L9349 */
      "operand_v4": 1, /* 核心机制·forEach()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L9414 */
      "operand_v5": 1, /* 核心机制·forEach()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L9579 */
      "u_cool_": 0, /* 核心机制·forEach()：公式参数 u_cool_〔字段 u_cool_〕 ｜ 指向 主程序 L9731 */
      "u_hp_": 18, /* 核心机制·forEach()：公式参数 u_hp_〔字段 u_hp_〕 ｜ 指向 主程序 L9773 */
      "u_atk": 2, /* 核心机制·forEach()：公式参数 u_atk〔字段 u_atk〕 ｜ 指向 主程序 L9774 */
      "operand_v6": 1, /* 核心机制·forEach()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L9784 */
      "operand_v7": 2, /* 核心机制·forEach()：公式系数（第7个）〔字段 operand_v7〕 ｜ 指向 主程序 L9947 */
      "operand_v8": 2, /* 核心机制·forEach()：公式系数（第8个）〔字段 operand_v8〕 ｜ 指向 主程序 L9952 */
    },
    "start": {
      "step": 0, /* 核心机制·start()：公式参数 step〔字段 step〕 ｜ 指向 主程序 L5601 */
      "i": 0, /* 核心机制·start()：序号 ｜ 指向 主程序 L5809 */
      "p": 0, /* 核心机制·start()：公式参数 p〔字段 p〕 ｜ 指向 主程序 L5809 */
    },
    "advance": {
      "st_p_": 1, /* 核心机制·advance()：公式参数 st_p_〔字段 st_p_〕 ｜ 指向 主程序 L5854 */
      "value": 100, /* 核心机制·advance()：公式数值项〔字段 value〕 ｜ 指向 主程序 L5862 */
      "st_p": 0, /* 核心机制·advance()：公式参数 st_p〔字段 st_p〕 ｜ 指向 主程序 L5867 */
      "st_base": 0, /* 核心机制·advance()：公式参数 st_base〔字段 st_base〕 ｜ 指向 主程序 L5871 */
    },
    "tickCrisis": {
      "S_layer_": 1, /* 核心机制·tickCrisis()：状态/资源门槛：layer〔字段 S_layer_〕 ｜ 指向 主程序 L6113 */
      "S_layer__v2": 4, /* 核心机制·tickCrisis()：公式参数 S_layer__v2〔字段 S_layer__v2〕 ｜ 指向 主程序 L6113 */
      "S_mirrorCd_": 0, /* 核心机制·tickCrisis()：状态/资源门槛：mirrorCd〔字段 S_mirrorCd_〕 ｜ 指向 主程序 L6115 */
      "min": 90, /* 核心机制·tickCrisis()：下限 ｜ 指向 主程序 L6116 */
      "max": 150, /* 核心机制·tickCrisis()：上限 ｜ 指向 主程序 L6116 */
      "operand": 0.5, /* 核心机制·tickCrisis()：公式系数〔字段 operand〕 ｜ 指向 主程序 L6117 */
      "value": 0.2, /* 核心机制·tickCrisis()：公式数值项〔字段 value〕 ｜ 指向 主程序 L6117 */
      "value_v2": 0, /* 核心机制·tickCrisis()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L6117 */
      "S_flags_ruleShield_": 0, /* 核心机制·tickCrisis()：状态/资源门槛：flags_ruleShield〔字段 S_flags_ruleShield_〕 ｜ 指向 主程序 L6119 */
    },
    "map": {
      "nArg2": 1, /* 核心机制·map()：公式参数 nArg2〔字段 nArg2〕 ｜ 指向 主程序 L6437 */
      "nArg2_v2": 1, /* 核心机制·map()：公式参数 nArg2_v2〔字段 nArg2_v2〕 ｜ 指向 主程序 L6438 */
      "nArg2_v3": 0, /* 核心机制·map()：公式参数 nArg2_v3〔字段 nArg2_v3〕 ｜ 指向 主程序 L6439 */
      "clampArg2": 0, /* 核心机制·map()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L6439 */
      "value": 1, /* 核心机制·map()：公式数值项〔字段 value〕 ｜ 指向 主程序 L7194 */
      "value_v2": 0, /* 核心机制·map()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L7194 */
      "value_v3": 1, /* 核心机制·map()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L7194 */
      "value_v4": 0, /* 核心机制·map()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L7194 */
      "operand": 0, /* 核心机制·map()：公式系数〔字段 operand〕 ｜ 指向 主程序 L8034 */
      "value_v5": 0, /* 核心机制·map()：公式数值项（第5个）〔字段 value_v5〕 ｜ 指向 主程序 L8034 */
      "sk_r_": 9, /* 核心机制·map()：公式参数 sk_r_〔字段 sk_r_〕 ｜ 指向 主程序 L8287 */
      "g_loyal_": 90, /* 核心机制·map()：公式参数 g_loyal_〔字段 g_loyal_〕 ｜ 指向 主程序 L8287 */
      "sk_r__v2": 9, /* 核心机制·map()：公式参数 sk_r__v2〔字段 sk_r__v2〕 ｜ 指向 主程序 L8288 */
    },
    "apply": {
      "operand": 3600000, /* 核心机制·apply()：公式系数〔字段 operand〕 ｜ 指向 主程序 L6532 */
      "operand_v2": 2, /* 核心机制·apply()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L6533 */
      "value": 1, /* 核心机制·apply()：公式数值项〔字段 value〕 ｜ 指向 主程序 L6533 */
      "operand_v3": 8, /* 核心机制·apply()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L6533 */
      "value_v2": 0.6, /* 核心机制·apply()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L6533 */
      "value_v3": 0.4, /* 核心机制·apply()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L6533 */
      "minArg2": 24, /* 核心机制·apply()：下限参数2〔字段 minArg2〕 ｜ 指向 主程序 L6534 */
      "operand_v4": 3600, /* 核心机制·apply()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L6534 */
    },
    "f": {
      "operand": 1000, /* 核心机制·f()：公式系数〔字段 operand〕 ｜ 指向 主程序 L6716 */
      "operand_v2": 0.25, /* 核心机制·f()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L6717 */
      "dt": 0.25, /* 核心机制·f()：公式参数 dt〔字段 dt〕 ｜ 指向 主程序 L6717 */
      "this_acc_": 0.1, /* 核心机制·f()：公式参数 this_acc_〔字段 this_acc_〕 ｜ 指向 主程序 L6719 */
      "operand_v3": 30, /* 核心机制·f()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L6719 */
      "tickArg1": 0.1, /* 核心机制·f()：公式参数 tickArg1〔字段 tickArg1〕 ｜ 指向 主程序 L6720 */
      "this_acc": 0.1, /* 核心机制·f()：公式参数 this_acc〔字段 this_acc〕 ｜ 指向 主程序 L6721 */
      "operand_v4": 1000, /* 核心机制·f()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L6723 */
      "operand_v5": 2500, /* 核心机制·f()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L6725 */
      "operand_v6": 6000, /* 核心机制·f()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L6725 */
    },
    "finalFoePower": {
      "operand": 250000, /* 核心机制·finalFoePower()：公式系数〔字段 operand〕 ｜ 指向 主程序 L6780 */
      "powArg2": 0.3, /* 核心机制·finalFoePower()：幂运算参数2〔字段 powArg2〕 ｜ 指向 主程序 L6780 */
      "operand_v2": 30, /* 核心机制·finalFoePower()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L6780 */
    },
    "addEventListener": {
      "operand": 0, /* 核心机制·addEventListener()：公式系数〔字段 operand〕 ｜ 指向 主程序 L6854 */
      "clampArg2": 0, /* 核心机制·addEventListener()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L6859 */
      "clampArg2_v2": 0, /* 核心机制·addEventListener()：公式参数 clampArg2_v2〔字段 clampArg2_v2〕 ｜ 指向 主程序 L6860 */
      "operand_v2": 1, /* 核心机制·addEventListener()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L6863 */
      "clampArg2_v3": 0, /* 核心机制·addEventListener()：公式参数 clampArg2_v3〔字段 clampArg2_v3〕 ｜ 指向 主程序 L6869 */
      "bought": 0, /* 核心机制·addEventListener()：公式参数 bought〔字段 bought〕 ｜ 指向 主程序 L6870 */
      "operand_v3": 10, /* 核心机制·addEventListener()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L6875 */
      "operand_v4": 0, /* 核心机制·addEventListener()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L6875 */
      "buyLegionArg1": 1, /* 核心机制·addEventListener()：公式参数 buyLegionArg1〔字段 buyLegionArg1〕 ｜ 指向 主程序 L6881 */
      "buyLegionArg1_v2": 10, /* 核心机制·addEventListener()：公式参数 buyLegionArg1_v2〔字段 buyLegionArg1_v2〕 ｜ 指向 主程序 L6882 */
      "operand_v5": 0, /* 核心机制·addEventListener()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L6884 */
      "value": 1.8, /* 核心机制·addEventListener()：公式数值项〔字段 value〕 ｜ 指向 主程序 L6893 */
      "value_v2": 360, /* 核心机制·addEventListener()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L6902 */
      "value_v3": 460, /* 核心机制·addEventListener()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L6902 */
      "value_v4": 560, /* 核心机制·addEventListener()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L6902 */
      "value_v5": 360, /* 核心机制·addEventListener()：公式数值项（第5个）〔字段 value_v5〕 ｜ 指向 主程序 L6902 */
      "operand_v6": 0, /* 核心机制·addEventListener()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L6905 */
      "minArg2": 3, /* 核心机制·addEventListener()：下限参数2〔字段 minArg2〕 ｜ 指向 主程序 L6914 */
      "showGateChoiceArg1": 0, /* 核心机制·addEventListener()：公式参数 showGateChoiceArg1〔字段 showGateChoiceArg1〕 ｜ 指向 主程序 L6925 */
      "S_res_0_": 500, /* 核心机制·addEventListener()：状态/资源门槛：res_0〔字段 S_res_0_〕 ｜ 指向 主程序 L6934 */
      "S_res_0": 500, /* 核心机制·addEventListener()：公式参数 S_res_0〔字段 S_res_0〕 ｜ 指向 主程序 L6935 */
      "operand_v7": 1, /* 核心机制·addEventListener()：公式系数（第7个）〔字段 operand_v7〕 ｜ 指向 主程序 L6935 */
      "S_res_0__v2": 500, /* 核心机制·addEventListener()：公式参数 S_res_0__v2〔字段 S_res_0__v2〕 ｜ 指向 主程序 L6939 */
      "S_res_0__v3": 3000, /* 核心机制·addEventListener()：公式参数 S_res_0__v3〔字段 S_res_0__v3〕 ｜ 指向 主程序 L6949 */
      "S_res_0_v2": 3000, /* 核心机制·addEventListener()：公式参数 S_res_0_v2〔字段 S_res_0_v2〕 ｜ 指向 主程序 L6950 */
      "S_res_0__v4": 3000, /* 核心机制·addEventListener()：公式参数 S_res_0__v4〔字段 S_res_0__v4〕 ｜ 指向 主程序 L6953 */
      "S_siege_speed_": 2, /* 核心机制·addEventListener()：状态/资源门槛：siege_speed〔字段 S_siege_speed_〕 ｜ 指向 主程序 L6956 */
      "value_v6": 1, /* 核心机制·addEventListener()：公式数值项（第6个）〔字段 value_v6〕 ｜ 指向 主程序 L6956 */
      "value_v7": 2, /* 核心机制·addEventListener()：公式数值项（第7个）〔字段 value_v7〕 ｜ 指向 主程序 L6956 */
      "operand_v8": 1, /* 核心机制·addEventListener()：公式系数（第8个）〔字段 operand_v8〕 ｜ 指向 主程序 L7055 */
      "laterArg2": 420, /* 核心机制·addEventListener()：公式参数 laterArg2〔字段 laterArg2〕 ｜ 指向 主程序 L7056 */
      "S_ui_buyLayer": 0, /* 核心机制·addEventListener()：公式参数 S_ui_buyLayer〔字段 S_ui_buyLayer〕 ｜ 指向 主程序 L7112 */
      "S_freeTargets_0_length_": 4, /* 核心机制·addEventListener()：状态/资源门槛：freeTargets_0_length〔字段 S_freeTargets_0_length_〕 ｜ 指向 主程序 L7119 */
      "genTargetArg1": 0, /* 核心机制·addEventListener()：公式参数 genTargetArg1〔字段 genTargetArg1〕 ｜ 指向 主程序 L7119 */
      "operand_v9": 1000, /* 核心机制·addEventListener()：公式系数（第9个）〔字段 operand_v9〕 ｜ 指向 主程序 L7139 */
      "hiddenAt": 0, /* 核心机制·addEventListener()：公式参数 hiddenAt〔字段 hiddenAt〕 ｜ 指向 主程序 L7139 */
      "operand_v10": 10, /* 核心机制·addEventListener()：公式系数（第10个）〔字段 operand_v10〕 ｜ 指向 主程序 L7140 */
      "o_gain_": 0, /* 核心机制·addEventListener()：公式参数 o_gain_〔字段 o_gain_〕 ｜ 指向 主程序 L7142 */
      "o_expDone_": 0, /* 核心机制·addEventListener()：公式参数 o_expDone_〔字段 o_expDone_〕 ｜ 指向 主程序 L7142 */
      "o_built_": 0, /* 核心机制·addEventListener()：公式参数 o_built_〔字段 o_built_〕 ｜ 指向 主程序 L7142 */
      "operand_v11": 90, /* 核心机制·addEventListener()：公式系数（第11个）〔字段 operand_v11〕 ｜ 指向 主程序 L7172 */
      "value_v8": 0, /* 核心机制·addEventListener()：公式数值项（第8个）〔字段 value_v8〕 ｜ 指向 主程序 L7175 */
      "operand_v12": 4, /* 核心机制·addEventListener()：公式系数（第12个）〔字段 operand_v12〕 ｜ 指向 主程序 L7177 */
      "operand_v13": 2, /* 核心机制·addEventListener()：公式系数（第13个）〔字段 operand_v13〕 ｜ 指向 主程序 L7177 */
      "startHomeGlideArg1": 1, /* 核心机制·addEventListener()：长按: 元素流上滑, 球体不动 ｜ 指向 主程序 L7180 */
      "operand_v14": 0.5, /* 核心机制·addEventListener()：公式系数（第14个）〔字段 operand_v14〕 ｜ 指向 主程序 L9178 */
      "operand_v15": 2, /* 核心机制·addEventListener()：公式系数（第15个）〔字段 operand_v15〕 ｜ 指向 主程序 L9178 */
      "operand_v16": 0.5, /* 核心机制·addEventListener()：公式系数（第16个）〔字段 operand_v16〕 ｜ 指向 主程序 L9179 */
      "operand_v17": 2, /* 核心机制·addEventListener()：公式系数（第17个）〔字段 operand_v17〕 ｜ 指向 主程序 L9179 */
    },
    "homeSigNow": {
      "value": 1, /* 核心机制·homeSigNow()：公式数值项〔字段 value〕 ｜ 指向 主程序 L7198 */
      "value_v2": 0, /* 核心机制·homeSigNow()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L7198 */
      "value_v3": 1, /* 核心机制·homeSigNow()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L7198 */
      "value_v4": 0, /* 核心机制·homeSigNow()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L7198 */
      "clampArg2": 0, /* 核心机制·homeSigNow()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L7199 */
      "value_v5": 1, /* 核心机制·homeSigNow()：公式数值项（第5个）〔字段 value_v5〕 ｜ 指向 主程序 L7200 */
      "value_v6": 0, /* 核心机制·homeSigNow()：公式数值项（第6个）〔字段 value_v6〕 ｜ 指向 主程序 L7200 */
      "value_v7": 1, /* 核心机制·homeSigNow()：公式数值项（第7个）〔字段 value_v7〕 ｜ 指向 主程序 L7200 */
      "value_v8": 0, /* 核心机制·homeSigNow()：公式数值项（第8个）〔字段 value_v8〕 ｜ 指向 主程序 L7200 */
    },
    "navSigNow": {
      "ready": 0, /* 核心机制·navSigNow()：公式参数 ready〔字段 ready〕 ｜ 指向 主程序 L7219 */
      "hunts": 0, /* 核心机制·navSigNow()：公式参数 hunts〔字段 hunts〕 ｜ 指向 主程序 L7221 */
    },
    "applyLogW": {
      "maxArg1": 280, /* 核心机制·applyLogW()：上限参数1〔字段 maxArg1〕 ｜ 指向 主程序 L7272 */
      "minArg1": 640, /* 核心机制·applyLogW()：下限参数1〔字段 minArg1〕 ｜ 指向 主程序 L7272 */
      "value": 1400, /* 核心机制·applyLogW()：公式数值项〔字段 value〕 ｜ 指向 主程序 L7272 */
      "operand": 560, /* 核心机制·applyLogW()：公式系数〔字段 operand〕 ｜ 指向 主程序 L7272 */
      "value_v2": 360, /* 核心机制·applyLogW()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L7273 */
      "clampArg2": 240, /* 核心机制·applyLogW()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L7273 */
    },
    "initLogDrag": {
      "startX": 0, /* 核心机制·initLogDrag()：公式参数 startX〔字段 startX〕 ｜ 指向 主程序 L7281 */
      "startW": 0, /* 核心机制·initLogDrag()：公式参数 startW〔字段 startW〕 ｜ 指向 主程序 L7281 */
    },
    "step": {
      "minArg1": 48, /* 核心机制·step()：下限参数1〔字段 minArg1〕 ｜ 指向 主程序 L7334 */
      "operand": 1000, /* 核心机制·step()：公式系数〔字段 operand〕 ｜ 指向 主程序 L7336 */
      "operand_v2": 0.5, /* 核心机制·step()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L7337 */
    },
    "fast": {
      "operand": 0, /* 核心机制·fast()：公式系数〔字段 operand〕 ｜ 指向 主程序 L7400 */
      "value": 1, /* 核心机制·fast()：公式数值项〔字段 value〕 ｜ 指向 主程序 L7400 */
      "value_v2": 0, /* 核心机制·fast()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L7400 */
      "S_daohen_": 0, /* 核心机制·fast()：状态/资源门槛：daohen〔字段 S_daohen_〕 ｜ 指向 主程序 L7400 */
      "value_v3": 1, /* 核心机制·fast()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L7400 */
      "value_v4": 0, /* 核心机制·fast()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L7400 */
    },
    "renderNav": {
      "value": 0, /* 核心机制·renderNav()：公式数值项〔字段 value〕 ｜ 指向 主程序 L7425 */
      "value_v2": 0, /* 核心机制·renderNav()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L7426 */
      "value_v3": 0, /* 核心机制·renderNav()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L7427 */
    },
    "render": {
      "value": 0, /* 核心机制·render()：公式数值项〔字段 value〕 ｜ 指向 主程序 L7456 */
    },
    "renderHome": {
      "value": 0, /* 核心机制·renderHome()：公式数值项〔字段 value〕 ｜ 指向 主程序 L7512 */
      "operand": 1, /* 核心机制·renderHome()：公式系数〔字段 operand〕 ｜ 指向 主程序 L7518 */
    },
    "renderHomeV2": {
      "operand": 1, /* 核心机制·renderHomeV2()：公式系数〔字段 operand〕 ｜ 指向 主程序 L7545 */
    },
    "updateHomeDeck": {
      "operand": 8, /* 核心机制·updateHomeDeck()：公式系数〔字段 operand〕 ｜ 指向 主程序 L7603 */
      "st_scrollTop_": 4, /* 核心机制·updateHomeDeck()：公式参数 st_scrollTop_〔字段 st_scrollTop_〕 ｜ 指向 主程序 L7609 */
    },
    "homeGoalsHtml": {
      "reduceArg2": 0, /* 核心机制·homeGoalsHtml()：减免参数2〔字段 reduceArg2〕 ｜ 指向 主程序 L7654 */
      "reduceArg2_v2": 0, /* 核心机制·homeGoalsHtml()：公式参数 reduceArg2_v2〔字段 reduceArg2_v2〕 ｜ 指向 主程序 L7656 */
      "operand": 10, /* 核心机制·homeGoalsHtml()：公式系数〔字段 operand〕 ｜ 指向 主程序 L7657 */
      "cur": -1, /* 核心机制·homeGoalsHtml()：公式参数 cur〔字段 cur〕 ｜ 指向 主程序 L7664 */
    },
    "homeLiveHtml": {
      "minArg1": 100, /* 核心机制·homeLiveHtml()：下限参数1〔字段 minArg1〕 ｜ 指向 主程序 L7681 */
      "operand": 100, /* 核心机制·homeLiveHtml()：公式系数〔字段 operand〕 ｜ 指向 主程序 L7681 */
      "b_endAt_": 30, /* 核心机制·homeLiveHtml()：公式参数 b_endAt_〔字段 b_endAt_〕 ｜ 指向 主程序 L7690 */
      "minArg1_v2": 100, /* 核心机制·homeLiveHtml()：公式参数 minArg1_v2〔字段 minArg1_v2〕 ｜ 指向 主程序 L7691 */
      "operand_v2": 100, /* 核心机制·homeLiveHtml()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L7691 */
      "operand_v3": 100, /* 核心机制·homeLiveHtml()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L7691 */
    },
    "renderExplore": {
      "reduceArg2": 0, /* 核心机制·renderExplore()：减免参数2〔字段 reduceArg2〕 ｜ 指向 主程序 L7714 */
    },
    "tickExploreLive": {
      "minArg1": 100, /* 核心机制·tickExploreLive()：下限参数1〔字段 minArg1〕 ｜ 指向 主程序 L7776 */
      "operand": 100, /* 核心机制·tickExploreLive()：公式系数〔字段 operand〕 ｜ 指向 主程序 L7776 */
      "ex_pool_": 0, /* 核心机制·tickExploreLive()：公式参数 ex_pool_〔字段 ex_pool_〕 ｜ 指向 主程序 L7786 */
    },
    "bindHome": {
      "clampArg2": 0, /* 核心机制·bindHome()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L7855 */
    },
    "renderSupply": {
      "operand": 1, /* 核心机制·renderSupply()：公式系数〔字段 operand〕 ｜ 指向 主程序 L7909 */
      "operand_v2": 1, /* 核心机制·renderSupply()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L7909 */
    },
    "renderBigNum": {
      "operand": 100, /* 核心机制·renderBigNum()：公式系数〔字段 operand〕 ｜ 指向 主程序 L7930 */
      "clampArg2": 0, /* 核心机制·renderBigNum()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L7930 */
      "clampArg3": 100, /* 核心机制·renderBigNum()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L7930 */
      "operand_v2": 100, /* 核心机制·renderBigNum()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L7932 */
      "clampArg2_v2": 0, /* 核心机制·renderBigNum()：公式参数 clampArg2_v2〔字段 clampArg2_v2〕 ｜ 指向 主程序 L7932 */
      "clampArg3_v2": 100, /* 核心机制·renderBigNum()：公式参数 clampArg3_v2〔字段 clampArg3_v2〕 ｜ 指向 主程序 L7932 */
    },
    "renderMarket": {
      "clampArg2": 0, /* 核心机制·renderMarket()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L7957 */
      "bCostArg3": 10, /* 核心机制·renderMarket()：公式参数 bCostArg3〔字段 bCostArg3〕 ｜ 指向 主程序 L7966 */
    },
    "renderPlanes": {
      "host_prog_": 120, /* 核心机制·renderPlanes()：公式参数 host_prog_〔字段 host_prog_〕 ｜ 指向 主程序 L7994 */
      "operand": 100, /* 核心机制·renderPlanes()：公式系数〔字段 operand〕 ｜ 指向 主程序 L7994 */
      "clampArg2": 0, /* 核心机制·renderPlanes()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L7994 */
      "clampArg3": 100, /* 核心机制·renderPlanes()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L7994 */
      "value": 0, /* 核心机制·renderPlanes()：公式数值项〔字段 value〕 ｜ 指向 主程序 L7994 */
      "value_v2": 1, /* 核心机制·renderPlanes()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L7998 */
      "value_v3": 0, /* 核心机制·renderPlanes()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L7998 */
      "clampArg2_v2": 0, /* 核心机制·renderPlanes()：公式参数 clampArg2_v2〔字段 clampArg2_v2〕 ｜ 指向 主程序 L7998 */
      "clampArg3_v2": 1, /* 核心机制·renderPlanes()：公式参数 clampArg3_v2〔字段 clampArg3_v2〕 ｜ 指向 主程序 L7998 */
      "operand_v2": 100, /* 核心机制·renderPlanes()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L7998 */
      "value_v4": 0, /* 核心机制·renderPlanes()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L7998 */
      "operand_v3": 100, /* 核心机制·renderPlanes()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L7999 */
      "clampArg2_v3": 0, /* 核心机制·renderPlanes()：公式参数 clampArg2_v3〔字段 clampArg2_v3〕 ｜ 指向 主程序 L7999 */
      "clampArg3_v3": 100, /* 核心机制·renderPlanes()：公式参数 clampArg3_v3〔字段 clampArg3_v3〕 ｜ 指向 主程序 L7999 */
      "operand_v4": 0.5, /* 核心机制·renderPlanes()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L8000 */
      "value_v5": 1.8, /* 核心机制·renderPlanes()：公式数值项（第5个）〔字段 value_v5〕 ｜ 指向 主程序 L8002 */
      "value_v6": 1.8, /* 核心机制·renderPlanes()：公式数值项（第6个）〔字段 value_v6〕 ｜ 指向 主程序 L8002 */
    },
    "planeHeadText": {
      "S_legion_count_": 0, /* 核心机制·planeHeadText()：状态/资源门槛：legion_count〔字段 S_legion_count_〕 ｜ 指向 主程序 L8027 */
    },
    "patchPlanes": {
      "operand": 0, /* 核心机制·patchPlanes()：公式系数〔字段 operand〕 ｜ 指向 主程序 L8043 */
      "host_prog_": 120, /* 核心机制·patchPlanes()：公式参数 host_prog_〔字段 host_prog_〕 ｜ 指向 主程序 L8056 */
      "operand_v2": 100, /* 核心机制·patchPlanes()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L8056 */
      "clampArg2": 0, /* 核心机制·patchPlanes()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L8056 */
      "clampArg3": 100, /* 核心机制·patchPlanes()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L8056 */
      "value": 1, /* 核心机制·patchPlanes()：公式数值项〔字段 value〕 ｜ 指向 主程序 L8057 */
      "value_v2": 0, /* 核心机制·patchPlanes()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L8057 */
      "clampArg2_v2": 0, /* 核心机制·patchPlanes()：公式参数 clampArg2_v2〔字段 clampArg2_v2〕 ｜ 指向 主程序 L8057 */
      "clampArg3_v2": 1, /* 核心机制·patchPlanes()：公式参数 clampArg3_v2〔字段 clampArg3_v2〕 ｜ 指向 主程序 L8057 */
      "operand_v3": 100, /* 核心机制·patchPlanes()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L8057 */
      "operand_v4": 100, /* 核心机制·patchPlanes()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L8058 */
      "clampArg2_v3": 0, /* 核心机制·patchPlanes()：公式参数 clampArg2_v3〔字段 clampArg2_v3〕 ｜ 指向 主程序 L8058 */
      "clampArg3_v3": 100, /* 核心机制·patchPlanes()：公式参数 clampArg3_v3〔字段 clampArg3_v3〕 ｜ 指向 主程序 L8058 */
      "S_absorbCd_": 0, /* 核心机制·patchPlanes()：状态/资源门槛：absorbCd〔字段 S_absorbCd_〕 ｜ 指向 主程序 L8079 */
      "S_absorbCd__v2": 0, /* 核心机制·patchPlanes()：公式参数 S_absorbCd__v2〔字段 S_absorbCd__v2〕 ｜ 指向 主程序 L8083 */
    },
    "find": {
      "operand": 0, /* 核心机制·find()：公式系数〔字段 operand〕 ｜ 指向 主程序 L8160 */
    },
    "renderPool": {
      "operand": 0, /* 核心机制·renderPool()：公式系数〔字段 operand〕 ｜ 指向 主程序 L8243 */
      "value": 0, /* 核心机制·renderPool()：公式数值项〔字段 value〕 ｜ 指向 主程序 L8243 */
      "operand_v2": 600, /* 核心机制·renderPool()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L8243 */
      "S_layer_": 1, /* 核心机制·renderPool()：状态/资源门槛：layer〔字段 S_layer_〕 ｜ 指向 主程序 L8243 */
      "S_pool_refresh_": 1, /* 核心机制·renderPool()：状态/资源门槛：pool_refresh〔字段 S_pool_refresh_〕 ｜ 指向 主程序 L8243 */
      "operand_v3": 0, /* 核心机制·renderPool()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L8245 */
    },
    "genDetail": {
      "step": 0, /* 核心机制·genDetail()：公式参数 step〔字段 step〕 ｜ 指向 主程序 L8290 */
      "qs_step_": 1, /* 核心机制·genDetail()：公式参数 qs_step_〔字段 qs_step_〕 ｜ 指向 主程序 L8292 */
    },
    "renderFac": {
      "st_att_": 100, /* 核心机制·renderFac()：公式参数 st_att_〔字段 st_att_〕 ｜ 指向 主程序 L8531 */
      "operand": 2, /* 核心机制·renderFac()：公式系数〔字段 operand〕 ｜ 指向 主程序 L8531 */
      "clampArg2": 0, /* 核心机制·renderFac()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L8531 */
      "clampArg3": 100, /* 核心机制·renderFac()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L8531 */
      "st_att__v2": 30, /* 核心机制·renderFac()：公式参数 st_att__v2〔字段 st_att__v2〕 ｜ 指向 主程序 L8532 */
      "st_att__v3": -30, /* 核心机制·renderFac()：公式参数 st_att__v3〔字段 st_att__v3〕 ｜ 指向 主程序 L8532 */
    },
    "renderEvents": {
      "reduceArg2": 0, /* 核心机制·renderEvents()：减免参数2〔字段 reduceArg2〕 ｜ 指向 主程序 L8655 */
      "readyN": 0, /* 核心机制·renderEvents()：公式参数 readyN〔字段 readyN〕 ｜ 指向 主程序 L8662 */
      "clampArg2": 0, /* 核心机制·renderEvents()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L8669 */
      "clampArg3": 1, /* 核心机制·renderEvents()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L8669 */
      "operand": 100, /* 核心机制·renderEvents()：公式系数〔字段 operand〕 ｜ 指向 主程序 L8669 */
    },
    "renderLog": {
      "value": 0, /* 核心机制·renderLog()：公式数值项〔字段 value〕 ｜ 指向 主程序 L8748 */
    },
    "catN": {
      "reduceArg2": 0, /* 核心机制·catN()：减免参数2〔字段 reduceArg2〕 ｜ 指向 主程序 L8764 */
    },
    "showCrisisFail": {
      "operand": 2, /* 核心机制·showCrisisFail()：公式系数〔字段 operand〕 ｜ 指向 主程序 L8898 */
    },
    "showActEnd": {
      "reduceArg2": 0, /* 核心机制·showActEnd()：减免参数2〔字段 reduceArg2〕 ｜ 指向 主程序 L8913 */
    },
    "startNewRun": {
      "S_t": 0, /* 核心机制·startNewRun()：公式参数 S_t〔字段 S_t〕 ｜ 指向 主程序 L9052 */
      "S_saveCd": 20, /* 核心机制·startNewRun()：公式参数 S_saveCd〔字段 S_saveCd〕 ｜ 指向 主程序 L9052 */
      "S_layer": 0, /* 核心机制·startNewRun()：公式参数 S_layer〔字段 S_layer〕 ｜ 指向 主程序 L9053 */
      "day": 1, /* 核心机制·startNewRun()：公式参数 day〔字段 day〕 ｜ 指向 主程序 L9054 */
      "sc": 0, /* 核心机制·startNewRun()：公式参数 sc〔字段 sc〕 ｜ 指向 主程序 L9054 */
      "acc": 0, /* 核心机制·startNewRun()：公式参数 acc〔字段 acc〕 ｜ 指向 主程序 L9054 */
      "pool": 0, /* 核心机制·startNewRun()：公式参数 pool〔字段 pool〕 ｜ 指向 主程序 L9056 */
      "poolBurn": 0, /* 核心机制·startNewRun()：公式参数 poolBurn〔字段 poolBurn〕 ｜ 指向 主程序 L9056 */
      "invest": 0, /* 核心机制·startNewRun()：公式参数 invest〔字段 invest〕 ｜ 指向 主程序 L9056 */
      "burnAcc": 0, /* 核心机制·startNewRun()：公式参数 burnAcc〔字段 burnAcc〕 ｜ 指向 主程序 L9056 */
      "burnShown": 0, /* 核心机制·startNewRun()：公式参数 burnShown〔字段 burnShown〕 ｜ 指向 主程序 L9056 */
      "burnShownAt": 0, /* 核心机制·startNewRun()：公式参数 burnShownAt〔字段 burnShownAt〕 ｜ 指向 主程序 L9056 */
      "accelN": 0, /* 核心机制·startNewRun()：公式参数 accelN〔字段 accelN〕 ｜ 指向 主程序 L9056 */
      "S_mawClicks": 0, /* 核心机制·startNewRun()：公式参数 S_mawClicks〔字段 S_mawClicks〕 ｜ 指向 主程序 L9057 */
      "value": 0, /* 核心机制·startNewRun()：公式数值项〔字段 value〕 ｜ 指向 主程序 L9058 */
      "value_v2": 0, /* 核心机制·startNewRun()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L9058 */
      "value_v3": 0, /* 核心机制·startNewRun()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L9058 */
      "value_v4": 0, /* 核心机制·startNewRun()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L9058 */
      "value_v5": 0, /* 核心机制·startNewRun()：公式数值项（第5个）〔字段 value_v5〕 ｜ 指向 主程序 L9058 */
      "value_v6": 0, /* 核心机制·startNewRun()：公式数值项（第6个）〔字段 value_v6〕 ｜ 指向 主程序 L9058 */
      "value_v7": 0, /* 核心机制·startNewRun()：公式数值项（第7个）〔字段 value_v7〕 ｜ 指向 主程序 L9058 */
      "value_v8": 0, /* 核心机制·startNewRun()：公式数值项（第8个）〔字段 value_v8〕 ｜ 指向 主程序 L9058 */
      "value_v9": 0, /* 核心机制·startNewRun()：公式数值项（第9个）〔字段 value_v9〕 ｜ 指向 主程序 L9058 */
      "value_v10": 0, /* 核心机制·startNewRun()：公式数值项（第10个）〔字段 value_v10〕 ｜ 指向 主程序 L9058 */
      "value_v11": 0, /* 核心机制·startNewRun()：公式数值项（第11个）〔字段 value_v11〕 ｜ 指向 主程序 L9058 */
      "value_v12": 0, /* 核心机制·startNewRun()：公式数值项（第12个）〔字段 value_v12〕 ｜ 指向 主程序 L9058 */
      "count": 0, /* 核心机制·startNewRun()：公式参数 count〔字段 count〕 ｜ 指向 主程序 L9060 */
      "tier": 0, /* 核心机制·startNewRun()：境界等级门槛 ｜ 指向 主程序 L9060 */
      "S_daohen": 0, /* 核心机制·startNewRun()：公式参数 S_daohen〔字段 S_daohen〕 ｜ 指向 主程序 L9061 */
      "talents": 0, /* 核心机制·startNewRun()：公式参数 talents〔字段 talents〕 ｜ 指向 主程序 L9063 */
      "slots": 0, /* 核心机制·startNewRun()：公式参数 slots〔字段 slots〕 ｜ 指向 主程序 L9063 */
      "buy": 0, /* 核心机制·startNewRun()：公式参数 buy〔字段 buy〕 ｜ 指向 主程序 L9064 */
      "eat": 0, /* 核心机制·startNewRun()：公式参数 eat〔字段 eat〕 ｜ 指向 主程序 L9064 */
      "admin": 0, /* 核心机制·startNewRun()：公式参数 admin〔字段 admin〕 ｜ 指向 主程序 L9064 */
      "reserve": 30, /* 核心机制·startNewRun()：公式参数 reserve〔字段 reserve〕 ｜ 指向 主程序 L9064 */
      "refresh": 0, /* 核心机制·startNewRun()：公式参数 refresh〔字段 refresh〕 ｜ 指向 主程序 L9065 */
      "S_pasture": 0, /* 核心机制·startNewRun()：公式参数 S_pasture〔字段 S_pasture〕 ｜ 指向 主程序 L9067 */
      "S_absorbCd": 0, /* 核心机制·startNewRun()：公式参数 S_absorbCd〔字段 S_absorbCd〕 ｜ 指向 主程序 L9069 */
      "homeStage": 0, /* 核心机制·startNewRun()：公式参数 homeStage〔字段 homeStage〕 ｜ 指向 主程序 L9070 */
      "eatMult": 1, /* 核心机制·startNewRun()：公式参数 eatMult〔字段 eatMult〕 ｜ 指向 主程序 L9070 */
      "hunts": 0, /* 核心机制·startNewRun()：公式参数 hunts〔字段 hunts〕 ｜ 指向 主程序 L9072 */
      "clicks": 0, /* 核心机制·startNewRun()：公式参数 clicks〔字段 clicks〕 ｜ 指向 主程序 L9072 */
      "intel": 0, /* 核心机制·startNewRun()：公式参数 intel〔字段 intel〕 ｜ 指向 主程序 L9072 */
      "S_logSeq": 0, /* 核心机制·startNewRun()：公式参数 S_logSeq〔字段 S_logSeq〕 ｜ 指向 主程序 L9072 */
      "S_evCd": 25, /* 核心机制·startNewRun()：公式参数 S_evCd〔字段 S_evCd〕 ｜ 指向 主程序 L9073 */
      "S_mirrorCd": 0, /* 核心机制·startNewRun()：公式参数 S_mirrorCd〔字段 S_mirrorCd〕 ｜ 指向 主程序 L9074 */
      "S_wanderCd": 60, /* 核心机制·startNewRun()：公式参数 S_wanderCd〔字段 S_wanderCd〕 ｜ 指向 主程序 L9074 */
    },
    "nextLine": {
      "operand": 1, /* 核心机制·nextLine()：公式系数〔字段 operand〕 ｜ 指向 主程序 L9137 */
    },
    "fn": {
      "sqrtArg1": 3, /* 核心机制·fn()：公式参数 sqrtArg1〔字段 sqrtArg1〕 ｜ 指向 主程序 L9252 */
      "operand": 1664525, /* 核心机制·fn()：公式系数〔字段 operand〕 ｜ 指向 主程序 L9274 */
      "operand_v2": 1013904223, /* 核心机制·fn()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L9274 */
      "operand_v3": 0, /* 核心机制·fn()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L9274 */
      "operand_v4": 4294967296, /* 核心机制·fn()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L9274 */
    },
    "init": {
      "value": 5, /* 核心机制·init()：公式数值项〔字段 value〕 ｜ 指向 主程序 L9500 */
      "operand": 65535, /* 核心机制·init()：公式系数〔字段 operand〕 ｜ 指向 主程序 L9501 */
      "tick": 0, /* 核心机制·init()：公式参数 tick〔字段 tick〕 ｜ 指向 主程序 L9505 */
      "speed": 1, /* 核心机制·init()：公式参数 speed〔字段 speed〕 ｜ 指向 主程序 L9505 */
      "nextUid": 1, /* 核心机制·init()：公式参数 nextUid〔字段 nextUid〕 ｜ 指向 主程序 L9507 */
      "player": 0, /* 核心机制·init()：公式参数 player〔字段 player〕 ｜ 指向 主程序 L9507 */
      "enemy": 0, /* 核心机制·init()：公式参数 enemy〔字段 enemy〕 ｜ 指向 主程序 L9507 */
      "resourceGained": 0, /* 核心机制·init()：公式参数 resourceGained〔字段 resourceGained〕 ｜ 指向 主程序 L9509 */
      "cultN": 0, /* 核心机制·init()：公式参数 cultN〔字段 cultN〕 ｜ 指向 主程序 L9518 */
      "operand_v2": 0, /* 核心机制·init()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L9519 */
      "operand_v3": 3, /* 核心机制·init()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L9519 */
    },
    "pushLog": {
      "st_log_length_": 60, /* 核心机制·pushLog()：公式参数 st_log_length_〔字段 st_log_length_〕 ｜ 指向 主程序 L9572 */
    },
    "moveUnit": {
      "u_cool_": 0, /* 核心机制·moveUnit()：公式参数 u_cool_〔字段 u_cool_〕 ｜ 指向 主程序 L9589 */
      "u_mv_": 1, /* 核心机制·moveUnit()：公式参数 u_mv_〔字段 u_mv_〕 ｜ 指向 主程序 L9605 */
      "value": 1, /* 核心机制·moveUnit()：公式数值项〔字段 value〕 ｜ 指向 主程序 L9614 */
      "operand": 8, /* 核心机制·moveUnit()：公式系数〔字段 operand〕 ｜ 指向 主程序 L9615 */
      "operand_v2": 1, /* 核心机制·moveUnit()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L9617 */
      "value_v2": 1, /* 核心机制·moveUnit()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L9629 */
      "value_v3": 3, /* 核心机制·moveUnit()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L9629 */
      "value_v4": 5, /* 核心机制·moveUnit()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L9629 */
      "operand_v3": 10, /* 核心机制·moveUnit()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L9640 */
      "operand_v4": 15, /* 核心机制·moveUnit()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L9640 */
      "operand_v5": 1, /* 核心机制·moveUnit()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L9646 */
      "operand_v6": 3, /* 核心机制·moveUnit()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L9654 */
      "revealAroundArg4": 1, /* 核心机制·moveUnit()：公式参数 revealAroundArg4〔字段 revealAroundArg4〕 ｜ 指向 主程序 L9658 */
    },
    "attack": {
      "value": 0, /* 核心机制·attack()：公式数值项〔字段 value〕 ｜ 指向 主程序 L9663 */
      "b_hp_": 0, /* 核心机制·attack()：公式参数 b_hp_〔字段 b_hp_〕 ｜ 指向 主程序 L9668 */
    },
    "cmdMove": {
      "operand": 1, /* 核心机制·cmdMove()：公式系数〔字段 operand〕 ｜ 指向 主程序 L9682 */
    },
    "nextStepToward": {
      "operand": 1, /* 核心机制·nextStepToward()：公式系数〔字段 operand〕 ｜ 指向 主程序 L9715 */
    },
    "enemyTick": {
      "value": 7, /* 核心机制·enemyTick()：公式数值项〔字段 value〕 ｜ 指向 主程序 L9751 */
      "value_v2": 5, /* 核心机制·enemyTick()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L9751 */
      "st_spawnCd_enemy": 0, /* 核心机制·enemyTick()：公式参数 st_spawnCd_enemy〔字段 st_spawnCd_enemy〕 ｜ 指向 主程序 L9752 */
      "ACT2_unitCap_": 2, /* 核心机制·enemyTick()：公式参数 ACT2_unitCap_〔字段 ACT2_unitCap_〕 ｜ 指向 主程序 L9754 */
    },
    "fxHtml": {
      "value": 6, /* 核心机制·fxHtml()：公式数值项〔字段 value〕 ｜ 指向 主程序 L10319 */
      "value_v2": 18, /* 核心机制·fxHtml()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L10319 */
      "operand": 8, /* 核心机制·fxHtml()：公式系数〔字段 operand〕 ｜ 指向 主程序 L10322 */
      "operand_v2": 84, /* 核心机制·fxHtml()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L10322 */
      "operand_v3": 10, /* 核心机制·fxHtml()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L10322 */
      "operand_v4": 70, /* 核心机制·fxHtml()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L10322 */
      "operand_v5": 3, /* 核心机制·fxHtml()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L10322 */
      "value_v3": 24, /* 核心机制·fxHtml()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L10328 */
      "value_v4": 60, /* 核心机制·fxHtml()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L10328 */
      "operand_v6": 100, /* 核心机制·fxHtml()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L10331 */
      "operand_v7": 70, /* 核心机制·fxHtml()：公式系数（第7个）〔字段 operand_v7〕 ｜ 指向 主程序 L10331 */
      "operand_v8": 0.3, /* 核心机制·fxHtml()：公式系数（第8个）〔字段 operand_v8〕 ｜ 指向 主程序 L10331 */
      "operand_v9": 0.7, /* 核心机制·fxHtml()：公式系数（第9个）〔字段 operand_v9〕 ｜ 指向 主程序 L10331 */
      "operand_v10": 100, /* 核心机制·fxHtml()：公式系数（第10个）〔字段 operand_v10〕 ｜ 指向 主程序 L10347 */
      "operand_v11": 30, /* 核心机制·fxHtml()：公式系数（第11个）〔字段 operand_v11〕 ｜ 指向 主程序 L10347 */
      "operand_v12": 60, /* 核心机制·fxHtml()：公式系数（第12个）〔字段 operand_v12〕 ｜ 指向 主程序 L10347 */
      "operand_v13": 20, /* 核心机制·fxHtml()：公式系数（第13个）〔字段 operand_v13〕 ｜ 指向 主程序 L10347 */
      "operand_v14": 60, /* 核心机制·fxHtml()：公式系数（第14个）〔字段 operand_v14〕 ｜ 指向 主程序 L10347 */
      "operand_v15": 8, /* 核心机制·fxHtml()：公式系数（第15个）〔字段 operand_v15〕 ｜ 指向 主程序 L10347 */
    },
    "frameDur": {
      "value": 2800, /* 核心机制·frameDur()：公式数值项〔字段 value〕 ｜ 指向 主程序 L10355 */
      "value_v2": 3600, /* 核心机制·frameDur()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L10355 */
    },
    "showFrame": {
      "frames_length_": 1, /* 核心机制·showFrame()：公式参数 frames_length_〔字段 frames_length_〕 ｜ 指向 主程序 L10381 */
    },
    "setTimeout": {
      "operand": 1, /* 核心机制·setTimeout()：公式系数〔字段 operand〕 ｜ 指向 主程序 L10381 */
    },
    "boot": {
      "S_t_": 300, /* 核心机制·boot()：状态/资源门槛：t〔字段 S_t_〕 ｜ 指向 主程序 L10410 */
      "S_offlineClaim_gain_": 0, /* 核心机制·boot()：状态/资源门槛：offlineClaim_gain〔字段 S_offlineClaim_gain_〕 ｜ 指向 主程序 L10414 */
      "S_offlineClaim_gain__v2": 0, /* 核心机制·boot()：公式参数 S_offlineClaim_gain__v2〔字段 S_offlineClaim_gain__v2〕 ｜ 指向 主程序 L10419 */
      "operand": 3600, /* 核心机制·boot()：公式系数〔字段 operand〕 ｜ 指向 主程序 L10427 */
      "o_eff_": 1, /* 核心机制·boot()：公式参数 o_eff_〔字段 o_eff_〕 ｜ 指向 主程序 L10430 */
      "o_eff__v2": 100, /* 核心机制·boot()：公式参数 o_eff__v2〔字段 o_eff__v2〕 ｜ 指向 主程序 L10430 */
      "o_hrs_": 3600, /* 核心机制·boot()：公式参数 o_hrs_〔字段 o_hrs_〕 ｜ 指向 主程序 L10432 */
      "o_eff__v3": 1, /* 核心机制·boot()：公式参数 o_eff__v3〔字段 o_eff__v3〕 ｜ 指向 主程序 L10432 */
      "o_eff__v4": 100, /* 核心机制·boot()：公式参数 o_eff__v4〔字段 o_eff__v4〕 ｜ 指向 主程序 L10432 */
      "clampArg2": 0, /* 核心机制·boot()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L10451 */
      "clampArg3": 3, /* 核心机制·boot()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L10451 */
      "powArg1": 10, /* 核心机制·boot()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L10454 */
      "operand_v2": 4, /* 核心机制·boot()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L10454 */
      "operand_v3": 3, /* 核心机制·boot()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L10454 */
      "S_res_i_": 10, /* 核心机制·boot()：状态/资源门槛：res_i〔字段 S_res_i_〕 ｜ 指向 主程序 L10455 */
      "operand_v4": 30, /* 核心机制·boot()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L10456 */
      "operand_v5": 10, /* 核心机制·boot()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L10456 */
      "S_buildings_b_id": 8, /* 核心机制·boot()：公式参数 S_buildings_b_id〔字段 S_buildings_b_id〕 ｜ 指向 主程序 L10457 */
      "S_daohen": 20, /* 核心机制·boot()：公式参数 S_daohen〔字段 S_daohen〕 ｜ 指向 主程序 L10459 */
      "S_legion_count": 12, /* 核心机制·boot()：公式参数 S_legion_count〔字段 S_legion_count〕 ｜ 指向 主程序 L10460 */
      "genGeneralArg1": 3, /* 核心机制·boot()：公式参数 genGeneralArg1〔字段 genGeneralArg1〕 ｜ 指向 主程序 L10463 */
      "g_rank": 6, /* 核心机制·boot()：公式参数 g_rank〔字段 g_rank〕 ｜ 指向 主程序 L10463 */
      "g_loyal": 72, /* 核心机制·boot()：公式参数 g_loyal〔字段 g_loyal〕 ｜ 指向 主程序 L10463 */
      "g_exp": 40, /* 核心机制·boot()：公式参数 g_exp〔字段 g_exp〕 ｜ 指向 主程序 L10463 */
      "genGeneralArg1_v2": 2, /* 核心机制·boot()：公式参数 genGeneralArg1_v2〔字段 genGeneralArg1_v2〕 ｜ 指向 主程序 L10464 */
      "g2_rank": 3, /* 核心机制·boot()：公式参数 g2_rank〔字段 g2_rank〕 ｜ 指向 主程序 L10464 */
      "g2_loyal": 45, /* 核心机制·boot()：公式参数 g2_loyal〔字段 g2_loyal〕 ｜ 指向 主程序 L10464 */
      "genGeneralArg1_v3": 4, /* 核心机制·boot()：公式参数 genGeneralArg1_v3〔字段 genGeneralArg1_v3〕 ｜ 指向 主程序 L10466 */
      "gg_rank": 8, /* 核心机制·boot()：公式参数 gg_rank〔字段 gg_rank〕 ｜ 指向 主程序 L10466 */
      "gg_loyal": 95, /* 核心机制·boot()：公式参数 gg_loyal〔字段 gg_loyal〕 ｜ 指向 主程序 L10466 */
      "w2": 1, /* 核心机制·boot()：公式参数 w2〔字段 w2〕 ｜ 指向 主程序 L10467 */
      "w3": 1, /* 核心机制·boot()：公式参数 w3〔字段 w3〕 ｜ 指向 主程序 L10467 */
      "a3": 1, /* 核心机制·boot()：公式参数 a3〔字段 a3〕 ｜ 指向 主程序 L10467 */
      "t4": 1, /* 核心机制·boot()：公式参数 t4〔字段 t4〕 ｜ 指向 主程序 L10467 */
      "t2": 1, /* 核心机制·boot()：公式参数 t2〔字段 t2〕 ｜ 指向 主程序 L10467 */
      "S_freeTargets_i_length_": 8, /* 核心机制·boot()：状态/资源门槛：freeTargets_i_length〔字段 S_freeTargets_i_length_〕 ｜ 指向 主程序 L10472 */
      "resolveHuntChoiceArg2": 0, /* 核心机制·boot()：公式参数 resolveHuntChoiceArg2〔字段 resolveHuntChoiceArg2〕 ｜ 指向 主程序 L10482 */
      "teamPickerArg1": 0, /* 核心机制·boot()：公式参数 teamPickerArg1〔字段 teamPickerArg1〕 ｜ 指向 主程序 L10484 */
      "clampArg2_v2": 0, /* 核心机制·boot()：公式参数 clampArg2_v2〔字段 clampArg2_v2〕 ｜ 指向 主程序 L10493 */
      "clampArg3_v2": 3600, /* 核心机制·boot()：公式参数 clampArg3_v2〔字段 clampArg3_v2〕 ｜ 指向 主程序 L10493 */
      "tickArg1": 0.1, /* 核心机制·boot()：公式参数 tickArg1〔字段 tickArg1〕 ｜ 指向 主程序 L10496 */
    },
  },
  "layers": {
    "cave": {
      "mawBase": 6, /* 境界「洞天境」：每口基础吞噬收益 ｜ 指向 LAYERS[0].mawBase */
      "mawGrowth": 0.4, /* 境界「洞天境」：吞噬成长系数 ｜ 指向 LAYERS[0].mawGrowth */
      "r2lRate": 0, /* 境界「洞天境」：向下一境界的转化率 ｜ 指向 LAYERS[0].r2lRate */
      "breakNeed": {
        "devour": 30, /* 境界「洞天境」：所需吞噬数量 ｜ 指向 LAYERS[0].breakNeed.devour */
        "found": 64, /* 境界「洞天境」：所需产业数量 ｜ 指向 LAYERS[0].breakNeed.found */
        "tier": {
          "i": 5, /* 境界「洞天境」：本境等级序号 ｜ 指向 LAYERS[0].breakNeed.tier.i */
          "n": 6, /* 境界「洞天境」：等级总数 ｜ 指向 LAYERS[0].breakNeed.tier.n */
        },
      },
    },
    "thou": {
      "mawBase": 12, /* 境界「千界境」：每口基础吞噬收益 ｜ 指向 LAYERS[1].mawBase */
      "mawGrowth": 0.45, /* 境界「千界境」：吞噬成长系数 ｜ 指向 LAYERS[1].mawGrowth */
      "r2lRate": 0.3, /* 境界「千界境」：向下一境界的转化率 ｜ 指向 LAYERS[1].r2lRate */
      "breakNeed": {
        "devour": 26, /* 境界「千界境」：所需吞噬数量 ｜ 指向 LAYERS[1].breakNeed.devour */
        "found": 60, /* 境界「千界境」：所需产业数量 ｜ 指向 LAYERS[1].breakNeed.found */
        "tier": {
          "i": 7, /* 境界「千界境」：本境等级序号 ｜ 指向 LAYERS[1].breakNeed.tier.i */
          "n": 6, /* 境界「千界境」：等级总数 ｜ 指向 LAYERS[1].breakNeed.tier.n */
        },
      },
    },
    "law": {
      "mawBase": 20, /* 境界「法则境」：每口基础吞噬收益 ｜ 指向 LAYERS[2].mawBase */
      "mawGrowth": 0.5, /* 境界「法则境」：吞噬成长系数 ｜ 指向 LAYERS[2].mawGrowth */
      "r2lRate": 0.03, /* 境界「法则境」：向下一境界的转化率 ｜ 指向 LAYERS[2].r2lRate */
      "breakNeed": {
        "devour": 22, /* 境界「法则境」：所需吞噬数量 ｜ 指向 LAYERS[2].breakNeed.devour */
        "found": 56, /* 境界「法则境」：所需产业数量 ｜ 指向 LAYERS[2].breakNeed.found */
        "tier": {
          "i": 7, /* 境界「法则境」：本境等级序号 ｜ 指向 LAYERS[2].breakNeed.tier.i */
          "n": 4, /* 境界「法则境」：等级总数 ｜ 指向 LAYERS[2].breakNeed.tier.n */
        },
      },
    },
    "chaos": {
      "mawBase": 30, /* 境界「混沌境」：每口基础吞噬收益 ｜ 指向 LAYERS[3].mawBase */
      "mawGrowth": 0.55, /* 境界「混沌境」：吞噬成长系数 ｜ 指向 LAYERS[3].mawGrowth */
      "r2lRate": 0.003, /* 境界「混沌境」：向下一境界的转化率 ｜ 指向 LAYERS[3].r2lRate */
      "breakNeed": {
        "devour": 18, /* 境界「混沌境」：所需吞噬数量 ｜ 指向 LAYERS[3].breakNeed.devour */
        "found": 48, /* 境界「混沌境」：所需产业数量 ｜ 指向 LAYERS[3].breakNeed.found */
        "tier": {
          "i": 6, /* 境界「混沌境」：本境等级序号 ｜ 指向 LAYERS[3].breakNeed.tier.i */
          "n": 6, /* 境界「混沌境」：等级总数 ｜ 指向 LAYERS[3].breakNeed.tier.n */
        },
      },
    },
  },
  "origins": {
    "mortal": {
      "buff": {
        "res0": 500, /* 起源「不甘赴死者」：初始寿元 ｜ 指向 ORIGINS.mortal.buff.res0 */
        "prod": 1.1, /* 起源「不甘赴死者」：产出加成 ｜ 指向 ORIGINS.mortal.buff.prod */
      },
    },
    "pig": {
      "buff": {
        "daohen": 5, /* 起源「笼中之豕」：初始道痕 ｜ 指向 ORIGINS.pig.buff.daohen */
        "breakBoost": 1.15, /* 起源「笼中之豕」：突破收益加成 ｜ 指向 ORIGINS.pig.buff.breakBoost */
      },
    },
    "door": {
      "buff": {
        "click": 1.15, /* 起源「门之弃子」：点击收益加成 ｜ 指向 ORIGINS.door.buff.click */
      },
    },
  },
  "buildings": {
    "cave": {
      "tendril": {
        "cost": 1500, /* 建筑「界膜魔须」（洞天境）：建造花费（寿元） ｜ 指向 BUILDINGS.cave[0].cost */
        "each": 0.12, /* 建筑「界膜魔须」（洞天境）：单座每秒产出（寿元） ｜ 指向 BUILDINGS.cave[0].each */
      },
      "shade": {
        "cost": 12000, /* 建筑「暗影孵化巢」（洞天境）：建造花费（寿元） ｜ 指向 BUILDINGS.cave[1].cost */
        "each": 1.1, /* 建筑「暗影孵化巢」（洞天境）：单座每秒产出（寿元） ｜ 指向 BUILDINGS.cave[1].each */
      },
      "abyss": {
        "cost": 140000, /* 建筑「蚀渊」（洞天境）：建造花费（寿元） ｜ 指向 BUILDINGS.cave[2].cost */
        "each": 9, /* 建筑「蚀渊」（洞天境）：单座每秒产出（寿元） ｜ 指向 BUILDINGS.cave[2].each */
      },
      "host": {
        "cost": 1400000, /* 建筑「穿越者宿主」（洞天境）：建造花费（寿元） ｜ 指向 BUILDINGS.cave[3].cost */
        "each": 52, /* 建筑「穿越者宿主」（洞天境）：单座每秒产出（寿元） ｜ 指向 BUILDINGS.cave[3].each */
      },
      "chaosf": {
        "cost": 15000000, /* 建筑「混沌资助人」（洞天境）：建造花费（寿元） ｜ 指向 BUILDINGS.cave[4].cost */
        "each": 290, /* 建筑「混沌资助人」（洞天境）：单座每秒产出（寿元） ｜ 指向 BUILDINGS.cave[4].each */
      },
      "altar": {
        "cost": 160000000, /* 建筑「星图祭坛」（洞天境）：建造花费（寿元） ｜ 指向 BUILDINGS.cave[5].cost */
        "each": 1600, /* 建筑「星图祭坛」（洞天境）：单座每秒产出（寿元） ｜ 指向 BUILDINGS.cave[5].each */
      },
      "mill": {
        "cost": 2200000000, /* 建筑「位面磨盘」（洞天境）：建造花费（寿元） ｜ 指向 BUILDINGS.cave[6].cost */
        "each": 8600, /* 建筑「位面磨盘」（洞天境）：单座每秒产出（寿元） ｜ 指向 BUILDINGS.cave[6].each */
      },
      "stomach": {
        "cost": 36000000000, /* 建筑「虚空之胃」（洞天境）：建造花费（寿元） ｜ 指向 BUILDINGS.cave[7].cost */
        "each": 48000, /* 建筑「虚空之胃」（洞天境）：单座每秒产出（寿元） ｜ 指向 BUILDINGS.cave[7].each */
      },
    },
    "thou": {
      "daotai": {
        "cost": 7000, /* 建筑「道胎」（千界境）：建造花费（道基） ｜ 指向 BUILDINGS.thou[0].cost */
        "each": 0.6, /* 建筑「道胎」（千界境）：单座每秒产出（道基） ｜ 指向 BUILDINGS.thou[0].each */
      },
      "abyss2": {
        "cost": 70000, /* 建筑「千界魔渊」（千界境）：建造花费（道基） ｜ 指向 BUILDINGS.thou[1].cost */
        "each": 4.5, /* 建筑「千界魔渊」（千界境）：单座每秒产出（道基） ｜ 指向 BUILDINGS.thou[1].each */
      },
      "puppet": {
        "cost": 700000, /* 建筑「万界傀儡朝」（千界境）：建造花费（道基） ｜ 指向 BUILDINGS.thou[2].cost */
        "each": 27, /* 建筑「万界傀儡朝」（千界境）：单座每秒产出（道基） ｜ 指向 BUILDINGS.thou[2].each */
      },
      "luck": {
        "cost": 7000000, /* 建筑「气运掠夺者」（千界境）：建造花费（道基） ｜ 指向 BUILDINGS.thou[3].cost */
        "each": 145, /* 建筑「气运掠夺者」（千界境）：单座每秒产出（道基） ｜ 指向 BUILDINGS.thou[3].each */
      },
      "mill2": {
        "cost": 70000000, /* 建筑「千界磨盘」（千界境）：建造花费（道基） ｜ 指向 BUILDINGS.thou[4].cost */
        "each": 740, /* 建筑「千界磨盘」（千界境）：单座每秒产出（道基） ｜ 指向 BUILDINGS.thou[4].each */
      },
      "furnace": {
        "cost": 700000000, /* 建筑「法则熔炉」（千界境）：建造花费（道基） ｜ 指向 BUILDINGS.thou[5].cost */
        "each": 3900, /* 建筑「法则熔炉」（千界境）：单座每秒产出（道基） ｜ 指向 BUILDINGS.thou[5].each */
      },
      "shadow2": {
        "cost": 7000000000, /* 建筑「诸天投影」（千界境）：建造花费（道基） ｜ 指向 BUILDINGS.thou[6].cost */
        "each": 20000, /* 建筑「诸天投影」（千界境）：单座每秒产出（道基） ｜ 指向 BUILDINGS.thou[6].each */
      },
      "corpse": {
        "cost": 70000000000, /* 建筑「天道残骸」（千界境）：建造花费（道基） ｜ 指向 BUILDINGS.thou[7].cost */
        "each": 105000, /* 建筑「天道残骸」（千界境）：单座每秒产出（道基） ｜ 指向 BUILDINGS.thou[7].each */
      },
    },
    "law": {
      "rune": {
        "cost": 16000, /* 建筑「法则符文」（法则境）：建造花费（法则） ｜ 指向 BUILDINGS.law[0].cost */
        "each": 1.1, /* 建筑「法则符文」（法则境）：单座每秒产出（法则） ｜ 指向 BUILDINGS.law[0].each */
      },
      "angler": {
        "cost": 220000, /* 建筑「天道垂钓者」（法则境）：建造花费（法则） ｜ 指向 BUILDINGS.law[1].cost */
        "each": 9, /* 建筑「天道垂钓者」（法则境）：单座每秒产出（法则） ｜ 指向 BUILDINGS.law[1].each */
      },
      "loom": {
        "cost": 2800000, /* 建筑「大千织机」（法则境）：建造花费（法则） ｜ 指向 BUILDINGS.law[2].cost */
        "each": 66, /* 建筑「大千织机」（法则境）：单座每秒产出（法则） ｜ 指向 BUILDINGS.law[2].each */
      },
      "court": {
        "cost": 33000000, /* 建筑「牧场天庭」（法则境）：建造花费（法则） ｜ 指向 BUILDINGS.law[3].cost */
        "each": 500, /* 建筑「牧场天庭」（法则境）：单座每秒产出（法则） ｜ 指向 BUILDINGS.law[3].each */
      },
      "karma": {
        "cost": 440000000, /* 建筑「因果树」（法则境）：建造花费（法则） ｜ 指向 BUILDINGS.law[4].cost */
        "each": 3600, /* 建筑「因果树」（法则境）：单座每秒产出（法则） ｜ 指向 BUILDINGS.law[4].each */
      },
      "wheel": {
        "cost": 5500000000, /* 建筑「轮回井」（法则境）：建造花费（法则） ｜ 指向 BUILDINGS.law[5].cost */
        "each": 24000, /* 建筑「轮回井」（法则境）：单座每秒产出（法则） ｜ 指向 BUILDINGS.law[5].each */
      },
      "daobody": {
        "cost": 66000000000, /* 建筑「天道织躯」（法则境）：建造花费（法则） ｜ 指向 BUILDINGS.law[6].cost */
        "each": 165000, /* 建筑「天道织躯」（法则境）：单座每秒产出（法则） ｜ 指向 BUILDINGS.law[6].each */
      },
      "lamp": {
        "cost": 880000000000, /* 建筑「彼岸灯塔」（法则境）：建造花费（法则） ｜ 指向 BUILDINGS.law[7].cost */
        "each": 1100000, /* 建筑「彼岸灯塔」（法则境）：单座每秒产出（法则） ｜ 指向 BUILDINGS.law[7].each */
      },
    },
    "chaos": {
      "womb": {
        "cost": 1200000, /* 建筑「鸿蒙胎」（混沌境）：建造花费（道恒） ｜ 指向 BUILDINGS.chaos[0].cost */
        "each": 55, /* 建筑「鸿蒙胎」（混沌境）：单座每秒产出（道恒） ｜ 指向 BUILDINGS.chaos[0].each */
      },
      "vortex": {
        "cost": 28000000, /* 建筑「混沌漩涡」（混沌境）：建造花费（道恒） ｜ 指向 BUILDINGS.chaos[1].cost */
        "each": 440, /* 建筑「混沌漩涡」（混沌境）：单座每秒产出（道恒） ｜ 指向 BUILDINGS.chaos[1].each */
      },
      "slayer": {
        "cost": 560000000, /* 建筑「神魔屠场」（混沌境）：建造花费（道恒） ｜ 指向 BUILDINGS.chaos[2].cost */
        "each": 3500, /* 建筑「神魔屠场」（混沌境）：单座每秒产出（道恒） ｜ 指向 BUILDINGS.chaos[2].each */
      },
      "tide": {
        "cost": 11000000000, /* 建筑「潮汐之塔」（混沌境）：建造花费（道恒） ｜ 指向 BUILDINGS.chaos[3].cost */
        "each": 28000, /* 建筑「潮汐之塔」（混沌境）：单座每秒产出（道恒） ｜ 指向 BUILDINGS.chaos[3].each */
      },
      "sea": {
        "cost": 220000000000, /* 建筑「鸿蒙熔海」（混沌境）：建造花费（道恒） ｜ 指向 BUILDINGS.chaos[4].cost */
        "each": 220000, /* 建筑「鸿蒙熔海」（混沌境）：单座每秒产出（道恒） ｜ 指向 BUILDINGS.chaos[4].each */
      },
      "fuel": {
        "cost": 4400000000000, /* 建筑「永恒之薪堆」（混沌境）：建造花费（道恒） ｜ 指向 BUILDINGS.chaos[5].cost */
        "each": 1800000, /* 建筑「永恒之薪堆」（混沌境）：单座每秒产出（道恒） ｜ 指向 BUILDINGS.chaos[5].each */
      },
      "gate": {
        "cost": 88000000000000, /* 建筑「叩门祭坛」（混沌境）：建造花费（道恒） ｜ 指向 BUILDINGS.chaos[6].cost */
        "each": 14000000, /* 建筑「叩门祭坛」（混沌境）：单座每秒产出（道恒） ｜ 指向 BUILDINGS.chaos[6].each */
      },
      "whisper": {
        "cost": 1760000000000000, /* 建筑「门后低语」（混沌境）：建造花费（道恒） ｜ 指向 BUILDINGS.chaos[7].cost */
        "each": 110000000, /* 建筑「门后低语」（混沌境）：单座每秒产出（道恒） ｜ 指向 BUILDINGS.chaos[7].each */
      },
    },
  },
  "exploration": {
    "items": {
      "essence": {
        "stage": 0, /* 探究「未知的本质」：所属阶段 ｜ 指向 EXP_ITEMS[0].stage */
        "pts": 45, /* 探究「未知的本质」：所需探究点数 ｜ 指向 EXP_ITEMS[0].pts */
        "cost": 240, /* 探究「未知的本质」：探究花费（寿元） ｜ 指向 EXP_ITEMS[0].cost */
      },
      "apply": {
        "stage": 0, /* 探究「寿元的应用」：所属阶段 ｜ 指向 EXP_ITEMS[1].stage */
        "pts": 60, /* 探究「寿元的应用」：所需探究点数 ｜ 指向 EXP_ITEMS[1].pts */
        "cost": 300, /* 探究「寿元的应用」：探究花费（寿元） ｜ 指向 EXP_ITEMS[1].cost */
      },
      "order": {
        "stage": 1, /* 探究「号令语言的严格性」：所属阶段 ｜ 指向 EXP_ITEMS[2].stage */
        "pts": 60, /* 探究「号令语言的严格性」：所需探究点数 ｜ 指向 EXP_ITEMS[2].pts */
        "cost": 6000, /* 探究「号令语言的严格性」：探究花费（寿元） ｜ 指向 EXP_ITEMS[2].cost */
        "costMul": 1.18, /* 探究「号令语言的严格性」：连续建造成本倍率（十级累计 ≤ 10 倍，与同阶段其它项同一数量级） ｜ 指向 EXP_ITEMS[2].costMul */
        "repeat": 10, /* 探究「号令语言的严格性」：重复次数 ｜ 指向 EXP_ITEMS[2].repeat */
      },
      "bodyplan": {
        "stage": 1, /* 探究「身体补完计划」：所属阶段 ｜ 指向 EXP_ITEMS[3].stage */
        "pts": 90, /* 探究「身体补完计划」：所需探究点数 ｜ 指向 EXP_ITEMS[3].pts */
        "cost": 3000, /* 探究「身体补完计划」：探究花费（寿元） ｜ 指向 EXP_ITEMS[3].cost，与同阶段其它项保持同一数量级 */
      },
      "accel1": {
        "stage": 1, /* 探究「寿元加压」：所属阶段 ｜ 指向 EXP_ITEMS 中 accel1.stage */
        "pts": 90, /* 探究「寿元加压」：所需探究点数 ｜ 指向 EXP_ITEMS 中 accel1.pts */
        "cost": 12000, /* 探究「寿元加压」：探究花费（寿元） ｜ 指向 EXP_ITEMS 中 accel1.cost */
      },
      "accel2": {
        "stage": 1, /* 探究「寿元洪流」：所属阶段 ｜ 指向 EXP_ITEMS 中 accel2.stage */
        "pts": 120, /* 探究「寿元洪流」：所需探究点数 ｜ 指向 EXP_ITEMS 中 accel2.pts */
        "cost": 18000, /* 探究「寿元洪流」：探究花费（寿元） ｜ 指向 EXP_ITEMS 中 accel2.cost */
      },
      "accel3": {
        "stage": 1, /* 探究「寿元过载」：所属阶段 ｜ 指向 EXP_ITEMS 中 accel3.stage */
        "pts": 180, /* 探究「寿元过载」：所需探究点数 ｜ 指向 EXP_ITEMS 中 accel3.pts */
        "cost": 24000, /* 探究「寿元过载」：探究花费（寿元） ｜ 指向 EXP_ITEMS 中 accel3.cost */
      },
      "buildq1": {
        "stage": 2, /* 探究「并行催生」：所属阶段 ｜ 指向 EXP_ITEMS 中 buildq1.stage */
        "pts": 100, /* 探究「并行催生」：所需探究点数 ｜ 指向 EXP_ITEMS 中 buildq1.pts */
        "cost": 5000, /* 探究「并行催生」：探究花费（寿元） ｜ 指向 EXP_ITEMS 中 buildq1.cost，与同阶段保持同一数量级 */
      },
      "buildq2": {
        "stage": 2, /* 探究「万手同生」：所属阶段 ｜ 指向 EXP_ITEMS 中 buildq2.stage */
        "pts": 150, /* 探究「万手同生」：所需探究点数 ｜ 指向 EXP_ITEMS 中 buildq2.pts */
        "cost": 5500, /* 探究「万手同生」：探究花费（寿元） ｜ 指向 EXP_ITEMS 中 buildq2.cost，与同阶段保持同一数量级 */
      },
      "dark1": {
        "stage": 2, /* 探究「意识载体研究」：所属阶段 ｜ 指向 EXP_ITEMS[4].stage */
        "pts": 90, /* 探究「意识载体研究」：所需探究点数 ｜ 指向 EXP_ITEMS[4].pts */
        "cost": 600, /* 探究「意识载体研究」：探究花费（寿元） ｜ 指向 EXP_ITEMS[4].cost */
        "fx": {
          "body": 0.08, /* 探究「意识载体研究」：公式参数 body ｜ 指向 EXP_ITEMS[4].fx.body */
        },
      },
      "dark2": {
        "stage": 2, /* 探究「意识实体化」：所属阶段 ｜ 指向 EXP_ITEMS[5].stage */
        "pts": 120, /* 探究「意识实体化」：所需探究点数 ｜ 指向 EXP_ITEMS[5].pts */
        "cost": 900, /* 探究「意识实体化」：探究花费（寿元） ｜ 指向 EXP_ITEMS[5].cost */
        "fx": {
          "body": 0.1, /* 探究「意识实体化」：公式参数 body ｜ 指向 EXP_ITEMS[5].fx.body */
        },
      },
      "dark3": {
        "stage": 2, /* 探究「寿元转换机制」：所属阶段 ｜ 指向 EXP_ITEMS[6].stage */
        "pts": 160, /* 探究「寿元转换机制」：所需探究点数 ｜ 指向 EXP_ITEMS[6].pts */
        "cost": 1300, /* 探究「寿元转换机制」：探究花费（寿元） ｜ 指向 EXP_ITEMS[6].cost */
        "fx": {
          "body": 0.15, /* 探究「寿元转换机制」：公式参数 body ｜ 指向 EXP_ITEMS[6].fx.body */
        },
      },
      "dark4": {
        "stage": 2, /* 探究「物质转换核心」：所属阶段 ｜ 指向 EXP_ITEMS[7].stage */
        "pts": 200, /* 探究「物质转换核心」：所需探究点数 ｜ 指向 EXP_ITEMS[7].pts */
        "cost": 1600, /* 探究「物质转换核心」：探究花费（寿元） ｜ 指向 EXP_ITEMS[7].cost */
      },
      "dark5": {
        "stage": 2, /* 探究「物质捕捉网」：所属阶段 ｜ 指向 EXP_ITEMS[8].stage */
        "pts": 480, /* 探究「物质捕捉网」：所需探究点数 ｜ 指向 EXP_ITEMS[8].pts */
        "cost": 4000, /* 探究「物质捕捉网」：探究花费（寿元） ｜ 指向 EXP_ITEMS[8].cost */
      },
      "horror1": {
        "stage": 2, /* 探究「黄泉分割」：所属阶段 ｜ 指向 EXP_ITEMS[9].stage */
        "pts": 90, /* 探究「黄泉分割」：所需探究点数 ｜ 指向 EXP_ITEMS[9].pts */
        "cost": 600, /* 探究「黄泉分割」：探究花费（寿元） ｜ 指向 EXP_ITEMS[9].cost */
        "fx": {
          "click": 0.2, /* 探究「黄泉分割」：点击收益加成 ｜ 指向 EXP_ITEMS[9].fx.click */
        },
      },
      "horror2": {
        "stage": 2, /* 探究「碧落躯体」：所属阶段 ｜ 指向 EXP_ITEMS[10].stage */
        "pts": 120, /* 探究「碧落躯体」：所需探究点数 ｜ 指向 EXP_ITEMS[10].pts */
        "cost": 900, /* 探究「碧落躯体」：探究花费（寿元） ｜ 指向 EXP_ITEMS[10].cost */
        "fx": {
          "body": 0.1, /* 探究「碧落躯体」：公式参数 body ｜ 指向 EXP_ITEMS[10].fx.body */
        },
      },
      "horror3": {
        "stage": 2, /* 探究「意识与号令」：所属阶段 ｜ 指向 EXP_ITEMS[11].stage */
        "pts": 160, /* 探究「意识与号令」：所需探究点数 ｜ 指向 EXP_ITEMS[11].pts */
        "cost": 1300, /* 探究「意识与号令」：探究花费（寿元） ｜ 指向 EXP_ITEMS[11].cost */
        "fx": {
          "body": 0.15, /* 探究「意识与号令」：公式参数 body ｜ 指向 EXP_ITEMS[11].fx.body */
        },
      },
      "horror4": {
        "stage": 2, /* 探究「意识节点」：所属阶段 ｜ 指向 EXP_ITEMS[12].stage */
        "pts": 200, /* 探究「意识节点」：所需探究点数 ｜ 指向 EXP_ITEMS[12].pts */
        "cost": 1600, /* 探究「意识节点」：探究花费（寿元） ｜ 指向 EXP_ITEMS[12].cost */
      },
      "horror5": {
        "stage": 2, /* 探究「吃，不吃，吃……」：所属阶段 ｜ 指向 EXP_ITEMS[13].stage */
        "pts": 480, /* 探究「吃，不吃，吃……」：所需探究点数 ｜ 指向 EXP_ITEMS[13].pts */
        "cost": 4000, /* 探究「吃，不吃，吃……」：探究花费（寿元） ｜ 指向 EXP_ITEMS[13].cost */
      },
      "god1": {
        "stage": 2, /* 探究「众生本我」：所属阶段 ｜ 指向 EXP_ITEMS[14].stage */
        "pts": 90, /* 探究「众生本我」：所需探究点数 ｜ 指向 EXP_ITEMS[14].pts */
        "cost": 800, /* 探究「众生本我」：探究花费（寿元） ｜ 指向 EXP_ITEMS[14].cost */
        "fx": {
          "body": 0.1, /* 探究「众生本我」：公式参数 body ｜ 指向 EXP_ITEMS[14].fx.body */
        },
      },
      "god2": {
        "stage": 2, /* 探究「无限重组」：所属阶段 ｜ 指向 EXP_ITEMS[15].stage */
        "pts": 120, /* 探究「无限重组」：所需探究点数 ｜ 指向 EXP_ITEMS[15].pts */
        "cost": 1300, /* 探究「无限重组」：探究花费（寿元） ｜ 指向 EXP_ITEMS[15].cost */
        "fx": {
          "body": 0.15, /* 探究「无限重组」：公式参数 body ｜ 指向 EXP_ITEMS[15].fx.body */
        },
      },
      "god3": {
        "stage": 2, /* 探究「绝对命令」：所属阶段 ｜ 指向 EXP_ITEMS[16].stage */
        "pts": 150, /* 探究「绝对命令」：所需探究点数 ｜ 指向 EXP_ITEMS[16].pts */
        "cost": 1900, /* 探究「绝对命令」：探究花费（寿元） ｜ 指向 EXP_ITEMS[16].cost */
      },
      "god4": {
        "stage": 2, /* 探究「坚固基石」：所属阶段 ｜ 指向 EXP_ITEMS[17].stage */
        "pts": 210, /* 探究「坚固基石」：所需探究点数 ｜ 指向 EXP_ITEMS[17].pts */
        "cost": 3200, /* 探究「坚固基石」：探究花费（寿元） ｜ 指向 EXP_ITEMS[17].cost */
      },
      "dk_u2": {
        "stage": 3, /* 探究「dk_u2」：所属阶段 ｜ 指向 EXP_ITEMS[18].stage */
        "pts": 140, /* 探究「dk_u2」：所需探究点数 ｜ 指向 EXP_ITEMS[18].pts */
        "cost": 2400, /* 探究「dk_u2」：探究花费（寿元） ｜ 指向 EXP_ITEMS[18].cost */
      },
      "dk_u3": {
        "stage": 3, /* 探究「dk_u3」：所属阶段 ｜ 指向 EXP_ITEMS[19].stage */
        "pts": 200, /* 探究「dk_u3」：所需探究点数 ｜ 指向 EXP_ITEMS[19].pts */
        "cost": 5200, /* 探究「dk_u3」：探究花费（寿元） ｜ 指向 EXP_ITEMS[19].cost */
      },
      "hr_u2": {
        "stage": 3, /* 探究「hr_u2」：所属阶段 ｜ 指向 EXP_ITEMS[20].stage */
        "pts": 140, /* 探究「hr_u2」：所需探究点数 ｜ 指向 EXP_ITEMS[20].pts */
        "cost": 2400, /* 探究「hr_u2」：探究花费（寿元） ｜ 指向 EXP_ITEMS[20].cost */
      },
      "hr_u3": {
        "stage": 3, /* 探究「hr_u3」：所属阶段 ｜ 指向 EXP_ITEMS[21].stage */
        "pts": 200, /* 探究「hr_u3」：所需探究点数 ｜ 指向 EXP_ITEMS[21].pts */
        "cost": 5200, /* 探究「hr_u3」：探究花费（寿元） ｜ 指向 EXP_ITEMS[21].cost */
      },
      "gd_u2": {
        "stage": 3, /* 探究「圣战骑士」：所属阶段 ｜ 指向 EXP_ITEMS[22].stage */
        "pts": 140, /* 探究「圣战骑士」：所需探究点数 ｜ 指向 EXP_ITEMS[22].pts */
        "cost": 2600, /* 探究「圣战骑士」：探究花费（寿元） ｜ 指向 EXP_ITEMS[22].cost */
      },
      "gd_prepare1": {
        "stage": 3, /* 探究「引魂灯」：所属阶段 ｜ 指向 EXP_ITEMS[23].stage */
        "pts": 160, /* 探究「引魂灯」：所需探究点数 ｜ 指向 EXP_ITEMS[23].pts */
        "cost": 3800, /* 探究「引魂灯」：探究花费（寿元） ｜ 指向 EXP_ITEMS[23].cost */
      },
      "gd_prepare2": {
        "stage": 3, /* 探究「基石加固」：所属阶段 ｜ 指向 EXP_ITEMS[24].stage */
        "pts": 190, /* 探究「基石加固」：所需探究点数 ｜ 指向 EXP_ITEMS[24].pts */
        "cost": 5200, /* 探究「基石加固」：探究花费（寿元） ｜ 指向 EXP_ITEMS[24].cost */
        "fx": {
          "godPrepareMult": 1.5, /* 探究「基石加固」：公式参数 godPrepareMult ｜ 指向 EXP_ITEMS[24].fx.godPrepareMult */
        },
      },
      "gd_u3": {
        "stage": 3, /* 探究「裁决者」：所属阶段 ｜ 指向 EXP_ITEMS[25].stage */
        "pts": 200, /* 探究「裁决者」：所需探究点数 ｜ 指向 EXP_ITEMS[25].pts */
        "cost": 5600, /* 探究「裁决者」：探究花费（寿元） ｜ 指向 EXP_ITEMS[25].cost */
      },
      "dk_up1": {
        "stage": 3, /* 探究「dk_up1」：所属阶段 ｜ 指向 EXP_ITEMS[26].stage */
        "pts": 180, /* 探究「dk_up1」：所需探究点数 ｜ 指向 EXP_ITEMS[26].pts */
        "cost": 6000, /* 探究「dk_up1」：探究花费（寿元） ｜ 指向 EXP_ITEMS[26].cost */
        "fx": {
          "darkRateMult": 2, /* 探究「dk_up1」：公式参数 darkRateMult ｜ 指向 EXP_ITEMS[26].fx.darkRateMult */
        },
      },
      "hr_up1": {
        "stage": 3, /* 探究「hr_up1」：所属阶段 ｜ 指向 EXP_ITEMS[27].stage */
        "pts": 180, /* 探究「hr_up1」：所需探究点数 ｜ 指向 EXP_ITEMS[27].pts */
        "cost": 6000, /* 探究「hr_up1」：探究花费（寿元） ｜ 指向 EXP_ITEMS[27].cost */
        "fx": {
          "horrorRateMult": 2, /* 探究「hr_up1」：公式参数 horrorRateMult ｜ 指向 EXP_ITEMS[27].fx.horrorRateMult */
        },
      },
      "gd_up1": {
        "stage": 3, /* 探究「gd_up1」：所属阶段 ｜ 指向 EXP_ITEMS[28].stage */
        "pts": 200, /* 探究「gd_up1」：所需探究点数 ｜ 指向 EXP_ITEMS[28].pts */
        "cost": 6000, /* 探究「gd_up1」：探究花费（寿元） ｜ 指向 EXP_ITEMS[28].cost */
        "fx": {
          "godRateMult": 2, /* 探究「gd_up1」：公式参数 godRateMult ｜ 指向 EXP_ITEMS[28].fx.godRateMult */
          "paradiseDrainMult": 0.7, /* 探究「gd_up1」：公式参数 paradiseDrainMult ｜ 指向 EXP_ITEMS[28].fx.paradiseDrainMult */
        },
      },
      "proxy_sea": {
        "stage": 4, /* 探究「proxy_sea」：所属阶段｜===== 神明代行者 · 独立研究区（proxyResearchOpen=true 才显示） ===== ｜ 指向 EXP_ITEMS[29].stage */
        "pts": 160, /* 探究「proxy_sea」：所需探究点数 ｜ 指向 EXP_ITEMS[29].pts */
        "cost": 4000, /* 探究「proxy_sea」：探究花费（寿元） ｜ 指向 EXP_ITEMS[29].cost */
      },
      "proxy_vessel": {
        "stage": 4, /* 探究「proxy_vessel」：所属阶段 ｜ 指向 EXP_ITEMS[30].stage */
        "pts": 200, /* 探究「proxy_vessel」：所需探究点数 ｜ 指向 EXP_ITEMS[30].pts */
        "cost": 6000, /* 探究「proxy_vessel」：探究花费（寿元） ｜ 指向 EXP_ITEMS[30].cost */
      },
      "proxy_plan": {
        "stage": 4, /* 探究「proxy_plan」：所属阶段 ｜ 指向 EXP_ITEMS[31].stage */
        "pts": 240, /* 探究「proxy_plan」：所需探究点数 ｜ 指向 EXP_ITEMS[31].pts */
        "cost": 9000, /* 探究「proxy_plan」：探究花费（寿元） ｜ 指向 EXP_ITEMS[31].cost */
      },
      "proxy_gaze": {
        "stage": 4, /* 探究「proxy_gaze」：所属阶段 ｜ 指向 EXP_ITEMS[32].stage */
        "pts": 280, /* 探究「proxy_gaze」：所需探究点数 ｜ 指向 EXP_ITEMS[32].pts */
        "cost": 20000, /* 探究「proxy_gaze」：探究花费（寿元） ｜ 指向 EXP_ITEMS[32].cost */
      },
      "god_wall": {
        "stage": 5, /* 探究「god_wall」：所属阶段 ｜ 指向 EXP_ITEMS[33].stage */
        "pts": 220, /* 探究「god_wall」：所需探究点数 ｜ 指向 EXP_ITEMS[33].pts */
        "cost": 12000, /* 探究「god_wall」：探究花费（寿元） ｜ 指向 EXP_ITEMS[33].cost */
        "costMul": 1.18, /* 探究「god_wall」：连续建造成本倍率（十级累计 ≤ 5 倍，与同阶段同一数量级） ｜ 指向 EXP_ITEMS[33].costMul */
        "repeat": 10, /* 探究「god_wall」：重复次数 ｜ 指向 EXP_ITEMS[33].repeat */
        "fx": {
          "paradiseDrainStep": 1, /* 探究「god_wall」：公式参数 paradiseDrainStep ｜ 指向 EXP_ITEMS[33].fx.paradiseDrainStep */
        },
      },
    },
    "expUnlocked": {
      "operand": 0, /* 探究·expUnlocked()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2447 */
    },
    "accelBurnPerDay": 250, /* 探究·accelBurnPerDay()：加速池每天消耗的寿元 ｜ 指向 ACCEL_BURN_PER_DAY */
    "expSpeed": {
      "operand": 60, /* 探究·expSpeed()：基础 60 点/天，每点智力 +5% ｜ 指向 主程序 L2468 */
      "operand_v2": 1, /* 探究·expSpeed()：基础 60 点/天，每点智力 +5% ｜ 指向 主程序 L2468 */
      "operand_v3": 0.05, /* 探究·expSpeed()：基础 60 点/天，每点智力 +5% ｜ 指向 主程序 L2468 */
    },
    "expAccelPct": {
      "ex_pool_": 0, /* 探究·expAccelPct()：池子空了就不再加速 ｜ 指向 主程序 L2472 */
      "minArg1": 300, /* 探究·expAccelPct()：下限参数1〔字段 minArg1〕 ｜ 指向 主程序 L2474 */
      "operand": 100, /* 探究·expAccelPct()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2474 */
      "operand_v2": 30, /* 探究·expAccelPct()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2474 */
    },
    "accelCap": {
      "a1": 100, /* 探究·expAccelCap()：寿元加压完成的加速上限加成 */
      "a2": 100, /* 探究·expAccelCap()：寿元洪流完成的加速上限加成 */
      "a3": 200, /* 探究·expAccelCap()：寿元过载完成的加速上限加成 */
    },
    "techExp": {
      "ptsBase": 60, /* 四卷境界研究并入探究：洞天卷单卷的基础进度点 */
      "ptsStep": 40, /* 四卷境界研究：每高一卷增加的进度点 */
      "accelBase": 150000, /* 四卷境界研究：洞天卷投寿元加速的基准花费 */
      "accelStep": 2.2, /* 四卷境界研究：每高一卷的加速花费倍率 */
      "anchorVol0": 100000000, /* 第4阶段本境本源锚点：同阶段研究（四卷/大道/合道）以此为单位对齐 ｜ 指向 techResearchCost/Law/Concept */
      "anchorVol1": 10000000000, /* 第5阶段本境本源锚点 ｜ 指向 techResearchCost/lawResearchCost */
      "anchorVol2": 100000000000000, /* 第6阶段本境本源锚点 ｜ 指向 techResearchCost/lawResearchCost */
      "anchorVol3": 1000000000000000000, /* 第7/8阶段本境本源锚点 ｜ 指向 techResearchCost/lawResearchCost */
    },
    "bpExp": {
      "ptsBase": 80, /* 建筑蓝图探究：本境第一张蓝图的基础进度点 */
      "ptsStep": 30, /* 建筑蓝图探究：每高一境增加的进度点 */
      "ptsStepI": 8, /* 建筑蓝图探究：同境每后一座建筑增加的进度点 */
      "accelBase": 90000, /* 建筑蓝图探究：投寿元加速的基准花费 */
      "accelStep": 2.1, /* 建筑蓝图探究：每高一境的加速花费倍率（四境合计 ≤ 10 倍，保证同阶段同一数量级） */
    },
    "accelBase": {
      "maxArg1": 250, /* 探究·accelBase()：上限参数1〔字段 maxArg1〕 ｜ 指向 主程序 L2477 */
      "operand": 0.25, /* 探究·accelBase()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2477 */
      "powArg1": 1.35, /* 探究·accelBase()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L2478 */
    },
    "expEta": {
      "operand": 1, /* 探究·expEta()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2488 */
      "operand_v2": 100, /* 探究·expEta()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2488 */
    },
    "expActivate": {
      "operand": 1, /* 探究·expActivate()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2499 */
      "ex_started_": 2, /* 探究·expActivate()：公式参数 ex_started_〔字段 ex_started_〕 ｜ 指向 主程序 L2501 */
    },
    "expStart": {
      "ex_queue_length_": 3, /* 探究·expStart()：公式参数 ex_queue_length_〔字段 ex_queue_length_〕 ｜ 指向 主程序 L2511 */
    },
    "expComplete": {
      "operand": 1, /* 探究·expComplete()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2535 */
      "ex_prog_item_id": 0, /* 探究·expComplete()：公式参数 ex_prog_item_id〔字段 ex_prog_item_id〕 ｜ 指向 主程序 L2536 */
      "S_t_": 3, /* 探究·expComplete()：状态/资源门槛：t〔字段 S_t_〕 ｜ 指向 主程序 L2538 */
      "ex_done_item_id_": 1, /* 探究·expComplete()：公式参数 ex_done_item_id_〔字段 ex_done_item_id_〕 ｜ 指向 主程序 L2539 */
      "ex_accelN": 0, /* 探究·expComplete()：公式参数 ex_accelN〔字段 ex_accelN〕 ｜ 指向 主程序 L2543 */
      "ex_accel": 0, /* 探究·expComplete()：公式参数 ex_accel〔字段 ex_accel〕 ｜ 指向 主程序 L2544 */
      "ex_accelUntil": 0, /* 探究·expComplete()：公式参数 ex_accelUntil〔字段 ex_accelUntil〕 ｜ 指向 主程序 L2544 */
      "ex_burnAcc": 0, /* 探究·expComplete()：公式参数 ex_burnAcc〔字段 ex_burnAcc〕 ｜ 指向 主程序 L2545 */
      "operand_v2": 1, /* 探究·expComplete()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2548 */
      "operand_v3": 0, /* 探究·expComplete()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L2549 */
      "operand_v4": 1, /* 探究·expComplete()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L2561 */
      "operand_v5": 100, /* 探究·expComplete()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L2561 */
    },
    "expAccel": {
      "operand_v2": 1, /* 探究·expAccel()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2582 */
    },
    "expCurHtml": {
      "minArg1": 100, /* 探究·expCurHtml()：下限参数1〔字段 minArg1〕 ｜ 指向 主程序 L2624 */
      "operand": 100, /* 探究·expCurHtml()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2624 */
      "operand_v2": 300, /* 探究·expCurHtml()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2627 */
      "ex_pool_": 0, /* 探究·expCurHtml()：公式参数 ex_pool_〔字段 ex_pool_〕 ｜ 指向 主程序 L2628 */
      "ex_pool__v2": 0, /* 探究·expCurHtml()：公式参数 ex_pool__v2〔字段 ex_pool__v2〕 ｜ 指向 主程序 L2629 */
      "operand_v3": 300, /* 探究·expCurHtml()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L2639 */
    },
    "expNodeHtml": {
      "minArg1": 100, /* 探究·expNodeHtml()：下限参数1〔字段 minArg1〕 ｜ 指向 主程序 L2647 */
      "operand": 100, /* 探究·expNodeHtml()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2647 */
      "operand_v2": 0, /* 探究·expNodeHtml()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2649 */
      "value": 100, /* 探究·expNodeHtml()：公式数值项〔字段 value〕 ｜ 指向 主程序 L2659 */
    },
    "expDetail": {
      "operand": 0, /* 探究·expDetail()：公式系数〔字段 operand〕 ｜ 指向 主程序 L7806 */
      "value": 100, /* 探究·expDetail()：公式数值项〔字段 value〕 ｜ 指向 主程序 L7811 */
      "minArg1": 100, /* 探究·expDetail()：下限参数1〔字段 minArg1〕 ｜ 指向 主程序 L7811 */
      "operand_v2": 100, /* 探究·expDetail()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L7811 */
      "value_v2": 0, /* 探究·expDetail()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L7811 */
    },
  },
  "body": {
    "parts": {
      "dark": {
        "dark_core": {
          "cost": 1200, /* 身躯部位「物质转换核心」：建造花费 ｜ 指向 BODY_PARTS.dark[0].cost */
          "rate": 2.5, /* 身躯部位「物质转换核心」：每秒产出速率 ｜ 指向 BODY_PARTS.dark[0].rate */
          "time": 25, /* 身躯部位「物质转换核心」：耗时（秒） ｜ 指向 BODY_PARTS.dark[0].time */
        },
        "dark_net": {
          "cost": 3600, /* 身躯部位「物质捕捉网」：建造花费 ｜ 指向 BODY_PARTS.dark[1].cost */
          "rate": 7.5, /* 身躯部位「物质捕捉网」：每秒产出速率 ｜ 指向 BODY_PARTS.dark[1].rate */
          "time": 40, /* 身躯部位「物质捕捉网」：耗时（秒） ｜ 指向 BODY_PARTS.dark[1].time */
        },
      },
      "horror": {
        "horror_node": {
          "cost": 800, /* 身躯部位「意识节点」：建造花费 ｜ 指向 BODY_PARTS.horror[0].cost */
          "rate": 2.2, /* 身躯部位「意识节点」：每秒产出速率 ｜ 指向 BODY_PARTS.horror[0].rate */
          "time": 25, /* 身躯部位「意识节点」：耗时（秒） ｜ 指向 BODY_PARTS.horror[0].time */
        },
        "horror_hall": {
          "cost": 1400, /* 身躯部位「意识议事厅」：建造花费 ｜ 指向 BODY_PARTS.horror[1].cost */
          "rate": 1.2, /* 身躯部位「意识议事厅」：每秒产出速率 ｜ 指向 BODY_PARTS.horror[1].rate */
          "time": 40, /* 身躯部位「意识议事厅」：耗时（秒） ｜ 指向 BODY_PARTS.horror[1].time */
        },
        "horror_pasture": {
          "cost": 20000, /* 身躯部位「位面牧场」：建造花费 ｜ 指向 BODY_PARTS.horror[2].cost */
          "rate": 25, /* 身躯部位「位面牧场」：每秒产出速率 ｜ 指向 BODY_PARTS.horror[2].rate */
          "time": 60, /* 身躯部位「位面牧场」：耗时（秒） ｜ 指向 BODY_PARTS.horror[2].time */
        },
      },
      "god": {
        "god_base": {
          "cost": 3200, /* 身躯部位「坚固基石」：建造花费 ｜ 指向 BODY_PARTS.god[0].cost */
          "rate": 6.5, /* 身躯部位「坚固基石」：每秒产出速率 ｜ 指向 BODY_PARTS.god[0].rate */
          "time": 30, /* 身躯部位「坚固基石」：耗时（秒） ｜ 指向 BODY_PARTS.god[0].time */
        },
        "god_lantern": {
          "cost": 4800, /* 身躯部位「引魂灯」：建造花费 ｜ 指向 BODY_PARTS.god[1].cost */
          "rate": 4, /* 身躯部位「引魂灯」：每秒产出速率 ｜ 指向 BODY_PARTS.god[1].rate */
          "time": 35, /* 身躯部位「引魂灯」：耗时（秒） ｜ 指向 BODY_PARTS.god[1].time */
        },
      },
    },
    "bodyResearchMult": {
      "operand": 0, /* 身躯·bodyResearchMult()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2677 */
      "it_fx_body_": 1, /* 身躯·bodyResearchMult()：公式参数 it_fx_body_〔字段 it_fx_body_〕 ｜ 指向 主程序 L2677 */
    },
    "mawClickBonus": {
      "b": 0, /* 身躯·mawClickBonus()：公式参数 b〔字段 b〕 ｜ 指向 主程序 L2682 */
      "operand": 0, /* 身躯·mawClickBonus()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2683 */
      "operand_v2": 1, /* 身躯·mawClickBonus()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2684 */
    },
    "bodyCostMult": {
      "maxArg1": 0.2, /* 身躯·bodyCostMult()：上限参数1〔字段 maxArg1〕 ｜ 指向 主程序 L2688 */
      "operand": 1, /* 身躯·bodyCostMult()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2688 */
      "operand_v2": 0.09, /* 身躯·bodyCostMult()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2688 */
    },
    "bodyRate": {
      "r": 0, /* 身躯·bodyRate()：范围半径 ｜ 指向 主程序 L2698 */
      "operand": 0, /* 身躯·bodyRate()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2704 */
      "r_v2": 2, /* 身躯·bodyRate()：范围半径 ｜ 指向 主程序 L2704 */
      "operand_v2": 0, /* 身躯·bodyRate()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2705 */
      "r_v3": 2, /* 身躯·bodyRate()：范围半径 ｜ 指向 主程序 L2705 */
      "operand_v3": 0, /* 身躯·bodyRate()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L2706 */
      "r_v4": 1.5, /* 身躯·bodyRate()：范围半径 ｜ 指向 主程序 L2706 */
      "operand_v4": 0, /* 身躯·bodyRate()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L2707 */
      "r_v5": 2, /* 身躯·bodyRate()：范围半径 ｜ 指向 主程序 L2707 */
    },
    "buildPart": {
      "operand": 0, /* 身躯·buildPart()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2716 */
      "q_length_": 5, /* 身躯·buildPart()：公式参数 q_length_〔字段 q_length_〕 ｜ 指向 主程序 L2718 */
      "q_buildq1": 2, /* 身躯·buildQueueCap()：探究「并行催生」提供的建造队列上限加成 */
      "q_buildq2": 3, /* 身躯·buildQueueCap()：探究「万手同生」提供的建造队列上限加成 */
      "p_time_": 5, /* 身躯·buildPart()：公式参数 p_time_〔字段 p_time_〕 ｜ 指向 主程序 L2723 */
    },
    "tickBuild": {
      "operand": 16, /* 身躯·tickBuild()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2730 */
      "operand_v2": 1, /* 身躯·tickBuild()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L2732 */
    },
    "onBodyPartBuilt": {
      "operand": 2, /* 身躯·onBodyPartBuilt()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2997 */
    },
    "renderBody": {
      "value": 1, /* 身躯·renderBody()：公式数值项〔字段 value〕 ｜ 指向 主程序 L7624 */
    },
  },
  "legion": {
    "legionPowEach": {
      "FX_legionPow_": 2.2, /* 军团（旧流程）·legionPowEach()：加成倍率项：legionPow〔字段 FX_legionPow_〕 ｜ 指向 主程序 L2943 */
      "operand": 1, /* 军团（旧流程）·legionPowEach()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2943 */
      "S_legion_tier_": 0.7, /* 军团（旧流程）·legionPowEach()：状态/资源门槛：legion_tier〔字段 S_legion_tier_〕 ｜ 指向 主程序 L2943 */
      "value": 0.8, /* 军团（旧流程）·legionPowEach()：公式数值项〔字段 value〕 ｜ 指向 主程序 L2944 */
      "value_v2": 1.1, /* 军团（旧流程）·legionPowEach()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L2944 */
    },
    "legionTotalPower": {
      "operand": 100, /* 军团（旧流程）·legionTotalPower()：公式系数〔字段 operand〕 ｜ 指向 主程序 L2948 */
      "value": 1, /* 随军旧部：战力基础倍率（无旧部时保持原值） */
      "vetPer": 0.06, /* 随军旧部：每名第二幕带上来的旧部提供的战力加成 */
      "vetCap": 1.5, /* 随军旧部：战力加成上限（150%） */
    },
    "huntGainOf": {
      "value": 1.8, /* 军团（旧流程）·huntGainOf()：公式数值项〔字段 value〕 ｜ 指向 主程序 L3184 */
    },
    "legionCost": {
      "operand": 550, /* 军团（旧流程）·legionCost()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3211 */
      "powArg1": 4.2, /* 军团（旧流程）·legionCost()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L3211 */

    },
    "buyLegion": {
      "bought": 0, /* 军团（旧流程）·buyLegion()：公式参数 bought〔字段 bought〕 ｜ 指向 主程序 L3213 */
      "operand": 1, /* 军团（旧流程）·buyLegion()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3219 */
    },
    "legionPctRate": {
      "S_legion_count_": 0.001, /* 军团（旧流程）·legionPctRate()：状态/资源门槛：legion_count〔字段 S_legion_count_〕 ｜ 指向 主程序 L3225 */
      "operand": 1, /* 军团（旧流程）·legionPctRate()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3225 */
      "S_legion_tier_": 0.25, /* 军团（旧流程）·legionPctRate()：状态/资源门槛：legion_tier〔字段 S_legion_tier_〕 ｜ 指向 主程序 L3225 */
      "minArg1": 2.6, /* 军团（旧流程）·legionPctRate()：下限参数1〔字段 minArg1〕 ｜ 指向 主程序 L3225 */
      "value": 1, /* 军团（旧流程）·legionPctRate()：公式数值项〔字段 value〕 ｜ 指向 主程序 L3225 */
      "value_v2": 0.55, /* 军团（旧流程）·legionPctRate()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L3225 */
    },
    "chewSize": {
      "small": 0.62, /* 军团（旧流程）·chewSize()：公式参数 small〔字段 small〕 ｜ 指向 CHEW_SIZE.small */
      "medium": 1.15, /* 军团（旧流程）·chewSize()：公式参数 medium〔字段 medium〕 ｜ 指向 CHEW_SIZE.medium */
      "large": 1.9, /* 军团（旧流程）·chewSize()：公式参数 large〔字段 large〕 ｜ 指向 CHEW_SIZE.large */
    },
    "chewMult": {
      "clampArg2": 0.35, /* 军团（旧流程）·chewMult()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L3233 */
      "clampArg3": 2.6, /* 军团（旧流程）·chewMult()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L3233 */
      "operand": 0.72, /* 军团（旧流程）·chewMult()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3234 */
      "operand_v2": 0.36, /* 军团（旧流程）·chewMult()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L3234 */
    },
    "chewSecs": {
      "operand": 0, /* 军团（旧流程）·chewSecs()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3260 */
      "clampArg2": 0, /* 军团（旧流程）·chewSecs()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L3261 */
      "clampArg3": 1, /* 军团（旧流程）·chewSecs()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L3261 */
    },
    "tickLegion": {
      "S_legion_count_": 0, /* 军团（旧流程）·tickLegion()：状态/资源门槛：legion_count〔字段 S_legion_count_〕 ｜ 指向 主程序 L3265 */
      "operand": 0, /* 军团（旧流程）·tickLegion()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3273 */
      "spliceArg2": 1, /* 军团（旧流程）·tickLegion()：公式参数 spliceArg2〔字段 spliceArg2〕 ｜ 指向 主程序 L3273 */
      "operand_v2": 1, /* 军团（旧流程）·tickLegion()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L3274 */
      "value": 1, /* 军团（旧流程）·tickLegion()：公式数值项〔字段 value〕 ｜ 指向 主程序 L3274 */
      "value_v2": 0, /* 军团（旧流程）·tickLegion()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L3274 */
      "value_v3": 1, /* 军团（旧流程）·tickLegion()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L3275 */
      "value_v4": 0.3, /* 军团（旧流程）·tickLegion()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L3275 */
      "operand_v3": 0.4, /* 军团（旧流程）·tickLegion()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L3278 */
    },
    "huntPower": {
      "operand": 20, /* 军团（旧流程）·huntPower()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3344 */
    },
    "startHunt": {
      "tgt_resistance_": 1.25, /* 军团（旧流程）·startHunt()：公式参数 tgt_resistance_〔字段 tgt_resistance_〕 ｜ 指向 主程序 L3362 */
      "step": 0, /* 军团（旧流程）·startHunt()：公式参数 step〔字段 step〕 ｜ 指向 主程序 L3364 */
      "press": 0, /* 军团（旧流程）·startHunt()：公式参数 press〔字段 press〕 ｜ 指向 主程序 L3366 */
      "blockedUntil": 0, /* 军团（旧流程）·startHunt()：公式参数 blockedUntil〔字段 blockedUntil〕 ｜ 指向 主程序 L3366 */
      "min": 80, /* 军团（旧流程）·startHunt()：下限 ｜ 指向 主程序 L3367 */
      "max": 160, /* 军团（旧流程）·startHunt()：上限 ｜ 指向 主程序 L3367 */
    },
    "autoHuntReady": {
      "operand": 3, /* 军团（旧流程）·autoHuntReady()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3392 */
      "S_layer_": 1, /* 军团（旧流程）·autoHuntReady()：状态/资源门槛：layer〔字段 S_layer_〕 ｜ 指向 主程序 L3392 */
    },
    "huntRateOf": {
      "clampArg2": 0.05, /* 军团（旧流程）·huntRateOf()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L3399 */
      "clampArg3": 0.95, /* 军团（旧流程）·huntRateOf()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L3399 */
      "value": 1.25, /* 军团（旧流程）·huntRateOf()：公式数值项〔字段 value〕 ｜ 指向 主程序 L3400 */
      "value_v2": 1, /* 军团（旧流程）·huntRateOf()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L3400 */
      "operand": 1, /* 军团（旧流程）·huntRateOf()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3400 */
      "operand_v2": 0.5, /* 军团（旧流程）·huntRateOf()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L3400 */
      "clampArg2_v2": 0.05, /* 军团（旧流程）·huntRateOf()：公式参数 clampArg2_v2〔字段 clampArg2_v2〕 ｜ 指向 主程序 L3400 */
      "clampArg3_v2": 0.97, /* 军团（旧流程）·huntRateOf()：公式参数 clampArg3_v2〔字段 clampArg3_v2〕 ｜ 指向 主程序 L3400 */
    },
    "tickHunts": {
      "S_t_": 1000000000, /* 军团（旧流程）·tickHunts()：状态/资源门槛：t〔字段 S_t_〕 ｜ 指向 主程序 L3412 */
      "operand": 0.6, /* 军团（旧流程）·tickHunts()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3413 */
    },
    "resolveHuntChoice": {
      "value": 1.8, /* 军团（旧流程）·resolveHuntChoice()：链已到尽头, 直接结算 ｜ 指向 主程序 L3429 */
      "operand": 0.06, /* 军团（旧流程）·resolveHuntChoice()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3448 */
      "S_legion_count_": 0.003, /* 军团（旧流程）·resolveHuntChoice()：状态/资源门槛：legion_count〔字段 S_legion_count_〕 ｜ 指向 主程序 L3448 */
      "clampArg2": 0, /* 军团（旧流程）·resolveHuntChoice()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L3448 */
      "clampArg3": 0.6, /* 军团（旧流程）·resolveHuntChoice()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L3448 */
      "min": 8, /* 军团（旧流程）·resolveHuntChoice()：下限 ｜ 指向 主程序 L3456 */
      "max": 15, /* 军团（旧流程）·resolveHuntChoice()：上限 ｜ 指向 主程序 L3456 */
    },
    "advanceHunt": {
      "def_nodes_length_": 1, /* 军团（旧流程）·advanceHunt()：公式参数 def_nodes_length_〔字段 def_nodes_length_〕 ｜ 指向 主程序 L3467 */
      "value": 1.8, /* 军团（旧流程）·advanceHunt()：公式数值项〔字段 value〕 ｜ 指向 主程序 L3467 */
      "h_blockedUntil": 0, /* 军团（旧流程）·advanceHunt()：公式参数 h_blockedUntil〔字段 h_blockedUntil〕 ｜ 指向 主程序 L3468 */
      "h_step_": 1, /* 军团（旧流程）·advanceHunt()：公式参数 h_step_〔字段 h_step_〕 ｜ 指向 主程序 L3469 */
    },
    "abortHunt": {
      "tgt_resistance_": 1.15, /* 军团（旧流程）·abortHunt()：公式参数 tgt_resistance_〔字段 tgt_resistance_〕 ｜ 指向 主程序 L3476 */
    },
    "resolveHunt": {
      "hunts": 0, /* 军团（旧流程）·resolveHunt()：公式参数 hunts〔字段 hunts〕 ｜ 指向 主程序 L3482 */
      "clicks": 0, /* 军团（旧流程）·resolveHunt()：公式参数 clicks〔字段 clicks〕 ｜ 指向 主程序 L3482 */
      "operand": 1, /* 军团（旧流程）·resolveHunt()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3483 */
      "operand_v2": 0, /* 军团（旧流程）·resolveHunt()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L3490 */
      "spliceArg2": 1, /* 军团（旧流程）·resolveHunt()：公式参数 spliceArg2〔字段 spliceArg2〕 ｜ 指向 主程序 L3490 */
      "m2": 1.3, /* 军团（旧流程）·resolveHunt()：公式参数 m2〔字段 m2〕 ｜ 指向 主程序 L3492 */
      "operand_v3": 1, /* 军团（旧流程）·resolveHunt()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L3494 */
      "value": 1, /* 军团（旧流程）·resolveHunt()：公式数值项〔字段 value〕 ｜ 指向 主程序 L3494 */
      "value_v2": 0, /* 军团（旧流程）·resolveHunt()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L3494 */
      "spliceArg2_v2": 1, /* 军团（旧流程）·resolveHunt()：公式参数 spliceArg2_v2〔字段 spliceArg2_v2〕 ｜ 指向 主程序 L3499 */
      "value_v3": 0, /* 军团（旧流程）·resolveHunt()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L3501 */
      "small": 0.06, /* 军团（旧流程）·resolveHunt()：公式参数 small〔字段 small〕 ｜ 指向 主程序 L3506 */
      "medium": 0.22, /* 军团（旧流程）·resolveHunt()：公式参数 medium〔字段 medium〕 ｜ 指向 主程序 L3506 */
      "large": 0.45, /* 军团（旧流程）·resolveHunt()：公式参数 large〔字段 large〕 ｜ 指向 主程序 L3506 */
      "value_v4": 0.1, /* 军团（旧流程）·resolveHunt()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L3506 */
      "operand_v4": 1, /* 军团（旧流程）·resolveHunt()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L3506 */
      "tgt_layer_": 2, /* 军团（旧流程）·resolveHunt()：公式参数 tgt_layer_〔字段 tgt_layer_〕 ｜ 指向 主程序 L3506 */
      "value_v5": 1, /* 军团（旧流程）·resolveHunt()：公式数值项（第5个）〔字段 value_v5〕 ｜ 指向 主程序 L3506 */
      "value_v6": 0, /* 军团（旧流程）·resolveHunt()：公式数值项（第6个）〔字段 value_v6〕 ｜ 指向 主程序 L3506 */
      "value_v7": 1, /* 军团（旧流程）·resolveHunt()：公式数值项（第7个）〔字段 value_v7〕 ｜ 指向 主程序 L3506 */
      "value_v8": 0, /* 军团（旧流程）·resolveHunt()：公式数值项（第8个）〔字段 value_v8〕 ｜ 指向 主程序 L3506 */
    },
    "failHunt": {
      "tgt_resistance": 1.3, /* 军团（旧流程）·failHunt()：公式参数 tgt_resistance〔字段 tgt_resistance〕 ｜ 指向 主程序 L3513 */
      "spliceArg2": 1, /* 军团（旧流程）·failHunt()：公式参数 spliceArg2〔字段 spliceArg2〕 ｜ 指向 主程序 L3516 */
    },
    "rarity": {
      "1": {
        "q": 1, /* 军团（旧流程）·rarity()：公式参数 q〔字段 q〕 ｜ 指向 RARITY[0].q */
        "w": 58, /* 军团（旧流程）·rarity()：权重 ｜ 指向 RARITY[0].w */
        "price": 1200, /* 军团（旧流程）·rarity()：公式参数 price〔字段 price〕 ｜ 指向 RARITY[0].price */
      },
      "2": {
        "q": 2, /* 军团（旧流程）·rarity()：公式参数 q〔字段 q〕 ｜ 指向 RARITY[1].q */
        "w": 28, /* 军团（旧流程）·rarity()：权重 ｜ 指向 RARITY[1].w */
        "price": 40000, /* 军团（旧流程）·rarity()：公式参数 price〔字段 price〕 ｜ 指向 RARITY[1].price */
      },
      "3": {
        "q": 3, /* 军团（旧流程）·rarity()：公式参数 q〔字段 q〕 ｜ 指向 RARITY[2].q */
        "w": 11, /* 军团（旧流程）·rarity()：权重 ｜ 指向 RARITY[2].w */
        "price": 2000000, /* 军团（旧流程）·rarity()：公式参数 price〔字段 price〕 ｜ 指向 RARITY[2].price */
      },
      "4": {
        "q": 4, /* 军团（旧流程）·rarity()：公式参数 q〔字段 q〕 ｜ 指向 RARITY[3].q */
        "w": 3, /* 军团（旧流程）·rarity()：权重 ｜ 指向 RARITY[3].w */
        "price": 80000000, /* 军团（旧流程）·rarity()：公式参数 price〔字段 price〕 ｜ 指向 RARITY[3].price */
      },
    },
    "poolMax": 12, /* 军团（旧流程）·poolMax()：魔将容量 ｜ 指向 POOL_MAX */
    "gear": {
      "w1": {
        "q": 1, /* 装备「锈铁剑」：公式参数 q ｜ 指向 GEAR[0].q */
        "atk": 0.04, /* 装备「锈铁剑」：攻击力 ｜ 指向 GEAR[0].atk */
      },
      "w2": {
        "q": 2, /* 装备「断界刀」：公式参数 q ｜ 指向 GEAR[1].q */
        "atk": 0.09, /* 装备「断界刀」：攻击力 ｜ 指向 GEAR[1].atk */
      },
      "w3": {
        "q": 3, /* 装备「噬星剑」：公式参数 q ｜ 指向 GEAR[2].q */
        "atk": 0.16, /* 装备「噬星剑」：攻击力 ｜ 指向 GEAR[2].atk */
      },
      "w4": {
        "q": 4, /* 装备「无相刃」：公式参数 q ｜ 指向 GEAR[3].q */
        "atk": 0.26, /* 装备「无相刃」：攻击力 ｜ 指向 GEAR[3].atk */
      },
      "a1": {
        "q": 1, /* 装备「影皮甲」：公式参数 q ｜ 指向 GEAR[4].q */
        "def": 0.06, /* 装备「影皮甲」：防御值 ｜ 指向 GEAR[4].def */
      },
      "a2": {
        "q": 2, /* 装备「千界鳞衣」：公式参数 q ｜ 指向 GEAR[5].q */
        "def": 0.12, /* 装备「千界鳞衣」：防御值 ｜ 指向 GEAR[5].def */
      },
      "a3": {
        "q": 3, /* 装备「不灭骨铠」：公式参数 q ｜ 指向 GEAR[6].q */
        "def": 0.2, /* 装备「不灭骨铠」：防御值 ｜ 指向 GEAR[6].def */
      },
      "a4": {
        "q": 4, /* 装备「道纹法袍」：公式参数 q ｜ 指向 GEAR[7].q */
        "def": 0.3, /* 装备「道纹法袍」：防御值 ｜ 指向 GEAR[7].def */
      },
      "t1": {
        "q": 1, /* 装备「灰石印」：公式参数 q ｜ 指向 GEAR[8].q */
        "ins": 0.06, /* 装备「灰石印」：公式参数 ins ｜ 指向 GEAR[8].ins */
      },
      "t2": {
        "q": 2, /* 装备「照夜灯」：公式参数 q ｜ 指向 GEAR[9].q */
        "ins": 0.13, /* 装备「照夜灯」：公式参数 ins ｜ 指向 GEAR[9].ins */
      },
      "t3": {
        "q": 3, /* 装备「轮回镜」：公式参数 q ｜ 指向 GEAR[10].q */
        "ins": 0.22, /* 装备「轮回镜」：公式参数 ins ｜ 指向 GEAR[10].ins */
      },
      "t4": {
        "q": 4, /* 装备「门之影」：公式参数 q ｜ 指向 GEAR[11].q */
        "ins": 0.35, /* 装备「门之影」：公式参数 ins ｜ 指向 GEAR[11].ins */
      },
    },
    "styleSkills": {
      "sword": {
        "3": {
          "r": 3, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.sword[0].r */
          "fx": {
            "huntRate": 0.05, /* 军团（旧流程）·styleSkills()：公式参数 huntRate〔字段 huntRate〕 ｜ 指向 STYLE_SKILLS.sword[0].fx.huntRate */
          },
        },
        "6": {
          "r": 6, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.sword[1].r */
          "fx": {
            "legionPow": 0.1, /* 军团（旧流程）·styleSkills()：公式参数 legionPow〔字段 legionPow〕 ｜ 指向 STYLE_SKILLS.sword[1].fx.legionPow */
          },
        },
        "9": {
          "r": 9, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.sword[2].r */
          "fx": {
            "huntReward": 0.25, /* 军团（旧流程）·styleSkills()：公式参数 huntReward〔字段 huntReward〕 ｜ 指向 STYLE_SKILLS.sword[2].fx.huntReward */
          },
        },
      },
      "blade": {
        "3": {
          "r": 3, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.blade[0].r */
          "fx": {
            "click": 0.08, /* 军团（旧流程）·styleSkills()：点击收益加成 ｜ 指向 STYLE_SKILLS.blade[0].fx.click */
          },
        },
        "6": {
          "r": 6, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.blade[1].r */
          "fx": {
            "huntReward": 0.12, /* 军团（旧流程）·styleSkills()：公式参数 huntReward〔字段 huntReward〕 ｜ 指向 STYLE_SKILLS.blade[1].fx.huntReward */
          },
        },
        "9": {
          "r": 9, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.blade[2].r */
          "fx": {
            "click": 0.2, /* 军团（旧流程）·styleSkills()：点击收益加成 ｜ 指向 STYLE_SKILLS.blade[2].fx.click */
          },
        },
      },
      "magic": {
        "3": {
          "r": 3, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.magic[0].r */
          "fx": {
            "speed": 0.08, /* 军团（旧流程）·styleSkills()：公式参数 speed〔字段 speed〕 ｜ 指向 STYLE_SKILLS.magic[0].fx.speed */
          },
        },
        "6": {
          "r": 6, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.magic[1].r */
          "fx": {
            "insight": 0.12, /* 军团（旧流程）·styleSkills()：公式参数 insight〔字段 insight〕 ｜ 指向 STYLE_SKILLS.magic[1].fx.insight */
          },
        },
        "9": {
          "r": 9, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.magic[2].r */
          "fx": {
            "convert": 0.12, /* 军团（旧流程）·styleSkills()：公式参数 convert〔字段 convert〕 ｜ 指向 STYLE_SKILLS.magic[2].fx.convert */
          },
        },
      },
      "mech": {
        "3": {
          "r": 3, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.mech[0].r */
          "fx": {
            "speed": 0.1, /* 军团（旧流程）·styleSkills()：公式参数 speed〔字段 speed〕 ｜ 指向 STYLE_SKILLS.mech[0].fx.speed */
          },
        },
        "6": {
          "r": 6, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.mech[1].r */
          "fx": {
            "sub": 0.15, /* 军团（旧流程）·styleSkills()：公式参数 sub〔字段 sub〕 ｜ 指向 STYLE_SKILLS.mech[1].fx.sub */
          },
        },
        "9": {
          "r": 9, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.mech[2].r */
          "fx": {
            "cost": 0.08, /* 军团（旧流程）·styleSkills()：建造花费 ｜ 指向 STYLE_SKILLS.mech[2].fx.cost */
          },
        },
      },
      "shinto": {
        "3": {
          "r": 3, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.shinto[0].r */
          "fx": {
            "fac": 0.08, /* 军团（旧流程）·styleSkills()：公式参数 fac〔字段 fac〕 ｜ 指向 STYLE_SKILLS.shinto[0].fx.fac */
          },
        },
        "6": {
          "r": 6, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.shinto[1].r */
          "fx": {
            "host": 0.15, /* 军团（旧流程）·styleSkills()：公式参数 host〔字段 host〕 ｜ 指向 STYLE_SKILLS.shinto[1].fx.host */
          },
        },
        "9": {
          "r": 9, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.shinto[2].r */
          "fx": {
            "event": 0.15, /* 军团（旧流程）·styleSkills()：公式参数 event〔字段 event〕 ｜ 指向 STYLE_SKILLS.shinto[2].fx.event */
          },
        },
      },
      "body": {
        "3": {
          "r": 3, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.body[0].r */
          "fx": {
            "click": 0.1, /* 军团（旧流程）·styleSkills()：点击收益加成 ｜ 指向 STYLE_SKILLS.body[0].fx.click */
          },
        },
        "6": {
          "r": 6, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.body[1].r */
          "fx": {
            "loyal": 0.2, /* 军团（旧流程）·styleSkills()：公式参数 loyal〔字段 loyal〕 ｜ 指向 STYLE_SKILLS.body[1].fx.loyal */
          },
        },
        "9": {
          "r": 9, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.body[2].r */
          "fx": {
            "click": 0.25, /* 军团（旧流程）·styleSkills()：点击收益加成 ｜ 指向 STYLE_SKILLS.body[2].fx.click */
          },
        },
      },
      "alchemy": {
        "3": {
          "r": 3, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.alchemy[0].r */
          "fx": {
            "pipe": 0.06, /* 军团（旧流程）·styleSkills()：公式参数 pipe〔字段 pipe〕 ｜ 指向 STYLE_SKILLS.alchemy[0].fx.pipe */
          },
        },
        "6": {
          "r": 6, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.alchemy[1].r */
          "fx": {
            "convert": 0.08, /* 军团（旧流程）·styleSkills()：公式参数 convert〔字段 convert〕 ｜ 指向 STYLE_SKILLS.alchemy[1].fx.convert */
          },
        },
        "9": {
          "r": 9, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.alchemy[2].r */
          "fx": {
            "pipe": 0.15, /* 军团（旧流程）·styleSkills()：公式参数 pipe〔字段 pipe〕 ｜ 指向 STYLE_SKILLS.alchemy[2].fx.pipe */
          },
        },
      },
      "music": {
        "3": {
          "r": 3, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.music[0].r */
          "fx": {
            "loyal": 0.15, /* 军团（旧流程）·styleSkills()：公式参数 loyal〔字段 loyal〕 ｜ 指向 STYLE_SKILLS.music[0].fx.loyal */
          },
        },
        "6": {
          "r": 6, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.music[1].r */
          "fx": {
            "event": 0.08, /* 军团（旧流程）·styleSkills()：公式参数 event〔字段 event〕 ｜ 指向 STYLE_SKILLS.music[1].fx.event */
          },
        },
        "9": {
          "r": 9, /* 军团（旧流程）·styleSkills()：范围半径 ｜ 指向 STYLE_SKILLS.music[2].r */
          "fx": {
            "event": 0.2, /* 军团（旧流程）·styleSkills()：公式参数 event〔字段 event〕 ｜ 指向 STYLE_SKILLS.music[2].fx.event */
          },
        },
      },
    },
    "gearBonus": {
      "atk": 0, /* 军团（旧流程）·gearBonus()：攻击力 ｜ 指向 主程序 L4098 */
      "def": 0, /* 军团（旧流程）·gearBonus()：防御值 ｜ 指向 主程序 L4098 */
      "ins": 0, /* 军团（旧流程）·gearBonus()：公式参数 ins〔字段 ins〕 ｜ 指向 主程序 L4098 */
    },
    "skillBonus": {
      "huntRate": 0, /* 军团（旧流程）·skillBonus()：公式参数 huntRate〔字段 huntRate〕 ｜ 指向 主程序 L4109 */
      "legionPow": 0, /* 军团（旧流程）·skillBonus()：公式参数 legionPow〔字段 legionPow〕 ｜ 指向 主程序 L4109 */
      "huntReward": 0, /* 军团（旧流程）·skillBonus()：公式参数 huntReward〔字段 huntReward〕 ｜ 指向 主程序 L4109 */
      "click": 0, /* 军团（旧流程）·skillBonus()：点击收益加成 ｜ 指向 主程序 L4109 */
      "speed": 0, /* 军团（旧流程）·skillBonus()：公式参数 speed〔字段 speed〕 ｜ 指向 主程序 L4109 */
      "insight": 0, /* 军团（旧流程）·skillBonus()：公式参数 insight〔字段 insight〕 ｜ 指向 主程序 L4109 */
      "convert": 0, /* 军团（旧流程）·skillBonus()：公式参数 convert〔字段 convert〕 ｜ 指向 主程序 L4109 */
      "sub": 0, /* 军团（旧流程）·skillBonus()：公式参数 sub〔字段 sub〕 ｜ 指向 主程序 L4109 */
      "cost": 0, /* 军团（旧流程）·skillBonus()：建造花费 ｜ 指向 主程序 L4109 */
      "fac": 0, /* 军团（旧流程）·skillBonus()：公式参数 fac〔字段 fac〕 ｜ 指向 主程序 L4109 */
      "host": 0, /* 军团（旧流程）·skillBonus()：公式参数 host〔字段 host〕 ｜ 指向 主程序 L4109 */
      "event": 0, /* 军团（旧流程）·skillBonus()：公式参数 event〔字段 event〕 ｜ 指向 主程序 L4109 */
      "loyal": 0, /* 军团（旧流程）·skillBonus()：公式参数 loyal〔字段 loyal〕 ｜ 指向 主程序 L4109 */
      "sk_r_": 9, /* 军团（旧流程）·skillBonus()：九阶大招要誓死忠诚 ｜ 指向 主程序 L4115 */
      "g_loyal_": 90, /* 军团（旧流程）·skillBonus()：九阶大招要誓死忠诚 ｜ 指向 主程序 L4115 */
    },
    "teamBonus": {
      "convert": 0, /* 军团（旧流程）·teamBonus()：公式参数 convert〔字段 convert〕 ｜ 指向 主程序 L4122 */
      "hunt": 0, /* 军团（旧流程）·teamBonus()：公式参数 hunt〔字段 hunt〕 ｜ 指向 主程序 L4122 */
      "legion": 0, /* 军团（旧流程）·teamBonus()：公式参数 legion〔字段 legion〕 ｜ 指向 主程序 L4122 */
      "ids_length_": 3, /* 军团（旧流程）·teamBonus()：公式参数 ids_length_〔字段 ids_length_〕 ｜ 指向 主程序 L4126 */
      "out_convert": 0.1, /* 军团（旧流程）·teamBonus()：公式参数 out_convert〔字段 out_convert〕 ｜ 指向 主程序 L4127 */
      "out_convert_v2": 0.1, /* 军团（旧流程）·teamBonus()：公式参数 out_convert_v2〔字段 out_convert_v2〕 ｜ 指向 主程序 L4129 */
      "new_Set_styles_size_": 3, /* 军团（旧流程）·teamBonus()：公式参数 new_Set_styles_size_〔字段 new_Set_styles_size_〕 ｜ 指向 主程序 L4130 */
      "out_hunt": 0.1, /* 军团（旧流程）·teamBonus()：公式参数 out_hunt〔字段 out_hunt〕 ｜ 指向 主程序 L4130 */
    },
    "teamAdd": {
      "t_ids_length_": 3, /* 军团（旧流程）·teamAdd()：目标属性：ids_length_〔字段 t_ids_length_〕 ｜ 指向 主程序 L4138 */
      "operand": 1, /* 军团（旧流程）·teamAdd()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4141 */
    },
    "rollGear": {
      "operand": 1, /* 军团（旧流程）·rollGear()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4152 */
    },
    "refreshPool": {
      "cd": 0, /* 军团（旧流程）·refreshPool()：冷却（秒） ｜ 指向 主程序 L4158 */
      "operand": 0, /* 军团（旧流程）·refreshPool()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4160 */
      "value": 0, /* 军团（旧流程）·refreshPool()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4160 */
      "operand_v2": 600, /* 军团（旧流程）·refreshPool()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L4160 */
      "S_layer_": 1, /* 军团（旧流程）·refreshPool()：状态/资源门槛：layer〔字段 S_layer_〕 ｜ 指向 主程序 L4160 */
      "S_pool_refresh_": 1, /* 军团（旧流程）·refreshPool()：状态/资源门槛：pool_refresh〔字段 S_pool_refresh_〕 ｜ 指向 主程序 L4160 */
      "operand_v3": 0, /* 军团（旧流程）·refreshPool()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L4161 */
      "spendResArg1": 0, /* 军团（旧流程）·refreshPool()：公式参数 spendResArg1〔字段 spendResArg1〕 ｜ 指向 主程序 L4161 */
      "operand_v4": 1, /* 军团（旧流程）·refreshPool()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L4162 */
    },
    "recruitPool": {
      "operand": 0, /* 军团（旧流程）·recruitPool()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4177 */
      "spendResArg1": 0, /* 军团（旧流程）·recruitPool()：公式参数 spendResArg1〔字段 spendResArg1〕 ｜ 指向 主程序 L4180 */
      "spliceArg2": 1, /* 军团（旧流程）·recruitPool()：公式参数 spliceArg2〔字段 spliceArg2〕 ｜ 指向 主程序 L4184 */
    },
    "releaseGear": {
      "operand": 1, /* 军团（旧流程）·releaseGear()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4193 */
    },
    "equipGear": {
      "operand": 1, /* 军团（旧流程）·equipGear()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4201 */
      "S_gear_gearId_": 0, /* 军团（旧流程）·equipGear()：状态/资源门槛：gear_gearId〔字段 S_gear_gearId_〕 ｜ 指向 主程序 L4202 */
    },
    "unequipGear": {
      "operand": 1, /* 军团（旧流程）·unequipGear()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4210 */
    },
    "generalQuestResolve": {
      "step": 0, /* 军团（旧流程）·generalQuestResolve()：公式参数 step〔字段 step〕 ｜ 指向 主程序 L4222 */
      "g_loyal_": 8, /* 军团（旧流程）·generalQuestResolve()：公式参数 g_loyal_〔字段 g_loyal_〕 ｜ 指向 主程序 L4225 */
      "clampArg2": 0, /* 军团（旧流程）·generalQuestResolve()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L4225 */
      "clampArg3": 100, /* 军团（旧流程）·generalQuestResolve()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L4225 */
      "operand": 0.5, /* 军团（旧流程）·generalQuestResolve()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4225 */
      "g_loyal__v2": 12, /* 军团（旧流程）·generalQuestResolve()：公式参数 g_loyal__v2〔字段 g_loyal__v2〕 ｜ 指向 主程序 L4226 */
      "clampArg2_v2": 0, /* 军团（旧流程）·generalQuestResolve()：公式参数 clampArg2_v2〔字段 clampArg2_v2〕 ｜ 指向 主程序 L4226 */
      "clampArg3_v2": 100, /* 军团（旧流程）·generalQuestResolve()：公式参数 clampArg3_v2〔字段 clampArg3_v2〕 ｜ 指向 主程序 L4226 */
      "g_loyal__v3": 20, /* 军团（旧流程）·generalQuestResolve()：公式参数 g_loyal__v3〔字段 g_loyal__v3〕 ｜ 指向 主程序 L4227 */
      "clampArg2_v3": 0, /* 军团（旧流程）·generalQuestResolve()：公式参数 clampArg2_v3〔字段 clampArg2_v3〕 ｜ 指向 主程序 L4227 */
      "clampArg3_v3": 100, /* 军团（旧流程）·generalQuestResolve()：公式参数 clampArg3_v3〔字段 clampArg3_v3〕 ｜ 指向 主程序 L4227 */
      "g_dims_": 1, /* 军团（旧流程）·generalQuestResolve()：公式参数 g_dims_〔字段 g_dims_〕 ｜ 指向 主程序 L4227 */
      "clampArg2_v4": 1, /* 军团（旧流程）·generalQuestResolve()：公式参数 clampArg2_v4〔字段 clampArg2_v4〕 ｜ 指向 主程序 L4227 */
      "clampArg3_v4": 12, /* 军团（旧流程）·generalQuestResolve()：公式参数 clampArg3_v4〔字段 clampArg3_v4〕 ｜ 指向 主程序 L4227 */
      "g_quest_step_": 3, /* 军团（旧流程）·generalQuestResolve()：公式参数 g_quest_step_〔字段 g_quest_step_〕 ｜ 指向 主程序 L4229 */
      "g_loyal__v4": 65, /* 军团（旧流程）·generalQuestResolve()：公式参数 g_loyal__v4〔字段 g_loyal__v4〕 ｜ 指向 主程序 L4231 */
      "g_loyal": 100, /* 军团（旧流程）·generalQuestResolve()：公式参数 g_loyal〔字段 g_loyal〕 ｜ 指向 主程序 L4232 */
    },
    "traits": {
      "0": {
        "loyalMod": -1, /* 军团（旧流程）·traits()：公式参数 loyalMod〔字段 loyalMod〕 ｜ 指向 GEN_TRAITS[0].loyalMod */
      },
      "1": {
        "loyalMod": 1, /* 军团（旧流程）·traits()：公式参数 loyalMod〔字段 loyalMod〕 ｜ 指向 GEN_TRAITS[1].loyalMod */
      },
      "2": {
        "loyalMod": 0, /* 军团（旧流程）·traits()：公式参数 loyalMod〔字段 loyalMod〕 ｜ 指向 GEN_TRAITS[2].loyalMod */
      },
      "3": {
        "loyalMod": 2, /* 军团（旧流程）·traits()：公式参数 loyalMod〔字段 loyalMod〕 ｜ 指向 GEN_TRAITS[3].loyalMod */
      },
      "4": {
        "loyalMod": -2, /* 军团（旧流程）·traits()：公式参数 loyalMod〔字段 loyalMod〕 ｜ 指向 GEN_TRAITS[4].loyalMod */
      },
      "5": {
        "loyalMod": 0, /* 军团（旧流程）·traits()：公式参数 loyalMod〔字段 loyalMod〕 ｜ 指向 GEN_TRAITS[5].loyalMod */
      },
      "6": {
        "loyalMod": 1, /* 军团（旧流程）·traits()：公式参数 loyalMod〔字段 loyalMod〕 ｜ 指向 GEN_TRAITS[6].loyalMod */
      },
      "7": {
        "loyalMod": -1, /* 军团（旧流程）·traits()：公式参数 loyalMod〔字段 loyalMod〕 ｜ 指向 GEN_TRAITS[7].loyalMod */
      },
    },
    "quality": {
      "1": {
        "dim": 4, /* 军团（旧流程）·quality()：公式参数 dim〔字段 dim〕 ｜ 指向 GEN_QUALITY[1].dim */
      },
      "2": {
        "dim": 6, /* 军团（旧流程）·quality()：公式参数 dim〔字段 dim〕 ｜ 指向 GEN_QUALITY[2].dim */
      },
      "3": {
        "dim": 9, /* 军团（旧流程）·quality()：公式参数 dim〔字段 dim〕 ｜ 指向 GEN_QUALITY[3].dim */
      },
      "4": {
        "dim": 12, /* 军团（旧流程）·quality()：公式参数 dim〔字段 dim〕 ｜ 指向 GEN_QUALITY[4].dim */
      },
    },
    "genGeneral": {
      "Q_dim_": 3, /* 军团（旧流程）·genGeneral()：公式参数 Q_dim_〔字段 Q_dim_〕 ｜ 指向 主程序 L4369 */
      "operand": 3, /* 军团（旧流程）·genGeneral()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4371 */
      "operand_v2": 2, /* 军团（旧流程）·genGeneral()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L4371 */
      "rank": 0, /* 军团（旧流程）·genGeneral()：公式参数 rank〔字段 rank〕 ｜ 指向 主程序 L4372 */
      "exp": 0, /* 军团（旧流程）·genGeneral()：公式参数 exp〔字段 exp〕 ｜ 指向 主程序 L4372 */
      "min": 35, /* 军团（旧流程）·genGeneral()：下限 ｜ 指向 主程序 L4373 */
      "max": 60, /* 军团（旧流程）·genGeneral()：上限 ｜ 指向 主程序 L4373 */
      "min_v2": 180, /* 军团（旧流程）·genGeneral()：下限 ｜ 指向 主程序 L4374 */
      "max_v2": 360, /* 军团（旧流程）·genGeneral()：上限 ｜ 指向 主程序 L4374 */
      "step": 0, /* 军团（旧流程）·genGeneral()：公式参数 step〔字段 step〕 ｜ 指向 主程序 L4376 */
    },
    "genCost": {
      "value": 0, /* 军团（旧流程）·genCost()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4380 */
      "value_v2": 1200, /* 军团（旧流程）·genCost()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L4380 */
      "value_v3": 80000, /* 军团（旧流程）·genCost()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L4380 */
      "value_v4": 5000000, /* 军团（旧流程）·genCost()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L4380 */
      "powArg1": 2.2, /* 军团（旧流程）·genCost()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L4380 */
    },
    "summonGeneral": {
      "spendResArg1": 0, /* 军团（旧流程）·summonGeneral()：公式参数 spendResArg1〔字段 spendResArg1〕 ｜ 指向 主程序 L4383 */
      "operand": 0.6, /* 军团（旧流程）·summonGeneral()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4387 */
    },
    "genExpNeed": {
      "operand": 100, /* 军团（旧流程）·genExpNeed()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4396 */
      "powArg1": 2.2, /* 军团（旧流程）·genExpNeed()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L4396 */
      "g_quality_": 3, /* 军团（旧流程）·genExpNeed()：公式参数 g_quality_〔字段 g_quality_〕 ｜ 指向 主程序 L4396 */
      "value": 0.7, /* 军团（旧流程）·genExpNeed()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4396 */
      "g_quality__v2": 2, /* 军团（旧流程）·genExpNeed()：公式参数 g_quality__v2〔字段 g_quality__v2〕 ｜ 指向 主程序 L4396 */
      "value_v2": 1, /* 军团（旧流程）·genExpNeed()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L4396 */
      "value_v3": 1.3, /* 军团（旧流程）·genExpNeed()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L4396 */
    },
    "genTick": {
      "operand": 0.8, /* 军团（旧流程）·genTick()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4401 */
      "operand_v2": 0.5, /* 军团（旧流程）·genTick()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L4402 */
      "operand_v3": 0.6, /* 军团（旧流程）·genTick()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L4403 */
      "operand_v4": 0.3, /* 军团（旧流程）·genTick()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L4404 */
      "g_rank_": 8, /* 军团（旧流程）·genTick()：公式参数 g_rank_〔字段 g_rank_〕 ｜ 指向 主程序 L4406 */
      "g_rank__v2": 8, /* 军团（旧流程）·genTick()：公式参数 g_rank__v2〔字段 g_rank__v2〕 ｜ 指向 主程序 L4408 */
      "g_loyal_": 3, /* 军团（旧流程）·genTick()：公式参数 g_loyal_〔字段 g_loyal_〕 ｜ 指向 主程序 L4409 */
      "clampArg2": 0, /* 军团（旧流程）·genTick()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L4409 */
      "clampArg3": 100, /* 军团（旧流程）·genTick()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L4409 */
      "g_loyal__v2": 50, /* 军团（旧流程）·genTick()：公式参数 g_loyal__v2〔字段 g_loyal__v2〕 ｜ 指向 主程序 L4413 */
      "operand_v5": 0.003, /* 军团（旧流程）·genTick()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L4413 */
      "operand_v6": 0.05, /* 军团（旧流程）·genTick()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L4413 */
      "operand_v7": 0, /* 军团（旧流程）·genTick()：公式系数（第7个）〔字段 operand_v7〕 ｜ 指向 主程序 L4414 */
      "operand_v8": 0, /* 军团（旧流程）·genTick()：公式系数（第8个）〔字段 operand_v8〕 ｜ 指向 主程序 L4415 */
      "value": 0, /* 军团（旧流程）·genTick()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4415 */
      "clampArg2_v2": 0, /* 军团（旧流程）·genTick()：公式参数 clampArg2_v2〔字段 clampArg2_v2〕 ｜ 指向 主程序 L4415 */
      "clampArg3_v2": 100, /* 军团（旧流程）·genTick()：公式参数 clampArg3_v2〔字段 clampArg3_v2〕 ｜ 指向 主程序 L4415 */
      "value_v2": 2, /* 军团（旧流程）·genTick()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L4417 */
      "value_v3": 5, /* 军团（旧流程）·genTick()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L4417 */
      "value_v4": 8, /* 军团（旧流程）·genTick()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L4417 */
      "value_v5": 0, /* 军团（旧流程）·genTick()：公式数值项（第5个）〔字段 value_v5〕 ｜ 指向 主程序 L4417 */
      "operand_v9": 3, /* 军团（旧流程）·genTick()：公式系数（第9个）〔字段 operand_v9〕 ｜ 指向 主程序 L4418 */
      "g_rank__v3": 5, /* 军团（旧流程）·genTick()：公式参数 g_rank__v3〔字段 g_rank__v3〕 ｜ 指向 主程序 L4424 */
      "g_loyal__v3": 25, /* 军团（旧流程）·genTick()：公式参数 g_loyal__v3〔字段 g_loyal__v3〕 ｜ 指向 主程序 L4424 */
      "operand_v10": 0.0012, /* 军团（旧流程）·genTick()：公式系数（第10个）〔字段 operand_v10〕 ｜ 指向 主程序 L4424 */
      "g_rank__v4": 2, /* 军团（旧流程）·genTick()：公式参数 g_rank__v4〔字段 g_rank__v4〕 ｜ 指向 主程序 L4429 */
      "operand_v11": 0.004, /* 军团（旧流程）·genTick()：公式系数（第11个）〔字段 operand_v11〕 ｜ 指向 主程序 L4429 */
      "g_jobEvCd_": 0, /* 军团（旧流程）·genTick()：公式参数 g_jobEvCd_〔字段 g_jobEvCd_〕 ｜ 指向 主程序 L4434 */
      "min": 240, /* 军团（旧流程）·genTick()：下限 ｜ 指向 主程序 L4434 */
      "max": 480, /* 军团（旧流程）·genTick()：上限 ｜ 指向 主程序 L4434 */
    },
    "teachGeneral": {
      "operand": 800, /* 军团（旧流程）·teachGeneral()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4440 */
      "powArg1": 2.5, /* 军团（旧流程）·teachGeneral()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L4440 */
      "S_layer_": 1, /* 军团（旧流程）·teachGeneral()：状态/资源门槛：layer〔字段 S_layer_〕 ｜ 指向 主程序 L4440 */
      "spendResArg1": 0, /* 军团（旧流程）·teachGeneral()：公式参数 spendResArg1〔字段 spendResArg1〕 ｜ 指向 主程序 L4441 */
      "operand_v2": 0.35, /* 军团（旧流程）·teachGeneral()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L4442 */
      "g_loyal_": 4, /* 军团（旧流程）·teachGeneral()：公式参数 g_loyal_〔字段 g_loyal_〕 ｜ 指向 主程序 L4442 */
      "clampArg2": 0, /* 军团（旧流程）·teachGeneral()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L4442 */
      "clampArg3": 100, /* 军团（旧流程）·teachGeneral()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L4442 */
    },
    "giftGeneral": {
      "operand": 5000, /* 军团（旧流程）·giftGeneral()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4448 */
      "powArg1": 3, /* 军团（旧流程）·giftGeneral()：幂运算参数1〔字段 powArg1〕 ｜ 指向 主程序 L4448 */
      "S_layer_": 1, /* 军团（旧流程）·giftGeneral()：状态/资源门槛：layer〔字段 S_layer_〕 ｜ 指向 主程序 L4448 */
      "spendResArg1": 0, /* 军团（旧流程）·giftGeneral()：公式参数 spendResArg1〔字段 spendResArg1〕 ｜ 指向 主程序 L4449 */
      "g_dims_dk_": 1, /* 军团（旧流程）·giftGeneral()：公式参数 g_dims_dk_〔字段 g_dims_dk_〕 ｜ 指向 主程序 L4451 */
      "clampArg2": 1, /* 军团（旧流程）·giftGeneral()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L4451 */
      "clampArg3": 12, /* 军团（旧流程）·giftGeneral()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L4451 */
      "value": 8, /* 军团（旧流程）·giftGeneral()：公式数值项〔字段 value〕 ｜ 指向 主程序 L4452 */
      "value_v2": 5, /* 军团（旧流程）·giftGeneral()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L4452 */
      "clampArg2_v2": 0, /* 军团（旧流程）·giftGeneral()：公式参数 clampArg2_v2〔字段 clampArg2_v2〕 ｜ 指向 主程序 L4452 */
      "clampArg3_v2": 100, /* 军团（旧流程）·giftGeneral()：公式参数 clampArg3_v2〔字段 clampArg3_v2〕 ｜ 指向 主程序 L4452 */
      "value_v3": 8, /* 军团（旧流程）·giftGeneral()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L4453 */
      "value_v4": 5, /* 军团（旧流程）·giftGeneral()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L4453 */
    },
    "chatGeneral": {
      "operand": 0.55, /* 军团（旧流程）·chatGeneral()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4458 */
      "g_loyal_": 3, /* 军团（旧流程）·chatGeneral()：公式参数 g_loyal_〔字段 g_loyal_〕 ｜ 指向 主程序 L4458 */
      "clampArg2": 0, /* 军团（旧流程）·chatGeneral()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L4458 */
      "clampArg3": 100, /* 军团（旧流程）·chatGeneral()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L4458 */
    },
    "assignJob": {
      "min": 120, /* 军团（旧流程）·assignJob()：下限 ｜ 指向 主程序 L4467 */
      "max": 300, /* 军团（旧流程）·assignJob()：上限 ｜ 指向 主程序 L4467 */
    },
    "fireGeneral": {
      "o_loyal_": 3, /* 军团（旧流程）·fireGeneral()：公式参数 o_loyal_〔字段 o_loyal_〕 ｜ 指向 主程序 L4475 */
      "clampArg2": 0, /* 军团（旧流程）·fireGeneral()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L4475 */
      "clampArg3": 100, /* 军团（旧流程）·fireGeneral()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L4475 */
    },
    "devourGeneral": {
      "g_rank_": 4, /* 军团（旧流程）·devourGeneral()：公式参数 g_rank_〔字段 g_rank_〕 ｜ 指向 主程序 L4483 */
      "operand": 0.5, /* 军团（旧流程）·devourGeneral()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4484 */
      "g_rank__v2": 2, /* 军团（旧流程）·devourGeneral()：公式参数 g_rank__v2〔字段 g_rank__v2〕 ｜ 指向 主程序 L4486 */
      "o_loyal_": 15, /* 军团（旧流程）·devourGeneral()：公式参数 o_loyal_〔字段 o_loyal_〕 ｜ 指向 主程序 L4487 */
      "clampArg2": 0, /* 军团（旧流程）·devourGeneral()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L4487 */
      "clampArg3": 100, /* 军团（旧流程）·devourGeneral()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L4487 */
      "g_rank__v3": 8, /* 军团（旧流程）·devourGeneral()：公式参数 g_rank__v3〔字段 g_rank__v3〕 ｜ 指向 主程序 L4488 */
      "g_rank__v4": 2, /* 军团（旧流程）·devourGeneral()：公式参数 g_rank__v4〔字段 g_rank__v4〕 ｜ 指向 主程序 L4489 */
      "operand_v2": 1, /* 军团（旧流程）·devourGeneral()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L4490 */
    },
    "generalLegionBonus": {
      "b": 0, /* 军团（旧流程）·generalLegionBonus()：公式参数 b〔字段 b〕 ｜ 指向 主程序 L4495 */
      "g_rank_": 0.12, /* 军团（旧流程）·generalLegionBonus()：公式参数 g_rank_〔字段 g_rank_〕 ｜ 指向 主程序 L4496 */
      "operand": 1, /* 军团（旧流程）·generalLegionBonus()：公式系数〔字段 operand〕 ｜ 指向 主程序 L4496 */
      "g_dims_": 0.04, /* 军团（旧流程）·generalLegionBonus()：公式参数 g_dims_〔字段 g_dims_〕 ｜ 指向 主程序 L4496 */
      "operand_v2": 1, /* 军团（旧流程）·generalLegionBonus()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L4497 */
    },
    "bestHuntChoice": {
      "best": 0, /* 军团（旧流程）·bestHuntChoice()：公式参数 best〔字段 best〕 ｜ 指向 主程序 L5163 */
      "bestRate": -1, /* 军团（旧流程）·bestHuntChoice()：公式参数 bestRate〔字段 bestRate〕 ｜ 指向 主程序 L5163 */
    },
    "subordinates": {
      "buy": {
        "base": 300000, /* 旧军团下属「buy」：基础值 ｜ 指向 SUB_DEF.buy.base */
      },
      "eat": {
        "base": 500000, /* 旧军团下属「eat」：基础值 ｜ 指向 SUB_DEF.eat.base */
      },
      "admin": {
        "base": 2000000, /* 旧军团下属「admin」：基础值 ｜ 指向 SUB_DEF.admin.base */
      },
      "space": {
        "base": 4000000, /* 潜意识·投放调度：升级底价 ｜ 指向 SUB_DEF.space.base */
      },
      "legion": {
        "base": 3000000, /* 潜意识·军团调度：升级底价 ｜ 指向 SUB_DEF.legion.base */
      },
      "research": {
        "base": 6000000, /* 潜意识·探究调度：升级底价 ｜ 指向 SUB_DEF.research.base */
      },
      "coord": {
        "base": 5000000, /* 潜意识·坐标调度：升级底价 ｜ 指向 SUB_DEF.coord.base */
      },
    },
    "pickHuntChoice": {
      "return": -1, /* 军团（旧流程）·pickHuntChoice()：公式参数 return〔字段 return〕 ｜ 指向 主程序 L5260 */
      "best": -1, /* 军团（旧流程）·pickHuntChoice()：公式参数 best〔字段 best〕 ｜ 指向 主程序 L5264 */
      "bi": 0, /* 军团（旧流程）·pickHuntChoice()：公式参数 bi〔字段 bi〕 ｜ 指向 主程序 L5264 */
      "value": 0.5, /* 军团（旧流程）·pickHuntChoice()：公式数值项〔字段 value〕 ｜ 指向 主程序 L5266 */
      "value_v2": 0.35, /* 军团（旧流程）·pickHuntChoice()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L5266 */
      "choices_length_": 2, /* 军团（旧流程）·pickHuntChoice()：公式参数 choices_length_〔字段 choices_length_〕 ｜ 指向 主程序 L5271 */
    },
    "renderHunts": {
      "operand": 3, /* 军团（旧流程）·renderHunts()：公式系数〔字段 operand〕 ｜ 指向 主程序 L8098 */
      "S_layer_": 1, /* 军团（旧流程）·renderHunts()：状态/资源门槛：layer〔字段 S_layer_〕 ｜ 指向 主程序 L8100 */
      "def_nodes_length_": 1, /* 军团（旧流程）·renderHunts()：公式参数 def_nodes_length_〔字段 def_nodes_length_〕 ｜ 指向 主程序 L8109 */
      "value": 1, /* 军团（旧流程）·renderHunts()：公式数值项〔字段 value〕 ｜ 指向 主程序 L8110 */
      "value_v2": 0, /* 军团（旧流程）·renderHunts()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L8110 */
      "clampArg2": 0, /* 军团（旧流程）·renderHunts()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L8111 */
      "clampArg3": 1, /* 军团（旧流程）·renderHunts()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L8111 */
      "operand_v2": 100, /* 军团（旧流程）·renderHunts()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L8111 */
      "def_nodes_length__v2": 1, /* 军团（旧流程）·renderHunts()：公式参数 def_nodes_length__v2〔字段 def_nodes_length__v2〕 ｜ 指向 主程序 L8120 */
    },
    "teamPicker": {
      "operand": 1, /* 军团（旧流程）·teamPicker()：公式系数〔字段 operand〕 ｜ 指向 主程序 L8316 */
    },
    "renderLegion": {
      "operand": 100, /* 军团（旧流程）·renderLegion()：公式系数〔字段 operand〕 ｜ 指向 主程序 L8555 */
      "S_legion_tier_": 1, /* 军团（旧流程）·renderLegion()：状态/资源门槛：legion_tier〔字段 S_legion_tier_〕 ｜ 指向 主程序 L8556 */
    },
  },
  "targets": {
    "defs": {
      "cave": {
        "small": {
          "w": 60, /* 猎物表「洞天境·小型」：权重 ｜ 指向 TARGET_DEFS.cave[0].w */
          "res": {
            "0": 90, /* 猎物表「洞天境·小型」：各境界资源收益第 1 项 ｜ 指向 TARGET_DEFS.cave[0].res.0 */
            "1": 380, /* 猎物表「洞天境·小型」：各境界资源收益第 2 项 ｜ 指向 TARGET_DEFS.cave[0].res.1 */
          },
          "resist": {
            "0": 24, /* 猎物表「洞天境·小型」：各境界抗性第 1 项 ｜ 指向 TARGET_DEFS.cave[0].resist.0 */
            "1": 70, /* 猎物表「洞天境·小型」：各境界抗性第 2 项 ｜ 指向 TARGET_DEFS.cave[0].resist.1 */
          },
          "civ": 0.15, /* 猎物表「洞天境·小型」：是否文明（1=是，0=否） ｜ 指向 TARGET_DEFS.cave[0].civ */
        },
        "medium": {
          "w": 30, /* 猎物表「洞天境·中型」：权重 ｜ 指向 TARGET_DEFS.cave[1].w */
          "res": {
            "0": 420, /* 猎物表「洞天境·中型」：各境界资源收益第 1 项 ｜ 指向 TARGET_DEFS.cave[1].res.0 */
            "1": 2600, /* 猎物表「洞天境·中型」：各境界资源收益第 2 项 ｜ 指向 TARGET_DEFS.cave[1].res.1 */
          },
          "resist": {
            "0": 200, /* 猎物表「洞天境·中型」：各境界抗性第 1 项 ｜ 指向 TARGET_DEFS.cave[1].resist.0 */
            "1": 620, /* 猎物表「洞天境·中型」：各境界抗性第 2 项 ｜ 指向 TARGET_DEFS.cave[1].resist.1 */
          },
          "civ": 0.75, /* 猎物表「洞天境·中型」：是否文明（1=是，0=否） ｜ 指向 TARGET_DEFS.cave[1].civ */
        },
        "large": {
          "w": 10, /* 猎物表「洞天境·大型」：权重 ｜ 指向 TARGET_DEFS.cave[2].w */
          "res": {
            "0": 4500, /* 猎物表「洞天境·大型」：各境界资源收益第 1 项 ｜ 指向 TARGET_DEFS.cave[2].res.0 */
            "1": 26000, /* 猎物表「洞天境·大型」：各境界资源收益第 2 项 ｜ 指向 TARGET_DEFS.cave[2].res.1 */
          },
          "resist": {
            "0": 1100, /* 猎物表「洞天境·大型」：各境界抗性第 1 项 ｜ 指向 TARGET_DEFS.cave[2].resist.0 */
            "1": 3200, /* 猎物表「洞天境·大型」：各境界抗性第 2 项 ｜ 指向 TARGET_DEFS.cave[2].resist.1 */
          },
          "civ": 1, /* 猎物表「洞天境·大型」：是否文明（1=是，0=否） ｜ 指向 TARGET_DEFS.cave[2].civ */
        },
      },
      "thou": {
        "small": {
          "w": 60, /* 猎物表「千界境·小型」：权重 ｜ 指向 TARGET_DEFS.thou[0].w */
          "res": {
            "0": 7000, /* 猎物表「千界境·小型」：各境界资源收益第 1 项 ｜ 指向 TARGET_DEFS.thou[0].res.0 */
            "1": 30000, /* 猎物表「千界境·小型」：各境界资源收益第 2 项 ｜ 指向 TARGET_DEFS.thou[0].res.1 */
          },
          "resist": {
            "0": 1000, /* 猎物表「千界境·小型」：各境界抗性第 1 项 ｜ 指向 TARGET_DEFS.thou[0].resist.0 */
            "1": 2800, /* 猎物表「千界境·小型」：各境界抗性第 2 项 ｜ 指向 TARGET_DEFS.thou[0].resist.1 */
          },
          "civ": 0.5, /* 猎物表「千界境·小型」：是否文明（1=是，0=否） ｜ 指向 TARGET_DEFS.thou[0].civ */
        },
        "medium": {
          "w": 30, /* 猎物表「千界境·中型」：权重 ｜ 指向 TARGET_DEFS.thou[1].w */
          "res": {
            "0": 34000, /* 猎物表「千界境·中型」：各境界资源收益第 1 项 ｜ 指向 TARGET_DEFS.thou[1].res.0 */
            "1": 180000, /* 猎物表「千界境·中型」：各境界资源收益第 2 项 ｜ 指向 TARGET_DEFS.thou[1].res.1 */
          },
          "resist": {
            "0": 5600, /* 猎物表「千界境·中型」：各境界抗性第 1 项 ｜ 指向 TARGET_DEFS.thou[1].resist.0 */
            "1": 16000, /* 猎物表「千界境·中型」：各境界抗性第 2 项 ｜ 指向 TARGET_DEFS.thou[1].resist.1 */
          },
          "civ": 0.85, /* 猎物表「千界境·中型」：是否文明（1=是，0=否） ｜ 指向 TARGET_DEFS.thou[1].civ */
        },
        "large": {
          "w": 10, /* 猎物表「千界境·大型」：权重 ｜ 指向 TARGET_DEFS.thou[2].w */
          "res": {
            "0": 260000, /* 猎物表「千界境·大型」：各境界资源收益第 1 项 ｜ 指向 TARGET_DEFS.thou[2].res.0 */
            "1": 1400000, /* 猎物表「千界境·大型」：各境界资源收益第 2 项 ｜ 指向 TARGET_DEFS.thou[2].res.1 */
          },
          "resist": {
            "0": 30000, /* 猎物表「千界境·大型」：各境界抗性第 1 项 ｜ 指向 TARGET_DEFS.thou[2].resist.0 */
            "1": 80000, /* 猎物表「千界境·大型」：各境界抗性第 2 项 ｜ 指向 TARGET_DEFS.thou[2].resist.1 */
          },
          "civ": 1, /* 猎物表「千界境·大型」：是否文明（1=是，0=否） ｜ 指向 TARGET_DEFS.thou[2].civ */
        },
      },
      "law": {
        "small": {
          "w": 58, /* 猎物表「法则境·小型」：权重 ｜ 指向 TARGET_DEFS.law[0].w */
          "res": {
            "0": 340000, /* 猎物表「法则境·小型」：各境界资源收益第 1 项 ｜ 指向 TARGET_DEFS.law[0].res.0 */
            "1": 1600000, /* 猎物表「法则境·小型」：各境界资源收益第 2 项 ｜ 指向 TARGET_DEFS.law[0].res.1 */
          },
          "resist": {
            "0": 60000, /* 猎物表「法则境·小型」：各境界抗性第 1 项 ｜ 指向 TARGET_DEFS.law[0].resist.0 */
            "1": 160000, /* 猎物表「法则境·小型」：各境界抗性第 2 项 ｜ 指向 TARGET_DEFS.law[0].resist.1 */
          },
          "civ": 0.6, /* 猎物表「法则境·小型」：是否文明（1=是，0=否） ｜ 指向 TARGET_DEFS.law[0].civ */
        },
        "medium": {
          "w": 32, /* 猎物表「法则境·中型」：权重 ｜ 指向 TARGET_DEFS.law[1].w */
          "res": {
            "0": 2400000, /* 猎物表「法则境·中型」：各境界资源收益第 1 项 ｜ 指向 TARGET_DEFS.law[1].res.0 */
            "1": 12000000, /* 猎物表「法则境·中型」：各境界资源收益第 2 项 ｜ 指向 TARGET_DEFS.law[1].res.1 */
          },
          "resist": {
            "0": 400000, /* 猎物表「法则境·中型」：各境界抗性第 1 项 ｜ 指向 TARGET_DEFS.law[1].resist.0 */
            "1": 1100000, /* 猎物表「法则境·中型」：各境界抗性第 2 项 ｜ 指向 TARGET_DEFS.law[1].resist.1 */
          },
          "civ": 0.9, /* 猎物表「法则境·中型」：是否文明（1=是，0=否） ｜ 指向 TARGET_DEFS.law[1].civ */
        },
        "large": {
          "w": 10, /* 猎物表「法则境·大型」：权重 ｜ 指向 TARGET_DEFS.law[2].w */
          "res": {
            "0": 18000000, /* 猎物表「法则境·大型」：各境界资源收益第 1 项 ｜ 指向 TARGET_DEFS.law[2].res.0 */
            "1": 90000000, /* 猎物表「法则境·大型」：各境界资源收益第 2 项 ｜ 指向 TARGET_DEFS.law[2].res.1 */
          },
          "resist": {
            "0": 2100000, /* 猎物表「法则境·大型」：各境界抗性第 1 项 ｜ 指向 TARGET_DEFS.law[2].resist.0 */
            "1": 6000000, /* 猎物表「法则境·大型」：各境界抗性第 2 项 ｜ 指向 TARGET_DEFS.law[2].resist.1 */
          },
          "civ": 1, /* 猎物表「法则境·大型」：是否文明（1=是，0=否） ｜ 指向 TARGET_DEFS.law[2].civ */
        },
      },
      "chaos": {
        "small": {
          "w": 58, /* 猎物表「混沌境·小型」：权重 ｜ 指向 TARGET_DEFS.chaos[0].w */
          "res": {
            "0": 24000000, /* 猎物表「混沌境·小型」：各境界资源收益第 1 项 ｜ 指向 TARGET_DEFS.chaos[0].res.0 */
            "1": 120000000, /* 猎物表「混沌境·小型」：各境界资源收益第 2 项 ｜ 指向 TARGET_DEFS.chaos[0].res.1 */
          },
          "resist": {
            "0": 5000000, /* 猎物表「混沌境·小型」：各境界抗性第 1 项 ｜ 指向 TARGET_DEFS.chaos[0].resist.0 */
            "1": 14000000, /* 猎物表「混沌境·小型」：各境界抗性第 2 项 ｜ 指向 TARGET_DEFS.chaos[0].resist.1 */
          },
          "civ": 0.4, /* 猎物表「混沌境·小型」：是否文明（1=是，0=否） ｜ 指向 TARGET_DEFS.chaos[0].civ */
        },
        "medium": {
          "w": 32, /* 猎物表「混沌境·中型」：权重 ｜ 指向 TARGET_DEFS.chaos[1].w */
          "res": {
            "0": 160000000, /* 猎物表「混沌境·中型」：各境界资源收益第 1 项 ｜ 指向 TARGET_DEFS.chaos[1].res.0 */
            "1": 800000000, /* 猎物表「混沌境·中型」：各境界资源收益第 2 项 ｜ 指向 TARGET_DEFS.chaos[1].res.1 */
          },
          "resist": {
            "0": 36000000, /* 猎物表「混沌境·中型」：各境界抗性第 1 项 ｜ 指向 TARGET_DEFS.chaos[1].resist.0 */
            "1": 110000000, /* 猎物表「混沌境·中型」：各境界抗性第 2 项 ｜ 指向 TARGET_DEFS.chaos[1].resist.1 */
          },
          "civ": 0.85, /* 猎物表「混沌境·中型」：是否文明（1=是，0=否） ｜ 指向 TARGET_DEFS.chaos[1].civ */
        },
        "large": {
          "w": 10, /* 猎物表「混沌境·大型」：权重 ｜ 指向 TARGET_DEFS.chaos[2].w */
          "res": {
            "0": 1400000000, /* 猎物表「混沌境·大型」：各境界资源收益第 1 项 ｜ 指向 TARGET_DEFS.chaos[2].res.0 */
            "1": 7000000000, /* 猎物表「混沌境·大型」：各境界资源收益第 2 项 ｜ 指向 TARGET_DEFS.chaos[2].res.1 */
          },
          "resist": {
            "0": 190000000, /* 猎物表「混沌境·大型」：各境界抗性第 1 项 ｜ 指向 TARGET_DEFS.chaos[2].resist.0 */
            "1": 600000000, /* 猎物表「混沌境·大型」：各境界抗性第 2 项 ｜ 指向 TARGET_DEFS.chaos[2].resist.1 */
          },
          "civ": 1, /* 猎物表「混沌境·大型」：是否文明（1=是，0=否） ｜ 指向 TARGET_DEFS.chaos[2].civ */
        },
      },
    },
    "civs": {
      "tribal": {
        "w": 2, /* 猎物·civs()：权重 ｜ 指向 CIVS.tribal.w */
        "tier": 1, /* 猎物·civs()：境界等级门槛 ｜ 指向 CIVS.tribal.tier */
      },
      "wudao": {
        "w": 2.2, /* 猎物·civs()：权重 ｜ 指向 CIVS.wudao.w */
        "tier": 2, /* 猎物·civs()：境界等级门槛 ｜ 指向 CIVS.wudao.tier */
      },
      "tech": {
        "w": 2.4, /* 猎物·civs()：权重 ｜ 指向 CIVS.tech.w */
        "tier": 2, /* 猎物·civs()：境界等级门槛 ｜ 指向 CIVS.tech.tier */
      },
      "magic": {
        "w": 2.2, /* 猎物·civs()：权重 ｜ 指向 CIVS.magic.w */
        "tier": 2, /* 猎物·civs()：境界等级门槛 ｜ 指向 CIVS.magic.tier */
      },
      "mech": {
        "w": 1.6, /* 猎物·civs()：权重 ｜ 指向 CIVS.mech.w */
        "tier": 2, /* 猎物·civs()：境界等级门槛 ｜ 指向 CIVS.mech.tier */
      },
      "xiuxian": {
        "w": 1.7, /* 猎物·civs()：权重 ｜ 指向 CIVS.xiuxian.w */
        "tier": 3, /* 猎物·civs()：境界等级门槛 ｜ 指向 CIVS.xiuxian.tier */
      },
      "shinto": {
        "w": 1.3, /* 猎物·civs()：权重 ｜ 指向 CIVS.shinto.w */
        "tier": 3, /* 猎物·civs()：境界等级门槛 ｜ 指向 CIVS.shinto.tier */
      },
      "void": {
        "w": 0.9, /* 猎物·civs()：权重 ｜ 指向 CIVS.void.w */
        "tier": 3, /* 猎物·civs()：境界等级门槛 ｜ 指向 CIVS.void.tier */
      },
      "honghuang": {
        "w": 0.3, /* 猎物·civs()：权重 ｜ 指向 CIVS.honghuang.w */
        "tier": 4, /* 猎物·civs()：境界等级门槛 ｜ 指向 CIVS.honghuang.tier */
      },
    },
    "genTarget": {
      "operand": 1, /* 猎物·genTarget()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3144 */
      "value": 100, /* 猎物·genTarget()：公式数值项〔字段 value〕 ｜ 指向 主程序 L3149 */
      "operand_v2": 3, /* 猎物·genTarget()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L3149 */
      "min": 12, /* 猎物·genTarget()：下限 ｜ 指向 主程序 L3150 */
      "max": 30, /* 猎物·genTarget()：上限 ｜ 指向 主程序 L3150 */
      "value_v2": 1.3, /* 猎物·genTarget()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L3150 */
      "value_v3": 1, /* 猎物·genTarget()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L3150 */
      "value_v4": 1.25, /* 猎物·genTarget()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L3151 */
      "operand_v3": 0.35, /* 猎物·genTarget()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L3152 */
      "value_v5": 0.35, /* 猎物·genTarget()：公式数值项（第5个）〔字段 value_v5〕 ｜ 指向 主程序 L3155 */
      "value_v6": 1, /* 猎物·genTarget()：公式数值项（第6个）〔字段 value_v6〕 ｜ 指向 主程序 L3155 */
      "operand_v4": 4, /* 猎物·genTarget()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L3156 */
      "operand_v5": 4, /* 猎物·genTarget()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L3156 */
      "prog": 0, /* 猎物·genTarget()：公式参数 prog〔字段 prog〕 ｜ 指向 主程序 L3157 */
      "operand_v6": 0.18, /* 猎物·genTarget()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L3157 */
    },
    "targetCap": {
      "operand": 16, /* 猎物·targetCap()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3161 */
    },
    "ensureTargets": {
      "operand": 0, /* 猎物·ensureTargets()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3167 */
      "operand_v2": 0.09, /* 猎物·ensureTargets()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L3167 */
    },
    "absorbGainOf": {
      "t_value_": 1.25, /* 猎物·absorbGainOf()：目标属性：value_〔字段 t_value_〕 ｜ 指向 主程序 L3183 */
    },
    "tryAbsorb": {
      "operand": 0, /* 猎物·tryAbsorb()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3187 */
      "S_absorbCd_": 0, /* 猎物·tryAbsorb()：状态/资源门槛：absorbCd〔字段 S_absorbCd_〕 ｜ 指向 主程序 L3192 */
      "spliceArg2": 1, /* 猎物·tryAbsorb()：公式参数 spliceArg2〔字段 spliceArg2〕 ｜ 指向 主程序 L3193 */
      "operand_v2": 1, /* 猎物·tryAbsorb()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L3193 */
      "value": 1, /* 猎物·tryAbsorb()：公式数值项〔字段 value〕 ｜ 指向 主程序 L3193 */
      "value_v2": 0, /* 猎物·tryAbsorb()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L3193 */
      "S_absorbCd": 10, /* 猎物·tryAbsorb()：公式参数 S_absorbCd〔字段 S_absorbCd〕 ｜ 指向 主程序 L3195 */
      "operand_v3": 0.4, /* 猎物·tryAbsorb()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L3199 */
      "laterArg2": 2, /* 猎物·tryAbsorb()：公式参数 laterArg2〔字段 laterArg2〕 ｜ 指向 主程序 L3199 */
      "operand_v4": 0.04, /* 猎物·tryAbsorb()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L3200 */
      "operand_v5": 1, /* 猎物·tryAbsorb()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L3200 */
      "S_layer_": 2, /* 猎物·tryAbsorb()：状态/资源门槛：layer〔字段 S_layer_〕 ｜ 指向 主程序 L3200 */
      "value_v3": 1, /* 猎物·tryAbsorb()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L3200 */
      "value_v4": 0, /* 猎物·tryAbsorb()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L3200 */
    },
  },
  "breakthrough": {
    "breakCheck": {
      "LAYERS_length_": 1, /* 突破·breakCheck()：公式参数 LAYERS_length_〔字段 LAYERS_length_〕 ｜ 指向 主程序 L3293 */
    },
    "doBreak": {
      "maxArg1": 4, /* 突破·doBreak()：上限参数1〔字段 maxArg1〕 ｜ 指向 主程序 L3309 */
      "S_daohen_": 8, /* 突破·doBreak()：状态/资源门槛：daohen〔字段 S_daohen_〕 ｜ 指向 主程序 L3309 */
      "operand": 0.45, /* 突破·doBreak()：公式系数〔字段 operand〕 ｜ 指向 主程序 L3309 */
      "S_totalEarned_L_": 1000000, /* 突破·doBreak()：状态/资源门槛：totalEarned_L〔字段 S_totalEarned_L_〕 ｜ 指向 主程序 L3309 */
      "powArg2": 0.2, /* 突破·doBreak()：幂运算参数2〔字段 powArg2〕 ｜ 指向 主程序 L3309 */
      "operand_v2": 1, /* 突破·doBreak()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L3310 */
      "bDefs_L_1_0_cost_": 20, /* 突破·doBreak()：建筑数值：L_1_0_cost_〔字段 bDefs_L_1_0_cost_〕 ｜ 指向 主程序 L3318 */
      "operand_v3": 1, /* 突破·doBreak()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L3318 */
      "operand_v4": 1, /* 突破·doBreak()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L3324 */
      "S_layer_": 1, /* 突破·doBreak()：状态/资源门槛：layer〔字段 S_layer_〕 ｜ 指向 主程序 L3326 */
      "laterArg2": 6, /* 突破·doBreak()：公式参数 laterArg2〔字段 laterArg2〕 ｜ 指向 主程序 L3331 */
    },
  },
  "story": {
    "huntChains": {
      "xiuxian_stage": {
        "doneMul": 1.9, /* 围猎链「登仙台」：完成后的倍率 ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].doneMul */
        "nodes": {
          "0": {
            "at": 8, /* 围猎链「登仙台」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[0].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.75, /* 围猎链「登仙台」：公式数值项 ｜ 指向 主程序 L3536 */
                },
                "fail": {
                  "t_resistance_": 0.1, /* 围猎链「登仙台」：目标属性：resistance_ ｜ 指向 主程序 L3538 */
                },
              },
              "1": {
                "rate": {
                  "ratePwArg2": 1.6, /* 围猎链「登仙台」：成功率幂参数2 ｜ 指向 主程序 L3539 */
                },
                "success": {
                  "t_resistance": 0.9, /* 围猎链「登仙台」：目标属性：resistance ｜ 指向 主程序 L3540 */
                },
                "fail": {
                  "t_resistance": 1.25, /* 围猎链「登仙台」：目标属性：resistance ｜ 指向 主程序 L3541 */
                  "h_step": 0, /* 围猎链「登仙台」：每步推进量 ｜ 指向 主程序 L3541 */
                },
              },
            },
          },
          "1": {
            "at": 25, /* 围猎链「登仙台」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[1].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.5, /* 围猎链「登仙台」：公式数值项 ｜ 指向 主程序 L3546 */
                },
                "fail": {
                  "h_step_": 1, /* 围猎链「登仙台」：公式参数 h_step_ ｜ 指向 主程序 L3548 */
                  "minArg2": 4, /* 围猎链「登仙台」：下限参数2 ｜ 指向 主程序 L3548 */
                },
              },
            },
          },
          "2": {
            "at": 30, /* 围猎链「登仙台」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[2].at */
            "choices": {
              "0": {
                "rate": {
                  "ratePwArg2": 1.1, /* 围猎链「登仙台」：成功率幂参数2 ｜ 指向 主程序 L3555 */
                },
                "fail": {
                  "t_prog": 0.8, /* 围猎链「登仙台」：目标属性：prog ｜ 指向 主程序 L3557 */
                  "h_step": 2, /* 围猎链「登仙台」：每步推进量 ｜ 指向 主程序 L3557 */
                },
              },
              "1": {
                "rate": {
                  "value": 0.85, /* 围猎链「登仙台」：公式数值项 ｜ 指向 主程序 L3558 */
                  "value_v2": 0.4, /* 围猎链「登仙台」：公式数值项（第2个） ｜ 指向 主程序 L3558 */
                },
                "fail": {
                  "t_resistance": 1.4, /* 围猎链「登仙台」：目标属性：resistance ｜ 指向 主程序 L3560 */
                },
              },
            },
          },
          "3": {
            "at": 25, /* 围猎链「登仙台」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[3].at */
            "choices": {
              "1": {
                "rate": {
                  "ratePwArg2": 2.2, /* 围猎链「登仙台」：成功率幂参数2 ｜ 指向 主程序 L3567 */
                },
                "fail": {
                  "h_step": 3, /* 围猎链「登仙台」：每步推进量 ｜ 指向 主程序 L3569 */
                },
              },
            },
          },
          "4": {
            "at": 20, /* 围猎链「登仙台」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[4].at */
          },
        },
        "done": {
          "value": 1.4, /* 围猎链「登仙台」：公式数值项 ｜ 指向 主程序 L3575 */
          "value_v2": 0, /* 围猎链「登仙台」：公式数值项（第2个） ｜ 指向 主程序 L3575 */
        },
      },
      "tech_skynet": {
        "doneMul": 1.9, /* 围猎链「天网觉醒」：完成后的倍率 ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].doneMul */
        "nodes": {
          "0": {
            "at": 6, /* 围猎链「天网觉醒」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[0].at */
          },
          "1": {
            "at": 22, /* 围猎链「天网觉醒」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[1].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.7, /* 围猎链「天网觉醒」：公式数值项 ｜ 指向 主程序 L3590 */
                },
                "fail": {
                  "t_resistance": 1.2, /* 围猎链「天网觉醒」：目标属性：resistance ｜ 指向 主程序 L3592 */
                },
              },
              "1": {
                "rate": {
                  "value": 0.45, /* 围猎链「天网觉醒」：公式数值项 ｜ 指向 主程序 L3593 */
                },
                "fail": {
                  "t_resistance": 1.35, /* 围猎链「天网觉醒」：目标属性：resistance ｜ 指向 主程序 L3595 */
                },
              },
            },
          },
          "2": {
            "at": 30, /* 围猎链「天网觉醒」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[2].at */
            "choices": {
              "0": {
                "success": {
                  "t_resistance": 0.35, /* 围猎链「天网觉醒」：目标属性：resistance ｜ 指向 主程序 L3603 */
                },
              },
              "1": {
                "rate": {
                  "ratePwArg2": 1.4, /* 围猎链「天网觉醒」：成功率幂参数2 ｜ 指向 主程序 L3604 */
                },
                "fail": {
                  "t_resistance": 1.5, /* 围猎链「天网觉醒」：目标属性：resistance ｜ 指向 主程序 L3606 */
                  "h_step": 2, /* 围猎链「天网觉醒」：每步推进量 ｜ 指向 主程序 L3606 */
                },
              },
            },
          },
          "3": {
            "at": 22, /* 围猎链「天网觉醒」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[3].at */
          },
        },
        "done": {
          "value": 1.4, /* 围猎链「天网觉醒」：公式数值项 ｜ 指向 主程序 L3614 */
          "value_v2": 0, /* 围猎链「天网觉醒」：公式数值项（第2个） ｜ 指向 主程序 L3614 */
        },
      },
      "magic_tower": {
        "doneMul": 1.9, /* 围猎链「贤者塔之约」：完成后的倍率 ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].doneMul */
        "nodes": {
          "0": {
            "at": 6, /* 围猎链「贤者塔之约」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[0].at */
            "choices": {
              "1": {
                "rate": {
                  "value": 0.6, /* 围猎链「贤者塔之约」：公式数值项 ｜ 指向 主程序 L3625 */
                },
                "fail": {
                  "t_resistance": 1.3, /* 围猎链「贤者塔之约」：目标属性：resistance ｜ 指向 主程序 L3627 */
                },
              },
            },
          },
          "1": {
            "at": 24, /* 围猎链「贤者塔之约」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[1].at */
            "choices": {
              "1": {
                "rate": {
                  "value": 0.55, /* 围猎链「贤者塔之约」：公式数值项 ｜ 指向 主程序 L3634 */
                },
                "fail": {
                  "t_resistance": 1.35, /* 围猎链「贤者塔之约」：目标属性：resistance ｜ 指向 主程序 L3636 */
                },
              },
            },
          },
          "2": {
            "at": 28, /* 围猎链「贤者塔之约」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[2].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.9, /* 围猎链「贤者塔之约」：公式数值项 ｜ 指向 主程序 L3643 */
                  "ratePwArg2": 1.3, /* 围猎链「贤者塔之约」：成功率幂参数2 ｜ 指向 主程序 L3643 */
                },
                "fail": {
                  "t_resistance": 1.2, /* 围猎链「贤者塔之约」：目标属性：resistance ｜ 指向 主程序 L3645 */
                },
              },
            },
          },
          "3": {
            "at": 18, /* 围猎链「贤者塔之约」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[3].at */
          },
        },
        "done": {
          "value": 1.4, /* 围猎链「贤者塔之约」：公式数值项 ｜ 指向 主程序 L3651 */
          "value_v2": 0, /* 围猎链「贤者塔之约」：公式数值项（第2个） ｜ 指向 主程序 L3651 */
        },
      },
      "mech_godhead": {
        "doneMul": 1.9, /* 围猎链「神格零一」：完成后的倍率 ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].doneMul */
        "nodes": {
          "0": {
            "at": 6, /* 围猎链「神格零一」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[0].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.7, /* 围猎链「神格零一」：公式数值项 ｜ 指向 主程序 L3659 */
                },
                "fail": {
                  "t_resistance": 1.2, /* 围猎链「神格零一」：目标属性：resistance ｜ 指向 主程序 L3661 */
                },
              },
            },
          },
          "1": {
            "at": 24, /* 围猎链「神格零一」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[1].at */
            "choices": {
              "1": {
                "rate": {
                  "ratePwArg2": 1.5, /* 围猎链「神格零一」：成功率幂参数2 ｜ 指向 主程序 L3668 */
                },
                "fail": {
                  "t_resistance": 1.4, /* 围猎链「神格零一」：目标属性：resistance ｜ 指向 主程序 L3670 */
                },
              },
            },
          },
          "2": {
            "at": 28, /* 围猎链「神格零一」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[2].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.85, /* 围猎链「神格零一」：公式数值项 ｜ 指向 主程序 L3677 */
                  "value_v2": 0.4, /* 围猎链「神格零一」：公式数值项（第2个） ｜ 指向 主程序 L3677 */
                },
                "success": {
                  "t_resistance": 0.4, /* 围猎链「神格零一」：目标属性：resistance ｜ 指向 主程序 L3678 */
                },
              },
              "1": {
                "rate": {
                  "ratePwArg2": 1.8, /* 围猎链「神格零一」：成功率幂参数2 ｜ 指向 主程序 L3679 */
                },
                "fail": {
                  "t_resistance": 1.5, /* 围猎链「神格零一」：目标属性：resistance ｜ 指向 主程序 L3681 */
                  "h_step": 2, /* 围猎链「神格零一」：每步推进量 ｜ 指向 主程序 L3681 */
                },
              },
            },
          },
          "3": {
            "at": 18, /* 围猎链「神格零一」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[3].at */
          },
        },
        "done": {
          "value": 1.4, /* 围猎链「神格零一」：公式数值项 ｜ 指向 主程序 L3689 */
          "value_v2": 0, /* 围猎链「神格零一」：公式数值项（第2个） ｜ 指向 主程序 L3689 */
        },
      },
      "shinto_incense": {
        "doneMul": 1.9, /* 围猎链「香火之国」：完成后的倍率 ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].doneMul */
        "nodes": {
          "0": {
            "at": 6, /* 围猎链「香火之国」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[0].at */
          },
          "1": {
            "at": 22, /* 围猎链「香火之国」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[1].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.65, /* 围猎链「香火之国」：公式数值项 ｜ 指向 主程序 L3703 */
                },
                "fail": {
                  "t_resistance": 1.25, /* 围猎链「香火之国」：目标属性：resistance ｜ 指向 主程序 L3705 */
                },
              },
              "1": {
                "rate": {
                  "value": 0.55, /* 围猎链「香火之国」：公式数值项 ｜ 指向 主程序 L3706 */
                },
                "fail": {
                  "h_step": 0, /* 围猎链「香火之国」：每步推进量 ｜ 指向 主程序 L3708 */
                },
              },
            },
          },
          "2": {
            "at": 26, /* 围猎链「香火之国」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[2].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.6, /* 围猎链「香火之国」：公式数值项 ｜ 指向 主程序 L3715 */
                },
                "fail": {
                  "t_resistance": 1.3, /* 围猎链「香火之国」：目标属性：resistance ｜ 指向 主程序 L3717 */
                },
              },
              "1": {
                "rate": {
                  "value": 0.4, /* 围猎链「香火之国」：公式数值项 ｜ 指向 主程序 L3718 */
                },
                "fail": {
                  "t_resistance": 1.2, /* 围猎链「香火之国」：目标属性：resistance ｜ 指向 主程序 L3720 */
                },
              },
            },
          },
          "3": {
            "at": 24, /* 围猎链「香火之国」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[3].at */
            "choices": {
              "0": {
                "rate": {
                  "ratePwArg2": 1.15, /* 围猎链「香火之国」：成功率幂参数2 ｜ 指向 主程序 L3727 */
                },
                "fail": {
                  "h_step": 3, /* 围猎链「香火之国」：每步推进量 ｜ 指向 主程序 L3729 */
                },
              },
            },
          },
          "4": {
            "at": 16, /* 围猎链「香火之国」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[4].at */
          },
        },
        "done": {
          "value": 1.4, /* 围猎链「香火之国」：公式数值项 ｜ 指向 主程序 L3737 */
          "value_v2": 0, /* 围猎链「香火之国」：公式数值项（第2个） ｜ 指向 主程序 L3737 */
        },
      },
      "wudao_arena": {
        "doneMul": 1.8, /* 围猎链「万武大会」：完成后的倍率 ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].doneMul */
        "nodes": {
          "0": {
            "at": 6, /* 围猎链「万武大会」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[0].at */
          },
          "1": {
            "at": 20, /* 围猎链「万武大会」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[1].at */
            "choices": {
              "0": {
                "rate": {
                  "ratePwArg2": 1, /* 围猎链「万武大会」：成功率幂参数2 ｜ 指向 主程序 L3752 */
                },
                "fail": {
                  "h_step": 1, /* 围猎链「万武大会」：每步推进量 ｜ 指向 主程序 L3754 */
                },
              },
              "1": {
                "rate": {
                  "value": 0.55, /* 围猎链「万武大会」：公式数值项 ｜ 指向 主程序 L3755 */
                },
                "success": {
                  "t_resistance": 1.2, /* 围猎链「万武大会」：目标属性：resistance ｜ 指向 主程序 L3756 */
                },
                "fail": {
                  "t_resistance": 1.4, /* 围猎链「万武大会」：目标属性：resistance ｜ 指向 主程序 L3757 */
                  "h_step": 0, /* 围猎链「万武大会」：每步推进量 ｜ 指向 主程序 L3757 */
                },
              },
            },
          },
          "2": {
            "at": 15, /* 围猎链「万武大会」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[2].at */
          },
        },
        "done": {
          "value": 1.3, /* 围猎链「万武大会」：公式数值项 ｜ 指向 主程序 L3765 */
          "value_v2": 0, /* 围猎链「万武大会」：公式数值项（第2个） ｜ 指向 主程序 L3765 */
        },
      },
      "honghuang_ziqi": {
        "doneMul": 2.2, /* 围猎链「紫气东来」：完成后的倍率 ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].doneMul */
        "nodes": {
          "0": {
            "at": 8, /* 围猎链「紫气东来」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[0].at */
          },
          "1": {
            "at": 30, /* 围猎链「紫气东来」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[1].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.65, /* 围猎链「紫气东来」：公式数值项 ｜ 指向 主程序 L3780 */
                },
                "success": {
                  "h_vars_qi": 1, /* 围猎链「紫气东来」：公式参数 h_vars_qi ｜ 指向 主程序 L3781 */
                },
                "fail": {
                  "t_resistance": 1.2, /* 围猎链「紫气东来」：目标属性：resistance ｜ 指向 主程序 L3782 */
                  "h_step": 1, /* 围猎链「紫气东来」：每步推进量 ｜ 指向 主程序 L3782 */
                },
              },
              "1": {
                "rate": {
                  "value": 0.5, /* 围猎链「紫气东来」：公式数值项 ｜ 指向 主程序 L3783 */
                },
                "success": {
                  "h_vars_qi": 1, /* 围猎链「紫气东来」：公式参数 h_vars_qi ｜ 指向 主程序 L3784 */
                },
                "fail": {
                  "t_resistance": 1.3, /* 围猎链「紫气东来」：目标属性：resistance ｜ 指向 主程序 L3785 */
                },
              },
            },
          },
          "2": {
            "at": 32, /* 围猎链「紫气东来」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[2].at */
            "choices": {
              "0": {
                "rate": {
                  "ratePwArg2": 2, /* 围猎链「紫气东来」：成功率幂参数2 ｜ 指向 主程序 L3790 */
                },
                "success": {
                  "h_vars_qi": 2, /* 围猎链「紫气东来」：公式参数 h_vars_qi ｜ 指向 主程序 L3791 */
                },
                "fail": {
                  "t_resistance": 1.5, /* 围猎链「紫气东来」：目标属性：resistance ｜ 指向 主程序 L3792 */
                  "h_step": 2, /* 围猎链「紫气东来」：每步推进量 ｜ 指向 主程序 L3792 */
                },
              },
              "1": {
                "rate": {
                  "value": 0.5, /* 围猎链「紫气东来」：公式数值项 ｜ 指向 主程序 L3793 */
                },
                "success": {
                  "h_vars_qi": 1, /* 围猎链「紫气东来」：公式参数 h_vars_qi ｜ 指向 主程序 L3794 */
                },
              },
            },
          },
          "3": {
            "at": 34, /* 围猎链「紫气东来」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[3].at */
            "choices": {
              "0": {
                "success": {
                  "t_resistance": 0.3, /* 围猎链「紫气东来」：目标属性：resistance ｜ 指向 主程序 L3801 */
                },
              },
              "1": {
                "rate": {
                  "ratePwArg2": 2.8, /* 围猎链「紫气东来」：成功率幂参数2 ｜ 指向 主程序 L3802 */
                },
                "success": {
                  "h_vars_qi": 3, /* 围猎链「紫气东来」：公式参数 h_vars_qi ｜ 指向 主程序 L3803 */
                },
                "fail": {
                  "t_resistance": 1.8, /* 围猎链「紫气东来」：目标属性：resistance ｜ 指向 主程序 L3804 */
                  "S_res_h_layer_": 0.85, /* 围猎链「紫气东来」：状态/资源门槛：res_h_layer ｜ 指向 主程序 L3804 */
                },
              },
            },
          },
          "4": {
            "at": 30, /* 围猎链「紫气东来」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[4].at */
            "choices": {
              "0": {
                "rate": {
                  "ratePwArg2": 1.5, /* 围猎链「紫气东来」：成功率幂参数2 ｜ 指向 主程序 L3811 */
                },
                "fail": {
                  "t_resistance": 1.3, /* 围猎链「紫气东来」：目标属性：resistance ｜ 指向 主程序 L3813 */
                },
              },
            },
          },
          "5": {
            "at": 20, /* 围猎链「紫气东来」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[5].at */
          },
        },
        "done": {
          "value": 1.5, /* 围猎链「紫气东来」：公式数值项 ｜ 指向 主程序 L3819 */
          "value_v2": 0, /* 围猎链「紫气东来」：公式数值项（第2个） ｜ 指向 主程序 L3819 */
        },
      },
      "tribal_totem": {
        "doneMul": 1.85, /* 围猎链「祖灵图腾」：完成后的倍率 ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].doneMul */
        "nodes": {
          "0": {
            "at": 8, /* 围猎链「祖灵图腾」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[0].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.72, /* 围猎链「祖灵图腾」：公式数值项 ｜ 指向 主程序 L3829 */
                },
                "fail": {
                  "t_resistance": 1.12, /* 围猎链「祖灵图腾」：目标属性：resistance ｜ 指向 主程序 L3831 */
                },
              },
              "1": {
                "rate": {
                  "value": 0.62, /* 围猎链「祖灵图腾」：公式数值项 ｜ 指向 主程序 L3832 */
                },
              },
              "2": {
                "rate": {
                  "value": 0.8, /* 围猎链「祖灵图腾」：公式数值项 ｜ 指向 主程序 L3835 */
                },
                "success": {
                  "value": 100000, /* 围猎链「祖灵图腾」：公式数值项 ｜ 指向 主程序 L3836 */
                  "operand": 0.05, /* 围猎链「祖灵图腾」：公式系数 ｜ 指向 主程序 L3836 */
                },
                "fail": {
                  "t_resistance": 1.1, /* 围猎链「祖灵图腾」：目标属性：resistance ｜ 指向 主程序 L3837 */
                },
              },
            },
          },
          "1": {
            "at": 22, /* 围猎链「祖灵图腾」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[1].at */
            "choices": {
              "0": {
                "rate": {
                  "ratePwArg2": 1.15, /* 围猎链「祖灵图腾」：成功率幂参数2 ｜ 指向 主程序 L3842 */
                },
                "success": {
                  "operand": 0.1, /* 围猎链「祖灵图腾」：公式系数 ｜ 指向 主程序 L3843 */
                  "clampArg2": 0, /* 围猎链「祖灵图腾」：取值边界参数2 ｜ 指向 主程序 L3843 */
                  "clampArg3": 0.6, /* 围猎链「祖灵图腾」：取值边界参数3 ｜ 指向 主程序 L3843 */
                },
                "fail": {
                  "t_resistance": 1.25, /* 围猎链「祖灵图腾」：目标属性：resistance ｜ 指向 主程序 L3844 */
                },
              },
              "1": {
                "rate": {
                  "value": 0.85, /* 围猎链「祖灵图腾」：公式数值项 ｜ 指向 主程序 L3845 */
                  "value_v2": 0.25, /* 围猎链「祖灵图腾」：公式数值项（第2个） ｜ 指向 主程序 L3845 */
                },
                "fail": {
                  "t_resistance": 1.15, /* 围猎链「祖灵图腾」：目标属性：resistance ｜ 指向 主程序 L3847 */
                },
              },
              "2": {
                "success": {
                  "operand": 0.08, /* 围猎链「祖灵图腾」：公式系数 ｜ 指向 主程序 L3849 */
                  "clampArg2": 0, /* 围猎链「祖灵图腾」：取值边界参数2 ｜ 指向 主程序 L3849 */
                  "clampArg3": 0.6, /* 围猎链「祖灵图腾」：取值边界参数3 ｜ 指向 主程序 L3849 */
                  "S_res_h_layer": 0.9, /* 围猎链「祖灵图腾」：公式参数 S_res_h_layer ｜ 指向 主程序 L3849 */
                },
              },
            },
          },
          "2": {
            "at": 20, /* 围猎链「祖灵图腾」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[2].at */
            "choices": {
              "0": {
                "success": {
                  "gainInsightArg2": 2, /* 围猎链「祖灵图腾」：公式参数 gainInsightArg2 ｜ 指向 主程序 L3855 */
                },
              },
              "1": {
                "rate": {
                  "ratePwArg2": 1.05, /* 围猎链「祖灵图腾」：成功率幂参数2 ｜ 指向 主程序 L3856 */
                },
                "success": {
                  "t_resistance": 0.45, /* 围猎链「祖灵图腾」：目标属性：resistance ｜ 指向 主程序 L3857 */
                },
                "fail": {
                  "t_resistance": 1.3, /* 围猎链「祖灵图腾」：目标属性：resistance ｜ 指向 主程序 L3858 */
                },
              },
              "2": {
                "rate": {
                  "value": 0.78, /* 围猎链「祖灵图腾」：公式数值项 ｜ 指向 主程序 L3859 */
                },
                "success": {
                  "operand": 0.2, /* 围猎链「祖灵图腾」：公式系数 ｜ 指向 主程序 L3860 */
                  "clampArg2": 0, /* 围猎链「祖灵图腾」：取值边界参数2 ｜ 指向 主程序 L3860 */
                  "clampArg3": 0.6, /* 围猎链「祖灵图腾」：取值边界参数3 ｜ 指向 主程序 L3860 */
                },
              },
            },
          },
          "3": {
            "at": 18, /* 围猎链「祖灵图腾」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[3].at */
          },
        },
        "done": {
          "value": 1.35, /* 围猎链「祖灵图腾」：公式数值项 ｜ 指向 主程序 L3867 */
          "value_v2": 1.1, /* 围猎链「祖灵图腾」：公式数值项（第2个） ｜ 指向 主程序 L3867 */
        },
      },
      "void_drift": {
        "doneMul": 2, /* 围猎链「虚空洄游」：完成后的倍率 ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].doneMul */
        "nodes": {
          "0": {
            "at": 8, /* 围猎链「虚空洄游」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[0].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.7, /* 围猎链「虚空洄游」：公式数值项 ｜ 指向 主程序 L3876 */
                },
                "fail": {
                  "t_resistance": 1.12, /* 围猎链「虚空洄游」：目标属性：resistance ｜ 指向 主程序 L3878 */
                },
              },
              "1": {
                "rate": {
                  "ratePwArg2": 1.2, /* 围猎链「虚空洄游」：成功率幂参数2 ｜ 指向 主程序 L3879 */
                },
                "success": {
                  "t_resistance": 0.85, /* 围猎链「虚空洄游」：目标属性：resistance ｜ 指向 主程序 L3880 */
                },
                "fail": {
                  "t_resistance": 1.25, /* 围猎链「虚空洄游」：目标属性：resistance ｜ 指向 主程序 L3881 */
                },
              },
              "2": {
                "rate": {
                  "value": 0.65, /* 围猎链「虚空洄游」：公式数值项 ｜ 指向 主程序 L3882 */
                },
                "success": {
                  "operand": 0.12, /* 围猎链「虚空洄游」：公式系数 ｜ 指向 主程序 L3883 */
                  "clampArg2": 0, /* 围猎链「虚空洄游」：取值边界参数2 ｜ 指向 主程序 L3883 */
                  "clampArg3": 0.6, /* 围猎链「虚空洄游」：取值边界参数3 ｜ 指向 主程序 L3883 */
                },
              },
            },
          },
          "1": {
            "at": 22, /* 围猎链「虚空洄游」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[1].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.8, /* 围猎链「虚空洄游」：公式数值项 ｜ 指向 主程序 L3889 */
                },
                "success": {
                  "operand": 0.15, /* 围猎链「虚空洄游」：公式系数 ｜ 指向 主程序 L3890 */
                  "clampArg2": 0, /* 围猎链「虚空洄游」：取值边界参数2 ｜ 指向 主程序 L3890 */
                  "clampArg3": 0.6, /* 围猎链「虚空洄游」：取值边界参数3 ｜ 指向 主程序 L3890 */
                },
              },
              "1": {
                "rate": {
                  "value": 0.5, /* 围猎链「虚空洄游」：公式数值项 ｜ 指向 主程序 L3892 */
                },
                "fail": {
                  "t_resistance": 1.2, /* 围猎链「虚空洄游」：目标属性：resistance ｜ 指向 主程序 L3894 */
                },
              },
              "2": {
                "rate": {
                  "value": 0.62, /* 围猎链「虚空洄游」：公式数值项 ｜ 指向 主程序 L3895 */
                },
                "success": {
                  "gainInsightArg2": 2, /* 围猎链「虚空洄游」：公式参数 gainInsightArg2 ｜ 指向 主程序 L3896 */
                },
              },
            },
          },
          "2": {
            "at": 20, /* 围猎链「虚空洄游」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[2].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.5, /* 围猎链「虚空洄游」：公式数值项 ｜ 指向 主程序 L3902 */
                },
                "success": {
                  "S_res_h_layer": 0.85, /* 围猎链「虚空洄游」：公式参数 S_res_h_layer ｜ 指向 主程序 L3903 */
                  "t_resistance": 0.55, /* 围猎链「虚空洄游」：目标属性：resistance ｜ 指向 主程序 L3903 */
                },
                "fail": {
                  "S_res_h_layer": 0.9, /* 围猎链「虚空洄游」：公式参数 S_res_h_layer ｜ 指向 主程序 L3904 */
                },
              },
              "1": {
                "rate": {
                  "ratePwArg2": 1.35, /* 围猎链「虚空洄游」：成功率幂参数2 ｜ 指向 主程序 L3905 */
                },
                "success": {
                  "t_resistance": 0.4, /* 围猎链「虚空洄游」：目标属性：resistance ｜ 指向 主程序 L3906 */
                },
                "fail": {
                  "t_resistance": 1.4, /* 围猎链「虚空洄游」：目标属性：resistance ｜ 指向 主程序 L3907 */
                },
              },
              "2": {
                "rate": {
                  "value": 0.7, /* 围猎链「虚空洄游」：公式数值项 ｜ 指向 主程序 L3908 */
                },
                "success": {
                  "operand": 0.2, /* 围猎链「虚空洄游」：公式系数 ｜ 指向 主程序 L3909 */
                  "clampArg2": 0, /* 围猎链「虚空洄游」：取值边界参数2 ｜ 指向 主程序 L3909 */
                  "clampArg3": 0.6, /* 围猎链「虚空洄游」：取值边界参数3 ｜ 指向 主程序 L3909 */
                  "value": 1000000, /* 围猎链「虚空洄游」：公式数值项 ｜ 指向 主程序 L3909 */
                  "operand_v2": 0.15, /* 围猎链「虚空洄游」：公式系数（第2个） ｜ 指向 主程序 L3909 */
                },
              },
            },
          },
          "3": {
            "at": 18, /* 围猎链「虚空洄游」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[3].at */
          },
        },
        "done": {
          "value": 1.4, /* 围猎链「虚空洄游」：公式数值项 ｜ 指向 主程序 L3916 */
          "value_v2": 1.25, /* 围猎链「虚空洄游」：公式数值项（第2个） ｜ 指向 主程序 L3916 */
          "value_v3": 1.05, /* 围猎链「虚空洄游」：公式数值项（第3个） ｜ 指向 主程序 L3916 */
        },
      },
      "none_hollow": {
        "doneMul": 1.75, /* 围猎链「无人之城」：完成后的倍率 ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].doneMul */
        "nodes": {
          "0": {
            "at": 8, /* 围猎链「无人之城」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[0].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.75, /* 围猎链「无人之城」：公式数值项 ｜ 指向 主程序 L3925 */
                },
                "fail": {
                  "t_resistance": 1.1, /* 围猎链「无人之城」：目标属性：resistance ｜ 指向 主程序 L3927 */
                },
              },
              "1": {
                "rate": {
                  "value": 0.65, /* 围猎链「无人之城」：公式数值项 ｜ 指向 主程序 L3928 */
                },
              },
            },
          },
          "1": {
            "at": 20, /* 围猎链「无人之城」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[1].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.7, /* 围猎链「无人之城」：公式数值项 ｜ 指向 主程序 L3937 */
                },
                "fail": {
                  "t_resistance": 1.15, /* 围猎链「无人之城」：目标属性：resistance ｜ 指向 主程序 L3939 */
                },
              },
              "1": {
                "rate": {
                  "value": 0.6, /* 围猎链「无人之城」：公式数值项 ｜ 指向 主程序 L3940 */
                },
                "success": {
                  "gainInsightArg2": 2, /* 围猎链「无人之城」：公式参数 gainInsightArg2 ｜ 指向 主程序 L3941 */
                  "operand": 0.1, /* 围猎链「无人之城」：公式系数 ｜ 指向 主程序 L3941 */
                  "clampArg2": 0, /* 围猎链「无人之城」：取值边界参数2 ｜ 指向 主程序 L3941 */
                  "clampArg3": 0.6, /* 围猎链「无人之城」：取值边界参数3 ｜ 指向 主程序 L3941 */
                },
              },
            },
          },
          "2": {
            "at": 20, /* 围猎链「无人之城」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[2].at */
            "choices": {
              "0": {
                "success": {
                  "operand": 0.15, /* 围猎链「无人之城」：公式系数 ｜ 指向 主程序 L3950 */
                  "clampArg2": 0, /* 围猎链「无人之城」：取值边界参数2 ｜ 指向 主程序 L3950 */
                  "clampArg3": 0.6, /* 围猎链「无人之城」：取值边界参数3 ｜ 指向 主程序 L3950 */
                },
              },
              "1": {
                "rate": {
                  "ratePwArg2": 0.95, /* 围猎链「无人之城」：成功率幂参数2 ｜ 指向 主程序 L3951 */
                },
                "success": {
                  "t_resistance": 0.5, /* 围猎链「无人之城」：目标属性：resistance ｜ 指向 主程序 L3952 */
                },
                "fail": {
                  "t_resistance": 1.25, /* 围猎链「无人之城」：目标属性：resistance ｜ 指向 主程序 L3953 */
                },
              },
              "2": {
                "success": {
                  "gainInsightArg2": 2, /* 围猎链「无人之城」：公式参数 gainInsightArg2 ｜ 指向 主程序 L3955 */
                },
              },
            },
          },
          "3": {
            "at": 18, /* 围猎链「无人之城」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[3].at */
          },
        },
        "done": {
          "value": 1.25, /* 围猎链「无人之城」：公式数值项 ｜ 指向 主程序 L3961 */
          "value_v2": 1.3, /* 围猎链「无人之城」：公式数值项（第2个） ｜ 指向 主程序 L3961 */
          "value_v3": 1.1, /* 围猎链「无人之城」：公式数值项（第3个） ｜ 指向 主程序 L3961 */
        },
      },
      "tech_cradle": {
        "doneMul": 2.1, /* 围猎链「摇篮协议」：完成后的倍率 ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].doneMul */
        "nodes": {
          "0": {
            "at": 10, /* 围猎链「摇篮协议」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[0].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.68, /* 围猎链「摇篮协议」：公式数值项 ｜ 指向 主程序 L3970 */
                },
                "fail": {
                  "t_resistance": 1.15, /* 围猎链「摇篮协议」：目标属性：resistance ｜ 指向 主程序 L3972 */
                },
              },
              "1": {
                "rate": {
                  "value": 0.6, /* 围猎链「摇篮协议」：公式数值项 ｜ 指向 主程序 L3973 */
                },
              },
              "2": {
                "success": {
                  "gainInsightArg2": 2, /* 围猎链「摇篮协议」：公式参数 gainInsightArg2 ｜ 指向 主程序 L3977 */
                },
              },
            },
          },
          "1": {
            "at": 22, /* 围猎链「摇篮协议」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[1].at */
            "choices": {
              "0": {
                "success": {
                  "operand": 0.2, /* 围猎链「摇篮协议」：公式系数 ｜ 指向 主程序 L3983 */
                  "clampArg2": 0, /* 围猎链「摇篮协议」：取值边界参数2 ｜ 指向 主程序 L3983 */
                  "clampArg3": 0.6, /* 围猎链「摇篮协议」：取值边界参数3 ｜ 指向 主程序 L3983 */
                  "t_resistance": 0.6, /* 围猎链「摇篮协议」：目标属性：resistance ｜ 指向 主程序 L3983 */
                },
              },
              "1": {
                "rate": {
                  "ratePwArg2": 1.1, /* 围猎链「摇篮协议」：成功率幂参数2 ｜ 指向 主程序 L3984 */
                },
                "success": {
                  "t_resistance": 0.75, /* 围猎链「摇篮协议」：目标属性：resistance ｜ 指向 主程序 L3985 */
                },
                "fail": {
                  "t_resistance": 1.3, /* 围猎链「摇篮协议」：目标属性：resistance ｜ 指向 主程序 L3986 */
                },
              },
              "2": {
                "rate": {
                  "value": 0.55, /* 围猎链「摇篮协议」：公式数值项 ｜ 指向 主程序 L3987 */
                },
                "success": {
                  "operand": 0.15, /* 围猎链「摇篮协议」：公式系数 ｜ 指向 主程序 L3988 */
                  "clampArg2": 0, /* 围猎链「摇篮协议」：取值边界参数2 ｜ 指向 主程序 L3988 */
                  "clampArg3": 0.6, /* 围猎链「摇篮协议」：取值边界参数3 ｜ 指向 主程序 L3988 */
                },
                "fail": {
                  "t_resistance": 1.35, /* 围猎链「摇篮协议」：目标属性：resistance ｜ 指向 主程序 L3989 */
                },
              },
            },
          },
          "2": {
            "at": 20, /* 围猎链「摇篮协议」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[2].at */
            "choices": {
              "0": {
                "success": {
                  "gainInsightArg2": 2, /* 围猎链「摇篮协议」：公式参数 gainInsightArg2 ｜ 指向 主程序 L3995 */
                  "operand": 0.1, /* 围猎链「摇篮协议」：公式系数 ｜ 指向 主程序 L3995 */
                  "clampArg2": 0, /* 围猎链「摇篮协议」：取值边界参数2 ｜ 指向 主程序 L3995 */
                  "clampArg3": 0.6, /* 围猎链「摇篮协议」：取值边界参数3 ｜ 指向 主程序 L3995 */
                },
              },
              "1": {
                "rate": {
                  "ratePwArg2": 0.85, /* 围猎链「摇篮协议」：成功率幂参数2 ｜ 指向 主程序 L3996 */
                },
                "success": {
                  "t_resistance": 0.5, /* 围猎链「摇篮协议」：目标属性：resistance ｜ 指向 主程序 L3997 */
                },
                "fail": {
                  "t_resistance": 1.2, /* 围猎链「摇篮协议」：目标属性：resistance ｜ 指向 主程序 L3998 */
                },
              },
              "2": {
                "success": {
                  "operand": 0.25, /* 围猎链「摇篮协议」：公式系数 ｜ 指向 主程序 L4000 */
                  "clampArg2": 0, /* 围猎链「摇篮协议」：取值边界参数2 ｜ 指向 主程序 L4000 */
                  "clampArg3": 0.6, /* 围猎链「摇篮协议」：取值边界参数3 ｜ 指向 主程序 L4000 */
                },
              },
            },
          },
          "3": {
            "at": 18, /* 围猎链「摇篮协议」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[3].at */
          },
        },
        "done": {
          "value": 1.45, /* 围猎链「摇篮协议」：公式数值项 ｜ 指向 主程序 L4006 */
          "value_v2": 1.3, /* 围猎链「摇篮协议」：公式数值项（第2个） ｜ 指向 主程序 L4006 */
          "value_v3": 1.1, /* 围猎链「摇篮协议」：公式数值项（第3个） ｜ 指向 主程序 L4006 */
        },
      },
      "generic_stalk": {
        "doneMul": 1.7, /* 围猎链「蛰伏者」：完成后的倍率 ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].doneMul */
        "nodes": {
          "0": {
            "at": 6, /* 围猎链「蛰伏者」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[0].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.8, /* 围猎链「蛰伏者」：公式数值项 ｜ 指向 主程序 L4014 */
                },
                "fail": {
                  "t_resistance": 1.15, /* 围猎链「蛰伏者」：目标属性：resistance ｜ 指向 主程序 L4016 */
                },
              },
            },
          },
          "1": {
            "at": 20, /* 围猎链「蛰伏者」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[1].at */
            "choices": {
              "0": {
                "rate": {
                  "value": 0.6, /* 围猎链「蛰伏者」：公式数值项 ｜ 指向 主程序 L4021 */
                },
                "fail": {
                  "t_resistance": 1.2, /* 围猎链「蛰伏者」：目标属性：resistance ｜ 指向 主程序 L4023 */
                },
              },
            },
          },
          "2": {
            "at": 22, /* 围猎链「蛰伏者」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[2].at */
          },
        },
        "done": {
          "value": 0, /* 围猎链「蛰伏者」：公式数值项 ｜ 指向 主程序 L4033 */
        },
      },
      "treasure_dig": {
        "doneMul": 2, /* 围猎链「无主之藏」：完成后的倍率 ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].doneMul */
        "nodes": {
          "0": {
            "at": 5, /* 围猎链「无主之藏」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[0].at */
          },
          "1": {
            "at": 18, /* 围猎链「无主之藏」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[1].at */
            "choices": {
              "1": {
                "rate": {
                  "ratePwArg2": 1, /* 围猎链「无主之藏」：成功率幂参数2 ｜ 指向 主程序 L4050 */
                },
              },
            },
          },
          "2": {
            "at": 14, /* 围猎链「无主之藏」：触发时刻（秒） ｜ 指向 HUNT_CHAINS[HUNT_CHAINS.length-1].nodes[2].at */
          },
        },
        "done": {
          "value": 1.5, /* 围猎链「无主之藏」：公式数值项 ｜ 指向 主程序 L4060 */
          "value_v2": 0, /* 围猎链「无主之藏」：公式数值项（第2个） ｜ 指向 主程序 L4060 */
        },
      },
    },
    "events": {
      "transmigrator_tale": {
        "weight": 7, /* 事件「宿主来信」：权重 ｜ 指向 EV["transmigrator_tale"].weight */
        "cond": {
          "Object_keys_S_godS_hosts_length_": 0, /* 事件「宿主来信」：事件触发条件中的数值 ｜ 指向 主程序 L5333 */
        },
        "choices": {
          "0": {
            "act": {
              "S_t_": 90, /* 事件「宿主来信」：状态/资源门槛：t ｜ 指向 主程序 L5339 */
            },
          },
          "1": {
            "act": {
              "h_prog": 30, /* 事件「宿主来信」：公式参数 h_prog ｜ 指向 主程序 L5340 */
            },
          },
        },
      },
      "loot_keeper": {
        "weight": 0, /* 事件「守藏史来访」：权重 ｜ 指向 EV["loot_keeper"].weight */
        "choices": {
          "1": {
            "act": {
              "S_res_S_layer_": 0.08, /* 事件「守藏史来访」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5348 */
            },
          },
        },
      },
      "keeper_trade": {
        "weight": 5, /* 事件「守藏史的外卖」：权重 ｜ 指向 EV["keeper_trade"].weight */
        "build": {
          "operand": 100, /* 事件「守藏史的外卖」：公式系数 ｜ 指向 主程序 L5352 */
          "S_res_S_layer_": 0.04, /* 事件「守藏史的外卖」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5352 */
        },
        "choices": {
          "1": {
            "act": {
              "operand": 0.02, /* 事件「守藏史的外卖」：公式系数 ｜ 指向 主程序 L5356 */
            },
          },
          "2": {
            "act": {
              "operand": 0.9, /* 事件「守藏史的外卖」：公式系数 ｜ 指向 主程序 L5357 */
            },
          },
        },
      },
      "keeper_debt": {
        "weight": 0, /* 事件「守藏史讨账」：权重 ｜ 指向 EV["keeper_debt"].weight */
        "cond": {
          "operand": 2, /* 事件「守藏史讨账」：事件触发条件中的数值 ｜ 指向 主程序 L5360 */
        },
        "build": {
          "S_res_S_layer_": 0.12, /* 事件「守藏史讨账」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5361 */
        },
        "choices": {
          "0": {
            "act": {
              "operand": 1.08, /* 事件「守藏史讨账」：公式系数 ｜ 指向 主程序 L5364 */
              "c_loss_": 2, /* 事件「守藏史讨账」：公式参数 c_loss_ ｜ 指向 主程序 L5364 */
            },
          },
        },
      },
      "loot_hunter": {
        "weight": 6, /* 事件「宝藏的失主」：权重 ｜ 指向 EV["loot_hunter"].weight */
        "choices": {
          "0": {
            "act": {
              "S_res_S_layer": 0.98, /* 事件「宝藏的失主」：公式参数 S_res_S_layer ｜ 指向 主程序 L5372 */
            },
          },
          "2": {
            "act": {
              "S_res_S_layer_": 0.05, /* 事件「宝藏的失主」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5374 */
            },
          },
        },
      },
      "loot_ambush": {
        "weight": 0, /* 事件「七剑伏杀」：权重 ｜ 指向 EV["loot_ambush"].weight */
        "choices": {
          "0": {
            "act": {
              "value": 1, /* 事件「七剑伏杀」：公式数值项 ｜ 指向 主程序 L5382 */
              "value_v2": 1.15, /* 事件「七剑伏杀」：公式数值项（第2个） ｜ 指向 主程序 L5382 */
              "operand": 10000, /* 事件「七剑伏杀」：公式系数 ｜ 指向 主程序 L5383 */
              "powArg2": 0.5, /* 事件「七剑伏杀」：幂运算参数2 ｜ 指向 主程序 L5383 */
              "operand_v2": 800, /* 事件「七剑伏杀」：公式系数（第2个） ｜ 指向 主程序 L5383 */
              "operand_v3": 150, /* 事件「七剑伏杀」：公式系数（第3个） ｜ 指向 主程序 L5384 */
              "S_res_S_layer_": 0.08, /* 事件「七剑伏杀」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5384 */
              "S_res_S_layer__v2": 0.15, /* 事件「七剑伏杀」：公式参数 S_res_S_layer__v2 ｜ 指向 主程序 L5387 */
              "S_legion_count_": 2, /* 事件「七剑伏杀」：状态/资源门槛：legion_count ｜ 指向 主程序 L5388 */
            },
          },
          "1": {
            "act": {
              "S_res_S_layer": 0.75, /* 事件「七剑伏杀」：公式参数 S_res_S_layer ｜ 指向 主程序 L5391 */
            },
          },
          "2": {
            "rate": {
              "value": 0.5, /* 事件「七剑伏杀」：公式数值项 ｜ 指向 主程序 L5392 */
            },
            "act": {
              "operand": 0.5, /* 事件「七剑伏杀」：公式系数 ｜ 指向 主程序 L5393 */
              "S_res_S_layer_": 0.2, /* 事件「七剑伏杀」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5393 */
              "operand_v2": 200, /* 事件「七剑伏杀」：公式系数（第2个） ｜ 指向 主程序 L5393 */
              "S_res_S_layer__v2": 0.2, /* 事件「七剑伏杀」：公式参数 S_res_S_layer__v2 ｜ 指向 主程序 L5394 */
              "S_legion_count_": 3, /* 事件「七剑伏杀」：状态/资源门槛：legion_count ｜ 指向 主程序 L5394 */
            },
          },
        },
      },
      "incense_cult": {
        "weight": 6, /* 事件「焚香祭渊」：权重 ｜ 指向 EV["incense_cult"].weight */
        "cond": {
          "S_devoured_0_": 10, /* 事件「焚香祭渊」：事件触发条件中的数值 ｜ 指向 主程序 L5398 */
          "S_layer_": 1, /* 事件「焚香祭渊」：事件触发条件中的数值 ｜ 指向 主程序 L5398 */
        },
        "choices": {
          "0": {
            "act": {
              "operand": 1, /* 事件「焚香祭渊」：公式系数 ｜ 指向 主程序 L5402 */
              "operand_v2": 40, /* 事件「焚香祭渊」：公式系数（第2个） ｜ 指向 主程序 L5402 */
            },
          },
          "1": {
            "act": {
              "arr_0_resistance": 0.85, /* 事件「焚香祭渊」：公式参数 arr_0_resistance ｜ 指向 主程序 L5403 */
            },
          },
          "2": {
            "act": {
              "operand": 60, /* 事件「焚香祭渊」：公式系数 ｜ 指向 主程序 L5404 */
            },
          },
        },
      },
      "ember_cry": {
        "weight": 4, /* 事件「文明余烬」：权重 ｜ 指向 EV["ember_cry"].weight */
        "choices": {
          "0": {
            "act": {
              "operand": 50, /* 事件「文明余烬」：公式系数 ｜ 指向 主程序 L5410 */
            },
          },
        },
      },
      "deep_echo": {
        "weight": 5, /* 事件「深渊回音」：权重 ｜ 指向 EV["deep_echo"].weight */
        "choices": {
          "0": {
            "act": {
              "S_daohen": 2, /* 事件「深渊回音」：公式参数 S_daohen ｜ 指向 主程序 L5417 */
            },
          },
          "1": {
            "act": {
              "operand": 70, /* 事件「深渊回音」：公式系数 ｜ 指向 主程序 L5418 */
            },
          },
        },
      },
      "old_shell": {
        "weight": 4, /* 事件「旧噬者遗骸」：权重 ｜ 指向 EV["old_shell"].weight */
        "choices": {
          "0": {
            "act": {
              "S_daohen": 3, /* 事件「旧噬者遗骸」：公式参数 S_daohen ｜ 指向 主程序 L5424 */
            },
          },
          "1": {
            "act": {
              "operand": 120, /* 事件「旧噬者遗骸」：公式系数 ｜ 指向 主程序 L5425 */
            },
          },
        },
      },
      "plane_fetal": {
        "weight": 5, /* 事件「位面胎动」：权重 ｜ 指向 EV["plane_fetal"].weight */
        "choices": {
          "0": {
            "act": {
              "laterArg2": 90, /* 事件「位面胎动」：公式参数 laterArg2 ｜ 指向 主程序 L5431 */
            },
          },
          "1": {
            "act": {
              "operand": 45, /* 事件「位面胎动」：公式系数 ｜ 指向 主程序 L5432 */
            },
          },
        },
      },
      "plane_fetal_done": {
        "weight": 0, /* 事件「胎熟」：权重 ｜ 指向 EV["plane_fetal_done"].weight */
        "onFire": {
          "operand": 110, /* 事件「胎熟」：公式系数 ｜ 指向 主程序 L5435 */
        },
      },
      "twin_worlds": {
        "weight": 4, /* 事件「双子共鸣」：权重 ｜ 指向 EV["twin_worlds"].weight */
        "cond": {
          "S_freeTargets_S_layer_length_": 2, /* 事件「双子共鸣」：事件触发条件中的数值 ｜ 指向 主程序 L5438 */
        },
        "build": {
          "arr_length_": 2, /* 事件「双子共鸣」：公式参数 arr_length_ ｜ 指向 主程序 L5439 */
        },
        "choices": {
          "0": {
            "act": {
              "c_a_resistance": 0.9, /* 事件「双子共鸣」：公式参数 c_a_resistance ｜ 指向 主程序 L5442 */
              "c_b_resistance": 0.9, /* 事件「双子共鸣」：公式参数 c_b_resistance ｜ 指向 主程序 L5442 */
            },
          },
          "1": {
            "act": {
              "c_a_value": 1.2, /* 事件「双子共鸣」：公式参数 c_a_value ｜ 指向 主程序 L5443 */
              "c_b_value": 1.2, /* 事件「双子共鸣」：公式参数 c_b_value ｜ 指向 主程序 L5443 */
            },
          },
        },
      },
      "prey_surrender": {
        "weight": 6, /* 事件「猎物诈降」：权重 ｜ 指向 EV["prey_surrender"].weight */
        "cond": {
          "operand": 0.5, /* 事件「猎物诈降」：事件触发条件中的数值 ｜ 指向 主程序 L5446 */
        },
        "build": {
          "operand": 0.5, /* 事件「猎物诈降」：公式系数 ｜ 指向 主程序 L5447 */
        },
        "choices": {
          "0": {
            "act": {
              "c_tgt_resistance": 0.4, /* 事件「猎物诈降」：公式参数 c_tgt_resistance ｜ 指向 主程序 L5450 */
              "c_tgt_value": 0.6, /* 事件「猎物诈降」：公式参数 c_tgt_value ｜ 指向 主程序 L5450 */
              "min": 100, /* 事件「猎物诈降」：下限 ｜ 指向 主程序 L5450 */
              "max": 999, /* 事件「猎物诈降」：上限 ｜ 指向 主程序 L5450 */
            },
          },
          "1": {
            "rate": {
              "value": 0.6, /* 事件「猎物诈降」：公式数值项 ｜ 指向 主程序 L5451 */
            },
            "act": {
              "operand": 0.6, /* 事件「猎物诈降」：公式系数 ｜ 指向 主程序 L5452 */
              "c_tgt_value_": 0.3, /* 事件「猎物诈降」：公式参数 c_tgt_value_ ｜ 指向 主程序 L5452 */
              "c_tgt_resistance": 1.2, /* 事件「猎物诈降」：公式参数 c_tgt_resistance ｜ 指向 主程序 L5453 */
            },
          },
          "2": {
            "act": {
              "c_tgt_value": 1.15, /* 事件「猎物诈降」：公式参数 c_tgt_value ｜ 指向 主程序 L5454 */
              "laterArg2": 3, /* 事件「猎物诈降」：公式参数 laterArg2 ｜ 指向 主程序 L5454 */
            },
          },
        },
      },
      "surrender_betray": {
        "weight": 0, /* 事件「岁贡之夜」：权重 ｜ 指向 EV["surrender_betray"].weight */
        "onFire": {
          "operand": 0, /* 事件「岁贡之夜」：公式系数 ｜ 指向 主程序 L5458 */
          "spliceArg2": 1, /* 事件「岁贡之夜」：公式参数 spliceArg2 ｜ 指向 主程序 L5458 */
          "c_tgt_value_": 1.3, /* 事件「岁贡之夜」：公式参数 c_tgt_value_ ｜ 指向 主程序 L5458 */
        },
      },
      "prey_selfdestruct": {
        "weight": 4, /* 事件「猎物自爆」：权重 ｜ 指向 EV["prey_selfdestruct"].weight */
        "cond": {
          "operand": 0.7, /* 事件「猎物自爆」：事件触发条件中的数值 ｜ 指向 主程序 L5461 */
        },
        "build": {
          "operand": 0.7, /* 事件「猎物自爆」：公式系数 ｜ 指向 主程序 L5462 */
        },
        "choices": {
          "0": {
            "rate": {
              "value": 0.6, /* 事件「猎物自爆」：公式数值项 ｜ 指向 主程序 L5465 */
            },
            "act": {
              "operand": 0.6, /* 事件「猎物自爆」：公式系数 ｜ 指向 主程序 L5466 */
              "c_tgt_value_": 0.7, /* 事件「猎物自爆」：公式参数 c_tgt_value_ ｜ 指向 主程序 L5466 */
              "operand_v2": 0, /* 事件「猎物自爆」：公式系数（第2个） ｜ 指向 主程序 L5466 */
              "spliceArg2": 1, /* 事件「猎物自爆」：公式参数 spliceArg2 ｜ 指向 主程序 L5466 */
              "S_res_S_layer_": 0.06, /* 事件「猎物自爆」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5467 */
              "operand_v3": 0, /* 事件「猎物自爆」：公式系数（第3个） ｜ 指向 主程序 L5467 */
              "spliceArg2_v2": 1, /* 事件「猎物自爆」：公式参数 spliceArg2_v2 ｜ 指向 主程序 L5467 */
            },
          },
          "1": {
            "act": {
              "operand": 0, /* 事件「猎物自爆」：公式系数 ｜ 指向 主程序 L5468 */
              "spliceArg2": 1, /* 事件「猎物自爆」：公式参数 spliceArg2 ｜ 指向 主程序 L5468 */
              "laterArg2": 8, /* 事件「猎物自爆」：公式参数 laterArg2 ｜ 指向 主程序 L5468 */
            },
          },
        },
      },
      "firework_loot": {
        "weight": 0, /* 事件「烟花残渣」：权重 ｜ 指向 EV["firework_loot"].weight */
        "onFire": {
          "operand": 25, /* 事件「烟花残渣」：公式系数 ｜ 指向 主程序 L5471 */
        },
      },
      "hunter_civil": {
        "weight": 5, /* 事件「猎物互吃」：权重 ｜ 指向 EV["hunter_civil"].weight */
        "cond": {
          "S_freeTargets_S_layer_length_": 3, /* 事件「猎物互吃」：事件触发条件中的数值 ｜ 指向 主程序 L5474 */
        },
        "choices": {
          "1": {
            "act": {
              "operand": 80, /* 事件「猎物互吃」：公式系数 ｜ 指向 主程序 L5479 */
              "S_t_": 90, /* 事件「猎物互吃」：状态/资源门槛：t ｜ 指向 主程序 L5479 */
            },
          },
        },
      },
      "sage_advice": {
        "weight": 4, /* 事件「深渊贤者」：权重 ｜ 指向 EV["sage_advice"].weight */
        "choices": {
          "0": {
            "act": {
              "S_daohen": 2, /* 事件「深渊贤者」：公式参数 S_daohen ｜ 指向 主程序 L5485 */
            },
          },
          "1": {
            "act": {
              "operand": 0.03, /* 事件「深渊贤者」：公式系数 ｜ 指向 主程序 L5486 */
            },
          },
        },
      },
      "mirror_line": {
        "weight": 0, /* 事件「镜点防线」：权重 ｜ 指向 EV["mirror_line"].weight */
        "cond": {
          "S_layer_": 1, /* 事件「镜点防线」：事件触发条件中的数值 ｜ 指向 主程序 L5490 */
          "S_layer__v2": 4, /* 事件「镜点防线」：事件触发条件中的数值 ｜ 指向 主程序 L5490 */
        },
        "choices": {
          "0": {
            "act": {
              "operand": 8, /* 事件「镜点防线」：公式系数 ｜ 指向 主程序 L5496 */
              "S_devoured_1_": 5, /* 事件「镜点防线」：状态/资源门槛：devoured_1 ｜ 指向 主程序 L5496 */
              "powArg2": 1.3, /* 事件「镜点防线」：幂运算参数2 ｜ 指向 主程序 L5496 */
              "S_layer_": 2, /* 事件「镜点防线」：状态/资源门槛：layer ｜ 指向 主程序 L5496 */
              "value": 40, /* 事件「镜点防线」：公式数值项 ｜ 指向 主程序 L5496 */
              "value_v2": 1, /* 事件「镜点防线」：公式数值项（第2个） ｜ 指向 主程序 L5496 */
              "operand_v2": 140, /* 事件「镜点防线」：公式系数（第2个） ｜ 指向 主程序 L5497 */
              "S_res_S_layer_": 0.06, /* 事件「镜点防线」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5497 */
              "S_res_S_layer__v2": 0.1, /* 事件「镜点防线」：公式参数 S_res_S_layer__v2 ｜ 指向 主程序 L5498 */
            },
          },
          "2": {
            "act": {
              "S_res_S_layer_": 0.04, /* 事件「镜点防线」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5500 */
              "S_mirrorCd": 80, /* 事件「镜点防线」：公式参数 S_mirrorCd ｜ 指向 主程序 L5500 */
            },
          },
        },
      },
      "alliance_form": {
        "weight": 5, /* 事件「万界同盟」：权重 ｜ 指向 EV["alliance_form"].weight */
        "cond": {
          "S_layer_": 1, /* 事件「万界同盟」：事件触发条件中的数值 ｜ 指向 主程序 L5503 */
        },
        "choices": {
          "0": {
            "act": {
              "gainResArg1": 1, /* 事件「万界同盟」：公式参数 gainResArg1 ｜ 指向 主程序 L5507 */
              "S_res_1_": 0.08, /* 事件「万界同盟」：状态/资源门槛：res_1 ｜ 指向 主程序 L5507 */
            },
          },
          "1": {
            "act": {
              "spliceArg2": 1, /* 事件「万界同盟」：公式参数 spliceArg2 ｜ 指向 主程序 L5508 */
              "t_value_": 1.15, /* 事件「万界同盟」：目标属性：value_ ｜ 指向 主程序 L5508 */
              "gainResArg1": 1, /* 事件「万界同盟」：公式参数 gainResArg1 ｜ 指向 主程序 L5508 */
              "gainResArg1_v2": 1, /* 事件「万界同盟」：公式参数 gainResArg1_v2 ｜ 指向 主程序 L5508 */
              "S_res_1_": 0.05, /* 事件「万界同盟」：状态/资源门槛：res_1 ｜ 指向 主程序 L5508 */
            },
          },
        },
      },
      "luck_heist": {
        "weight": 6, /* 事件「气运劫案」：权重 ｜ 指向 EV["luck_heist"].weight */
        "cond": {
          "S_layer_": 1, /* 事件「气运劫案」：事件触发条件中的数值 ｜ 指向 主程序 L5512 */
        },
        "choices": {
          "0": {
            "act": {
              "S_res_S_layer_": 0.1, /* 事件「气运劫案」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5516 */
            },
          },
          "1": {
            "act": {
              "arr_0_resistance_": 0.15, /* 事件「气运劫案」：公式参数 arr_0_resistance_ ｜ 指向 主程序 L5517 */
            },
          },
        },
      },
      "law_tide": {
        "weight": 5, /* 事件「法则潮汐」：权重 ｜ 指向 EV["law_tide"].weight */
        "cond": {
          "S_layer_": 2, /* 事件「法则潮汐」：事件触发条件中的数值 ｜ 指向 主程序 L5521 */
        },
        "choices": {
          "0": {
            "act": {
              "operand": 120, /* 事件「法则潮汐」：公式系数 ｜ 指向 主程序 L5525 */
            },
          },
          "1": {
            "act": {
              "operand": 0.03, /* 事件「法则潮汐」：公式系数 ｜ 指向 主程序 L5526 */
            },
          },
        },
      },
      "dao_tribunal": {
        "weight": 0, /* 事件「天道清算」：权重 ｜ 指向 EV["dao_tribunal"].weight */
        "cond": {
          "S_layer_": 2, /* 事件「天道清算」：事件触发条件中的数值 ｜ 指向 主程序 L5529 */
          "S_devoured_2_": 10, /* 事件「天道清算」：事件触发条件中的数值 ｜ 指向 主程序 L5529 */
        },
        "choices": {
          "0": {
            "act": {
              "S_res_S_layer": 0.85, /* 事件「天道清算」：公式参数 S_res_S_layer ｜ 指向 主程序 L5533 */
            },
          },
          "1": {
            "rate": {
              "value": 0.5, /* 事件「天道清算」：公式数值项 ｜ 指向 主程序 L5534 */
            },
            "act": {
              "operand": 0.5, /* 事件「天道清算」：公式系数 ｜ 指向 主程序 L5535 */
              "S_daohen": 4, /* 事件「天道清算」：公式参数 S_daohen ｜ 指向 主程序 L5535 */
              "S_res_S_layer_": 0.25, /* 事件「天道清算」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5536 */
            },
          },
        },
      },
      "god_bounty": {
        "weight": 5, /* 事件「神魔悬赏」：权重 ｜ 指向 EV["god_bounty"].weight */
        "cond": {
          "S_layer_": 3, /* 事件「神魔悬赏」：事件触发条件中的数值 ｜ 指向 主程序 L5540 */
        },
        "choices": {
          "0": {
            "act": {
              "operand": 2, /* 事件「神魔悬赏」：公式系数 ｜ 指向 主程序 L5545 */
              "operand_v2": 30, /* 事件「神魔悬赏」：公式系数（第2个） ｜ 指向 主程序 L5545 */
              "S_devoured_3_": 5, /* 事件「神魔悬赏」：状态/资源门槛：devoured_3 ｜ 指向 主程序 L5545 */
              "powArg2": 1.4, /* 事件「神魔悬赏」：幂运算参数2 ｜ 指向 主程序 L5545 */
              "S_res_3_": 0.25, /* 事件「神魔悬赏」：状态/资源门槛：res_3 ｜ 指向 主程序 L5546 */
              "incomePerSecArg1": 3, /* 事件「神魔悬赏」：公式参数 incomePerSecArg1 ｜ 指向 主程序 L5546 */
              "operand_v3": 200, /* 事件「神魔悬赏」：公式系数（第3个） ｜ 指向 主程序 L5546 */
              "gainResArg1": 3, /* 事件「神魔悬赏」：公式参数 gainResArg1 ｜ 指向 主程序 L5546 */
              "S_res_3__v2": 0.12, /* 事件「神魔悬赏」：公式参数 S_res_3__v2 ｜ 指向 主程序 L5547 */
            },
          },
          "1": {
            "act": {
              "gainResArg1": 3, /* 事件「神魔悬赏」：公式参数 gainResArg1 ｜ 指向 主程序 L5548 */
              "S_res_3_": 0.04, /* 事件「神魔悬赏」：状态/资源门槛：res_3 ｜ 指向 主程序 L5548 */
            },
          },
          "2": {
            "act": {
              "operand": 0.5, /* 事件「神魔悬赏」：公式系数 ｜ 指向 主程序 L5549 */
              "S_res_3_": 0.15, /* 事件「神魔悬赏」：状态/资源门槛：res_3 ｜ 指向 主程序 L5549 */
              "gainResArg1": 3, /* 事件「神魔悬赏」：公式参数 gainResArg1 ｜ 指向 主程序 L5549 */
              "S_res_3__v2": 0.08, /* 事件「神魔悬赏」：公式参数 S_res_3__v2 ｜ 指向 主程序 L5550 */
            },
          },
        },
      },
      "hongmeng_tide": {
        "weight": 5, /* 事件「鸿蒙潮汐」：权重 ｜ 指向 EV["hongmeng_tide"].weight */
        "cond": {
          "S_layer_": 3, /* 事件「鸿蒙潮汐」：事件触发条件中的数值 ｜ 指向 主程序 L5553 */
        },
        "choices": {
          "0": {
            "act": {
              "incomePerSecArg1": 3, /* 事件「鸿蒙潮汐」：公式参数 incomePerSecArg1 ｜ 指向 主程序 L5557 */
              "operand": 300, /* 事件「鸿蒙潮汐」：公式系数 ｜ 指向 主程序 L5557 */
              "S_res_3_": 0.1, /* 事件「鸿蒙潮汐」：状态/资源门槛：res_3 ｜ 指向 主程序 L5557 */
              "gainResArg1": 3, /* 事件「鸿蒙潮汐」：公式参数 gainResArg1 ｜ 指向 主程序 L5557 */
            },
          },
          "1": {
            "act": {
              "operand": 0.03, /* 事件「鸿蒙潮汐」：公式系数 ｜ 指向 主程序 L5558 */
            },
          },
        },
      },
      "mirror_noLegion": {
        "weight": 5, /* 事件「远征军夜袭」：权重 ｜ 指向 EV["mirror_noLegion"].weight */
        "cond": {
          "S_layer_": 1, /* 事件「远征军夜袭」：事件触发条件中的数值 ｜ 指向 主程序 L5561 */
        },
        "choices": {
          "0": {
            "act": {
              "operand": 1.3, /* 事件「远征军夜袭」：公式系数 ｜ 指向 主程序 L5566 */
              "S_devoured_1_": 8, /* 事件「远征军夜袭」：状态/资源门槛：devoured_1 ｜ 指向 主程序 L5566 */
              "powArg2": 1.5, /* 事件「远征军夜袭」：幂运算参数2 ｜ 指向 主程序 L5566 */
              "operand_v2": 500, /* 事件「远征军夜袭」：公式系数（第2个） ｜ 指向 主程序 L5566 */
              "operand_v3": 110, /* 事件「远征军夜袭」：公式系数（第3个） ｜ 指向 主程序 L5567 */
            },
          },
          "1": {
            "act": {
              "laterArg2": 60, /* 事件「远征军夜袭」：公式参数 laterArg2 ｜ 指向 主程序 L5569 */
            },
          },
        },
      },
      "mercy_seed": {
        "weight": 0, /* 事件「灯火原罪」：权重 ｜ 指向 EV["mercy_seed"].weight */
        "choices": {
          "0": {
            "act": {
              "S_res_S_layer_": 0.15, /* 事件「灯火原罪」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5575 */
            },
          },
          "1": {
            "act": {
              "S_daohen": 3, /* 事件「灯火原罪」：公式参数 S_daohen ｜ 指向 主程序 L5576 */
            },
          },
        },
      },
      "zhao_ye_alliance": {
        "weight": 0, /* 事件「照夜盟立」：权重 ｜ 指向 EV["zhao_ye_alliance"].weight */
        "choices": {
          "1": {
            "act": {
              "operand": 1.2, /* 事件「照夜盟立」：公式系数 ｜ 指向 主程序 L5662 */
              "operand_v2": 12, /* 事件「照夜盟立」：公式系数（第2个） ｜ 指向 主程序 L5662 */
              "S_devoured_0_": 4, /* 事件「照夜盟立」：状态/资源门槛：devoured_0 ｜ 指向 主程序 L5662 */
              "powArg2": 1.3, /* 事件「照夜盟立」：幂运算参数2 ｜ 指向 主程序 L5662 */
              "incomePerSecArg1": 0, /* 事件「照夜盟立」：公式参数 incomePerSecArg1 ｜ 指向 主程序 L5663 */
              "operand_v3": 160, /* 事件「照夜盟立」：公式系数（第3个） ｜ 指向 主程序 L5663 */
              "S_res_0_": 0.12, /* 事件「照夜盟立」：状态/资源门槛：res_0 ｜ 指向 主程序 L5663 */
              "gainResArg1": 0, /* 事件「照夜盟立」：公式参数 gainResArg1 ｜ 指向 主程序 L5663 */
              "S_res_0": 0.9, /* 事件「照夜盟立」：公式参数 S_res_0 ｜ 指向 主程序 L5664 */
            },
          },
        },
      },
      "zhao_ye_fight": {
        "weight": 0, /* 事件「照夜总攻」：权重 ｜ 指向 EV["zhao_ye_fight"].weight */
        "choices": {
          "0": {
            "act": {
              "S_daohen": 5, /* 事件「照夜总攻」：公式参数 S_daohen ｜ 指向 主程序 L5670 */
            },
          },
          "1": {
            "act": {
              "S_res_S_layer_": 0.2, /* 事件「照夜总攻」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5671 */
            },
          },
          "2": {
            "act": {
              "operand": 0.5, /* 事件「照夜总攻」：公式系数 ｜ 指向 主程序 L5672 */
              "S_daohen": 3, /* 事件「照夜总攻」：公式参数 S_daohen ｜ 指向 主程序 L5672 */
              "S_res_S_layer": 0.88, /* 事件「照夜总攻」：公式参数 S_res_S_layer ｜ 指向 主程序 L5673 */
            },
          },
        },
      },
      "pig_leak": {
        "weight": 0, /* 事件「截留的一成」：权重 ｜ 指向 EV["pig_leak"].weight */
        "choices": {
          "1": {
            "act": {
              "operand": 0.02, /* 事件「截留的一成」：公式系数 ｜ 指向 主程序 L5681 */
            },
          },
        },
      },
      "pig_fence": {
        "weight": 0, /* 事件「围栏」：权重 ｜ 指向 EV["pig_fence"].weight */
        "choices": {
          "0": {
            "rate": {
              "value": 0.35, /* 事件「围栏」：公式数值项 ｜ 指向 主程序 L5687 */
            },
            "act": {
              "operand": 0.35, /* 事件「围栏」：公式系数 ｜ 指向 主程序 L5688 */
              "S_daohen": 8, /* 事件「围栏」：公式参数 S_daohen ｜ 指向 主程序 L5688 */
              "S_res_S_layer": 0.85, /* 事件「围栏」：公式参数 S_res_S_layer ｜ 指向 主程序 L5689 */
            },
          },
          "1": {
            "act": {
              "S_flags_pigFat": 1.2, /* 事件「围栏」：公式参数 S_flags_pigFat ｜ 指向 主程序 L5690 */
            },
          },
        },
      },
      "pig_harvest": {
        "weight": 0, /* 事件「场主收网」：权重 ｜ 指向 EV["pig_harvest"].weight */
        "text": {
          "S_flags_crisisRetries_": 1, /* 事件「场主收网」：状态/资源门槛：flags_crisisRetries ｜ 指向 主程序 L5694 */
        },
        "choices": {
          "0": {
            "act": {
              "S_res_S_layer": 0.3, /* 事件「场主收网」：公式参数 S_res_S_layer ｜ 指向 主程序 L5696 */
              "operand": 1, /* 事件「场主收网」：公式系数 ｜ 指向 主程序 L5696 */
              "S_flags_crisisRetries_": 2, /* 事件「场主收网」：状态/资源门槛：flags_crisisRetries ｜ 指向 主程序 L5697 */
              "laterArg2": 480, /* 事件「场主收网」：公式参数 laterArg2 ｜ 指向 主程序 L5697 */
              "laterArg2_v2": 480, /* 事件「场主收网」：公式参数 laterArg2_v2 ｜ 指向 主程序 L5697 */
            },
          },
          "1": {
            "act": {
              "operand": 3, /* 事件「场主收网」：公式系数 ｜ 指向 主程序 L5699 */
              "powArg2": 0.5, /* 事件「场主收网」：幂运算参数2 ｜ 指向 主程序 L5699 */
              "value": 3, /* 事件「场主收网」：公式数值项 ｜ 指向 主程序 L5699 */
              "value_v2": 2, /* 事件「场主收网」：公式数值项（第2个） ｜ 指向 主程序 L5699 */
              "pigFoeArg1": 1, /* 事件「场主收网」：公式参数 pigFoeArg1 ｜ 指向 主程序 L5699 */
              "S_daohen": 15, /* 事件「场主收网」：公式参数 S_daohen ｜ 指向 主程序 L5701 */
            },
          },
        },
      },
      "pig_harvest_retry": {
        "weight": 0, /* 事件「第二次收网」：权重 ｜ 指向 EV["pig_harvest_retry"].weight */
        "choices": {
          "0": {
            "act": {
              "S_res_S_layer": 0.2, /* 事件「第二次收网」：公式参数 S_res_S_layer ｜ 指向 主程序 L5709 */
              "operand": 1, /* 事件「第二次收网」：公式系数 ｜ 指向 主程序 L5709 */
              "S_flags_crisisRetries_": 3, /* 事件「第二次收网」：状态/资源门槛：flags_crisisRetries ｜ 指向 主程序 L5709 */
              "laterArg2": 300, /* 事件「第二次收网」：公式参数 laterArg2 ｜ 指向 主程序 L5709 */
              "laterArg2_v2": 600, /* 事件「第二次收网」：公式参数 laterArg2_v2 ｜ 指向 主程序 L5709 */
            },
          },
          "1": {
            "act": {
              "operand": 3.5, /* 事件「第二次收网」：公式系数 ｜ 指向 主程序 L5710 */
              "powArg2": 0.5, /* 事件「第二次收网」：幂运算参数2 ｜ 指向 主程序 L5710 */
              "value": 3.5, /* 事件「第二次收网」：公式数值项 ｜ 指向 主程序 L5710 */
              "value_v2": 2.5, /* 事件「第二次收网」：公式数值项（第2个） ｜ 指向 主程序 L5710 */
              "pigFoeArg1": 0.95, /* 事件「第二次收网」：公式参数 pigFoeArg1 ｜ 指向 主程序 L5710 */
              "S_daohen": 18, /* 事件「第二次收网」：公式参数 S_daohen ｜ 指向 主程序 L5712 */
            },
          },
        },
      },
      "pig_harvest_final": {
        "weight": 0, /* 事件「最后的收网」：权重 ｜ 指向 EV["pig_harvest_final"].weight */
        "choices": {
          "0": {
            "act": {
              "operand": 4, /* 事件「最后的收网」：公式系数 ｜ 指向 主程序 L5720 */
              "powArg2": 0.5, /* 事件「最后的收网」：幂运算参数2 ｜ 指向 主程序 L5720 */
              "operand_v2": 4, /* 事件「最后的收网」：公式系数（第2个） ｜ 指向 主程序 L5720 */
              "pigFoeArg1": 0.9, /* 事件「最后的收网」：公式参数 pigFoeArg1 ｜ 指向 主程序 L5720 */
              "S_daohen": 25, /* 事件「最后的收网」：公式参数 S_daohen ｜ 指向 主程序 L5722 */
            },
          },
        },
      },
      "pig_harvest_retry2": {
        "weight": 0, /* 事件「第三次收网」：权重 ｜ 指向 EV["pig_harvest_retry2"].weight */
        "choices": {
          "0": {
            "act": {
              "operand": 4.5, /* 事件「第三次收网」：公式系数 ｜ 指向 主程序 L5730 */
              "powArg2": 0.5, /* 事件「第三次收网」：幂运算参数2 ｜ 指向 主程序 L5730 */
              "operand_v2": 5, /* 事件「第三次收网」：公式系数（第2个） ｜ 指向 主程序 L5730 */
              "pigFoeArg1": 0.85, /* 事件「第三次收网」：公式参数 pigFoeArg1 ｜ 指向 主程序 L5730 */
              "S_daohen": 25, /* 事件「第三次收网」：公式参数 S_daohen ｜ 指向 主程序 L5732 */
            },
          },
        },
      },
      "door_kin": {
        "weight": 0, /* 事件「同门相认」：权重 ｜ 指向 EV["door_kin"].weight */
        "choices": {
          "0": {
            "act": {
              "S_legion_count": 2, /* 事件「同门相认」：公式参数 S_legion_count ｜ 指向 主程序 L5741 */
            },
          },
          "1": {
            "act": {
              "gainResArg1": 3, /* 事件「同门相认」：公式参数 gainResArg1 ｜ 指向 主程序 L5742 */
              "S_res_3_": 0.1, /* 事件「同门相认」：状态/资源门槛：res_3 ｜ 指向 主程序 L5742 */
              "operand": 30, /* 事件「同门相认」：公式系数 ｜ 指向 主程序 L5742 */
            },
          },
        },
      },
      "door_mark": {
        "weight": 0, /* 事件「印记低鸣」：权重 ｜ 指向 EV["door_mark"].weight */
      },
      "door_final_call": {
        "weight": 0, /* 事件「门的召唤」：权重 ｜ 指向 EV["door_final_call"].weight */
        "choices": {
          "1": {
            "act": {
              "S_daohen": 10, /* 事件「门的召唤」：公式参数 S_daohen ｜ 指向 主程序 L5752 */
            },
          },
        },
      },
      "treasure_find": {
        "weight": 0, /* 事件「意外之藏」：权重 ｜ 指向 EV["treasure_find"].weight */
        "choices": {
          "0": {
            "act": {
              "min": 30, /* 事件「意外之藏」：下限 ｜ 指向 主程序 L5758 */
              "max": 90, /* 事件「意外之藏」：上限 ｜ 指向 主程序 L5758 */
            },
          },
          "1": {
            "act": {
              "min": 18, /* 事件「意外之藏」：下限 ｜ 指向 主程序 L5759 */
              "max": 40, /* 事件「意外之藏」：上限 ｜ 指向 主程序 L5759 */
            },
          },
        },
      },
      "hs_backlash": {
        "weight": 0, /* 事件「猎物反扑」：权重 ｜ 指向 EV["hs_backlash"].weight */
        "soft": 1, /* 事件「猎物反扑」：公式参数 soft ｜ 指向 EV["hs_backlash"].soft */
        "timeout": 120, /* 事件「猎物反扑」：公式参数 timeout ｜ 指向 EV["hs_backlash"].timeout */
        "choices": {
          "0": {
            "act": {
              "operand": 0.1, /* 事件「猎物反扑」：公式系数 ｜ 指向 主程序 L5887 */
              "clampArg2": 0, /* 事件「猎物反扑」：取值边界参数2 ｜ 指向 主程序 L5887 */
              "clampArg3": 0.6, /* 事件「猎物反扑」：取值边界参数3 ｜ 指向 主程序 L5887 */
            },
          },
          "1": {
            "act": {
              "S_legion_count_": 0, /* 事件「猎物反扑」：状态/资源门槛：legion_count ｜ 指向 主程序 L5888 */
              "operand": 0.12, /* 事件「猎物反扑」：公式系数 ｜ 指向 主程序 L5888 */
              "clampArg2": 0, /* 事件「猎物反扑」：取值边界参数2 ｜ 指向 主程序 L5888 */
              "clampArg3": 0.6, /* 事件「猎物反扑」：取值边界参数3 ｜ 指向 主程序 L5888 */
            },
          },
          "2": {
            "act": {
              "c_tgt_resistance_": 0.95, /* 事件「猎物反扑」：公式参数 c_tgt_resistance_ ｜ 指向 主程序 L5889 */
              "operand": 0.05, /* 事件「猎物反扑」：公式系数 ｜ 指向 主程序 L5889 */
              "clampArg2": 0, /* 事件「猎物反扑」：取值边界参数2 ｜ 指向 主程序 L5889 */
              "clampArg3": 0.6, /* 事件「猎物反扑」：取值边界参数3 ｜ 指向 主程序 L5889 */
            },
          },
        },
      },
      "hs_rival": {
        "weight": 0, /* 事件「第三方插手」：权重 ｜ 指向 EV["hs_rival"].weight */
        "soft": 1, /* 事件「第三方插手」：公式参数 soft ｜ 指向 EV["hs_rival"].soft */
        "timeout": 120, /* 事件「第三方插手」：公式参数 timeout ｜ 指向 EV["hs_rival"].timeout */
        "choices": {
          "0": {
            "act": {
              "value": 1000000, /* 事件「第三方插手」：公式数值项 ｜ 指向 主程序 L5896 */
              "operand": 0.25, /* 事件「第三方插手」：公式系数 ｜ 指向 主程序 L5896 */
              "c_tgt_value_": 0.8, /* 事件「第三方插手」：公式参数 c_tgt_value_ ｜ 指向 主程序 L5898 */
              "operand_v2": 0.1, /* 事件「第三方插手」：公式系数（第2个） ｜ 指向 主程序 L5899 */
              "clampArg2": 0, /* 事件「第三方插手」：取值边界参数2 ｜ 指向 主程序 L5899 */
              "clampArg3": 0.6, /* 事件「第三方插手」：取值边界参数3 ｜ 指向 主程序 L5899 */
            },
          },
          "1": {
            "rate": {
              "S_layer_": 1, /* 事件「第三方插手」：状态/资源门槛：layer ｜ 指向 主程序 L5901 */
              "powArg2": 2, /* 事件「第三方插手」：幂运算参数2 ｜ 指向 主程序 L5901 */
              "operand": 4000, /* 事件「第三方插手」：公式系数 ｜ 指向 主程序 L5901 */
              "operand_v2": 0.5, /* 事件「第三方插手」：公式系数（第2个） ｜ 指向 主程序 L5901 */
              "clampArg2": 0.05, /* 事件「第三方插手」：取值边界参数2 ｜ 指向 主程序 L5901 */
              "clampArg3": 0.95, /* 事件「第三方插手」：取值边界参数3 ｜ 指向 主程序 L5901 */
            },
            "act": {
              "S_layer_": 1, /* 事件「第三方插手」：状态/资源门槛：layer ｜ 指向 主程序 L5902 */
              "powArg2": 2, /* 事件「第三方插手」：幂运算参数2 ｜ 指向 主程序 L5902 */
              "operand": 4000, /* 事件「第三方插手」：公式系数 ｜ 指向 主程序 L5902 */
              "operand_v2": 0.5, /* 事件「第三方插手」：公式系数（第2个） ｜ 指向 主程序 L5902 */
              "operand_v3": 0.15, /* 事件「第三方插手」：公式系数（第3个） ｜ 指向 主程序 L5903 */
              "clampArg2": 0, /* 事件「第三方插手」：取值边界参数2 ｜ 指向 主程序 L5903 */
              "clampArg3": 0.6, /* 事件「第三方插手」：取值边界参数3 ｜ 指向 主程序 L5903 */
              "S_legion_count_": 2, /* 事件「第三方插手」：状态/资源门槛：legion_count ｜ 指向 主程序 L5904 */
            },
          },
          "2": {
            "act": {
              "c_tgt_resistance_": 0.85, /* 事件「第三方插手」：公式参数 c_tgt_resistance_ ｜ 指向 主程序 L5906 */
              "operand": 0.05, /* 事件「第三方插手」：公式系数 ｜ 指向 主程序 L5907 */
              "clampArg2": 0, /* 事件「第三方插手」：取值边界参数2 ｜ 指向 主程序 L5907 */
              "clampArg3": 0.6, /* 事件「第三方插手」：取值边界参数3 ｜ 指向 主程序 L5907 */
            },
          },
        },
      },
      "hs_traitor": {
        "weight": 0, /* 事件「内应反水」：权重 ｜ 指向 EV["hs_traitor"].weight */
        "soft": 1, /* 事件「内应反水」：公式参数 soft ｜ 指向 EV["hs_traitor"].soft */
        "timeout": 120, /* 事件「内应反水」：公式参数 timeout ｜ 指向 EV["hs_traitor"].timeout */
        "choices": {
          "0": {
            "act": {
              "operand": 1, /* 事件「内应反水」：公式系数 ｜ 指向 主程序 L5915 */
              "operand_v2": 0.05, /* 事件「内应反水」：公式系数（第2个） ｜ 指向 主程序 L5916 */
              "clampArg2": 0, /* 事件「内应反水」：取值边界参数2 ｜ 指向 主程序 L5916 */
              "clampArg3": 0.6, /* 事件「内应反水」：取值边界参数3 ｜ 指向 主程序 L5916 */
            },
          },
          "1": {
            "act": {
              "S_res_c_h_layer_": 0.05, /* 事件「内应反水」：状态/资源门槛：res_c_h_layer ｜ 指向 主程序 L5919 */
              "operand": 0.08, /* 事件「内应反水」：公式系数 ｜ 指向 主程序 L5921 */
              "clampArg2": 0, /* 事件「内应反水」：取值边界参数2 ｜ 指向 主程序 L5921 */
              "clampArg3": 0.6, /* 事件「内应反水」：取值边界参数3 ｜ 指向 主程序 L5921 */
            },
          },
          "2": {
            "act": {
              "operand": 0.5, /* 事件「内应反水」：公式系数 ｜ 指向 主程序 L5924 */
              "operand_v2": 0.2, /* 事件「内应反水」：公式系数（第2个） ｜ 指向 主程序 L5924 */
              "clampArg2": 0, /* 事件「内应反水」：取值边界参数2 ｜ 指向 主程序 L5924 */
              "clampArg3": 0.6, /* 事件「内应反水」：取值边界参数3 ｜ 指向 主程序 L5924 */
              "c_tgt_resistance_": 1.15, /* 事件「内应反水」：公式参数 c_tgt_resistance_ ｜ 指向 主程序 L5925 */
            },
          },
        },
      },
      "hs_treasure": {
        "weight": 0, /* 事件「战场拾遗」：权重 ｜ 指向 EV["hs_treasure"].weight */
        "soft": 1, /* 事件「战场拾遗」：公式参数 soft ｜ 指向 EV["hs_treasure"].soft */
        "timeout": 120, /* 事件「战场拾遗」：公式参数 timeout ｜ 指向 EV["hs_treasure"].timeout */
        "choices": {
          "0": {
            "act": {
              "rollGearArg1": 2, /* 事件「战场拾遗」：公式参数 rollGearArg1 ｜ 指向 主程序 L5931 */
            },
          },
          "1": {
            "act": {
              "value": 1000000, /* 事件「战场拾遗」：公式数值项 ｜ 指向 主程序 L5932 */
              "operand": 0.35, /* 事件「战场拾遗」：公式系数 ｜ 指向 主程序 L5932 */
            },
          },
          "2": {
            "act": {
              "operand": 0.1, /* 事件「战场拾遗」：公式系数 ｜ 指向 主程序 L5933 */
              "clampArg2": 0, /* 事件「战场拾遗」：取值边界参数2 ｜ 指向 主程序 L5933 */
              "clampArg3": 0.6, /* 事件「战场拾遗」：取值边界参数3 ｜ 指向 主程序 L5933 */
            },
          },
        },
      },
      "hs_plea": {
        "weight": 0, /* 事件「猎物的求饶」：权重 ｜ 指向 EV["hs_plea"].weight */
        "soft": 1, /* 事件「猎物的求饶」：公式参数 soft ｜ 指向 EV["hs_plea"].soft */
        "timeout": 120, /* 事件「猎物的求饶」：公式参数 timeout ｜ 指向 EV["hs_plea"].timeout */
        "choices": {
          "0": {
            "act": {
              "gainInsightArg2": 2, /* 事件「猎物的求饶」：公式参数 gainInsightArg2 ｜ 指向 主程序 L5939 */
              "operand": 0.05, /* 事件「猎物的求饶」：公式系数 ｜ 指向 主程序 L5939 */
              "clampArg2": 0, /* 事件「猎物的求饶」：取值边界参数2 ｜ 指向 主程序 L5939 */
              "clampArg3": 0.6, /* 事件「猎物的求饶」：取值边界参数3 ｜ 指向 主程序 L5939 */
            },
          },
          "1": {
            "act": {
              "operand": 0.12, /* 事件「猎物的求饶」：公式系数 ｜ 指向 主程序 L5940 */
              "clampArg2": 0, /* 事件「猎物的求饶」：取值边界参数2 ｜ 指向 主程序 L5940 */
              "clampArg3": 0.6, /* 事件「猎物的求饶」：取值边界参数3 ｜ 指向 主程序 L5940 */
              "c_tgt_resistance_": 1.05, /* 事件「猎物的求饶」：公式参数 c_tgt_resistance_ ｜ 指向 主程序 L5940 */
            },
          },
          "2": {
            "act": {
              "operand": 0.25, /* 事件「猎物的求饶」：公式系数 ｜ 指向 主程序 L5941 */
              "clampArg2": 0, /* 事件「猎物的求饶」：取值边界参数2 ｜ 指向 主程序 L5941 */
              "clampArg3": 0.6, /* 事件「猎物的求饶」：取值边界参数3 ｜ 指向 主程序 L5941 */
              "c_tgt_value_": 0.9, /* 事件「猎物的求饶」：公式参数 c_tgt_value_ ｜ 指向 主程序 L5941 */
            },
          },
        },
      },
      "general_quest": {
        "weight": 0, /* 事件「心结」：权重 ｜ 指向 EV["general_quest"].weight */
        "choices": {
          "2": {
            "act": {
              "maxArg1": 1000, /* 事件「心结」：上限参数1 ｜ 指向 主程序 L5963 */
              "operand": 1, /* 事件「心结」：公式系数 ｜ 指向 主程序 L5963 */
              "operand_v2": 60, /* 事件「心结」：公式系数（第2个） ｜ 指向 主程序 L5963 */
            },
          },
        },
      },
      "general_betray": {
        "weight": 0, /* 事件「背叛」：权重 ｜ 指向 EV["general_betray"].weight */
        "choices": {
          "0": {
            "act": {
              "operand": 0.6, /* 事件「背叛」：公式系数 ｜ 指向 主程序 L5974 */
              "powArg2": 1.6, /* 事件「背叛」：幂运算参数2 ｜ 指向 主程序 L5974 */
              "operand_v2": 30, /* 事件「背叛」：公式系数（第2个） ｜ 指向 主程序 L5974 */
              "g_rank_": 1, /* 事件「背叛」：公式参数 g_rank_ ｜ 指向 主程序 L5975 */
              "powArg2_v2": 2, /* 事件「背叛」：公式参数 powArg2_v2 ｜ 指向 主程序 L5975 */
              "operand_v3": 600, /* 事件「背叛」：公式系数（第3个） ｜ 指向 主程序 L5975 */
              "g_quality_": 8000, /* 事件「背叛」：公式参数 g_quality_ ｜ 指向 主程序 L5975 */
              "operand_v4": 180, /* 事件「背叛」：公式系数（第4个） ｜ 指向 主程序 L5979 */
              "gainInsightArg2": 2, /* 事件「背叛」：公式参数 gainInsightArg2 ｜ 指向 主程序 L5981 */
              "S_res_S_layer_": 0.12, /* 事件「背叛」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L5985 */
              "g_loyal": 35, /* 事件「背叛」：公式参数 g_loyal ｜ 指向 主程序 L5986 */
            },
          },
          "1": {
            "act": {
              "o_loyal_": 5, /* 事件「背叛」：公式参数 o_loyal_ ｜ 指向 主程序 L5992 */
              "clampArg2": 0, /* 事件「背叛」：取值边界参数2 ｜ 指向 主程序 L5992 */
              "clampArg3": 100, /* 事件「背叛」：取值边界参数3 ｜ 指向 主程序 L5992 */
            },
          },
          "2": {
            "act": {
              "S_res_S_layer": 0.85, /* 事件「背叛」：公式参数 S_res_S_layer ｜ 指向 主程序 L5996 */
              "c_g_loyal_": 30, /* 事件「背叛」：公式参数 c_g_loyal_ ｜ 指向 主程序 L5997 */
              "clampArg2": 0, /* 事件「背叛」：取值边界参数2 ｜ 指向 主程序 L5997 */
              "clampArg3": 100, /* 事件「背叛」：取值边界参数3 ｜ 指向 主程序 L5997 */
            },
          },
        },
      },
      "general_personal": {
        "weight": 0, /* 事件「魔将事件」：权重 ｜ 指向 EV["general_personal"].weight */
        "choices": {
          "0": {
            "act": {
              "operand": 3000, /* 事件「魔将事件」：公式系数 ｜ 指向 主程序 L6013 */
              "powArg1": 2, /* 事件「魔将事件」：幂运算参数1 ｜ 指向 主程序 L6013 */
              "spendResArg1": 0, /* 事件「魔将事件」：公式参数 spendResArg1 ｜ 指向 主程序 L6013 */
              "c_g_loyal_": 25, /* 事件「魔将事件」：公式参数 c_g_loyal_ ｜ 指向 主程序 L6013 */
              "clampArg2": 0, /* 事件「魔将事件」：取值边界参数2 ｜ 指向 主程序 L6013 */
              "clampArg3": 100, /* 事件「魔将事件」：取值边界参数3 ｜ 指向 主程序 L6013 */
            },
          },
          "1": {
            "act": {
              "minArg1": 8, /* 事件「魔将事件」：下限参数1 ｜ 指向 主程序 L6014 */
              "c_g_rank_": 1, /* 事件「魔将事件」：公式参数 c_g_rank_ ｜ 指向 主程序 L6014 */
              "min": -5, /* 事件「魔将事件」：下限 ｜ 指向 主程序 L6014 */
              "max": 8, /* 事件「魔将事件」：上限 ｜ 指向 主程序 L6014 */
              "clampArg2": 0, /* 事件「魔将事件」：取值边界参数2 ｜ 指向 主程序 L6014 */
              "clampArg3": 100, /* 事件「魔将事件」：取值边界参数3 ｜ 指向 主程序 L6014 */
            },
          },
        },
      },
      "general_job": {
        "weight": 0, /* 事件「岗位风波」：权重 ｜ 指向 EV["general_job"].weight */
        "choices": {
          "0": {
            "act": {
              "c_g_loyal_": 12, /* 事件「岗位风波」：公式参数 c_g_loyal_ ｜ 指向 主程序 L6023 */
              "clampArg2": 0, /* 事件「岗位风波」：取值边界参数2 ｜ 指向 主程序 L6023 */
              "clampArg3": 100, /* 事件「岗位风波」：取值边界参数3 ｜ 指向 主程序 L6023 */
              "o_loyal_": 5, /* 事件「岗位风波」：公式参数 o_loyal_ ｜ 指向 主程序 L6023 */
              "clampArg2_v2": 0, /* 事件「岗位风波」：公式参数 clampArg2_v2 ｜ 指向 主程序 L6023 */
              "clampArg3_v2": 100, /* 事件「岗位风波」：公式参数 clampArg3_v2 ｜ 指向 主程序 L6023 */
            },
          },
          "2": {
            "act": {
              "c_g_loyal_": 10, /* 事件「岗位风波」：公式参数 c_g_loyal_ ｜ 指向 主程序 L6025 */
              "clampArg2": 0, /* 事件「岗位风波」：取值边界参数2 ｜ 指向 主程序 L6025 */
              "clampArg3": 100, /* 事件「岗位风波」：取值边界参数3 ｜ 指向 主程序 L6025 */
            },
          },
        },
      },
      "research_done": {
        "weight": 0, /* 事件「参悟大成」：权重 ｜ 指向 EV["research_done"].weight */
        "choices": {
          "0": {
            "act": {
              "gainInsightArg2": 1, /* 事件「参悟大成」：公式参数 gainInsightArg2 ｜ 指向 主程序 L6031 */
            },
          },
          "1": {
            "act": {
              "operand": 60, /* 事件「参悟大成」：公式系数 ｜ 指向 主程序 L6032 */
            },
          },
        },
      },
      "god_betray": {
        "weight": 0, /* 事件「宿主背叛」：权重 ｜ 指向 EV["god_betray"].weight */
        "choices": {
          "0": {
            "act": {
              "o_loyal_": 10, /* 事件「宿主背叛」：公式参数 o_loyal_ ｜ 指向 主程序 L6038 */
              "clampArg2": 0, /* 事件「宿主背叛」：取值边界参数2 ｜ 指向 主程序 L6038 */
              "clampArg3": 100, /* 事件「宿主背叛」：取值边界参数3 ｜ 指向 主程序 L6038 */
              "operand": 40, /* 事件「宿主背叛」：公式系数 ｜ 指向 主程序 L6038 */
            },
          },
          "1": {
            "act": {
              "operand": 0.5, /* 事件「宿主背叛」：公式系数 ｜ 指向 主程序 L6039 */
              "h_loyal": 100, /* 事件「宿主背叛」：公式参数 h_loyal ｜ 指向 主程序 L6039 */
              "h_dims_": 2, /* 事件「宿主背叛」：公式参数 h_dims_ ｜ 指向 主程序 L6039 */
              "clampArg2": 1, /* 事件「宿主背叛」：取值边界参数2 ｜ 指向 主程序 L6039 */
              "clampArg3": 12, /* 事件「宿主背叛」：取值边界参数3 ｜ 指向 主程序 L6039 */
            },
          },
        },
      },
      "wanderer": {
        "weight": 0, /* 事件「神秘来客」：权重 ｜ 指向 EV["wanderer"].weight */
        "choices": {
          "0": {
            "act": {
              "operand": 0.4, /* 事件「神秘来客」：公式系数 ｜ 指向 主程序 L6047 */
              "operand_v2": 0.7, /* 事件「神秘来客」：公式系数（第2个） ｜ 指向 主程序 L6047 */
              "gainInsightArg2": 1, /* 事件「神秘来客」：公式参数 gainInsightArg2 ｜ 指向 主程序 L6047 */
              "operand_v3": 80, /* 事件「神秘来客」：公式系数（第3个） ｜ 指向 主程序 L6047 */
            },
          },
          "2": {
            "act": {
              "operand": 0.5, /* 事件「神秘来客」：公式系数 ｜ 指向 主程序 L6049 */
              "operand_v2": 60, /* 事件「神秘来客」：公式系数（第2个） ｜ 指向 主程序 L6049 */
              "S_res_S_layer_": 0.08, /* 事件「神秘来客」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L6049 */
            },
          },
        },
      },
      "faction_pressure": {
        "weight": 0, /* 事件「势力压力」：权重 ｜ 指向 EV["faction_pressure"].weight */
        "choices": {
          "0": {
            "act": {
              "S_res_S_layer": 0.85, /* 事件「势力压力」：公式参数 S_res_S_layer ｜ 指向 主程序 L6055 */
              "facState_c_F_id_att_": 30, /* 事件「势力压力」：公式参数 facState_c_F_id_att_ ｜ 指向 主程序 L6055 */
              "clampArg2": -100, /* 事件「势力压力」：取值边界参数2 ｜ 指向 主程序 L6055 */
              "clampArg3": 100, /* 事件「势力压力」：取值边界参数3 ｜ 指向 主程序 L6055 */
            },
          },
          "2": {
            "act": {
              "facState_f2_id_att_": 0, /* 事件「势力压力」：公式参数 facState_f2_id_att_ ｜ 指向 主程序 L6057 */
              "facState_f2_id_att__v2": 5, /* 事件「势力压力」：公式参数 facState_f2_id_att__v2 ｜ 指向 主程序 L6057 */
              "clampArg2": -100, /* 事件「势力压力」：取值边界参数2 ｜ 指向 主程序 L6057 */
              "clampArg3": 100, /* 事件「势力压力」：取值边界参数3 ｜ 指向 主程序 L6057 */
            },
          },
        },
      },
      "faction_ally": {
        "weight": 0, /* 事件「势力盟约」：权重 ｜ 指向 EV["faction_ally"].weight */
        "choices": {
          "0": {
            "act": {
              "maxArg2": 60, /* 事件「势力盟约」：上限参数2 ｜ 指向 主程序 L6063 */
            },
          },
          "1": {
            "act": {
              "S_res_S_layer_": 0.4, /* 事件「势力盟约」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L6064 */
              "facState_c_F_id_att": -100, /* 事件「势力盟约」：公式参数 facState_c_F_id_att ｜ 指向 主程序 L6064 */
              "facState_f2_id_att_": 30, /* 事件「势力盟约」：公式参数 facState_f2_id_att_ ｜ 指向 主程序 L6064 */
              "clampArg2": -100, /* 事件「势力盟约」：取值边界参数2 ｜ 指向 主程序 L6064 */
              "clampArg3": 100, /* 事件「势力盟约」：取值边界参数3 ｜ 指向 主程序 L6064 */
            },
          },
        },
      },
      "rogue_system": {
        "weight": 6, /* 事件「叛逆宿主」：权重 ｜ 指向 EV["rogue_system"].weight */
        "choices": {
          "0": {
            "act": {
              "operand": 1.5, /* 事件「叛逆宿主」：公式系数 ｜ 指向 主程序 L6071 */
              "S_devoured_S_layer_": 10, /* 事件「叛逆宿主」：状态/资源门槛：devoured_S_layer ｜ 指向 主程序 L6071 */
              "powArg2": 1.5, /* 事件「叛逆宿主」：幂运算参数2 ｜ 指向 主程序 L6071 */
              "operand_v2": 300, /* 事件「叛逆宿主」：公式系数（第2个） ｜ 指向 主程序 L6071 */
              "operand_v3": 150, /* 事件「叛逆宿主」：公式系数（第3个） ｜ 指向 主程序 L6072 */
              "S_res_S_layer_": 0.08, /* 事件「叛逆宿主」：状态/资源门槛：res_S_layer ｜ 指向 主程序 L6072 */
              "minArg2": 5, /* 事件「叛逆宿主」：下限参数2 ｜ 指向 主程序 L6073 */
            },
          },
          "1": {
            "act": {
              "operand": 0.5, /* 事件「叛逆宿主」：公式系数 ｜ 指向 主程序 L6074 */
              "genGeneralArg1": 2, /* 事件「叛逆宿主」：公式参数 genGeneralArg1 ｜ 指向 主程序 L6074 */
              "g_loyal": 40, /* 事件「叛逆宿主」：公式参数 g_loyal ｜ 指向 主程序 L6074 */
            },
          },
        },
      },
      "dao_envoy": {
        "weight": 0, /* 事件「天道使者」：权重 ｜ 指向 EV["dao_envoy"].weight */
        "cond": {
          "S_layer_": 2, /* 事件「天道使者」：事件触发条件中的数值 ｜ 指向 主程序 L6080 */
        },
        "choices": {
          "0": {
            "act": {
              "gainResArg1": 2, /* 事件「天道使者」：公式参数 gainResArg1 ｜ 指向 主程序 L6084 */
              "S_res_2_": 0.12, /* 事件「天道使者」：状态/资源门槛：res_2 ｜ 指向 主程序 L6084 */
              "laterArg2": 90, /* 事件「天道使者」：公式参数 laterArg2 ｜ 指向 主程序 L6084 */
            },
          },
          "1": {
            "act": {
              "gainResArg1": 2, /* 事件「天道使者」：公式参数 gainResArg1 ｜ 指向 主程序 L6085 */
              "S_res_2_": 0.2, /* 事件「天道使者」：状态/资源门槛：res_2 ｜ 指向 主程序 L6085 */
            },
          },
        },
      },
      "dao_envoy_after": {
        "weight": 0, /* 事件「天道验心」：权重 ｜ 指向 EV["dao_envoy_after"].weight */
        "onFire": {
          "operand": 0.5, /* 事件「天道验心」：公式系数 ｜ 指向 主程序 L6091 */
        },
      },
      "kin_meet": {
        "weight": 0, /* 事件「同族相遇」：权重 ｜ 指向 EV["kin_meet"].weight */
        "cond": {
          "S_layer_": 3, /* 事件「同族相遇」：事件触发条件中的数值 ｜ 指向 主程序 L6095 */
        },
        "choices": {
          "0": {
            "act": {
              "gainResArg1": 3, /* 事件「同族相遇」：公式参数 gainResArg1 ｜ 指向 主程序 L6099 */
              "S_res_3_": 0.15, /* 事件「同族相遇」：状态/资源门槛：res_3 ｜ 指向 主程序 L6099 */
            },
          },
          "1": {
            "act": {
              "gainResArg1": 3, /* 事件「同族相遇」：公式参数 gainResArg1 ｜ 指向 主程序 L6100 */
              "S_res_3_": 0.22, /* 事件「同族相遇」：状态/资源门槛：res_3 ｜ 指向 主程序 L6100 */
            },
          },
          "2": {
            "act": {
              "operand": 1.15, /* 事件「同族相遇」：公式系数 ｜ 指向 主程序 L6101 */
            },
          },
        },
      },
      "gate_reveal": {
        "weight": 0, /* 事件「彼岸之门」：权重 ｜ 指向 EV["gate_reveal"].weight */
      },
      "eat": {
        "when": {
          "operand": 1, /* 事件「吃」：公式系数 ｜ 指向 events.js L43 */
        },
        "choices": {
          "0": {
            "act": {
              "operand": 1.15, /* 事件「吃」：公式系数 ｜ 指向 events.js L56 */
            },
          },
        },
      },
      "awake": {
        "when": {
          "operand": 10, /* 事件「意识恢复」：公式系数 ｜ 指向 events.js L63 */
        },
      },
      "apply": {
        "choices": {
          "0": {
            "act": {
              "S_res_0": 0.2, /* 事件「寿元的应用」：公式参数 S_res_0 ｜ 指向 events.js L134 */
            },
          },
        },
      },
      "bodyplan": {
        "choices": {
          "0": {
            "act": {
              "S_flags_homeStage": 2, /* 事件「身体补完计划」：公式参数 S_flags_homeStage ｜ 指向 events.js L152 */
            },
          },
          "1": {
            "act": {
              "S_flags_homeStage": 2, /* 事件「身体补完计划」：公式参数 S_flags_homeStage ｜ 指向 events.js L154 */
            },
          },
          "2": {
            "act": {
              "S_flags_homeStage": 2, /* 事件「身体补完计划」：公式参数 S_flags_homeStage ｜ 指向 events.js L156 */
            },
          },
        },
      },
      "order_echo_dark": {
        "when": {
          "S_explore_done_order_": 1, /* 事件「号令的余响」：状态/资源门槛：explore_done_order ｜ 指向 events.js L247 */
        },
      },
      "order_echo_horror": {
        "when": {
          "S_explore_done_order_": 1, /* 事件「号令的余响」：状态/资源门槛：explore_done_order ｜ 指向 events.js L276 */
        },
      },
      "order_echo_god": {
        "when": {
          "S_explore_done_order_": 1, /* 事件「号令的余响」：状态/资源门槛：explore_done_order ｜ 指向 events.js L305 */
        },
      },
      "split": {
        "when": {
          "operand": 2, /* 事件「一分为三」：公式系数 ｜ 指向 events.js L422 */
        },
      },
      "act1_end_dark": {
        "when": {
          "d_dark5_": 0, /* 事件「隔墙有耳」：公式参数 d_dark5_ ｜ 指向 events.js L466 */
          "operand": 2, /* 事件「隔墙有耳」：公式系数 ｜ 指向 events.js L469 */
        },
      },
      "act1_end_horror": {
        "when": {
          "d_horror5_": 0, /* 事件「对岸的呼吸」：公式参数 d_horror5_ ｜ 指向 events.js L508 */
          "operand": 2, /* 事件「对岸的呼吸」：公式系数 ｜ 指向 events.js L511 */
        },
      },
      "act1_end_god": {
        "when": {
          "d_god4_": 0, /* 事件「你们等我」：公式参数 d_god4_ ｜ 指向 events.js L558 */
          "operand": 2, /* 事件「你们等我」：公式系数 ｜ 指向 events.js L560 */
        },
      },
      "transition_dark": {
        "when": {
          "operand": 4, /* 事件「无法忍耐的饥饿」：公式系数 ｜ 指向 events.js L619 */
        },
      },
      "transition_horror": {
        "when": {
          "operand": 7, /* 事件「喧闹」：公式系数 ｜ 指向 events.js L663 */
        },
      },
      "transition_god": {
        "when": {
          "operand": 10, /* 事件「同情」：公式系数 ｜ 指向 events.js L713 */
        },
      },
      "siege_dark_follower1": {
        "when": {
          "cities": 0, /* 事件「怕死的贵族」：公式参数 cities ｜ 指向 events.js L767 */
          "operand": 1, /* 事件「怕死的贵族」：公式系数 ｜ 指向 events.js L773 */
        },
        "choices": {
          "0": {
            "act": {
              "occupySpeed": 1, /* 事件「怕死的贵族」：公式参数 occupySpeed ｜ 指向 events.js L792 */
              "yieldMult": 0.2, /* 事件「怕死的贵族」：公式参数 yieldMult ｜ 指向 events.js L792 */
              "operand": 0.2, /* 事件「怕死的贵族」：公式系数 ｜ 指向 events.js L794 */
            },
          },
          "1": {
            "act": {
              "S_res_0": 200, /* 事件「怕死的贵族」：公式参数 S_res_0 ｜ 指向 events.js L798 */
            },
          },
        },
      },
      "siege_dark_follower2": {
        "when": {
          "cities": 0, /* 事件「投诚的佣兵」：公式参数 cities ｜ 指向 events.js L810 */
          "operand": 3, /* 事件「投诚的佣兵」：公式系数 ｜ 指向 events.js L816 */
        },
        "choices": {
          "0": {
            "act": {
              "regen": 2, /* 事件「投诚的佣兵」：公式参数 regen ｜ 指向 events.js L835 */
              "operand": 2, /* 事件「投诚的佣兵」：公式系数 ｜ 指向 events.js L837 */
            },
          },
          "1": {
            "act": {
              "S_res_0": 600, /* 事件「投诚的佣兵」：公式参数 S_res_0 ｜ 指向 events.js L841 */
            },
          },
        },
      },
      "siege_dark_follower3": {
        "when": {
          "cities": 0, /* 事件「想分赃的官吏」：公式参数 cities ｜ 指向 events.js L853 */
          "operand": 5, /* 事件「想分赃的官吏」：公式系数 ｜ 指向 events.js L859 */
        },
        "choices": {
          "0": {
            "act": {
              "instantYield": 1, /* 事件「想分赃的官吏」：公式参数 instantYield ｜ 指向 events.js L878 */
              "yieldMult": 0.5, /* 事件「想分赃的官吏」：公式参数 yieldMult ｜ 指向 events.js L878 */
              "operand": 0.5, /* 事件「想分赃的官吏」：公式系数 ｜ 指向 events.js L880 */
            },
          },
          "1": {
            "act": {
              "S_res_0": 1500, /* 事件「想分赃的官吏」：公式参数 S_res_0 ｜ 指向 events.js L884 */
            },
          },
        },
      },
      "siege_dark_tentacle_back": {
        "when": {
          "S_siege_tick_": 30, /* 事件「熟悉的饿」：状态/资源门槛：siege_tick ｜ 指向 events.js L899 */
        },
        "choices": {
          "0": {
            "act": {
              "u_maxhp": 40, /* 事件「熟悉的饿」：公式参数 u_maxhp ｜ 指向 events.js L914 */
              "u_hp": 40, /* 事件「熟悉的饿」：公式参数 u_hp ｜ 指向 events.js L914 */
              "u_atk": 5, /* 事件「熟悉的饿」：公式参数 u_atk ｜ 指向 events.js L914 */
            },
          },
        },
      },
      "siege_dark_tentacle_back_2": {
        "when": {
          "S_siege_tick_": 60, /* 事件「第二阵水声」：状态/资源门槛：siege_tick ｜ 指向 events.js L930 */
        },
        "choices": {
          "0": {
            "act": {
              "u_maxhp": 55, /* 事件「第二阵水声」：公式参数 u_maxhp ｜ 指向 events.js L944 */
              "u_hp": 55, /* 事件「第二阵水声」：公式参数 u_hp ｜ 指向 events.js L944 */
              "u_atk": 4, /* 事件「第二阵水声」：公式参数 u_atk ｜ 指向 events.js L944 */
            },
          },
        },
      },
      "siege_dark_tentacle_back_3": {
        "when": {
          "S_siege_tick_": 90, /* 事件「黑暗认出了黑暗」：状态/资源门槛：siege_tick ｜ 指向 events.js L960 */
        },
        "choices": {
          "0": {
            "act": {
              "u_maxhp": 70, /* 事件「黑暗认出了黑暗」：公式参数 u_maxhp ｜ 指向 events.js L974 */
              "u_hp": 70, /* 事件「黑暗认出了黑暗」：公式参数 u_hp ｜ 指向 events.js L974 */
              "u_atk": 6, /* 事件「黑暗认出了黑暗」：公式参数 u_atk ｜ 指向 events.js L974 */
            },
          },
        },
      },
      "siege_dark_tentacle_back_4": {
        "when": {
          "S_siege_tick_": 120, /* 事件「一根都没少」：状态/资源门槛：siege_tick ｜ 指向 events.js L990 */
        },
        "choices": {
          "0": {
            "act": {
              "u_maxhp": 90, /* 事件「一根都没少」：公式参数 u_maxhp ｜ 指向 events.js L1005 */
              "u_hp": 90, /* 事件「一根都没少」：公式参数 u_hp ｜ 指向 events.js L1005 */
              "u_atk": 8, /* 事件「一根都没少」：公式参数 u_atk ｜ 指向 events.js L1005 */
            },
          },
        },
      },
      "siege_wonder_dark": {
        "choices": {
          "0": {
            "act": {
              "S_res_0": 400, /* 事件「先贤纪念碑」：公式参数 S_res_0 ｜ 指向 events.js L1033 */
            },
          },
        },
      },
      "siege_wonder_god": {
        "choices": {
          "0": {
            "act": {
              "operand": 12, /* 事件「先贤祠堂」：公式系数 ｜ 指向 events.js L1090 */
            },
          },
        },
      },
      "siege_god_proxy_redeemed": {
        "choices": {
          "0": {
            "act": {
              "u_atk": 2, /* 事件「那张空椅子」：公式参数 u_atk ｜ 指向 events.js L1115 */
            },
          },
        },
      },
      "siege_god_proxy_lost": {
        "choices": {
          "0": {
            "act": {
              "u_maxhp": 20, /* 事件「塔顶还剩一滩光」：公式参数 u_maxhp ｜ 指向 events.js L1139 */
              "u_hp": 20, /* 事件「塔顶还剩一滩光」：公式参数 u_hp ｜ 指向 events.js L1139 */
            },
          },
        },
      },
      "siege_win_dark": {
        "choices": {
          "0": {
            "act": {
              "tier": 1, /* 事件「吃干抹净」：境界等级门槛 ｜ 指向 events.js L1207 */
              "S_res_0": 8000, /* 事件「吃干抹净」：公式参数 S_res_0 ｜ 指向 events.js L1210 */
            },
          },
          "1": {
            "act": {
              "S_res_0": 12000, /* 事件「吃干抹净」：公式参数 S_res_0 ｜ 指向 events.js L1222 */
            },
          },
          "2": {
            "act": {
              "tier": 0, /* 事件「吃干抹净」：境界等级门槛 ｜ 指向 events.js L1234 */
              "S_res_0": 12000, /* 事件「吃干抹净」：公式参数 S_res_0 ｜ 指向 events.js L1235 */
            },
          },
          "3": {
            "act": {
              "tier": 1, /* 事件「吃干抹净」：境界等级门槛 ｜ 指向 events.js L1250 */
              "tier_v2": 0, /* 事件「吃干抹净」：境界等级门槛 ｜ 指向 events.js L1252 */
              "S_res_0": 6000, /* 事件「吃干抹净」：公式参数 S_res_0 ｜ 指向 events.js L1253 */
            },
          },
        },
      },
      "siege_win_horror": {
        "choices": {
          "0": {
            "act": {
              "S_pasture": 1, /* 事件「把世界献给你」：公式参数 S_pasture ｜ 指向 events.js L1295 */
              "tier": 1, /* 事件「把世界献给你」：境界等级门槛 ｜ 指向 events.js L1299 */
            },
          },
          "1": {
            "act": {
              "S_pasture": 1, /* 事件「把世界献给你」：公式参数 S_pasture ｜ 指向 events.js L1312 */
            },
          },
        },
      },
      "siege_win_god": {
        "choices": {
          "0": {
            "act": {
              "level": 1, /* 事件「把这里变成乐园」：公式参数 level ｜ 指向 events.js L1351 */
              "drain": 5, /* 事件「把这里变成乐园」：公式参数 drain ｜ 指向 events.js L1351 */
              "faith": 50, /* 事件「把这里变成乐园」：公式参数 faith ｜ 指向 events.js L1351 */
              "wallBases": 0, /* 事件「把这里变成乐园」：公式参数 wallBases ｜ 指向 events.js L1351 */
              "tier": 1, /* 事件「把这里变成乐园」：境界等级门槛 ｜ 指向 events.js L1355 */
            },
          },
        },
      },
      "siege_lose_dark": {
        "choices": {
          "0": {
            "act": {
              "S_res_0_": 0.7, /* 事件「撤退」：状态/资源门槛：res_0 ｜ 指向 events.js L1387 */
            },
          },
        },
      },
      "siege_lose_horror": {
        "choices": {
          "0": {
            "act": {
              "S_res_0_": 0.7, /* 事件「暂时闭上眼」：状态/资源门槛：res_0 ｜ 指向 events.js L1415 */
            },
          },
        },
      },
      "siege_lose_god": {
        "choices": {
          "0": {
            "act": {
              "S_res_0_": 0.7, /* 事件「暂退」：状态/资源门槛：res_0 ｜ 指向 events.js L1443 */
            },
          },
        },
      },
      "proxy_silent": {
        "when": {
          "operand": 80, /* 事件「沉默」：公式系数 ｜ 指向 events.js L1463 */
        },
      },
      "proxy_gaze_result": {
        "when": {
          "operand": 0, /* 事件「屏障那边」：公式系数 ｜ 指向 events.js L1507 */
        },
      },
      "proxy_passive_realize": {
        "when": {
          "operand": 20, /* 事件「你终于意识到出事」：公式系数 ｜ 指向 events.js L1557 */
        },
      },
      "god_accumulate_ready": {
        "when": {
          "operand": 30, /* 事件「终于到时候」：公式系数 ｜ 指向 events.js L1639 */
        },
      },
    },
    "chains": {
      "c_mortal": {
        "nodes": {
          "0": {
            "delay": 6, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_mortal.nodes[0].delay */
          },
          "1": {
            "delay": 50, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_mortal.nodes[1].delay */
            "cond": {
              "S_devoured_0_": 6, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5611 */
            },
          },
          "2": {
            "delay": 140, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_mortal.nodes[2].delay */
            "cond": {
              "S_devoured_0_": 18, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5612 */
            },
          },
          "3": {
            "delay": 220, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_mortal.nodes[3].delay */
            "cond": {
              "S_devoured_0_": 35, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5613 */
            },
          },
          "4": {
            "delay": 200, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_mortal.nodes[4].delay */
            "cond": {
              "S_layer_": 1, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5614 */
            },
          },
        },
      },
      "c_pig": {
        "nodes": {
          "0": {
            "delay": 5, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_pig.nodes[0].delay */
          },
          "1": {
            "delay": 45, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_pig.nodes[1].delay */
            "cond": {
              "S_devoured_0_": 8, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5620 */
            },
          },
          "2": {
            "delay": 130, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_pig.nodes[2].delay */
            "cond": {
              "S_devoured_0_": 22, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5621 */
            },
          },
          "3": {
            "delay": 200, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_pig.nodes[3].delay */
            "cond": {
              "S_layer_": 2, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5622 */
            },
          },
          "4": {
            "delay": 160, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_pig.nodes[4].delay */
            "cond": {
              "S_layer_": 2, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5623 */
              "S_devoured_2_": 12, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5623 */
            },
          },
        },
      },
      "c_door": {
        "nodes": {
          "0": {
            "delay": 5, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_door.nodes[0].delay */
          },
          "1": {
            "delay": 60, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_door.nodes[1].delay */
            "cond": {
              "S_devoured_0_": 10, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5629 */
            },
          },
          "2": {
            "delay": 150, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_door.nodes[2].delay */
            "cond": {
              "S_layer_": 1, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5630 */
            },
          },
          "3": {
            "delay": 180, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_door.nodes[3].delay */
            "cond": {
              "S_layer_": 2, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5631 */
            },
          },
          "4": {
            "delay": 200, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_door.nodes[4].delay */
            "cond": {
              "S_layer_": 3, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5632 */
            },
          },
        },
      },
      "c_thou": {
        "cond": {
          "S_layer_": 1, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5635 */
        },
        "nodes": {
          "0": {
            "delay": 5, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_thou.nodes[0].delay */
          },
          "1": {
            "delay": 70, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_thou.nodes[1].delay */
            "cond": {
              "S_devoured_1_": 4, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5638 */
            },
          },
          "2": {
            "delay": 160, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_thou.nodes[2].delay */
            "cond": {
              "S_devoured_1_": 14, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5639 */
            },
          },
        },
      },
      "c_law": {
        "cond": {
          "S_layer_": 2, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5641 */
        },
        "nodes": {
          "0": {
            "delay": 5, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_law.nodes[0].delay */
          },
          "1": {
            "delay": 80, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_law.nodes[1].delay */
            "cond": {
              "S_devoured_2_": 5, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5644 */
            },
          },
          "2": {
            "delay": 170, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_law.nodes[2].delay */
            "cond": {
              "S_devoured_2_": 14, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5645 */
            },
          },
        },
      },
      "c_chaos": {
        "cond": {
          "S_layer_": 3, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5647 */
        },
        "nodes": {
          "0": {
            "delay": 5, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_chaos.nodes[0].delay */
          },
          "1": {
            "delay": 90, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_chaos.nodes[1].delay */
            "cond": {
              "S_devoured_3_": 4, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5650 */
            },
          },
          "2": {
            "delay": 180, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_chaos.nodes[2].delay */
            "cond": {
              "S_devoured_3_": 12, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5651 */
            },
          },
          "3": {
            "delay": 220, /* 剧情事件·chains()：延迟（秒） ｜ 指向 CHAINS.c_chaos.nodes[3].delay */
            "cond": {
              "S_devoured_3_": 18, /* 剧情事件·chains()：事件触发条件中的数值 ｜ 指向 主程序 L5652 */
            },
          },
        },
      },
    },
    "saga": {
      "mortal": {
        "ch": {
          "0": {
            "goal": {
              "n": 3, /* 剧情事件·saga()：数量 ｜ 指向 SAGA.mortal.ch[0].goal.n */
              "l": 0, /* 剧情事件·saga()：公式参数 l〔字段 l〕 ｜ 指向 SAGA.mortal.ch[0].goal.l */
            },
            "rw": {
              "daohen": 2, /* 剧情事件·saga()：初始道痕 ｜ 指向 SAGA.mortal.ch[0].rw.daohen */
            },
          },
          "1": {
            "goal": {
              "sec": 120, /* 剧情事件·saga()：公式参数 sec〔字段 sec〕 ｜ 指向 SAGA.mortal.ch[1].goal.sec */
            },
            "rw": {
              "res": 40, /* 剧情事件·saga()：公式参数 res〔字段 res〕 ｜ 指向 SAGA.mortal.ch[1].rw.res */
            },
          },
          "2": {
            "goal": {
              "n": 2, /* 剧情事件·saga()：数量 ｜ 指向 SAGA.mortal.ch[2].goal.n */
            },
            "rw": {
              "legion": 2, /* 剧情事件·saga()：公式参数 legion〔字段 legion〕 ｜ 指向 SAGA.mortal.ch[2].rw.legion */
              "daohen": 2, /* 剧情事件·saga()：初始道痕 ｜ 指向 SAGA.mortal.ch[2].rw.daohen */
            },
          },
          "3": {
            "goal": {
              "n": 120, /* 剧情事件·saga()：数量 ｜ 指向 SAGA.mortal.ch[3].goal.n */
              "l": 0, /* 剧情事件·saga()：公式参数 l〔字段 l〕 ｜ 指向 SAGA.mortal.ch[3].goal.l */
            },
            "rw": {
              "daohen": 4, /* 剧情事件·saga()：初始道痕 ｜ 指向 SAGA.mortal.ch[3].rw.daohen */
              "res": 120, /* 剧情事件·saga()：公式参数 res〔字段 res〕 ｜ 指向 SAGA.mortal.ch[3].rw.res */
            },
          },
        },
      },
      "pig": {
        "ch": {
          "0": {
            "goal": {
              "n": 3, /* 剧情事件·saga()：数量 ｜ 指向 SAGA.pig.ch[0].goal.n */
              "l": 0, /* 剧情事件·saga()：公式参数 l〔字段 l〕 ｜ 指向 SAGA.pig.ch[0].goal.l */
            },
            "rw": {
              "daohen": 2, /* 剧情事件·saga()：初始道痕 ｜ 指向 SAGA.pig.ch[0].rw.daohen */
            },
          },
          "1": {
            "goal": {
              "n": 80000, /* 剧情事件·saga()：数量 ｜ 指向 SAGA.pig.ch[1].goal.n */
              "l": 0, /* 剧情事件·saga()：公式参数 l〔字段 l〕 ｜ 指向 SAGA.pig.ch[1].goal.l */
            },
            "rw": {
              "daohen": 3, /* 剧情事件·saga()：初始道痕 ｜ 指向 SAGA.pig.ch[1].rw.daohen */
            },
          },
          "2": {
            "goal": {
              "n": 100, /* 剧情事件·saga()：数量 ｜ 指向 SAGA.pig.ch[2].goal.n */
              "l": 0, /* 剧情事件·saga()：公式参数 l〔字段 l〕 ｜ 指向 SAGA.pig.ch[2].goal.l */
            },
            "rw": {
              "res": 80, /* 剧情事件·saga()：公式参数 res〔字段 res〕 ｜ 指向 SAGA.pig.ch[2].rw.res */
            },
          },
          "3": {
            "goal": {
              "sec": 180, /* 剧情事件·saga()：公式参数 sec〔字段 sec〕 ｜ 指向 SAGA.pig.ch[3].goal.sec */
            },
            "rw": {
              "daohen": 3, /* 剧情事件·saga()：初始道痕 ｜ 指向 SAGA.pig.ch[3].rw.daohen */
            },
          },
        },
      },
      "door": {
        "ch": {
          "0": {
            "goal": {
              "n": 3, /* 剧情事件·saga()：数量 ｜ 指向 SAGA.door.ch[0].goal.n */
              "l": 0, /* 剧情事件·saga()：公式参数 l〔字段 l〕 ｜ 指向 SAGA.door.ch[0].goal.l */
            },
            "rw": {
              "daohen": 2, /* 剧情事件·saga()：初始道痕 ｜ 指向 SAGA.door.ch[0].rw.daohen */
            },
          },
          "1": {
            "goal": {
              "n": 1, /* 剧情事件·saga()：数量 ｜ 指向 SAGA.door.ch[1].goal.n */
            },
            "rw": {
              "legion": 1, /* 剧情事件·saga()：公式参数 legion〔字段 legion〕 ｜ 指向 SAGA.door.ch[1].rw.legion */
              "daohen": 2, /* 剧情事件·saga()：初始道痕 ｜ 指向 SAGA.door.ch[1].rw.daohen */
            },
          },
          "2": {
            "goal": {
              "n": 90, /* 剧情事件·saga()：数量 ｜ 指向 SAGA.door.ch[2].goal.n */
              "l": 0, /* 剧情事件·saga()：公式参数 l〔字段 l〕 ｜ 指向 SAGA.door.ch[2].goal.l */
            },
            "rw": {
              "res": 60, /* 剧情事件·saga()：公式参数 res〔字段 res〕 ｜ 指向 SAGA.door.ch[2].rw.res */
            },
          },
          "3": {
            "goal": {
              "sec": 150, /* 剧情事件·saga()：公式参数 sec〔字段 sec〕 ｜ 指向 SAGA.door.ch[3].goal.sec */
            },
            "rw": {
              "daohen": 5, /* 剧情事件·saga()：初始道痕 ｜ 指向 SAGA.door.ch[3].rw.daohen */
            },
          },
        },
      },
      "realm": {
        "ch": {
          "0": {
            "goal": {
              "n": 1, /* 剧情事件·saga()：数量 ｜ 指向 SAGA.realm.ch[0].goal.n */
            },
            "rw": {
              "daohen": 2, /* 剧情事件·saga()：初始道痕 ｜ 指向 SAGA.realm.ch[0].rw.daohen */
            },
          },
          "1": {
            "goal": {
              "n": 2, /* 剧情事件·saga()：数量 ｜ 指向 SAGA.realm.ch[1].goal.n */
            },
            "rw": {
              "daohen": 3, /* 剧情事件·saga()：初始道痕 ｜ 指向 SAGA.realm.ch[1].rw.daohen */
            },
          },
          "2": {
            "goal": {
              "n": 3, /* 剧情事件·saga()：数量 ｜ 指向 SAGA.realm.ch[2].goal.n */
            },
            "rw": {
              "daohen": 5, /* 剧情事件·saga()：初始道痕 ｜ 指向 SAGA.realm.ch[2].rw.daohen */
            },
          },
        },
      },
    },
    "minigame": {
      "tianji": {
        "min": 0, /* 剧情事件·minigame()：下限 ｜ 指向 主程序 L6132 */
        "left": 10, /* 剧情事件·minigame()：公式参数 left〔字段 left〕 ｜ 指向 主程序 L6133 */
        "operand": 10000, /* 剧情事件·minigame()：公式系数〔字段 operand〕 ｜ 指向 主程序 L6140 */
        "opened_length_": 2, /* 剧情事件·minigame()：公式参数 opened_length_〔字段 opened_length_〕 ｜ 指向 主程序 L6148 */
        "operand_v2": 4, /* 剧情事件·minigame()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L6153 */
        "left_v2": 0.1, /* 剧情事件·minigame()：公式参数 left_v2〔字段 left_v2〕 ｜ 指向 主程序 L6162 */
        "operand_v3": 0, /* 剧情事件·minigame()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L6165 */
      },
      "chanshi": {
        "pos": 50, /* 剧情事件·minigame()：公式参数 pos〔字段 pos〕 ｜ 指向 主程序 L6170 */
        "dir": 1, /* 剧情事件·minigame()：公式参数 dir〔字段 dir〕 ｜ 指向 主程序 L6170 */
        "t": 2.4, /* 剧情事件·minigame()：公式参数 t〔字段 t〕 ｜ 指向 主程序 L6170 */
        "min": 10, /* 剧情事件·minigame()：下限 ｜ 指向 主程序 L6181 */
        "max": 80, /* 剧情事件·minigame()：上限 ｜ 指向 主程序 L6181 */
        "beamV": 28, /* 剧情事件·minigame()：公式参数 beamV〔字段 beamV〕 ｜ 指向 主程序 L6181 */
        "operand": 100, /* 剧情事件·minigame()：公式系数〔字段 operand〕 ｜ 指向 主程序 L6182 */
        "clampArg2": 2, /* 剧情事件·minigame()：取值边界参数2〔字段 clampArg2〕 ｜ 指向 主程序 L6182 */
        "clampArg3": 98, /* 剧情事件·minigame()：取值边界参数3〔字段 clampArg3〕 ｜ 指向 主程序 L6182 */
        "operand_v2": 9, /* 剧情事件·minigame()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L6183 */
        "clampArg2_v2": 2, /* 剧情事件·minigame()：公式参数 clampArg2_v2〔字段 clampArg2_v2〕 ｜ 指向 主程序 L6183 */
        "clampArg3_v2": 98, /* 剧情事件·minigame()：公式参数 clampArg3_v2〔字段 clampArg3_v2〕 ｜ 指向 主程序 L6183 */
        "operand_v3": 9, /* 剧情事件·minigame()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L6183 */
        "clampArg2_v3": 2, /* 剧情事件·minigame()：公式参数 clampArg2_v3〔字段 clampArg2_v3〕 ｜ 指向 主程序 L6183 */
        "clampArg3_v3": 98, /* 剧情事件·minigame()：公式参数 clampArg3_v3〔字段 clampArg3_v3〕 ｜ 指向 主程序 L6183 */
        "t_v2": 0.1, /* 剧情事件·minigame()：目标属性：v2〔字段 t_v2〕 ｜ 指向 主程序 L6188 */
        "operand_v4": 0.1, /* 剧情事件·minigame()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L6189 */
        "operand_v5": 82, /* 剧情事件·minigame()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L6190 */
        "operand_v6": 2, /* 剧情事件·minigame()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L6190 */
        "dir_v2": -1, /* 剧情事件·minigame()：公式参数 dir_v2〔字段 dir_v2〕 ｜ 指向 主程序 L6190 */
        "clampArg2_v4": 2, /* 剧情事件·minigame()：公式参数 clampArg2_v4〔字段 clampArg2_v4〕 ｜ 指向 主程序 L6190 */
        "clampArg3_v4": 82, /* 剧情事件·minigame()：公式参数 clampArg3_v4〔字段 clampArg3_v4〕 ｜ 指向 主程序 L6190 */
        "operand_v7": 13, /* 剧情事件·minigame()：公式系数（第7个）〔字段 operand_v7〕 ｜ 指向 主程序 L6195 */
        "operand_v8": 10, /* 剧情事件·minigame()：公式系数（第8个）〔字段 operand_v8〕 ｜ 指向 主程序 L6195 */
        "operand_v9": 0, /* 剧情事件·minigame()：公式系数（第9个）〔字段 operand_v9〕 ｜ 指向 主程序 L6196 */
      },
    },
  },
  "offline": {
    "stageChunk": 60, /* 第三幕后系统（军团/主神空间/坐标）离线结算的批次长度（秒） ｜ 指向 offlineSimV10() */
    "offlineSimV10": {
      "operand": 3600, /* 离线收益·offlineSimV10()：公式系数〔字段 operand〕 ｜ 指向 主程序 L6489 */
      "operand_v2": 300, /* 离线收益·offlineSimV10()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L6490 */
      "value": 1, /* 离线收益·offlineSimV10()：公式数值项〔字段 value〕 ｜ 指向 主程序 L6490 */
      "operand_v3": 2.05, /* 离线收益·offlineSimV10()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L6490 */
      "value_v2": 0.4, /* 离线收益·offlineSimV10()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L6490 */
      "operand_v4": 8.05, /* 离线收益·offlineSimV10()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L6490 */
      "value_v3": 0.3, /* 离线收益·offlineSimV10()：公式数值项（第3个）〔字段 value_v3〕 ｜ 指向 主程序 L6490 */
      "value_v4": 0.2, /* 离线收益·offlineSimV10()：公式数值项（第4个）〔字段 value_v4〕 ｜ 指向 主程序 L6490 */
      "reduceArg2": 0, /* 离线收益·offlineSimV10()：减免参数2〔字段 reduceArg2〕 ｜ 指向 主程序 L6491 */
      "reduceArg2_v2": 0, /* 离线收益·offlineSimV10()：公式参数 reduceArg2_v2〔字段 reduceArg2_v2〕 ｜ 指向 主程序 L6492 */
      "step": 5, /* 离线模拟的步长（秒） ｜ 指向 offlineSimV10() */ /* 离线收益·offlineSimV10()：公式参数 step〔字段 step〕 ｜ 指向 主程序 L6496 */
      "operand_v5": 0, /* 离线收益·offlineSimV10()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L6503 */
      "reduceArg2_v3": 0, /* 离线收益·offlineSimV10()：公式参数 reduceArg2_v3〔字段 reduceArg2_v3〕 ｜ 指向 主程序 L6506 */
      "reduceArg2_v4": 0, /* 离线收益·offlineSimV10()：公式参数 reduceArg2_v4〔字段 reduceArg2_v4〕 ｜ 指向 主程序 L6507 */
    },
    "apply": {
      "operand": 60000, /* 离线收益·apply()：公式系数〔字段 operand〕 ｜ 指向 主程序 L6531 */
      "o_gain_": 0, /* 离线收益·apply()：公式参数 o_gain_〔字段 o_gain_〕 ｜ 指向 主程序 L6537 */
      "o_expDone_": 0, /* 离线收益·apply()：公式参数 o_expDone_〔字段 o_expDone_〕 ｜ 指向 主程序 L6537 */
      "o_built_": 0, /* 离线收益·apply()：公式参数 o_built_〔字段 o_built_〕 ｜ 指向 主程序 L6537 */
      "operand_v2": 0, /* 离线收益·apply()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L6544 */
      "operand_v3": 0, /* 离线收益·apply()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L6552 */
    },
  },
  "act2": {
    "gate": {
      "darkTentacles": 4, /* 第二幕进入门槛：暗线所需触手数量 ｜ 指向 ACT2.gate.darkTentacles */
      "horrorNodes": 7, /* 第二幕进入门槛：恐怖线所需意识节点数量 ｜ 指向 ACT2.gate.horrorNodes */
      "godSympathy": 10, /* 第二幕进入门槛：神明线所需共情基石数量 ｜ 指向 ACT2.gate.godSympathy */
      "godPassive": 20, /* 第二幕进入门槛：神明线纯积累所需基石数量 ｜ 指向 ACT2.gate.godPassive */
      "godAccumulate": 30, /* 第二幕进入门槛：神明线纯积累判定门槛 ｜ 指向 ACT2.gate.godAccumulate */
    },
    "map": {
      "radius": {
        "dark": 5, /* 第二幕地图：暗线地图半径 ｜ 指向 ACT2.map.radius.dark */
        "horror": 5, /* 第二幕地图：恐怖线地图半径 ｜ 指向 ACT2.map.radius.horror */
        "god": 7, /* 第二幕地图：神明线地图半径 ｜ 指向 ACT2.map.radius.god */
      },
    },
    "tick": {
      "base": 1, /* 第二幕·tick()：基础值 ｜ 指向 ACT2.tick.base */
      "fast": 2.5, /* 第二幕·tick()：每秒逻辑步长倍率 ｜ 指向 ACT2.tick.fast */
    },
    "unitCap": 60, /* 第二幕·unitCap()：单位数量上限 ｜ 指向 ACT2.unitCap */
    "cult": {
      "requestEvery": 3, /* 第二幕·cult()：公式参数 requestEvery〔字段 requestEvery〕 ｜ 指向 ACT2.cult.requestEvery */
      "requestWindow": 8, /* 第二幕·cult()：公式参数 requestWindow〔字段 requestWindow〕 ｜ 指向 ACT2.cult.requestWindow */
      "reinforceEvery": 6, /* 第二幕·cult()：公式参数 reinforceEvery〔字段 reinforceEvery〕 ｜ 指向 ACT2.cult.reinforceEvery */
      "wardCost": 100, /* 第二幕·cult()：公式参数 wardCost〔字段 wardCost〕 ｜ 指向 ACT2.cult.wardCost */
      "frenzyCost": 150, /* 第二幕·cult()：公式参数 frenzyCost〔字段 frenzyCost〕 ｜ 指向 ACT2.cult.frenzyCost */
    },
    "godProxyProgressed": {
      "operand": 0, /* 第二幕·godProxyProgressed()：公式系数〔字段 operand〕 ｜ 指向 主程序 L9223 */
      "operand_v2": 0, /* 第二幕·godProxyProgressed()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L9223 */
    },
    "proxyLog": {
      "value": 0, /* 第二幕·proxyLog()：公式数值项〔字段 value〕 ｜ 指向 主程序 L10056 */
      "state_log_length_": 40, /* 第二幕·proxyLog()：公式参数 state_log_length_〔字段 state_log_length_〕 ｜ 指向 主程序 L10057 */
    },
    "initProxy": {
      "day": 0, /* 第二幕·initProxy()：公式参数 day〔字段 day〕 ｜ 指向 主程序 L10065 */
      "lastReport": 0, /* 第二幕·initProxy()：公式参数 lastReport〔字段 lastReport〕 ｜ 指向 主程序 L10065 */
      "aided": 0, /* 第二幕·initProxy()：玩家主动援助次数 ｜ 指向 主程序 L10066 */
      "mercy": 0, /* 第二幕·initProxy()：仁慈伏笔计数（累积触发背叛） ｜ 指向 主程序 L10067 */
    },
    "setInterval": {
      "operand": 5, /* 第二幕·setInterval()：公式系数〔字段 operand〕 ｜ 指向 主程序 L10130 */
      "S_proxy_day_": 30, /* 第二幕·setInterval()：状态/资源门槛：proxy_day〔字段 S_proxy_day_〕 ｜ 指向 主程序 L10132 */
      "operand_v2": 1, /* 第二幕·setInterval()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L10132 */
      "S_proxy_day__v2": 20, /* 第二幕·setInterval()：公式参数 S_proxy_day__v2〔字段 S_proxy_day__v2〕 ｜ 指向 主程序 L10133 */
      "S_proxy_day__v3": 60, /* 第二幕·setInterval()：公式参数 S_proxy_day__v3〔字段 S_proxy_day__v3〕 ｜ 指向 主程序 L10133 */
      "operand_v3": 10, /* 第二幕·setInterval()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L10134 */
      "S_proxy_day__v4": 80, /* 第二幕·setInterval()：公式参数 S_proxy_day__v4〔字段 S_proxy_day__v4〕 ｜ 指向 主程序 L10140 */
    },
    "UI_playAct2Cutscene": {
      "showFrameArg1": 0, /* 第二幕·UI_playAct2Cutscene()：公式参数 showFrameArg1〔字段 showFrameArg1〕 ｜ 指向 主程序 L10395 */
    },
  },
  "siege": {
    "terrains": {
      "plain": {
        "mv": 1, /* 地形「平原」：移动力 ｜ 指向 TERRAINS.plain.mv */
        "def": 0, /* 地形「平原」：防御值 ｜ 指向 TERRAINS.plain.def */
        "yield": 0, /* 地形「平原」：单格产出 ｜ 指向 TERRAINS.plain.yield */
      },
      "forest": {
        "mv": 2, /* 地形「森林」：移动力 ｜ 指向 TERRAINS.forest.mv */
        "def": 1, /* 地形「森林」：防御值 ｜ 指向 TERRAINS.forest.def */
        "yield": 1, /* 地形「森林」：单格产出 ｜ 指向 TERRAINS.forest.yield */
      },
      "mountain": {
        "mv": 3, /* 地形「山地」：移动力 ｜ 指向 TERRAINS.mountain.mv */
        "def": 2, /* 地形「山地」：防御值 ｜ 指向 TERRAINS.mountain.def */
        "yield": 0, /* 地形「山地」：单格产出 ｜ 指向 TERRAINS.mountain.yield */
      },
      "river": {
        "mv": 2, /* 地形「河流」：移动力 ｜ 指向 TERRAINS.river.mv */
        "def": 0, /* 地形「河流」：防御值 ｜ 指向 TERRAINS.river.def */
        "yield": 1, /* 地形「河流」：单格产出 ｜ 指向 TERRAINS.river.yield */
      },
      "city": {
        "mv": 1, /* 地形「城市」：移动力 ｜ 指向 TERRAINS.city.mv */
        "def": 1, /* 地形「城市」：防御值 ｜ 指向 TERRAINS.city.def */
        "yield": 5, /* 地形「城市」：单格产出 ｜ 指向 TERRAINS.city.yield */
      },
      "capital": {
        "mv": 1, /* 地形「首都」：移动力 ｜ 指向 TERRAINS.capital.mv */
        "def": 3, /* 地形「首都」：防御值 ｜ 指向 TERRAINS.capital.def */
        "yield": 15, /* 地形「首都」：单格产出 ｜ 指向 TERRAINS.capital.yield */
      },
      "wonder": {
        "mv": 1, /* 地形「wonder」：移动力 ｜ 指向 TERRAINS.wonder.mv */
        "def": 1, /* 地形「wonder」：防御值 ｜ 指向 TERRAINS.wonder.def */
        "yield": 3, /* 地形「wonder」：单格产出 ｜ 指向 TERRAINS.wonder.yield */
      },
      "pass": {
        "mv": 1, /* 地形「pass」：移动力 ｜ 指向 TERRAINS.pass.mv */
        "def": 4, /* 地形「pass」：防御值 ｜ 指向 TERRAINS.pass.def */
        "yield": 0, /* 地形「pass」：单格产出 ｜ 指向 TERRAINS.pass.yield */
      },
      "shrine": {
        "mv": 1, /* 地形「shrine」：移动力 ｜ 指向 TERRAINS.shrine.mv */
        "def": 1, /* 地形「shrine」：防御值 ｜ 指向 TERRAINS.shrine.def */
        "yield": 2, /* 地形「shrine」：单格产出 ｜ 指向 TERRAINS.shrine.yield */
      },
      "altar": {
        "mv": 1, /* 地形「altar」：移动力 ｜ 指向 TERRAINS.altar.mv */
        "def": 1, /* 地形「altar」：防御值 ｜ 指向 TERRAINS.altar.def */
        "yield": 2, /* 地形「altar」：单格产出 ｜ 指向 TERRAINS.altar.yield */
      },
      "devoured": {
        "mv": 1, /* 地形「devoured」：移动力 ｜ 指向 TERRAINS.devoured.mv */
        "def": 0, /* 地形「devoured」：防御值 ｜ 指向 TERRAINS.devoured.def */
        "yield": 0, /* 地形「devoured」：单格产出 ｜ 指向 TERRAINS.devoured.yield */
      },
    },
    "genMap": {
      "operand": 6, /* 战场·genMap()：公式系数〔字段 operand〕 ｜ 指向 主程序 L9290 */
      "operand_v2": 2, /* 战场·genMap()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L9299 */
      "operand_v3": 0.55, /* 战场·genMap()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L9307 */
      "operand_v4": 3, /* 战场·genMap()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L9328 */
      "operand_v5": 6, /* 战场·genMap()：公式系数（第5个）〔字段 operand_v5〕 ｜ 指向 主程序 L9329 */
      "operand_v6": 1.5, /* 战场·genMap()：公式系数（第6个）〔字段 operand_v6〕 ｜ 指向 主程序 L9338 */
      "operand_v7": 3, /* 战场·genMap()：公式系数（第7个）〔字段 operand_v7〕 ｜ 指向 主程序 L9343 */
      "operand_v8": 3, /* 战场·genMap()：公式系数（第8个）〔字段 operand_v8〕 ｜ 指向 主程序 L9343 */
      "operand_v9": 2, /* 战场·genMap()：公式系数（第9个）〔字段 operand_v9〕 ｜ 指向 主程序 L9345 */
      "operand_v10": 1, /* 战场·genMap()：公式系数（第10个）〔字段 operand_v10〕 ｜ 指向 主程序 L9345 */
      "operand_v11": 2, /* 战场·genMap()：公式系数（第11个）〔字段 operand_v11〕 ｜ 指向 主程序 L9345 */
      "operand_v12": 1, /* 战场·genMap()：公式系数（第12个）〔字段 operand_v12〕 ｜ 指向 主程序 L9345 */
      "operand_v13": 1, /* 战场·genMap()：公式系数（第13个）〔字段 operand_v13〕 ｜ 指向 主程序 L9347 */
      "operand_v14": 2, /* 战场·genMap()：公式系数（第14个）〔字段 operand_v14〕 ｜ 指向 主程序 L9347 */
      "maxD": -1, /* 战场·genMap()：公式参数 maxD〔字段 maxD〕 ｜ 指向 主程序 L9363 */
      "value": 4, /* 战场·genMap()：公式数值项〔字段 value〕 ｜ 指向 主程序 L9371 */
      "operand_v15": 2, /* 战场·genMap()：公式系数（第15个）〔字段 operand_v15〕 ｜ 指向 主程序 L9371 */
      "operand_v16": 3, /* 战场·genMap()：公式系数（第16个）〔字段 operand_v16〕 ｜ 指向 主程序 L9371 */
      "placed": 0, /* 战场·genMap()：公式参数 placed〔字段 placed〕 ｜ 指向 主程序 L9372 */
      "tries": 0, /* 战场·genMap()：公式参数 tries〔字段 tries〕 ｜ 指向 主程序 L9372 */
      "operand_v17": 60, /* 战场·genMap()：公式系数（第17个）〔字段 operand_v17〕 ｜ 指向 主程序 L9373 */
      "operand_v18": 2, /* 战场·genMap()：公式系数（第18个）〔字段 operand_v18〕 ｜ 指向 主程序 L9374 */
      "operand_v19": 1, /* 战场·genMap()：公式系数（第19个）〔字段 operand_v19〕 ｜ 指向 主程序 L9374 */
      "operand_v20": 2, /* 战场·genMap()：公式系数（第20个）〔字段 operand_v20〕 ｜ 指向 主程序 L9374 */
      "operand_v21": 1, /* 战场·genMap()：公式系数（第21个）〔字段 operand_v21〕 ｜ 指向 主程序 L9374 */
      "operand_v22": 2, /* 战场·genMap()：公式系数（第22个）〔字段 operand_v22〕 ｜ 指向 主程序 L9378 */
      "operand_v23": 1.3, /* 战场·genMap()：公式系数（第23个）〔字段 operand_v23〕 ｜ 指向 主程序 L9378 */
      "operand_v24": 1, /* 战场·genMap()：公式系数（第24个）〔字段 operand_v24〕 ｜ 指向 主程序 L9391 */
      "operand_v25": 2, /* 战场·genMap()：公式系数（第25个）〔字段 operand_v25〕 ｜ 指向 主程序 L9391 */
      "placed_v2": 0, /* 战场·genMap()：公式参数 placed_v2〔字段 placed_v2〕 ｜ 指向 主程序 L9392 */
      "tries_v2": 0, /* 战场·genMap()：公式参数 tries_v2〔字段 tries_v2〕 ｜ 指向 主程序 L9392 */
      "operand_v26": 40, /* 战场·genMap()：公式系数（第26个）〔字段 operand_v26〕 ｜ 指向 主程序 L9393 */
      "operand_v27": 2, /* 战场·genMap()：公式系数（第27个）〔字段 operand_v27〕 ｜ 指向 主程序 L9394 */
      "operand_v28": 1, /* 战场·genMap()：公式系数（第28个）〔字段 operand_v28〕 ｜ 指向 主程序 L9394 */
      "operand_v29": 2, /* 战场·genMap()：公式系数（第29个）〔字段 operand_v29〕 ｜ 指向 主程序 L9394 */
      "operand_v30": 1, /* 战场·genMap()：公式系数（第30个）〔字段 operand_v30〕 ｜ 指向 主程序 L9394 */
      "placed_v3": 0, /* 战场·genMap()：公式参数 placed_v3〔字段 placed_v3〕 ｜ 指向 主程序 L9402 */
      "tries_v3": 0, /* 战场·genMap()：公式参数 tries_v3〔字段 tries_v3〕 ｜ 指向 主程序 L9402 */
      "operand_v31": 2, /* 战场·genMap()：公式系数（第31个）〔字段 operand_v31〕 ｜ 指向 主程序 L9403 */
      "operand_v32": 30, /* 战场·genMap()：公式系数（第32个）〔字段 operand_v32〕 ｜ 指向 主程序 L9403 */
      "operand_v33": 2, /* 战场·genMap()：公式系数（第33个）〔字段 operand_v33〕 ｜ 指向 主程序 L9404 */
      "operand_v34": 1, /* 战场·genMap()：公式系数（第34个）〔字段 operand_v34〕 ｜ 指向 主程序 L9404 */
      "operand_v35": 2, /* 战场·genMap()：公式系数（第35个）〔字段 operand_v35〕 ｜ 指向 主程序 L9404 */
      "operand_v36": 1, /* 战场·genMap()：公式系数（第36个）〔字段 operand_v36〕 ｜ 指向 主程序 L9404 */
    },
    "units": {
      "dark": {
        "tentacle": {
          "hp": 30, /* 战场·units()：生命值 ｜ 指向 UNIT_POOL.dark.tentacle.hp */
          "atk": 6, /* 战场·units()：攻击力 ｜ 指向 UNIT_POOL.dark.tentacle.atk */
          "mv": 2, /* 战场·units()：移动力 ｜ 指向 UNIT_POOL.dark.tentacle.mv */
          "cost": 30, /* 战场·units()：建造花费 ｜ 指向 UNIT_POOL.dark.tentacle.cost */
        },
        "maw": {
          "hp": 50, /* 战场·units()：生命值 ｜ 指向 UNIT_POOL.dark.maw.hp */
          "atk": 10, /* 战场·units()：攻击力 ｜ 指向 UNIT_POOL.dark.maw.atk */
          "mv": 1, /* 战场·units()：移动力 ｜ 指向 UNIT_POOL.dark.maw.mv */
          "cost": 80, /* 战场·units()：建造花费 ｜ 指向 UNIT_POOL.dark.maw.cost */
        },
        "ripper": {
          "hp": 24, /* 战场·units()：生命值 ｜ 指向 UNIT_POOL.dark.ripper.hp */
          "atk": 14, /* 战场·units()：攻击力 ｜ 指向 UNIT_POOL.dark.ripper.atk */
          "mv": 3, /* 战场·units()：移动力 ｜ 指向 UNIT_POOL.dark.ripper.mv */
          "cost": 120, /* 战场·units()：建造花费 ｜ 指向 UNIT_POOL.dark.ripper.cost */
        },
      },
      "horror": {
        "whisper": {
          "hp": 20, /* 战场·units()：生命值 ｜ 指向 UNIT_POOL.horror.whisper.hp */
          "atk": 4, /* 战场·units()：攻击力 ｜ 指向 UNIT_POOL.horror.whisper.atk */
          "mv": 2, /* 战场·units()：移动力 ｜ 指向 UNIT_POOL.horror.whisper.mv */
          "cost": 25, /* 战场·units()：建造花费 ｜ 指向 UNIT_POOL.horror.whisper.cost */
        },
        "eye": {
          "hp": 60, /* 战场·units()：生命值 ｜ 指向 UNIT_POOL.horror.eye.hp */
          "atk": 8, /* 战场·units()：攻击力 ｜ 指向 UNIT_POOL.horror.eye.atk */
          "mv": 1, /* 战场·units()：移动力 ｜ 指向 UNIT_POOL.horror.eye.mv */
          "cost": 90, /* 战场·units()：建造花费 ｜ 指向 UNIT_POOL.horror.eye.cost */
        },
        "dread": {
          "hp": 35, /* 战场·units()：生命值 ｜ 指向 UNIT_POOL.horror.dread.hp */
          "atk": 16, /* 战场·units()：攻击力 ｜ 指向 UNIT_POOL.horror.dread.atk */
          "mv": 2, /* 战场·units()：移动力 ｜ 指向 UNIT_POOL.horror.dread.mv */
          "cost": 140, /* 战场·units()：建造花费 ｜ 指向 UNIT_POOL.horror.dread.cost */
        },
      },
      "god": {
        "soul": {
          "hp": 25, /* 战场·units()：生命值 ｜ 指向 UNIT_POOL.god.soul.hp */
          "atk": 5, /* 战场·units()：攻击力 ｜ 指向 UNIT_POOL.god.soul.atk */
          "mv": 2, /* 战场·units()：移动力 ｜ 指向 UNIT_POOL.god.soul.mv */
          "cost": 20, /* 战场·units()：建造花费 ｜ 指向 UNIT_POOL.god.soul.cost */
        },
        "knight": {
          "hp": 55, /* 战场·units()：生命值 ｜ 指向 UNIT_POOL.god.knight.hp */
          "atk": 11, /* 战场·units()：攻击力 ｜ 指向 UNIT_POOL.god.knight.atk */
          "mv": 2, /* 战场·units()：移动力 ｜ 指向 UNIT_POOL.god.knight.mv */
          "cost": 90, /* 战场·units()：建造花费 ｜ 指向 UNIT_POOL.god.knight.cost */
        },
        "judge": {
          "hp": 40, /* 战场·units()：生命值 ｜ 指向 UNIT_POOL.god.judge.hp */
          "atk": 18, /* 战场·units()：攻击力 ｜ 指向 UNIT_POOL.god.judge.atk */
          "mv": 2, /* 战场·units()：移动力 ｜ 指向 UNIT_POOL.god.judge.mv */
          "cost": 160, /* 战场·units()：建造花费 ｜ 指向 UNIT_POOL.god.judge.cost */
        },
      },
    },
    "avatars": {
      "dark": {
        "hp": 200, /* 战场·avatars()：生命值 ｜ 指向 AVATARS.dark.hp */
        "atk": 20, /* 战场·avatars()：攻击力 ｜ 指向 AVATARS.dark.atk */
        "mv": 2, /* 战场·avatars()：移动力 ｜ 指向 AVATARS.dark.mv */
      },
      "horror": {
        "hp": 180, /* 战场·avatars()：生命值 ｜ 指向 AVATARS.horror.hp */
        "atk": 14, /* 战场·avatars()：攻击力 ｜ 指向 AVATARS.horror.atk */
        "mv": 1, /* 战场·avatars()：移动力 ｜ 指向 AVATARS.horror.mv */
      },
      "god": {
        "hp": 220, /* 战场·avatars()：生命值 ｜ 指向 AVATARS.god.hp */
        "atk": 16, /* 战场·avatars()：攻击力 ｜ 指向 AVATARS.god.atk */
        "mv": 2, /* 战场·avatars()：移动力 ｜ 指向 AVATARS.god.mv */
      },
    },
    "addCult": {
      "u_maxhp": 28, /* 战场·addCult()：公式参数 u_maxhp〔字段 u_maxhp〕 ｜ 指向 主程序 L9555 */
      "u_atk": 5, /* 战场·addCult()：公式参数 u_atk〔字段 u_atk〕 ｜ 指向 主程序 L9555 */
    },
    "addUnit": {
      "cool": 0, /* 战场·addUnit()：公式参数 cool〔字段 cool〕 ｜ 指向 主程序 L9565 */
    },
    "UI_renderSiege": {
      "cur_speed_": 2, /* 战场·UI_renderSiege()：公式参数 cur_speed_〔字段 cur_speed_〕 ｜ 指向 主程序 L9908 */
      "cur_speed__v2": 2, /* 战场·UI_renderSiege()：公式参数 cur_speed__v2〔字段 cur_speed__v2〕 ｜ 指向 主程序 L9908 */
    },
    "UI_drawSiegeMap": {
      "size": 28, /* 战场·UI_drawSiegeMap()：六边形外接圆半径（px） ｜ 指向 主程序 L9931 */
      "sqrtArg1": 3, /* 战场·UI_drawSiegeMap()：公式参数 sqrtArg1〔字段 sqrtArg1〕 ｜ 指向 主程序 L9932 */
      "operand": 2, /* 战场·UI_drawSiegeMap()：公式系数〔字段 operand〕 ｜ 指向 主程序 L9940 */
      "operand_v2": 2, /* 战场·UI_drawSiegeMap()：公式系数（第2个）〔字段 operand_v2〕 ｜ 指向 主程序 L9940 */
      "operand_v3": 4, /* 战场·UI_drawSiegeMap()：公式系数（第3个）〔字段 operand_v3〕 ｜ 指向 主程序 L9941 */
      "operand_v4": 4, /* 战场·UI_drawSiegeMap()：公式系数（第4个）〔字段 operand_v4〕 ｜ 指向 主程序 L9941 */
    },
    "setInterval": {
      "S_siege_speed_": 2, /* 战场·setInterval()：状态/资源门槛：siege_speed〔字段 S_siege_speed_〕 ｜ 指向 主程序 L10222 */
      "value": 2, /* 战场·setInterval()：公式数值项〔字段 value〕 ｜ 指向 主程序 L10222 */
      "value_v2": 1, /* 战场·setInterval()：公式数值项（第2个）〔字段 value_v2〕 ｜ 指向 主程序 L10222 */
    },
  },
  "stage": {
    "common": {
      "w3Planes": 6, /* 第三阶段·通关所需吞噬的位面数（v13 拉长节奏） ｜ 指向 Stage.check() */
      "grantBase": 30000, /* 剧情奖励·基础寿元（Stage.grant 的 1 倍） ｜ 指向 Stage.grant() */
      "grantLayerStep": 8, /* 剧情奖励·每高一境放大倍数 ｜ 指向 Stage.grant() */
      "grantDaohen": 2, /* 剧情奖励·每次额外道痕 ｜ 指向 Stage.grant() */
      "cutFrameMs": 3400, /* 阶段过场·普通帧时长（毫秒） ｜ 指向 UI.playStageCutscene() */
      "cutStageMs": 3000, /* 阶段过场·标题帧时长（毫秒） ｜ 指向 UI.playStageCutscene() */
      "cutSkipMs": 2600, /* 阶段过场·无文字帧兜底时长（毫秒） ｜ 指向 UI.playStageCutscene() */
      "reconcileSec": 1.2, /* 阶段检查·节流间隔（秒） ｜ 指向 Stage.tick() */
    },
    "v13": {
      "pace": {
        "3": 480, /* 第三阶段·最短停留 480 秒（8 分钟），不足不推进下一阶段 ｜ 指向 stagePaceOk(3) */
        "4": 720, /* 第四阶段·最短停留 720 秒（12 分钟） ｜ 指向 stagePaceOk(4) */
        "5": 780, /* 第五阶段·最短停留 780 秒（13 分钟） ｜ 指向 stagePaceOk(5) */
        "6": 840, /* 第六阶段·最短停留 840 秒（14 分钟） ｜ 指向 stagePaceOk(6) */
        "7": 900, /* 第七阶段·最短停留 900 秒（15 分钟） ｜ 指向 stagePaceOk(7) */
        "8": 720, /* 第八阶段（彼岸试炼）·最短停留 720 秒（12 分钟） ｜ 指向 stagePaceOk(8) */
      },
      "s3": {
        "m1": 1, /* 第三阶段·第1幕「头一口」：累计吞噬 1 个位面 ｜ 指向 s3_m1_<route>.when() */
        "m2": 2, /* 第三阶段·第2幕：累计吞噬 2 个位面 ｜ 指向 s3_m2_<route>.when() */
        "m3": 4, /* 第三阶段·第3幕：累计吞噬 4 个位面 ｜ 指向 s3_m3_<route>.when() */
        "m4": 5, /* 第三阶段·第4幕：累计吞噬 5 个位面 ｜ 指向 s3_m4_<route>.when() */
        "m5": 6, /* 第三阶段·第5幕（收束）：累计吞噬 6 个位面 ｜ 指向 s3_m5_<route>.when() */
      },
      "s4": {
        "m1": 2, /* 第四阶段（洞天境）·第1幕：洞天境吞噬数达到 2 ｜ 指向 s4_m1_<route>.when() */
        "m2": 5, /* 第四阶段·第2幕：洞天境吞噬数达到 5 ｜ 指向 s4_m2_<route>.when() */
        "m3": 8, /* 第四阶段·第3幕：洞天境吞噬数达到 8 ｜ 指向 s4_m3_<route>.when() */
        "m4": 9, /* 第四阶段·第4幕：洞天境吞噬数达到 9 ｜ 指向 s4_m4_<route>.when() */
        "m5": 10, /* 第四阶段·第5幕（收束）：洞天境吞噬数达到 10（破境线） ｜ 指向 s4_m5_<route>.when() */
      },
      "s5": {
        "m1": 3, /* 第五阶段（千界境）·第1幕：千界境吞噬数达到 3 ｜ 指向 s5_m1_<route>.when() */
        "m2": 6, /* 第五阶段·第2幕：千界境吞噬数达到 6 ｜ 指向 s5_m2_<route>.when() */
        "m3": 9, /* 第五阶段·第3幕：千界境吞噬数达到 9 ｜ 指向 s5_m3_<route>.when() */
        "m4": 11, /* 第五阶段·第4幕：千界境吞噬数达到 11 ｜ 指向 s5_m4_<route>.when() */
        "m5": 12, /* 第五阶段·第5幕（收束）：千界境吞噬数达到 12（破境线） ｜ 指向 s5_m5_<route>.when() */
      },
      "s6": {
        "m1": 3, /* 第六阶段（法则境）·第1幕：法则境吞噬数达到 3 ｜ 指向 s6_m1_<route>.when() */
        "m2": 7, /* 第六阶段·第2幕：法则境吞噬数达到 7 ｜ 指向 s6_m2_<route>.when() */
        "m3": 11, /* 第六阶段·第3幕：法则境吞噬数达到 11 ｜ 指向 s6_m3_<route>.when() */
        "m4": 13, /* 第六阶段·第4幕：法则境吞噬数达到 13 ｜ 指向 s6_m4_<route>.when() */
        "m5": 14, /* 第六阶段·第5幕（收束）：法则境吞噬数达到 14（破境线） ｜ 指向 s6_m5_<route>.when() */
      },
      "s7": {
        "m1": 4, /* 第七阶段（混沌境）·第1幕：混沌境吞噬数达到 4 ｜ 指向 s7_m1_<route>.when() */
        "m2": 8, /* 第七阶段·第2幕：混沌境吞噬数达到 8 ｜ 指向 s7_m2_<route>.when() */
        "m3": 12, /* 第七阶段·第3幕：混沌境吞噬数达到 12 ｜ 指向 s7_m3_<route>.when() */
        "m4": 15, /* 第七阶段·第4幕：混沌境吞噬数达到 15 ｜ 指向 s7_m4_<route>.when() */
        "m5": 16, /* 第七阶段·第5幕（收束）：混沌境吞噬数达到 16（破境线） ｜ 指向 s7_m5_<route>.when() */
      },
      "s8": {
        "conquered": 24, /* 第八阶段·彼岸试炼：累计吞噬位面总数门槛 ｜ 指向 s8_m1_<route>.when() */
        "laws": 6, /* 第八阶段·法则墙：已合法则数门槛（与 concepts 二选一） ｜ 指向 s8 试炼判定 */
        "concepts": 4, /* 第八阶段·概念：已建概念数门槛（与 laws 二选一） ｜ 指向 s8 试炼判定 */
        "legion": 16, /* 第八阶段·军团：军团人数门槛 ｜ 指向 s8 试炼判定 */
        "generals": 6, /* 第八阶段·魔将：魔将数量门槛 ｜ 指向 s8 试炼判定 */
        "spaceStage": 3, /* 第八阶段·主神空间：空间等级门槛 ｜ 指向 s8 试炼判定 */
        "hosts": 6, /* 第八阶段·宿主：可携宿主数门槛 ｜ 指向 s8 试炼判定 */
      }
    },
    "plane": {
      /* v16: 位面价值放大保持 400~400000 倍（诸天舞台口径，产出留在高位）。
         数值爆炸改由「同阶段解锁的投入项统一 ×100」来吸纳，不再砍产出。 */
      "valueMulCave": 400, /* 位面价值·洞天境放大倍数（新流程第三阶段起） ｜ 指向 genTarget() */
      "valueMulThou": 4000, /* 位面价值·千界境放大倍数 ｜ 指向 genTarget() */
      "valueMulLaw": 40000, /* 位面价值·法则境放大倍数 ｜ 指向 genTarget() */
      "valueMulChaos": 400000, /* 位面价值·混沌境放大倍数 ｜ 指向 genTarget() */
      "conqueredDaohen": 2, /* 每吞噬一个位面获得的道痕 ｜ 指向 Stage.planeConsumed() */
      "w3ClearRes": 50000, /* 第三阶段通关奖励·寿元 ｜ 指向 Stage.clear() */
      "w3SeedTargets": 5, /* 第三阶段开局预置的位面数量 ｜ 指向 Stage.seedTargets() */
    },
    "realm": {
      "cave": {
        "devour": 10, /* 洞天境·破境所需吞噬数（v13 拉长节奏） ｜ 指向 stageRealmNeed() */
        "found": 24, /* 洞天境·破境所需产业总座数 ｜ 指向 stageRealmNeed() */
        "tierI": 3, /* 洞天境·破境所需最高建筑序号 ｜ 指向 stageRealmNeed() */
        "tierN": 4, /* 洞天境·破境所需最高建筑座数 ｜ 指向 stageRealmNeed() */
        "costMul": 0.25, /* 洞天境·新流程产业造价倍率 ｜ 指向 stageCostMul() */
      },
      "thou": {
        "devour": 12, /* 千界境·破境所需吞噬数 ｜ 指向 stageRealmNeed() */
        "found": 28, /* 千界境·破境所需产业总座数 ｜ 指向 stageRealmNeed() */
        "tierI": 3, /* 千界境·破境所需最高建筑序号 ｜ 指向 stageRealmNeed() */
        "tierN": 4, /* 千界境·破境所需最高建筑座数 ｜ 指向 stageRealmNeed() */
        "costMul": 0.06, /* 千界境·新流程产业造价倍率 ｜ 指向 stageCostMul() */
      },
      "law": {
        "devour": 14, /* 法则境·破境所需吞噬数 ｜ 指向 stageRealmNeed() */
        "found": 32, /* 法则境·破境所需产业总座数 ｜ 指向 stageRealmNeed() */
        "tierI": 3, /* 法则境·破境所需最高建筑序号 ｜ 指向 stageRealmNeed() */
        "tierN": 4, /* 法则境·破境所需最高建筑座数 ｜ 指向 stageRealmNeed() */
        "costMul": 0.012, /* 法则境·新流程产业造价倍率 ｜ 指向 stageCostMul() */
      },
      "chaos": {
        "devour": 16, /* 混沌境·破境所需吞噬数 ｜ 指向 stageRealmNeed() */
        "found": 36, /* 混沌境·破境所需产业总座数 ｜ 指向 stageRealmNeed() */
        "tierI": 3, /* 混沌境·破境所需最高建筑序号 ｜ 指向 stageRealmNeed() */
        "tierN": 4, /* 混沌境·破境所需最高建筑座数 ｜ 指向 stageRealmNeed() */
        "costMul": 0.0025, /* 混沌境·新流程产业造价倍率 ｜ 指向 stageCostMul() */
      },
      "routeCost": {
        "dark": 1, /* 路线造价系数·黑暗线（吞噬最快，造价原样） ｜ 指向 stageCostMul() */
        "horror": 1.08, /* 路线造价系数·恐怖线（梦粮稳，略贵） ｜ 指向 stageCostMul() */
        "god": 1.15, /* 路线造价系数·神明线（乐园有额外供给，造价最贵） ｜ 指向 stageCostMul() */
      },
    },
    "space": {
      "stage2At": 5, /* 主神空间升「诸天轮回总司」的阶段 ｜ 指向 godUpgrade() */
      "stage3At": 7, /* 主神空间升「主神空间」的阶段 ｜ 指向 godUpgrade() */
      "upgradeDiscount": 0.35, /* 新流程主神空间升级费用折扣 ｜ 指向 godUpgrade() */
    },
    "endgame": {
      /* 注意：本组与 stage.v13.s8 同值同义——引擎判定读本组，s8 剧情门控读 v13.s8；改动请两处同步。 */
      "conqueredNeeded": 24, /* 彼岸试炼·征伐：累计吞噬位面数 ｜ 指向 Stage.trials() */
      "lawsNeeded": 6, /* 彼岸试炼·法度：已立法条数 ｜ 指向 Stage.trials() */
      "conceptsNeeded": 4, /* 彼岸试炼·法度备选：已合道概念数 ｜ 指向 Stage.trials() */
      "legionNeeded": 16, /* 彼岸试炼·军势：军团支数 ｜ 指向 Stage.trials() */
      "generalsNeeded": 6, /* 彼岸试炼·军势：魔将数 ｜ 指向 Stage.trials() */
      "hostsNeeded": 6, /* 彼岸试炼·轮回：在役穿越者数 ｜ 指向 Stage.trials() */
      "spaceStageNeeded": 3, /* 彼岸试炼·轮回备选：主神空间阶数 ｜ 指向 Stage.trials() */
      "finalRes": 300000, /* 进入彼岸终局时的资源奖励 ｜ 指向 Stage.enter() */
    },
    "research": {
      "eyeHuntReward": 0.15, /* 研究「诸天视野」后的围猎收益加成 ｜ 指向 recalcFX() */
      "hostGrow": 0.25, /* 研究「灵魂航标」后的穿越者成长加成 ｜ 指向 recalcFX() */
      "realm1": 0.35, /* 研究「洞天真意」后的洞天境产出加成 ｜ 指向 recalcFX() */
      "realm2": 0.40, /* 研究「千界真意」后的千界境产出加成 ｜ 指向 recalcFX() */
      "realm3": 0.45, /* 研究「法则真意」后的法则境产出加成 ｜ 指向 recalcFX() */
      "realm4": 0.50, /* 研究「混沌真意」后的混沌境产出加成 ｜ 指向 recalcFX() */
      "gate": 0.30, /* 研究「彼岸之门」后的道痕倍率加成 ｜ 指向 recalcFX() */
    },
    "exploreItems": {
      "a3_eye": {"stage": 6, "pts": 900, "cost": 60000}, /* 研究「诸天视野」：阶段位、所需点数、寿元 ｜ 指向 EXP_ITEMS */
      "a3_host": {"stage": 6, "pts": 1200, "cost": 90000}, /* 研究「灵魂航标」 ｜ 指向 EXP_ITEMS */
      "a4_realm": {"stage": 7, "pts": 1400, "cost": 12000000}, /* 研究「洞天真意」 ｜ 指向 EXP_ITEMS */
      "a5_realm": {"stage": 7, "pts": 1800, "cost": 18000000}, /* 研究「千界真意」 ｜ 指向 EXP_ITEMS */
      "a6_realm": {"stage": 8, "pts": 2200, "cost": 26000000}, /* 研究「法则真意」 ｜ 指向 EXP_ITEMS */
      "a7_chaos": {"stage": 8, "pts": 2600, "cost": 36000000}, /* 研究「混沌真意」 ｜ 指向 EXP_ITEMS */
      "a8_gate": {"stage": 8, "pts": 3200, "cost": 50000000}, /* 研究「彼岸之门」 ｜ 指向 EXP_ITEMS */
    },
    /* 大道墙并入探究：每条大道当作一项可重复研究（立意）。资源价沿用 lawCost()。 */
    "lawExp": {
      "pts": 700,    /* 每条大道每次立法的探究点数 ｜ 指向 law_exp 生成器 */
      "repeat": 3,   /* 每条大道可研究重数 ｜ 指向 law_exp 生成器 */
    },
    /* 合道并入探究：每个概念当作一项研究。资源价沿用 CONCEPTS[].cost。 */
    "conceptExp": {
      "pts": 1000,   /* 每个合道概念的探究点数 ｜ 指向 concept_exp 生成器 */
      "repeat": 1,   /* 每个合道概念只能合一次 ｜ 指向 concept_exp 生成器 */
    },
  },
  /* 研究院：人才与组织架构（四线共用数值，只改称呼与动作）。
     招募与升级都花「当前境界」的那味资源，境界越高同一件事越贵。 */
  "academy": {
    "recruit": {
      "base": 2000000,    /* 招募底价 ｜ 指向 recruitTalent() */
      "step": 2.4,      /* 每多一名在册人才，价格乘这个数 ｜ 指向 recruitTalent() */
      "layerMul": 1,    /* 价格再乘 (境界序号+1)^layerMul ｜ 指向 recruitTalent() */
      "maxDiscount": 0.24, /* 监工减价的上限（最多便宜到 76%） ｜ 指向 acadRecruitCost() */
    },
    "talentSpeed": 0.03, /* 每名在册人才提供的研究加速（加法） ｜ 指向 academySpeedMult() */
    "org": {
      /* slots/speed/discount 均为每级增量；cost 按级数取值，再乘 (境界序号+1) */
      "ledger": {"max": 3, "slots": 2,    "cost": [30000000, 300000000, 3000000000]},   /* 名册：槽位 +2/级 */
      "bench":  {"max": 3, "speed": 0.10, "cost": [50000000, 500000000, 5000000000]},   /* 试验台：研究加速 +10%/级 */
      "warden": {"max": 3, "discount": 0.08, "cost": [80000000, 800000000, 8000000000]},/* 监工：招募价 -8%/级 */
      "inner":  {"max": 3, "speed": 0.22, "cost": [200000000, 2000000000, 20000000000]},/* 内院：研究加速 +22%/级 */
    },
  },
  /* 主神空间：空间面积、建筑、灵魂链、穿越者。三阶段共用一套数值，段位只放大产出与容量。 */
  /* 潜意识多系统调度：每个模块的执行间隔与阈值 */
  "ascend": {
    "cost": 2000000, /* 5 星穿越者升格为魔将的寿元价 ｜ 指向 hostAscendCost() */
    "dimMul": 1.15,  /* 升格时六维折算倍率 ｜ 指向 hostAscendDo() */
  },
  "hosttrain": {
    "base": 300000,   /* 培养一次（升一星）的寿元底价 ｜ 指向 hostTrainCost() */
    "pow": 3.2,       /* 每高一星，价格乘这个数 ｜ 指向 hostTrainCost() */
    "engrave": 800000,/* 刻录一身本事的寿元价 ｜ 指向 hostEngrave() */
    "legacyCap": 5,    /* 最多留几份遗泽 ｜ 指向 hostLegacy() */
  },
  "hostgear": {
    "dropChance": 0.65, /* 破防时掉一件装备的概率 ｜ 指向 godHostBreach() */
    "bagCap": 40,      /* 装备背包上限 ｜ 指向 hostGearAdd() */
    "starter": 1,      /* 造人时直接送几件 ｜ 指向 godCraftHost() */
    "ratePerTier": 0.05, /* 每品级提供的渗透加速 ｜ 指向 hostGearRoll() */
    "pressPerTier": 3,   /* 每品级提供的压制力 ｜ 指向 hostGearRoll() */
    "willPerTier": 0.03, /* 每品级减少的意志损耗 ｜ 指向 hostGearRoll() */
    "lifePerTier": 0.04, /* 每品级延长的存活 ｜ 指向 hostGearRoll() */
    "traitChance": 0.35, /* 造人时带特殊品质的概率 ｜ 指向 godCraftHost() */
  },
  "subauto": {
    "spaceSec": 6,      /* 投放调度间隔（秒） ｜ 指向 tickSub() */
    "legionSec": 8,     /* 军团调度间隔（秒） ｜ 指向 tickSub() */
    "researchSec": 10,  /* 探究调度间隔（秒） ｜ 指向 tickSub() */
    "coordSec": 12,     /* 坐标调度间隔（秒） ｜ 指向 tickSub() */
    "craftReserve": 3,  /* 造人前至少留够几倍的造价 ｜ 指向 subSpace() */
    "counselWill": 35,  /* 意志低于此值就疏导 ｜ 指向 subSpace() */
    "researchReserve": 2, /* 排探究前至少留够几倍花费 ｜ 指向 subResearch() */
  },
  "coords": {
    "rate": {"base": 0.002, "layer": 0.002, "chart": 0.008}, /* 坐标自然增长速度/秒：基础、每境加成、星图台每级 ｜ 指向 coordRate() */
    "cap": 9999, /* 坐标存量上限 ｜ 指向 tickCoord() */
    "reward": {"pow": 0.5, "div": 800}, /* 吞噬位面产出坐标 = 价值^pow / div ｜ 指向 coordReward() */
    "filter": {"cost": 25, "highCost": 80, "valueMul": 3, "resMul": 1.6}, /* 解析/筛高价值的坐标花费与产出倍率 ｜ 指向 coordReveal() */
  },
  /* 万界棋局：势力委托 / 挑拨 / 反击 / 征服遗产（新玩法数值） */
  "fac": {
    "power": {
      "base": 0,             /* 势力实力基础值（乘区起点） ｜ 指向 factionPower() */
      "perDevour": 0.06,     /* 玩家每吞一个位面，势力实力 +此值 ｜ 指向 factionPower() */
      "perStage": 0.5,       /* 每推进一个阶段，势力实力 +此值 ｜ 指向 factionPower() */
      "perHour": 0.02,       /* 游戏每过 1 小时，势力实力 +此值 ｜ 指向 factionPower() */
      "max": 40,             /* 势力实力上限 ｜ 指向 factionPower() */
      "warMul": 0.9,         /* 开战所需战力 = 原公式 × (1 + 实力 × 此值) ｜ 指向 factionAct('war') */
      "deathRage": 1.25,     /* 每被吞并一个势力，其余势力的实力倍率（余党抱团） ｜ 指向 factionPower() */
    },
    "contract": {
      "chance": 0.02,      /* tickFactions 每次给空窗势力发委托的概率 ｜ 指向 tickFactions() */
      "cd": 180,           /* 委托完成后的冷却（秒） ｜ 指向 facContractComplete() */
      "att": 8,            /* 委托完成给的态度 ｜ 指向 facContractComplete() */
      "paySec": 25,        /* 「纳贡」委托需要上交的寿元 = 当前每秒收入 × 此值 ｜ 指向 facContractMake() */
      "devourNeed": 1,     /* 「吞位面」委托需要吞几个位面 ｜ 指向 facContractMake() */
      "legionAdd": 12,     /* 「扩军」委托需要在现有军团数上再加几支 ｜ 指向 facContractMake() */
      "rewardSec": 30,     /* 委托奖励的寿元 = 每秒收入 × 此值 ｜ 指向 facContractComplete() */
      "insight": 2,        /* 天道委托奖励的大道感悟点数 ｜ 指向 facContractComplete() */
      "faith": 3000,       /* 神庭委托奖励的信仰 ｜ 指向 facContractComplete() */
      "coord": 40,         /* 同盟委托奖励的位面坐标 ｜ 指向 facContractComplete() */
      "daohen": 800,       /* 洪荒委托奖励的道痕 ｜ 指向 facContractComplete() */
      "intel": 1,          /* 天枢院委托奖励的情报点 ｜ 指向 facContractComplete() */
    },
    "incite": {
      "costMul": 6,        /* 挑拨花费 = 常规动作成本 × 此值 ｜ 指向 factionAct() */
      "attNeed": 20,       /* 态度低于此值没人愿意被你挑拨 ｜ 指向 factionAct() */
      "cd": 240,           /* 同一势力的挑拨冷却（秒） ｜ 指向 factionAct() */
      "delay": 150,        /* 挑拨后多久两家打起来（秒） ｜ 指向 tickFactions() */
      "winnerAtt": 10,     /* 内斗赢家涨的态度 ｜ 指向 tickFactions() */
      "selfAtt": 5,        /* 被挑拨方发现后对你掉的态度 ｜ 指向 factionAct() */
      "spoilSec": 20,      /* 内斗结算后你坐收的寿元 = 每秒收入 × 此值 ｜ 指向 tickFactions() */
    },
    "raid": {
      "attBelow": -60,     /* 态度低于此值会被势力主动抢掠 ｜ 指向 tickFactions() */
      "chance": 0.08,      /* 每次 tick 触发抢掠的概率 ｜ 指向 tickFactions() */
      "resPct": 0.06,      /* 抢掠损失当前层寿元的比例 ｜ 指向 tickFactions() */
      "legionPct": 0.05,   /* 抢掠损失军团数量的比例 ｜ 指向 tickFactions() */
      "cd": 120,           /* 同一势力抢掠冷却（秒） ｜ 指向 tickFactions() */
    },
    "legacy": {
      "capBonus": 1,       /* 吞并同盟后的永久遗产：猎物上限 +1 ｜ 指向 recalcFX() */
      "insightMult": 1.1,  /* 吞并天道后的永久遗产：大道感悟获取倍率 ｜ 指向 recalcFX() */
      "daohenMult": 1.1,   /* 吞并洪荒后的永久遗产：道痕获取倍率 ｜ 指向 recalcFX() */
      "costMult": 0.92,    /* 吞并商会后的永久遗产：军团造价倍率 ｜ 指向 recalcFX() */
      "eventMult": 1.1,    /* 吞并神庭后的永久遗产：事件收益倍率 ｜ 指向 recalcFX() */
      "facMult": 1.1,      /* 吞并天枢院后的永久遗产：势力态度获取倍率 ｜ 指向 recalcFX() */
      "spawnMult": 1.1,    /* 吞并万有引力后的永久遗产：猎物刷新倍率 ｜ 指向 recalcFX() */
      "pressureMult": 0.92,/* 吞并恒天后的永久遗产：势力施压倍率（越低越好） ｜ 指向 recalcFX() */
    },
  },
  "godspace": {    "area": {
      "base": 500000,      /* 造 1 格空间面积的寿元底价 ｜ 指向 godAreaCost() */
      "power": 1.35,       /* 面积越多，每格越贵（幂次） ｜ 指向 godAreaCost() */
      "stageRate": [1, 0.6, 0.3], /* 三个阶段的换地效率（越小越便宜） ｜ 指向 godAreaCost() */
    },
    "soul": {
      "capBase": 50, /* 灵魂池基础容量 ｜ 指向 godSoulCap() */
      "lossBase": 0.004, /* 灵魂池每秒基础损耗比例 ｜ 指向 godSoulLoss() */
      "lossMin": 0.0006, /* 损耗下限 ｜ 指向 godSoulLoss() */
    },
    "craft": {
      "base": 500000,      /* 造一名穿越者的寿元底价 ｜ 指向 godCraftCost() */
      "power": 1.9,        /* 每多一名在册穿越者，价格乘这个数 ｜ 指向 godCraftCost() */
      "qual": 1,           /* 每次制造消耗的合格灵魂 ｜ 指向 godCraftHost() */
    },
    "host": {
      "willBase": 55,      /* 新穿越者意志力基准 ｜ 指向 godCraftHost() */
      "willSpread": 25,    /* 意志力随机浮动 ｜ 指向 godCraftHost() */
      "plantWill": 8,      /* 每次投放消耗的意志力 ｜ 指向 godPlantHost() */
      "suicideWill": 20,   /* 意志力低于此值，回收时自毁 ｜ 指向 godHostReturn() */
      "lifeDays": [120, 240], /* 一具身体的存活天数区间 ｜ 指向 godCraftHost() */
      "depBase": 45,       /* 系统依赖度基准 ｜ 指向 godCraftHost() */
      "hostCap": 8,        /* 同时在册的穿越者上限 ｜ 指向 subSpace() */
    },
    "buildCostStep": 1.6, /* 每升一级建筑的造价倍率 ｜ 指向 godBuildCost() */
    "counselCost": 30000, /* 心理疏导一次的花费 ｜ 指向 godCounsel() */
    "counselWill": 25, /* 疏导恢复的意志力 ｜ 指向 godCounsel() */
    "extractMin": 60, /* 抽系统所需的渗透进度 ｜ 指向 godExtract() */
    "extractDep": 60, /* 抽系统能破防的依赖度门槛 ｜ 指向 godExtract() */
    "invade": {
      "valueMul": 300,     /* 军团破防后一次入侵的收益倍数（相对位面基准价值） ｜ 指向 godInvadeHost() */
      "pressMin": 30,      /* 低于此压制力不能派军团 ｜ 指向 godInvade() */
      "powerRatio": 25,     /* 入侵所需战力 = √抗性 × 此系数 × (1 - 压制力减免) ｜ 指向 godInvadeNeed() */
      "pressRelief": 0.6,   /* 压制力 100% 时，战力需求最多减这么多 ｜ 指向 godInvadeNeed() */
    },
    "events": {
      "catch":      {"weight": 0.9}, /* 建筑事件「网破了」触发权重（越大越常见） ｜ 指向 EV['bev_catch'].weight */
      "pool":       {"weight": 0.8}, /* 建筑事件「池底漏了」触发权重 ｜ 指向 EV['bev_pool'].weight */
      "filter":     {"weight": 0.8}, /* 建筑事件「筛出一个清醒的」触发权重 ｜ 指向 EV['bev_filter'].weight */
      "syshop":     {"weight": 0.7}, /* 建筑事件「自研系统脱控」触发权重 ｜ 指向 EV['bev_syshop'].weight */
      "chart":      {"weight": 0.7}, /* 建筑事件「星图上多了一点」触发权重 ｜ 指向 EV['bev_chart'].weight */
      "net":        {"weight": 0.7}, /* 建筑事件「网住一个活物」触发权重 ｜ 指向 EV['bev_net'].weight */
      "pipe":       {"weight": 0.7}, /* 建筑事件「管道淤了」触发权重 ｜ 指向 EV['bev_pipe'].weight */
      "bubble":     {"weight": 0.35}, /* 建筑事件「灵魂泡大爆炸」触发权重（一次性） ｜ 指向 EV['bev_bubble'].weight */
      "robot":      {"weight": 0.35}, /* 建筑事件「机器人叛乱」触发权重（一次性） ｜ 指向 EV['bev_robot'].weight */
      "sysfactory": {"weight": 0.5}, /* 建筑事件「系统觉醒」触发权重 ｜ 指向 EV['bev_sysfactory'].weight */
      "throne":     {"weight": 0.5}, /* 建筑事件「王座上坐着别人」触发权重 ｜ 指向 EV['bev_throne'].weight */
      "reinc":      {"weight": 0.5}, /* 建筑事件「不肯轮回的人」触发权重 ｜ 指向 EV['bev_reinc'].weight */
      "karma":      {"weight": 0.4}, /* 建筑事件「因果反噬」触发权重（一次性） ｜ 指向 EV['bev_karma'].weight */
      "net_dark":   {"weight": 0.45}, /* 暗线专属建筑事件「打捞队捞到了祭品」触发权重 ｜ 指向 EV['bev_net_dark'].weight */
      "chart_horror": {"weight": 0.45}, /* 恐怖线专属建筑事件「星图黑了一页」触发权重 ｜ 指向 EV['bev_chart_horror'].weight */
      "syshop_god": {"weight": 0.45}, /* 神明线专属建筑事件「神国的第一张税单」触发权重 ｜ 指向 EV['bev_syshop_god'].weight */
    },
    "build": {
      "catch":      {"stage": 1, "area": 3, "cost": 2000000,   "upkeep": 30000,    "max": 5, "soul": 0.05},
      "pool":       {"stage": 1, "area": 2, "cost": 800000,    "upkeep": 10000,    "max": 5, "cap": 50,    "loss": -0.0004},
      "filter":     {"stage": 1, "area": 3, "cost": 3000000,   "upkeep": 40000,    "max": 5, "qual": 0.008},
      "syshop":     {"stage": 1, "area": 2, "cost": 5000000,   "upkeep": 20000,    "max": 3, "quality": 1},
      "chart":      {"stage": 1, "area": 2, "cost": 1500000,   "upkeep": 8000,     "max": 5, "coord": 0.008},
      "net":        {"stage": 2, "area": 4, "cost": 30000000,  "upkeep": 200000,   "max": 5, "soul": 0.4},
      "pipe":       {"stage": 2, "area": 3, "cost": 20000000,  "upkeep": 150000,   "max": 5, "qual": 0.02},
      "bubble":     {"stage": 2, "area": 2, "cost": 15000000,  "upkeep": 80000,    "max": 5, "cap": 200,   "loss": 0.0008},
      "robot":      {"stage": 2, "area": 3, "cost": 40000000,  "upkeep": 250000,   "max": 5, "qual": 0.05},
      "sysfactory": {"stage": 2, "area": 4, "cost": 60000000,  "upkeep": 300000,   "max": 3, "quality": 2},
      "throne":     {"stage": 3, "area": 6, "cost": 300000000, "upkeep": 1000000,  "max": 3, "all": 0.25},
      "reinc":      {"stage": 3, "area": 5, "cost": 400000000, "upkeep": 1200000,  "max": 3, "jumps": 1},
      "karma":      {"stage": 3, "area": 4, "cost": 200000000, "upkeep": 800000,   "max": 3, "will": 0.5},
    },
  },
};

