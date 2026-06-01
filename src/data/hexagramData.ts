export interface Hexagram {
  id: number
  name: string
  symbol: string
  upper: string
  lower: string
  description: string
  judgment: string
  image: string
  lines: string[]
}

// 64 hexagrams with key data
export const HEXAGRAMS: Hexagram[] = [
  { id: 1, name: '乾为天', symbol: '䷀', upper: '☰', lower: '☰', description: '六龙御天，纯阳至健', judgment: '元亨利贞', image: '天行健，君子以自强不息', lines: ['潜龙勿用', '见龙在田，利见大人', '君子终日乾乾，夕惕若厉，无咎', '或跃在渊，无咎', '飞龙在天，利见大人', '亢龙有悔'] },
  { id: 2, name: '坤为地', symbol: '䷁', upper: '☷', lower: '☷', description: '厚德载物，纯阴至顺', judgment: '元亨，利牝马之贞', image: '地势坤，君子以厚德载物', lines: ['履霜，坚冰至', '直方大，不习无不利', '含章可贞，或从王事，无成有终', '括囊，无咎无誉', '黄裳，元吉', '龙战于野，其血玄黄'] },
  { id: 3, name: '水雷屯', symbol: '䷂', upper: '☵', lower: '☳', description: '万物始生，创业维艰', judgment: '元亨利贞，勿用有攸往，利建侯', image: '云雷屯，君子以经纶', lines: ['磐桓，利居贞，利建侯', '屯如邅如，乘马班如', '即鹿无虞，惟入于林中', '乘马班如，求婚媾，往吉无不利', '屯其膏，小贞吉，大贞凶', '乘马班如，泣血涟如'] },
  { id: 4, name: '山水蒙', symbol: '䷃', upper: '☶', lower: '☵', description: '童蒙求我，启蒙发智', judgment: '亨。匪我求童蒙，童蒙求我', image: '山下出泉，蒙。君子以果行育德', lines: ['发蒙，利用刑人，用说桎梏', '包蒙吉，纳妇吉', '勿用取女，见金夫，不有躬', '困蒙，吝', '童蒙，吉', '击蒙，不利为寇，利御寇'] },
  { id: 5, name: '水天需', symbol: '䷄', upper: '☵', lower: '☰', description: '等待时机，饮食宴乐', judgment: '有孚，光亨，贞吉。利涉大川', image: '云上于天，需。君子以饮食宴乐', lines: ['需于郊，利用恒，无咎', '需于沙，小有言，终吉', '需于泥，致寇至', '需于血，出自穴', '需于酒食，贞吉', '入于穴，有不速之客三人来'] },
  { id: 6, name: '天水讼', symbol: '䷅', upper: '☰', lower: '☵', description: '争讼不和，宜求调解', judgment: '有孚窒惕，中吉，终凶。利见大人', image: '天与水违行，讼。君子以作事谋始', lines: ['不永所事，小有言，终吉', '不克讼，归而逋', '食旧德，贞厉终吉', '不克讼，复即命渝，安贞吉', '讼，元吉', '或锡之鞶带，终朝三褫之'] },
  { id: 7, name: '地水师', symbol: '䷆', upper: '☷', lower: '☵', description: '师出有名，统兵之道', judgment: '贞，丈人吉，无咎', image: '地中有水，师。君子以容民畜众', lines: ['师出以律，否臧凶', '在师中，吉无咎', '师或舆尸，凶', '师左次，无咎', '田有禽，利执言，无咎', '大君有命，开国承家'] },
  { id: 8, name: '水地比', symbol: '䷇', upper: '☵', lower: '☷', description: '亲附团结，择善而从', judgment: '吉。原筮，元永贞，无咎', image: '地上有水，比。先王以建万国，亲诸侯', lines: ['有孚比之，无咎', '比之自内，贞吉', '比之匪人', '外比之，贞吉', '显比，王用三驱', '比之无首，凶'] },
  { id: 9, name: '风天小畜', symbol: '䷈', upper: '☴', lower: '☰', description: '小有积蓄，蓄势待发', judgment: '亨。密云不雨，自我西郊', image: '风行天上，小畜。君子以懿文德', lines: ['复自道，何其咎，吉', '牵复，吉', '舆说辐，夫妻反目', '有孚，血去惕出，无咎', '有孚挛如，富以其邻', '既雨既处，尚德载'] },
  { id: 10, name: '天泽履', symbol: '䷉', upper: '☰', lower: '☱', description: '如履薄冰，谨慎行事', judgment: '履虎尾，不咥人，亨', image: '上天下泽，履。君子以辨上下，定民志', lines: ['素履，往无咎', '履道坦坦，幽人贞吉', '眇能视，跛能履', '履虎尾，愬愬终吉', '夬履，贞厉', '视履考祥，其旋元吉'] },
  { id: 11, name: '地天泰', symbol: '䷊', upper: '☷', lower: '☰', description: '天地交泰，通顺安和', judgment: '小往大来，吉亨', image: '天地交，泰。后以财成天地之道', lines: ['拔茅茹，以其汇，征吉', '包荒，用冯河，不遐遗', '无平不陂，无往不复', '翩翩，不富以其邻', '帝乙归妹，以祉元吉', '城复于隍，勿用师'] },
  { id: 12, name: '天地否', symbol: '䷋', upper: '☰', lower: '☷', description: '天地不交，闭塞不通', judgment: '否之匪人，不利君子贞', image: '天地不交，否。君子以俭德辟难', lines: ['拔茅茹，以其汇，贞吉亨', '包承，小人吉，大人否亨', '包羞', '有命无咎，畴离祉', '休否，大人吉', '倾否，先否后喜'] },
  // ... (remaining hexagrams will be loaded on demand or listed compactly)
]

// Helper to get hexagram by id
export function getHexagram(id: number): Hexagram | undefined {
  return HEXAGRAMS.find((h) => h.id === id)
}
