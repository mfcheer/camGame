import {assetUrl} from './assetUrl.js';

/**
 * 游戏核心配置
 * 预留多关卡、多动物及不同泡泡目标数量配置入口
 */
export const GAME_CONFIG = {
  // 当前版本启用的关卡配置
  level: {
    id: 1,
    name: '森林第一站',
    animalId: 'bunny', // 森林第一站：小兔萌萌
    targetBubbles: 6, // 偶数目标：每轮锁定一个单词，成对中英文发音（6 起步逐个 +2）
    bubbleColors: [
      0xff6b81, // 樱花粉
      0xffa502, // 暖阳橙
      0x2ed573, // 清新绿
      0x1e90ff, // 天空蓝
      0x9b59b6  // 梦幻紫
    ]
  },

  // 动物库配置模板（预留未来根据动物体型调整泡泡目标与气球参数）
  animals: {
    bear: {
      name: '小棕熊 嘟嘟',
      weightCategory: 'light',
      balloonScale: 1.0,
      description: '活泼可爱的小熊，需要 6 个彩虹泡泡即可起飞。'
    },
    bunny: {
      name: '小白兔 萌萌',
      weightCategory: 'feather',
      balloonScale: 0.9,
      targetBubbles: 6, asset: 'forest-bunny', assetVersion: '20261129-polish', escapeStyle: 'hop',
      description: '安稳入门 · 大泡泡停在身前，慢慢碰也能成功。'
    },
    cat: {
      name: '橘猫 橘子', targetBubbles: 10, asset: 'marmalade-cat', assetVersion: '20261129-polish', escapeStyle: 'trot',
      description: '慢漂追踪 · 跟着缓慢漂移的泡泡，靠近就会停住。'
    },
    frog: {
      name: '小青蛙 呱呱', targetBubbles: 8, asset: 'pond-frog', assetVersion: '20261129-frog-mouth-anchor', escapeStyle: 'leap',
      description: '荷叶弹跳 · 等泡泡跳起落稳，再伸手碰一碰。',
      victoryText: '呱呱蹬开后腿，跳过荷叶回到池塘啦。'
    },
    dog: {
      name: '小狗 旺旺', targetBubbles: 14, asset: 'sunny-puppy', assetVersion: '20261129-polish', escapeStyle: 'bound',
      description: '轻快连击 · 更短出场间隔，更宽松的彩虹连击节奏。',
      victoryText: '旺旺摇着尾巴跑回花园，开心地向你伸出小爪。'
    },
    dragon: {
      name: '飞龙 翼翼', targetBubbles: 16, asset: 'jade-dragon', assetVersion: '20261129-polish', escapeStyle: 'glide',
      description: '云间弧线 · 沿弧线追踪，交替体验果冻与彩虹泡泡。',
      victoryText: '翼翼张开翅膀飞过云谷，回头向你挥了挥小爪。'
    },
    goldenDragon: {
      name: '金龙 小金', targetBubbles: 12, asset: 'golden-dragon', assetVersion: '20261129-polish', escapeStyle: 'serpentine',
      description: '祥云游动 · 跟随舒缓曲线，收集彩虹与双层能量。',
      victoryText: '小金舒展长尾，游过祥云，轻轻点头向你道谢。'
    },
    mcqueen: {name:'闪电麦昆',targetBubbles:10,asset:'lightning-mcqueen',assetVersion:'20261129-mcqueen-line-mouth',escapeStyle:'drive',description:'闪电赛道 · 和麦昆一起追逐轻快的泡泡。',victoryText:'麦昆开动轮子，开心地向你眨眼道谢。'},
    wolf: {name:'灰太狼大王',targetBubbles:12,asset:'friendly-wolf',assetVersion: '20261129-polish',escapeStyle:'bound',description:'抓泡泡大作战 · 看本大王的厉害！今天谁也别想从我眼皮底下溜走。',victoryText:'灰太狼大王得意地双手叉腰大笑：“哈哈！我一定会回来的——！”'},
    teddy: {name:'泰迪熊 抱抱',targetBubbles:8,asset:'teddy-bear', assetVersion: '20261129-polish',escapeStyle:'hop',description:'温暖抱抱 · 和抱抱一起慢慢收集泡泡。',victoryText:'抱抱开心地挥挥手，送你一个大大的拥抱。'},
    chase:{name:'汪汪队 阿奇',targetBubbles:10,asset:'rescue-chase', assetVersion: '20261129-polish',escapeStyle:'bound',description:'勇敢靠谱的小警长，敬礼出发！跟着阿奇一起巡逻找泡泡。',victoryText:'阿奇敬了个礼：汪汪，任务完成啦！'},
    jett:{name:'超级飞侠 乐迪',targetBubbles:12,asset:'airplane-jett', assetVersion: '20261129-polish',escapeStyle:'fly',description:'乐迪来啦！热情的飞行小英雄，带你在云朵间追泡泡。',victoryText:'乐迪在空中翻了个跟头，比出胜利手势！'},
    peppa:{name:'小猪佩奇',targetBubbles:8,asset:'peppa-pig',assetVersion: '20261129-polish',escapeStyle:'hop',description:'爱跳泥坑的快乐小猪，咯咯咯的笑声最响亮。和佩奇一起轻轻收集泡泡。',victoryText:'佩奇开心地蹦了个泥坑舞，哈哈大笑！'},
    thomas:{name:'托马斯火车',targetBubbles:10,asset:'thomas-train',assetVersion: '20261129-polish',escapeStyle:'drive',description:'快乐小火车 · 呜——咔嚓咔嚓，跟着托马斯穿过铁轨追逐泡泡。',victoryText:'托马斯拉响汽笛，冒着蒸汽开心地向你道谢：呜呜，谢谢你！'},
    excavator:{name:'挖掘机 小铲',targetBubbles:8,asset:'sunny-excavator', assetVersion: '20261129-polish',escapeStyle:'drive',description:'小铲工地 · 大泡泡慢慢飘，小铲举起铲斗为你加油。',victoryText:'小铲举起铲斗，轻轻挥一挥：今天的救援完成啦！'},
    triceratops:{name:'三角龙 嘟嘟',targetBubbles:10,asset:'sunny-triceratops', assetVersion: '20261129-polish',escapeStyle:'trot',description:'远古恐龙 · 顶着坚固可爱的小盾牌，踏着稳健步伐为你加油。',victoryText:'嘟嘟轻轻摇了摇大盾甲，踏着小步回侏罗纪森林啦！'},
    tayo:{name:'小公交车 太友',targetBubbles:10,asset:'bus-tayo',escapeStyle:'drive',description:'韩国人气动画 · 蓝色120小巴士，哔哔按响车喇叭出发！跟着太友快乐巡游找泡泡。',victoryText:'太友按响车喇叭：哔哔——今天玩得真开心！'},

    modelx:{name:'特斯拉 Model X 小白',targetBubbles:8,asset:'pearl-modelx',escapeStyle:'roll',description:'小白展开鹰翼门，温柔地陪你找泡泡。',victoryText:'小白展开鹰翼门，笑着向你致意！'},
    airplane:{name:'小飞机 云朵',targetBubbles:8,asset:'cloud-airplane',escapeStyle:'fly',description:'蓝白小飞机轻轻压翼，陪你在云朵间慢慢找泡泡。',victoryText:'云朵抬起机头，轻轻压翼，向你说谢谢！'},
    maiqi: {name:'萌鸡小队 麦奇',targetBubbles:8,asset:'mengji-maiqi',assetVersion: '20261129-polish',escapeStyle:'hop',description:'森林小探险 · 麦奇扑扇小翅膀，陪你慢慢找大泡泡。',victoryText:'麦奇张开小翅膀，开心地跳了两下，向你说谢谢！'},
    krashy: {name:'瑞奇宝宝 跳跳',targetBubbles:8,asset:'babyriki-krashy', assetVersion: '20261129-polish',escapeStyle:'hop',description:'《瑞奇宝宝》活力担当 · 圆滚滚的天空蓝小兔，蹦蹦跳跳最爱笑。和跳跳一起轻快弹跳找泡泡。',victoryText:'跳跳高兴地摇了摇长耳朵，一蹦一跳开心地回瑞奇乐园啦！'},
    bicycle:{name:'自行车 铃铃',targetBubbles:8,asset:'mint-bicycle',escapeStyle:'roll',description:'薄荷绿双轮滚滚，小篮筐微笑着陪你找泡泡。',victoryText:'铃铃按响金色车铃，踏着双轮开心地向你道谢！'},
    snowking:{name:'蜜雪冰城 雪王',targetBubbles:8,asset:'snowking',escapeStyle:'waddle',description:'圆滚滚的甜蜜王者 · 金冠红斗篷，手持甜筒火炬陪你快乐找泡泡。',victoryText:'雪王手持甜筒火炬权杖，开心地摇摆加冕向你道谢！'},
    panda: {
      name: '大熊猫 圆圆',
      weightCategory: 'medium',
      balloonScale: 1.2,
      description: '圆滚滚的熊猫，需要更多彩虹能量。'
    }
  },

  // 视觉与碰撞体验参数（专门针对 3 岁半幼儿优化）
  gameplay: {
    bubbleRadiusScreenFraction: 0.10, // 泡泡基准大小（占屏幕宽高的较小边的比例，大而易触碰）
    touchDistanceMultiplier: 1.45,     // 容错判定范围，只要手靠近泡泡边缘即算成功
    spawnCooldownMs: 900,              // 泡泡破裂后下一个泡泡生成的延迟，避免原地狂刷
    idleHelpDelayMs: 6500,             // 幼儿停留 6.5 秒未碰到时触发提示（变大、靠近、虚线手势引导）
    celebrationDurationMs: 5000,       // 起飞庆祝与动画时长（4~6秒之间）
    sparkleCountOnPop: 24              // 破裂爆开的七彩小星星数量
  },

  // 人体姿态识别配置
  vision: {
    modelAssetPath: assetUrl('models/pose_landmarker_lite.task'),
    wasmLoaderPath: assetUrl('wasm'),
    minPoseDetectionConfidence: 0.5,
    minPosePresenceConfidence: 0.5,
    minTrackingConfidence: 0.5,
    maxNumPoses: 2 // 支持亲子双人同框
  }
};

export const PLAYABLE_ANIMALS = ['bunny', 'cat', 'frog', 'dog', 'dragon', 'goldenDragon','mcqueen','wolf','teddy','chase','jett','peppa','thomas','excavator','tayo','triceratops','krashy','maiqi','airplane','modelx','bicycle','snowking'];
export function resolveAnimal(selection, random = Math.random) {
  return selection === 'random' ? PLAYABLE_ANIMALS[Math.min(PLAYABLE_ANIMALS.length-1, Math.floor(random()*PLAYABLE_ANIMALS.length))] : (PLAYABLE_ANIMALS.includes(selection) ? selection : 'bunny');
}
