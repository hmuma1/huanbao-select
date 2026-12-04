/* 石材/矿物资料库 第四批 — 补齐市面上常见玩石 */
STONES = STONES.concat([
{name:'东陵石',alias:'砂金石英/东陵玉',cat:'石英质玉石',formula:'SiO₂（含铬云母）',hardness:'7',density:'2.6',color:'绿色，砂金效应',origin:'印度、巴西、中国河南',price:'约 30–200 元/公斤',use:'常见文玩玉石；绿色东陵石最popular',img:'aventurine.jpg'},
{name:'酒泉玉',alias:'祁连玉/酒泉夜光杯料',cat:'玉石',formula:'Ca₂Mg₅Si₈O₂₂(OH)₂（蛇纹石质）',hardness:'4.5–5',density:'2.5',color:'墨绿至暗绿，蜡状光泽',origin:'中国甘肃酒泉、祁连山',price:'约 50–300 元/公斤',use:'夜光杯原料；地方名玉',img:'serpentine-subgroup.jpg'},
{name:'贵翠',alias:'贵州玉',cat:'石英质玉石',formula:'SiO₂（石英质）',hardness:'6.5–7',density:'2.6',color:'淡蓝绿，玻璃光泽',origin:'中国贵州晴隆',price:'约 40–200 元/公斤',use:'地方玉石；常见雕件料',img:'quartz.webp'},
{name:'乌兰翠',alias:'乌兰白玉',cat:'玉石',formula:'透辉石质',hardness:'5.5–6',density:'2.9',color:'翠绿至灰绿，油脂光泽',origin:'中国青海乌兰',price:'约 60–300 元/公斤',use:'地方玉石；雕件与摆件',img:'diopside.webp'},
{name:'丁香玉',alias:'丁香紫玉',cat:'玉石',formula:'KLi₂Al(Si₄O₁₀)(F,OH)₂（锂云母质）',hardness:'2–3',density:'2.8',color:'丁香紫，珍珠光泽',origin:'中国陕西、新疆',price:'约 80–400 元/公斤',use:'稀有紫玉；观赏石',img:'lepidolite.jpg'},
{name:'桃花玉',alias:'桃花石/蔷薇辉石玉',cat:'玉石',formula:'CaMnSi₂O₆（蔷薇辉石）',hardness:'5.5–6.5',density:'3.4',color:'粉红，玻璃光泽',origin:'中国青海、北京昌平',price:'约 100–500 元/公斤',use:'粉色玉石；雕件与首饰',img:'rhodonite.jpg'},
{name:'汉白玉',alias:'大白石/汉白玉石',cat:'碳酸盐',formula:'CaCO₃（方解石质大理岩）',hardness:'3',density:'2.7',color:'洁白，玻璃光泽',origin:'中国北京房山、河北曲阳',price:'约 200–1000 元/立方米',use:'建筑雕刻；传统白石',img:'calcite.webp'},
{name:'粉晶',alias:'芙蓉石/玫瑰石英',cat:'石英质玉石',formula:'SiO₂',hardness:'7',density:'2.65',color:'粉红，玻璃光泽',origin:'巴西、马达加斯加、中国',price:'约 30–150 元/公斤',use:'常见文玩水晶；手串摆件',img:'strawberry-quartz.webp'},
{name:'日光石',alias:'太阳石/砂金长石',cat:'硅酸盐',formula:'NaAlSi₃O₈（含铁）',hardness:'6–6.5',density:'2.6',color:'橙红，金色砂金效应',origin:'挪威、美国、印度',price:'约 80–400 元/公斤',use:'长石宝石；砂金效应',img:'sunstone.jpg'},
{name:'砗磲',alias:'车渠/贝壳玉',cat:'有机宝石',formula:'CaCO₃（文石质贝壳）',hardness:'3–4',density:'2.7',color:'洁白，珍珠光泽',origin:'南海、印度洋、太平洋',price:'约 100–800 元/公斤',use:'有机宝石；佛珠雕件（注意来源合规）',img:'aragonite.jpg'},
{name:'毒砂',alias:'砷黄铁矿',cat:'硫化物',formula:'FeAsS',hardness:'5.5–6',density:'6.1',color:'银白，金属光泽',origin:'中国湖南、德国、墨西哥',price:'约 50–200 元/公斤',use:'砷矿石；矿标收藏（有毒需防护）',img:'arsenic.jpg'},
{name:'黑钨矿',alias:'钨锰铁矿',cat:'氧化物',formula:'(Fe,Mn)WO₄',hardness:'4–4.5',density:'7.3',color:'黑褐，半金属光泽',origin:'中国江西、湖南、葡萄牙',price:'约 80–300 元/公斤',use:'钨矿石；重要战略矿产',img:'scheelite.webp'},
{name:'异极矿',alias:'菱锌矿伴生',cat:'硅酸盐',formula:'Zn₄Si₂O₇(OH)₂·2H₂O',hardness:'4.5–5',density:'3.4',color:'白至淡蓝，玻璃光泽',origin:'美国、墨西哥、中国云南',price:'约 100–400 元/公斤',use:'锌矿石；蓝异极矿为收藏精品',img:'calcite.webp'},
{name:'祖母晶',alias:'绿水晶/绿色石英',cat:'石英质玉石',formula:'SiO₂',hardness:'7',density:'2.65',color:'绿色，玻璃光泽',origin:'巴西、赞比亚',price:'约 80–300 元/公斤',use:'绿色石英；文玩收藏',img:'prasiolite.jpg'},
{name:'戈壁料',alias:'和田玉戈壁料',cat:'玉石',formula:'Ca₂Mg₅Si₈O₂₂(OH)₂（透闪石）',hardness:'6–6.5',density:'2.95',color:'青白至黄褐，油脂光泽',origin:'中国新疆戈壁滩',price:'约 200–3000 元/公斤',use:'和田玉料型；风沙打磨表皮',img:'tremolite.jpg'},
{name:'水沫子',alias:'钠长石玉',cat:'玉石',formula:'NaAlSi₃O₈（钠长石）',hardness:'6',density:'2.6',color:'无色至淡绿，玻璃光泽',origin:'缅甸、中国云南',price:'约 50–300 元/公斤',use:'常见翡翠仿料；需鉴别',img:'plagioclase-feldspar.webp'},
]);
