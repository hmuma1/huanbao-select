/* 石材/矿物资料库 — 统一字段：
   name专业名, alias俗称别名, cat大类, formula化学分子式,
   hardness莫氏硬度, density密度g/cm³, color颜色光泽,
   origin主要产地, price参考价格, use特点用途, img标本图文件名 */
var STONES = [
// ===== 自然元素类 =====
{name:'自然金',alias:'狗头金/黄金',cat:'自然元素',formula:'Au',hardness:'2.5–3',density:'19.3',color:'金黄色，金属光泽',origin:'南非、澳大利亚、中国山东招远',price:'约 550 元/克（随金价）',use:'贵金属，首饰与工业用料；延展性极强',img:'gold.webp'},
{name:'自然银',alias:'白银',cat:'自然元素',formula:'Ag',hardness:'2.5–3',density:'10.5',color:'银白色，金属光泽',origin:'墨西哥、秘鲁、中国云南',price:'约 6 元/克（随银价）',use:'首饰、电子工业；导电性最佳',img:'silver.jpg'},
{name:'自然铜',alias:'紫铜',cat:'自然元素',formula:'Cu',hardness:'3',density:'8.9',color:'铜红色，金属光泽',origin:'美国密歇根、智利、中国云南',price:'约 60 元/公斤',use:'工业原料；少见标本收藏',img:'copper.jpg'},
{name:'金刚石',alias:'钻石',cat:'自然元素',formula:'C',hardness:'10',density:'3.52',color:'无色至各色，金刚光泽',origin:'南非、俄罗斯、澳大利亚、博茨瓦纳',price:'每克拉数千至数十万元',use:'珠宝顶级宝石；工业切削；自然界最硬',img:'diamond.jpg'},
{name:'石墨',alias:'黑铅',cat:'自然元素',formula:'C',hardness:'1–2',density:'2.2',color:'钢灰至黑色，半金属光泽',origin:'中国内蒙古、巴西、印度',price:'约 20–200 元/公斤',use:'铅笔芯、电池、润滑剂；与金刚石同素异形',img:'graphite.webp'},
{name:'自然硫',alias:'硫磺',cat:'自然元素',formula:'S',hardness:'1.5–2.5',density:'2.0',color:'硫黄色，树脂光泽',origin:'意大利西西里、美国、中国',price:'约 10–30 元/公斤',use:'化工原料、中药；火山地区产出',img:'sulfur.jpg'},
{name:'自然铂',alias:'白金',cat:'自然元素',formula:'Pt',hardness:'4–4.5',density:'21.4',color:'银灰色，金属光泽',origin:'南非、俄罗斯、加拿大',price:'约 200 元/克（随铂价）',use:'首饰、催化剂；比黄金更稀有',img:'platinum.webp'},
{name:'自然铋',alias:'铋',cat:'自然元素',formula:'Bi',hardness:'2.5',density:'9.8',color:'银白带粉红，金属光泽',origin:'德国、玻利维亚、中国',price:'约 100–300 元/公斤',use:'低熔点合金、医药；可形成彩虹色晶体',img:'bismuth.jpg'},

// ===== 硫化物类 =====
{name:'黄铁矿',alias:' fool\'s gold 愚人金',cat:'硫化物',formula:'FeS₂',hardness:'6–6.5',density:'5.0',color:'淡铜黄色，强金属光泽',origin:'西班牙、秘鲁、中国广东',price:'标本 50–500 元',use:'制硫酸原料；常被误认黄金；立方体晶形经典',img:'pyrite.webp'},
{name:'黄铜矿',alias:'铜铁矿',cat:'硫化物',formula:'CuFeS₂',hardness:'3.5–4',density:'4.2',color:'黄铜色，金属光泽',origin:'智利、秘鲁、中国江西',price:'约 30–80 元/公斤',use:'最重要的铜矿石',img:'chalcopyrite.jpg'},
{name:'方铅矿',alias:'铅矿',cat:'硫化物',formula:'PbS',hardness:'2.5',density:'7.5',color:'铅灰色，强金属光泽',origin:'美国密苏里、澳大利亚、中国云南',price:'约 20–50 元/公斤',use:'主要铅矿石；立方体解理完美',img:'galena.webp'},
{name:'闪锌矿',alias:'锌矿',cat:'硫化物',formula:'ZnS',hardness:'3.5–4',density:'4.0',color:'黄褐至黑色，树脂光泽',origin:'美国、加拿大、中国云南',price:'约 20–60 元/公斤',use:'主要锌矿石；透明变种可作宝石',img:'sphalerite.webp'},
{name:'辰砂',alias:'朱砂/丹砂',cat:'硫化物',formula:'HgS',hardness:'2–2.5',density:'8.1',color:'鲜红色，金刚光泽',origin:'中国湖南辰州、西班牙、墨西哥',price:'约 100–500 元/公斤',use:'中药、颜料；提炼汞；传统矿物颜料',img:'cinnabar.webp'},
{name:'雄黄',alias:'鸡冠石',cat:'硫化物',formula:'As₄S₄',hardness:'1.5–2',density:'3.6',color:'橙红色，树脂光泽',origin:'中国湖南、墨西哥',price:'约 50–200 元/公斤',use:'中药、颜料；有毒需谨慎',img:'orpiment.webp'},
{name:'雌黄',alias:'黄砒',cat:'硫化物',formula:'As₂S₃',hardness:'1.5–2',density:'3.5',color:'柠檬黄色，珍珠光泽',origin:'中国湖南、马其顿',price:'约 50–200 元/公斤',use:'颜料、中药；古代用作修正液',img:'orpiment.webp'},
{name:'辉钼矿',alias:'钼矿',cat:'硫化物',formula:'MoS₂',hardness:'1–1.5',density:'4.7',color:'铅灰色，金属光泽，有滑腻感',origin:'美国、智利、中国河南',price:'约 80–200 元/公斤',use:'主要钼矿石；固体润滑剂',img:'molybdenite.jpg'},
{name:'斑铜矿',alias:'紫铜矿',cat:'硫化物',formula:'Cu₅FeS₄',hardness:'3',density:'5.0',color:'古铜色带蓝紫斑，金属光泽',origin:'美国亚利桑那、智利、中国',price:'标本 80–400 元',use:'铜矿石；斑状锖色极具观赏性',img:'bornite.jpg'},
{name:'辉锑矿',alias:'锑矿',cat:'硫化物',formula:'Sb₂S₃',hardness:'2',density:'4.6',color:'铅灰色，强金属光泽',origin:'中国湖南锡矿山、玻利维亚',price:'约 40–100 元/公斤',use:'主要锑矿石；长柱状晶体',img:'stibnite.jpg'},

// ===== 氧化物类 =====
{name:'石英',alias:'水晶/硅石',cat:'氧化物',formula:'SiO₂',hardness:'7',density:'2.65',color:'无色透明至乳白，玻璃光泽',origin:'巴西、马达加斯加、中国江苏东海',price:'约 20–500 元/公斤',use:'最常见矿物；水晶、玛瑙均为其变种',img:'quartz.webp'},
{name:'紫水晶',alias:'紫晶',cat:'氧化物',formula:'SiO₂（含Fe）',hardness:'7',density:'2.65',color:'紫色，玻璃光泽',origin:'巴西、乌拉圭、赞比亚',price:'约 100–2000 元/公斤',use:'宝石；二月生辰石；amethyst',img:'amethyst.webp'},
{name:'黄水晶',alias:'黄晶',cat:'氧化物',formula:'SiO₂（含Fe）',hardness:'7',density:'2.65',color:'黄色至金黄，玻璃光泽',origin:'巴西、乌拉圭',price:'约 100–1500 元/公斤',use:'宝石；常被当作托帕石替代品',img:'citrine.jpg'},
{name:'烟水晶',alias:'茶晶/烟晶',cat:'氧化物',formula:'SiO₂（含Al）',hardness:'7',density:'2.65',color:'烟褐至黑色，玻璃光泽',origin:'巴西、苏格兰、马达加斯加',price:'约 50–500 元/公斤',use:'宝石；茶色晶体',img:'quartz.webp'},
{name:'粉水晶',alias:'芙蓉石/玫瑰石英',cat:'氧化物',formula:'SiO₂',hardness:'7',density:'2.65',color:'粉红色，玻璃光泽',origin:'巴西、马达加斯加、中国',price:'约 50–800 元/公斤',use:'宝石；被称为爱情石',img:'strawberry-quartz.webp'},
{name:'乳白水晶',alias:'白水晶/乳石英',cat:'氧化物',formula:'SiO₂',hardness:'7',density:'2.65',color:'乳白色，油脂光泽',origin:'巴西、中国',price:'约 20–200 元/公斤',use:'观赏石；水晶球常用材料',img:'quartz.webp'},
{name:'玛瑙',alias:'缠丝玛瑙',cat:'氧化物',formula:'SiO₂（隐晶质）',hardness:'6.5–7',density:'2.6',color:'多色条纹，蜡状光泽',origin:'巴西、印度、中国辽宁',price:'约 30–1000 元/公斤',use:'宝石、工艺品；条带状构造',img:'banded-amethyst.webp'},
{name:'玉髓',alias:'石髓',cat:'氧化物',formula:'SiO₂（隐晶质）',hardness:'6.5–7',density:'2.6',color:'各色，蜡状光泽',origin:'巴西、印度、中国',price:'约 30–500 元/公斤',use:'宝石、雕刻；玛瑙的近亲',img:'chalcedony.webp'},
{name:'蛋白石',alias:'欧泊/澳宝',cat:'氧化物',formula:'SiO₂·nH₂O',hardness:'5.5–6.5',density:'2.1',color:'变彩效应，树脂光泽',origin:'澳大利亚、墨西哥、埃塞俄比亚',price:'每克拉数百至数万元',use:'贵重宝石；独特变彩；十月生辰石',img:'quartz.webp'},
{name:'刚玉',alias:'红宝石/蓝宝石',cat:'氧化物',formula:'Al₂O₃',hardness:'9',density:'4.0',color:'红、蓝及各色，玻璃光泽',origin:'缅甸、斯里兰卡、泰国、马达加斯加',price:'每克拉数千至数十万元',use:'顶级宝石；硬度仅次于钻石',img:'corundum.webp'},
{name:'赤铁矿',alias:' hematite 铁红',cat:'氧化物',formula:'Fe₂O₃',hardness:'5.5–6.5',density:'5.3',color:'钢灰色至红褐，金属光泽',origin:'澳大利亚、巴西、中国',price:'约 20–100 元/公斤',use:'主要铁矿石；红色颜料（赭石）',img:'hematite.webp'},
{name:'磁铁矿',alias:'磁石/慈石',cat:'氧化物',formula:'Fe₃O₄',hardness:'5.5–6',density:'5.2',color:'黑色，金属光泽，强磁性',origin:'澳大利亚、智利、中国鞍山',price:'约 20–80 元/公斤',use:'铁矿石；天然磁铁',img:'magnetite.webp'},
{name:'褐铁矿',alias:'黄铁矿土',cat:'氧化物',formula:'FeO(OH)·nH₂O',hardness:'4–5.5',density:'3.5',color:'黄褐至黑褐，土状光泽',origin:'世界各地',price:'约 10–50 元/公斤',use:'铁矿石；黄褐色颜料',img:'limonite.jpg'},
{name:'钛铁矿',alias:'钛铁',cat:'氧化物',formula:'FeTiO₃',hardness:'5–6',density:'4.7',color:'铁黑色，金属光泽',origin:'澳大利亚、南非、中国四川',price:'约 30–80 元/公斤',use:'钛和铁的来源；金刚石伴生矿物',img:'ilmenite.webp'},
{name:'锡石',alias:'锡矿',cat:'氧化物',formula:'SnO₂',hardness:'6–7',density:'7.0',color:'黄褐至黑色，金刚光泽',origin:'马来西亚、玻利维亚、中国云南',price:'约 50–150 元/公斤',use:'主要锡矿石；金刚光泽明显',img:'cassiterite.jpg'},
{name:'软锰矿',alias:'锰矿',cat:'氧化物',formula:'MnO₂',hardness:'2–6',density:'4.7',color:'钢灰至黑色，土状光泽',origin:'巴西、澳大利亚、中国湖南',price:'约 20–60 元/公斤',use:'主要锰矿石；电池材料',img:'quartz.webp'},
{name:'铝土矿',alias:'矾土',cat:'氧化物',formula:'Al₂O₃·nH₂O',hardness:'1–3',density:'2.5',color:'白至红褐，土状光泽',origin:'几内亚、澳大利亚、中国山西',price:'约 10–40 元/公斤',use:'炼铝原料；刚玉的母体',img:'clay-minerals.webp'},
{name:'尖晶石',alias:'尖晶',cat:'氧化物',formula:'MgAl₂O₄',hardness:'8',density:'3.6',color:'红、蓝、紫等，玻璃光泽',origin:'缅甸、斯里兰卡、越南',price:'每克拉数百至数万元',use:'宝石；红色尖晶曾误认红宝石',img:'spinel.jpg'},
{name:'金红石',alias:'TiO₂矿',cat:'氧化物',formula:'TiO₂',hardness:'6–6.5',density:'4.2',color:'红褐至黑色，金刚光泽',origin:'澳大利亚、挪威、中国',price:'约 50–200 元/公斤',use:'钛白粉原料；金刚石包裹体',img:'rutile.webp'},

// ===== 卤化物类 =====
{name:'萤石',alias:'氟石',cat:'卤化物',formula:'CaF₂',hardness:'4',density:'3.2',color:'紫、绿、黄等，玻璃光泽',origin:'中国浙江、南非、墨西哥',price:'标本 50–800 元',use:'氟来源；紫外下发荧光；收藏热门',img:'fluorite.webp'},
{name:'石盐',alias:'岩盐/盐',cat:'卤化物',formula:'NaCl',hardness:'2–2.5',density:'2.2',color:'无色至白，玻璃光泽',origin:'巴基斯坦、印度、中国青海',price:'约 5–30 元/公斤',use:'食用盐；立方体解理',img:'halite.webp'},
{name:'钾盐',alias:'钾石盐',cat:'卤化物',formula:'KCl',hardness:'2',density:'2.0',color:'无色至红，玻璃光泽',origin:'俄罗斯、加拿大、德国',price:'约 20–60 元/公斤',use:'钾肥来源',img:'fluorite.webp'},
{name:'冰晶石',alias:'氟铝酸钠',cat:'卤化物',formula:'Na₃AlF₆',hardness:'2.5–3',density:'3.0',color:'无色至白，玻璃光泽',origin:'格陵兰（已采尽）、俄罗斯',price:'标本 100–500 元',use:'炼铝助熔剂；稀有收藏矿物',img:'fluorite.webp'},

// ===== 碳酸盐类 =====
{name:'方解石',alias:'碳酸钙/冰洲石',cat:'碳酸盐',formula:'CaCO₃',hardness:'3',density:'2.7',color:'无色至各色，玻璃光泽',origin:'冰岛、墨西哥、中国',price:'约 20–200 元/公斤',use:'石灰岩主要成分；双折射现象',img:'calcite.webp'},
{name:'白云石',alias:'白云岩',cat:'碳酸盐',formula:'CaMg(CO₃)₂',hardness:'3.5–4',density:'2.8',color:'白至灰，玻璃光泽',origin:'中国、意大利、美国',price:'约 10–50 元/公斤',use:'建筑石材、镁来源',img:'dolomite.jpg'},
{name:'孔雀石',alias:'铜绿',cat:'碳酸盐',formula:'Cu₂CO₃(OH)₂',hardness:'3.5–4',density:'4.0',color:'鲜绿至深绿，丝绢光泽',origin:'刚果、俄罗斯、中国广东',price:'约 50–500 元/公斤',use:'宝石、颜料；同心环带花纹',img:'malachite.webp'},
{name:'蓝铜矿',alias:'石青',cat:'碳酸盐',formula:'Cu₃(CO₃)₂(OH)₂',hardness:'3.5–4',density:'3.8',color:'深蓝色，玻璃光泽',origin:'美国亚利桑那、法国、中国',price:'约 80–600 元/公斤',use:'蓝色颜料；常与孔雀石共生',img:'malachite.webp'},
{name:'菱锰矿',alias:'红纹石',cat:'碳酸盐',formula:'MnCO₃',hardness:'3.5–4',density:'3.6',color:'粉红至红色，玻璃光泽',origin:'阿根廷、秘鲁、南非',price:'约 100–1000 元/公斤',use:'宝石；阿根廷国石',img:'rhodochrosite.jpg'},
{name:'霰石',alias:'文石/珊瑚石',cat:'碳酸盐',formula:'CaCO₃',hardness:'3.5–4',density:'2.9',color:'白至黄，玻璃光泽',origin:'意大利、墨西哥、中国',price:'约 30–200 元/公斤',use:'珊瑚、珍珠主要成分',img:'aragonite.jpg'},
{name:'菱锌矿',alias:'锌碳酸盐',cat:'碳酸盐',formula:'ZnCO₃',hardness:'4–4.5',density:'4.4',color:'白、绿、蓝等，玻璃光泽',origin:'墨西哥、意大利、中国',price:'约 80–500 元/公斤',use:'锌矿石；色彩丰富',img:'calcite.webp'},

// ===== 硫酸盐类 =====
{name:'石膏',alias:'生石膏',cat:'硫酸盐',formula:'CaSO₄·2H₂O',hardness:'2',density:'2.3',color:'无色至白，珍珠光泽',origin:'中国、美国、西班牙',price:'约 5–30 元/公斤',use:'建材、中药；透明变种叫透石膏',img:'gypsum.webp'},
{name:'重晶石',alias:'硫酸钡',cat:'硫酸盐',formula:'BaSO₄',hardness:'3–3.5',density:'4.5',color:'无色至白，玻璃光泽',origin:'中国、美国、摩洛哥',price:'约 20–80 元/公斤',use:'钻井泥浆、X光造影剂',img:'barite.webp'},
{name:'胆矾',alias:'蓝矾/硫酸铜',cat:'硫酸盐',formula:'CuSO₄·5H₂O',hardness:'2.5',density:'2.3',color:'蓝色，玻璃光泽',origin:'智利、中国、西班牙',price:'约 30–100 元/公斤',use:'农药、颜料、中药',img:'chalcanthite.webp'},
{name:'明矾石',alias:'明矾',cat:'硫酸盐',formula:'KAl₃(SO₄)₂(OH)₆',hardness:'3.5–4',density:'2.6',color:'白至灰，珍珠光泽',origin:'中国浙江、意大利、美国',price:'约 10–40 元/公斤',use:'净水剂、中药、防火材料',img:'clay-minerals.webp'},
{name:'芒硝',alias:'硫酸钠',cat:'硫酸盐',formula:'Na₂SO₄·10H₂O',hardness:'1.5–2',density:'1.5',color:'无色至白，玻璃光泽',origin:'中国青海、俄罗斯',price:'约 5–20 元/公斤',use:'中药、洗涤剂；易风化',img:'gypsum.webp'},

// ===== 磷酸盐类 =====
{name:'磷灰石',alias:'磷矿石',cat:'磷酸盐',formula:'Ca₅(PO₄)₃(F,Cl,OH)',hardness:'5',density:'3.2',color:'绿、蓝、黄等，玻璃光泽',origin:'摩洛哥、俄罗斯、中国云南',price:'约 30–200 元/公斤',use:'磷肥来源；宝石级可作首饰',img:'apatite.webp'},
{name:'绿松石',alias:'松石/土耳其玉',cat:'磷酸盐',formula:'CuAl₆(PO₄)₄(OH)₈·4H₂O',hardness:'5–6',density:'2.7',color:'蓝绿至绿松色，蜡状光泽',origin:'中国湖北郧县、伊朗、美国',price:'约 100–5000 元/公斤',use:'宝石；十二月生辰石；文玩热门',img:'variscite.webp'},
{name:'独居石',alias:'磷铈镧矿',cat:'磷酸盐',formula:'(Ce,La,Nd,Th)PO₄',hardness:'5–5.5',density:'4.8',color:'黄褐至红褐，树脂光泽',origin:'澳大利亚、印度、中国',price:'约 50–200 元/公斤',use:'稀土元素来源；弱放射性',img:'apatite.webp'},
{name:'磷叶石',alias:'磷酸锌矿',cat:'磷酸盐',formula:'Zn₂PO₄(OH)',hardness:'3.5',density:'3.2',color:'蓝色至绿色，玻璃光泽',origin:'纳米比亚、美国',price:'标本 200–1000 元',use:'稀有收藏矿物；蓝色晶体珍贵',img:'vanadinite.webp'},

// ===== 硅酸盐类（大类，后续补充） =====
{name:'橄榄石',alias:'橄榄石',cat:'硅酸盐',formula:'(Mg,Fe)₂SiO₄',hardness:'6.5–7',density:'3.3',color:'橄榄绿，玻璃光泽',origin:'缅甸、巴基斯坦、中国吉林',price:'约 100–2000 元/公斤',use:'宝石；八月生辰石；地幔主要矿物',img:'olivine.jpg'},
{name:'石榴石',alias:'石榴子石',cat:'硅酸盐',formula:'X₃Y₂(SiO₄)₃',hardness:'6.5–7.5',density:'3.5–4.3',color:'红、绿、黄等，玻璃光泽',origin:'印度、斯里兰卡、中国新疆',price:'约 80–3000 元/公斤',use:'宝石；一月生辰石；种类繁多',img:'garnet.webp'},
{name:'电气石',alias:'碧玺',cat:'硅酸盐',formula:'Na(Mg,Fe,Li,Al)₃Al₆(BO₃)₃Si₆O₁₈(OH,F)₄',hardness:'7–7.5',density:'3.0–3.2',color:'多色，玻璃光泽',origin:'巴西、马达加斯加、中国新疆',price:'约 100–5000 元/公斤',use:'宝石；十月生辰石；有压电性',img:'tourmaline.jpg'},
{name:'绿柱石',alias:'祖母绿/海蓝宝石',cat:'硅酸盐',formula:'Be₃Al₂Si₆O₁₈',hardness:'7.5–8',density:'2.7',color:'绿（祖母绿）、蓝（海蓝宝）等',origin:'哥伦比亚、赞比亚、巴西',price:'祖母绿每克拉数千至数万元',use:'顶级宝石；祖母绿为四大宝石之一',img:'beryl.webp'},
{name:'黄玉',alias:'托帕石',cat:'硅酸盐',formula:'Al₂SiO₄(F,OH)₂',hardness:'8',density:'3.5',color:'黄、蓝、粉等，玻璃光泽',origin:'巴西、斯里兰卡、中国内蒙古',price:'约 100–2000 元/公斤',use:'宝石；十一月生辰石；硬度高',img:'topaz.webp'},
{name:'锆石',alias:'锆英石',cat:'硅酸盐',formula:'ZrSiO₄',hardness:'6.5–7.5',density:'4.7',color:'无色、蓝、红等，金刚光泽',origin:'斯里兰卡、缅甸、澳大利亚',price:'约 100–3000 元/公斤',use:'宝石；钻石替代品；含放射性微量元素',img:'zircon.webp'},
{name:'长石',alias:'长石族',cat:'硅酸盐',formula:'KAlSi₃O₈ / NaAlSi₃O₈ / CaAl₂Si₂O₈',hardness:'6–6.5',density:'2.6',color:'白、肉红、灰等，玻璃光泽',origin:'世界各地',price:'约 10–80 元/公斤',use:'地壳最常见矿物；陶瓷、玻璃原料',img:'feldspar.jpg'},
{name:'云母',alias:'白云母/黑云母',cat:'硅酸盐',formula:'KAl₂(AlSi₃O₁₀)(OH)₂',hardness:'2–3',density:'2.8',color:'无色透明至黑，珍珠光泽',origin:'印度、巴西、中国四川',price:'约 20–200 元/公斤',use:'绝缘材料；可剥成薄片',img:'feldspar.jpg'},
{name:'辉石',alias:'辉石族',cat:'硅酸盐',formula:'XY(Si,Al)₂O₆',hardness:'5–6',density:'3.2–3.4',color:'黑、绿等，玻璃光泽',origin:'世界各地',price:'约 10–100 元/公斤',use:'火成岩主要造岩矿物',img:'pyroxene.jpg'},
{name:'角闪石',alias:'闪石族',cat:'硅酸盐',formula:'Ca₂(Mg,Fe)₅Si₈O₂₂(OH)₂',hardness:'5–6',density:'3.0–3.4',color:'黑、绿等，玻璃光泽',origin:'世界各地',price:'约 10–100 元/公斤',use:'造岩矿物；软玉（和田玉）属其变种',img:'amphibole.jpg'},
{name:'滑石',alias:'滑石块',cat:'硅酸盐',formula:'Mg₃Si₄O₁₀(OH)₂',hardness:'1',density:'2.8',color:'白、灰绿，珍珠光泽，滑腻感',origin:'中国辽宁、美国、印度',price:'约 10–60 元/公斤',use:'最软矿物；化妆品、造纸填料',img:'talc.jpg'},
{name:'蛇纹石',alias:'岫玉（部分）',cat:'硅酸盐',formula:'Mg₆Si₄O₁₀(OH)₈',hardness:'2.5–4',density:'2.5',color:'绿、黄绿，油脂光泽',origin:'中国辽宁岫岩、加拿大、美国',price:'约 30–500 元/公斤',use:'玉石、建筑石材；岫玉主要成分',img:'serpentine-subgroup.jpg'},
{name:'高岭石',alias:'高岭土/瓷土',cat:'硅酸盐',formula:'Al₂Si₂O₅(OH)₄',hardness:'2–2.5',density:'2.6',color:'白色，土状光泽',origin:'中国江西景德镇、美国、英国',price:'约 5–30 元/公斤',use:'陶瓷原料；瓷器得名于高岭村',img:'kaolinite.jpg'},
{name:'沸石',alias:'沸石族',cat:'硅酸盐',formula:'Na₂Al₂Si₃O₁₀·2H₂O（多种）',hardness:'3.5–5',density:'2.2',color:'白、浅色，玻璃光泽',origin:'美国、日本、中国',price:'约 10–80 元/公斤',use:'吸附剂、净水、催化剂',img:'zeolite.webp'},
{name:'方钠石',alias:'苏打石',cat:'硅酸盐',formula:'Na₈Al₆Si₆O₂₄Cl₂',hardness:'5.5–6',density:'2.3',color:'蓝、白，玻璃光泽',origin:'加拿大、俄罗斯、美国',price:'约 50–300 元/公斤',use:'宝石、装饰石；夜光效应',img:'sodalite.jpg'},
{name:'青金石',alias:'青金',cat:'硅酸盐',formula:'Na₈Al₆Si₆O₂₄S₂',hardness:'5–5.5',density:'2.4',color:'深蓝色，玻璃光泽',origin:'阿富汗、俄罗斯、智利',price:'约 100–2000 元/公斤',use:'宝石、颜料（群青）；古代贵重',img:'lazurite.jpg'},
{name:'天河石',alias:' Amazonite 亚马逊石',cat:'硅酸盐',formula:'KAlSi₃O₈',hardness:'6–6.5',density:'2.6',color:'蓝绿色，玻璃光泽',origin:'巴西、美国、俄罗斯',price:'约 50–500 元/公斤',use:'宝石；长石变种',img:'amazonite.webp'},
{name:'太阳石',alias:'日长石',cat:'硅酸盐',formula:'NaAlSi₃O₈（含Fe）',hardness:'6–6.5',density:'2.6',color:'橙红色，砂金效应',origin:'美国、挪威、印度',price:'约 80–600 元/公斤',use:'宝石；长石变种，闪光效应',img:'sunstone.jpg'},
{name:'月光石',alias:'月长石',cat:'硅酸盐',formula:'KAlSi₃O₈ / NaAlSi₃O₈',hardness:'6–6.5',density:'2.6',color:'白至淡蓝，月光效应',origin:'斯里兰卡、印度、马达加斯加',price:'约 100–1500 元/公斤',use:'宝石；六月生辰石；长石变种',img:'moonstone.jpg'},

// ===== 玉石类 =====
{name:'和田玉',alias:'软玉/羊脂玉',cat:'玉石',formula:'Ca₂(Mg,Fe)₅Si₈O₂₂(OH)₂',hardness:'6–6.5',density:'2.95',color:'白、青、黄、墨等，油脂光泽',origin:'中国新疆和田、青海、俄罗斯、韩国',price:'每克数十至数万元（羊脂玉最贵）',use:'中国国玉；文玩收藏顶级；雕刻工艺品',img:'tremolite.jpg'},
{name:'翡翠',alias:'硬玉',cat:'玉石',formula:'NaAlSi₂O₆',hardness:'6.5–7.5',density:'3.33',color:'绿、红、紫、白等，玻璃光泽',origin:'缅甸（宝石级主产地）、美国、日本',price:'每克数百至数十万元',use:'玉石之王；收藏与首饰顶级',img:'mica-group-minerals.jpg'},
{name:'岫玉',alias:'岫岩玉',cat:'玉石',formula:'Mg₆Si₄O₁₀(OH)₈（蛇纹石）',hardness:'2.5–5',density:'2.5',color:'黄绿至深绿，油脂光泽',origin:'中国辽宁岫岩',price:'约 50–2000 元/公斤',use:'中国四大名玉之一；大型玉雕',img:'serpentine-subgroup.jpg'},
{name:'独山玉',alias:'南阳玉',cat:'玉石',formula:'CaAl₂Si₂O₈（斜长石类）',hardness:'6–7',density:'2.9',color:'绿、白、紫、黄等多色，玻璃光泽',origin:'中国河南南阳独山',price:'约 100–3000 元/公斤',use:'中国四大名玉之一；多色玉雕',img:'feldspar.jpg'},
{name:'蓝田玉',alias:'蓝田美玉',cat:'玉石',formula:'CaCO₃（方解石质）',hardness:'3–4',density:'2.7',color:'白、黄绿，油脂光泽',origin:'中国陕西蓝田',price:'约 50–800 元/公斤',use:'中国四大名玉之一；历史名玉',img:'calcite.webp'},
{name:'金丝玉',alias:'新疆金丝玉/戈壁玉/宝石光/黄宝石光/红宝石光/黄宝/红宝/蓝宝/辉煌料',cat:'玉石',formula:'SiO₂（隐晶质石英岩）',hardness:'6.5–7',density:'2.6',color:'黄、红、白，油脂光泽',origin:'中国新疆戈壁滩',price:'约 100–5000 元/公斤',use:'文玩热门；戈壁籽料；色彩金黄',img:'quartz.webp'},
{name:'黄龙玉',alias:'黄蜡石',cat:'玉石',formula:'SiO₂（隐晶质石英）',hardness:'6.5–7',density:'2.6',color:'黄、红，油脂光泽',origin:'中国云南龙陵、福建',price:'约 100–5000 元/公斤',use:'观赏石、玉雕；黄色为主',img:'yellow-chalcedony.webp'},
{name:'南红玛瑙',alias:'南红',cat:'玉石',formula:'SiO₂（隐晶质）',hardness:'6.5–7',density:'2.6',color:'锦红、柿子红，油脂光泽',origin:'中国云南保山、四川凉山',price:'约 200–10000 元/公斤',use:'文玩热门；红色玛瑙；收藏赏玩',img:'quartz.webp'},
{name:'战国红玛瑙',alias:'战国红',cat:'玉石',formula:'SiO₂（隐晶质）',hardness:'6.5–7',density:'2.6',color:'红黄缠丝，玻璃光泽',origin:'中国辽宁朝阳、河北宣化',price:'约 100–3000 元/公斤',use:'文玩玛瑙；色彩艳丽',img:'quartz.webp'},
{name:'东陵玉',alias:'砂金石英',cat:'玉石',formula:'SiO₂（含铬云母）',hardness:'6.5–7',density:'2.6',color:'绿、红，玻璃光泽',origin:'印度、巴西、中国',price:'约 30–300 元/公斤',use:'石英岩玉；砂金效应',img:'quartz.webp'},
{name:'京白玉',alias:'白石英岩',cat:'玉石',formula:'SiO₂（石英岩）',hardness:'6.5–7',density:'2.6',color:'纯白，玻璃光泽',origin:'中国北京郊区',price:'约 30–200 元/公斤',use:'石英岩玉；白色纯净',img:'quartz.webp'},
{name:'密玉',alias:'河南密玉',cat:'玉石',formula:'SiO₂（石英岩）',hardness:'6.5–7',density:'2.6',color:'绿、黄绿，玻璃光泽',origin:'中国河南新密',price:'约 50–500 元/公斤',use:'石英岩玉；河南特产',img:'quartz.webp'},
{name:'佘太翠',alias:'乌拉特玉',cat:'玉石',formula:'SiO₂（石英岩）',hardness:'6.5–7',density:'2.6',color:'翠绿、白，玻璃光泽',origin:'中国内蒙古乌拉特前旗',price:'约 50–800 元/公斤',use:'石英岩玉；近年文玩新宠',img:'quartz.webp'},
{name:'天山翠',alias:'天山玉',cat:'玉石',formula:'SiO₂（石英岩）',hardness:'6.5–7',density:'2.6',color:'白绿相间，玻璃光泽',origin:'中国新疆天山',price:'约 50–500 元/公斤',use:'石英岩玉；纹理似翡翠',img:'quartz.webp'},
{name:'阿富汗玉',alias:'白玉/方解石玉',cat:'玉石',formula:'CaCO₃（方解石）',hardness:'3',density:'2.7',color:'纯白，油脂光泽',origin:'阿富汗、巴基斯坦',price:'约 20–200 元/公斤',use:'大理石质玉；硬度低易划伤',img:'calcite.webp'},
{name:'水沫玉',alias:'水沫子',cat:'玉石',formula:'NaAlSi₃O₈（钠长石）',hardness:'6',density:'2.6',color:'无色透明至白，玻璃光泽',origin:'缅甸（翡翠伴生）',price:'约 50–500 元/公斤',use:'翡翠伴生矿物；常被仿翡翠',img:'quartz.webp'},

// ===== 有机宝石类 =====
{name:'珍珠',alias:'蚌珠',cat:'有机宝石',formula:'CaCO₃ + 有机质',hardness:'2.5–4.5',density:'2.7',color:'白、粉、金等，珍珠光泽',origin:'中国、日本、南洋、大溪地',price:'每颗数十至数十万元',use:'六月生辰石；有机质宝石',img:'pearl.webp'},
{name:'珊瑚',alias:'红珊瑚',cat:'有机宝石',formula:'CaCO₃ + 有机质',hardness:'3–4',density:'2.6',color:'红、粉，蜡状光泽',origin:'地中海、日本、中国台湾海域',price:'每克数百至数万元',use:'有机宝石；红珊瑚珍贵；文玩收藏',img:'aragonite.jpg'},
{name:'琥珀',alias:'虎珀/树脂化石',cat:'有机宝石',formula:'C₁₀H₁₆O（树脂化石）',hardness:'2–2.5',density:'1.1',color:'黄、红、褐，树脂光泽',origin:'波罗的海、缅甸、中国抚顺',price:'约 100–10000 元/公斤',use:'有机宝石；内含虫珀珍贵；中药',img:'amber.jpg'},
{name:'蜜蜡',alias:'琥珀（不透明）',cat:'有机宝石',formula:'C₁₀H₁₆O（树脂化石）',hardness:'2–2.5',density:'1.1',color:'黄、鸡油黄，蜡状光泽',origin:'波罗的海、俄罗斯、乌克兰',price:'约 200–20000 元/公斤',use:'文玩热门；不透明琥珀；收藏',img:'amber.jpg'},
{name:'象牙',alias:'象牙料',cat:'有机宝石',formula:'Ca₃(PO₄)₂ + 有机质',hardness:'2',density:'1.8',color:'乳白，油脂光泽',origin:'非洲、亚洲（贸易受严格管制）',price:'受法律严格管制，不建议交易',use:'历史上用于雕刻；现多数国家禁售',img:'apophyllite.webp'},
{name:'煤玉',alias:'黑玉/煤精',cat:'有机宝石',formula:'C（煤的变种）',hardness:'2.5–4',density:'1.3',color:'黑色，树脂光泽',origin:'英国、中国抚顺、西班牙',price:'约 50–500 元/公斤',use:'雕刻工艺；黑色有机宝石',img:'black-amber-jet.webp'},

// ===== 观赏石/其他 =====
{name:'黑曜石',alias:'火山玻璃',cat:'观赏石',formula:'SiO₂（火山玻璃）',hardness:'5–5.5',density:'2.4',color:'黑色，玻璃光泽',origin:'墨西哥、美国、冰岛',price:'约 20–300 元/公斤',use:'天然玻璃；宝石、工艺品；贝壳状断口',img:'obsidian.jpg'},
{name:'雨花石',alias:'南京雨花石',cat:'观赏石',formula:'SiO₂（石英质）',hardness:'6.5–7',density:'2.6',color:'多色花纹，油脂光泽',origin:'中国南京、扬州',price:'每枚数十至数千元',use:'观赏石；长江流域卵石；纹理精美',img:'jasper.jpg'},
{name:'太湖石',alias:'假山石',cat:'观赏石',formula:'CaCO₃（石灰岩）',hardness:'3',density:'2.7',color:'灰白，土状光泽',origin:'中国江苏太湖地区',price:'约 500–数万元/块',use:'园林假山；瘦皱漏透；观赏石',img:'limonite.jpg'},
{name:'灵璧石',alias:'磬石',cat:'观赏石',formula:'CaCO₃（石灰岩）',hardness:'3–4',density:'2.7',color:'黑、灰黑，油脂光泽',origin:'中国安徽灵璧',price:'约 1000–数十万元/块',use:'四大名石之首；可制磬；声音悦耳',img:'limonite.jpg'},
{name:'英石',alias:'英德石',cat:'观赏石',formula:'CaCO₃（石灰岩）',hardness:'3',density:'2.7',color:'灰黑，土状光泽',origin:'中国广东英德',price:'约 500–数万元/块',use:'四大名石之一；园林观赏',img:'limonite.jpg'},
{name:'昆石',alias:'昆山石',cat:'观赏石',formula:'SiO₂（石英）',hardness:'7',density:'2.65',color:'白、晶莹，玻璃光泽',origin:'中国江苏昆山',price:'约 1000–数万元/块',use:'四大名石之一；晶莹剔透',img:'quartz.webp'},
{name:'寿山石',alias:'田黄（极品）',cat:'观赏石',formula:'Al₂Si₂O₅(OH)₄（叶蜡石）',hardness:'2–3',density:'2.8',color:'黄、白、红，油脂光泽',origin:'中国福建寿山',price:'田黄每克数万元；普通数百元',use:'篆刻印章石；田黄为石中帝王',img:'sericite.jpg'},
{name:'青田石',alias:'青田冻石',cat:'观赏石',formula:'Al₂Si₂O₅(OH)₄（叶蜡石）',hardness:'2–3',density:'2.8',color:'青、黄、白，油脂光泽',origin:'中国浙江青田',price:'约 100–数万元/块',use:'篆刻印章石；四大印章石之一',img:'jasper.jpg'},
{name:'巴林石',alias:'巴林冻石',cat:'观赏石',formula:'Al₂Si₂O₅(OH)₄（叶蜡石）',hardness:'2–3',density:'2.8',color:'多色，油脂光泽',origin:'中国内蒙古巴林右旗',price:'约 100–数万元/块',use:'篆刻印章石；四大印章石之一',img:'sericite.jpg'},
{name:'鸡血石',alias:'昌化鸡血石',cat:'观赏石',formula:'辰砂+地开石',hardness:'2–3',density:'2.7',color:'红色血丝+浅色地，油脂光泽',origin:'中国浙江昌化、内蒙古巴林',price:'约 数千至数十万元/块',use:'印章石极品；红色如鸡血',img:'cinnabar.webp'},
{name:'雨花石（玛瑙质）',alias:'玛瑙卵石',cat:'观赏石',formula:'SiO₂（隐晶质）',hardness:'6.5–7',density:'2.6',color:'多色环带，油脂光泽',origin:'中国南京',price:'每枚数十至数千元',use:'观赏石；透明玛瑙质',img:'turritella-agate.webp'},

// ===== 稀有/特殊矿物 =====
{name:'萤石（夜光）',alias:'夜明珠',cat:'稀有矿物',formula:'CaF₂（含稀土）',hardness:'4',density:'3.2',color:'绿紫，夜光效应',origin:'中国、南非',price:'标本 500–数万元',use:'夜光矿物；稀土激活发光',img:'fluorite.webp'},
{name:'星彩蓝宝石',alias:'星光蓝宝',cat:'稀有矿物',formula:'Al₂O₃（含Ti）',hardness:'9',density:'4.0',color:'蓝色带星光，玻璃光泽',origin:'缅甸、斯里兰卡、印度',price:'每克拉数千至数十万元',use:'宝石；星光效应；收藏级',img:'pink-star-sapphire.webp'},
{name:'猫眼石',alias:'金绿猫眼',cat:'稀有矿物',formula:'BeAl₂O₄',hardness:'8.5',density:'3.7',color:'黄绿，猫眼效应',origin:'斯里兰卡、印度、巴西',price:'每克拉数千至数十万元',use:'珍贵宝石；猫眼效应；九月生辰石',img:'chrysoberyl.jpg'},
{name:'变石',alias:'亚历山大石',cat:'稀有矿物',formula:'BeAl₂O₄（含Cr）',hardness:'8.5',density:'3.7',color:'日光绿/灯光红，变色效应',origin:'俄罗斯乌拉尔、斯里兰卡、巴西',price:'每克拉数万元起',use:'最稀有宝石之一；变色效应',img:'chrysoberyl.jpg'},
{name:'摩根石',alias:'粉绿柱石',cat:'稀有矿物',formula:'Be₃Al₂Si₆O₁₈（含Mn）',hardness:'7.5–8',density:'2.8',color:'粉红，玻璃光泽',origin:'巴西、马达加斯加、美国',price:'每克拉数百至数千元',use:'宝石；绿柱石家族；粉色稀有',img:'beryl.webp'},
{name:'祖母绿',alias:'绿宝石',cat:'稀有矿物',formula:'Be₃Al₂Si₆O₁₈（含Cr,V）',hardness:'7.5–8',density:'2.7',color:'翠绿，玻璃光泽',origin:'哥伦比亚、赞比亚、巴西',price:'每克拉数千至数十万元',use:'四大宝石之一；五月生辰石',img:'emerald.jpg'},
{name:'海蓝宝石',alias:'海蓝宝',cat:'稀有矿物',formula:'Be₃Al₂Si₆O₁₈（含Fe）',hardness:'7.5–8',density:'2.7',color:'海蓝色，玻璃光泽',origin:'巴西、莫桑比克、中国新疆',price:'每克拉数百至数千元',use:'宝石；三月生辰石；绿柱石家族',img:'beryl.webp'},
{name:'坦桑石',alias:'丹泉石',cat:'稀有矿物',formula:'Ca₂Al₃(SiO₄)(Si₂O₇)O(OH)',hardness:'6.5–7',density:'3.35',color:'蓝紫色，玻璃光泽',origin:'坦桑尼亚（唯一产地）',price:'每克拉数百至数千元',use:'宝石；仅坦桑尼亚产出',img:'tanzanite.webp'},
{name:'沙弗莱石',alias:'钙铝榴石',cat:'稀有矿物',formula:'Ca₃Al₂(SiO₄)₃（含Cr,V）',hardness:'7–8',density:'3.6',color:'翠绿，玻璃光泽',origin:'肯尼亚、坦桑尼亚',price:'每克拉数千至上万元',use:'宝石；石榴石家族；绿色鲜艳',img:'pyrope-garnet.webp'},
{name:'紫锂辉石',alias:'孔赛石',cat:'稀有矿物',formula:'LiAlSi₂O₆（含Mn）',hardness:'6.5–7',density:'3.1',color:'粉紫，玻璃光泽',origin:'巴西、马达加斯加、美国',price:'每克拉数百至数千元',use:'宝石；锂辉石变种；易褪色需避光',img:'spodumene.jpg'},
{name:'红纹石',alias:'阿根廷石',cat:'稀有矿物',formula:'MnCO₃',hardness:'3.5–4',density:'3.6',color:'粉红带白纹，玻璃光泽',origin:'阿根廷、秘鲁、南非',price:'约 100–1000 元/公斤',use:'宝石；阿根廷国石；纹理美观',img:'rhodochrosite.jpg'}
];

// 分类顺序
var CATS=['自然元素','硫化物','氧化物','卤化物','碳酸盐','硫酸盐','磷酸盐','硅酸盐','玉石','有机宝石','观赏石','稀有矿物'];
