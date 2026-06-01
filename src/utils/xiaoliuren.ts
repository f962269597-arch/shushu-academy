export interface XiaoLiuRenResult {
  position: number
  name: string
  emoji: string
  luck: '大吉' | '吉' | '凶' | '大凶'
  description: string
  details: string
}

const PALM_POSITIONS: { name: string; emoji: string; luck: XiaoLiuRenResult['luck']; description: string; details: string }[] = [
  {
    name: '大安',
    emoji: '🟢',
    luck: '吉',
    description: '身不动时，五行属木，颜色青色，方位东方。临青龙，主凡事稳定安宁。',
    details: '求谋顺遂，出行无阻，失物可寻，病人安稳。大安事事昌，求谋在东方，失物不远去，宅舍保安康。',
  },
  {
    name: '留连',
    emoji: '🟡',
    luck: '凶',
    description: '卒未归时，五行属水，颜色黑色，方位北方。临玄武，主凡事纠缠拖延。',
    details: '谋事难成，出行有阻，失物难寻，病人缠绵。留连事难成，求谋日不明，官事宜迟缓，去者未回程。',
  },
  {
    name: '速喜',
    emoji: '🔴',
    luck: '大吉',
    description: '人便至时，五行属火，颜色红色，方位南方。临朱雀，主喜事临门，快速到来。',
    details: '求谋可成，出行顺利，失物可寻，病人有救。速喜喜来临，求财向南行，失物申午见，行人路上寻。',
  },
  {
    name: '赤口',
    emoji: '⚪',
    luck: '大凶',
    description: '官事凶时，五行属金，颜色白色，方位西方。临白虎，主口舌是非，官非争执。',
    details: '谋事难成，出行小心，失物难寻，病人危险。赤口主口舌，官非切要防，失物急去寻，行人有惊慌。',
  },
  {
    name: '小吉',
    emoji: '🟢',
    luck: '大吉',
    description: '人来喜时，五行属木，颜色青色，方位东北。临六合，主凡事和合吉祥。',
    details: '求谋有成，出行顺利，失物可寻，病人无碍。小吉最吉昌，路上好商量，阳人来报喜，失物在坤方。',
  },
  {
    name: '空亡',
    emoji: '⚫',
    luck: '大凶',
    description: '音信稀时，五行属土，颜色黄色，方位中央。临勾陈，主谋事落空，徒劳无功。',
    details: '谋事无成，出行不宜，失物难寻，病人危险。空亡事不长，阴人多主张，求财无利益，行人有灾殃。',
  },
]

/**
 * 小六壬推算
 * @param month 农历月 (1-12)
 * @param day 农历日 (1-30)
 * @param hour 时辰 (0=子时, 1=丑时, ..., 11=亥时)，或不传则用当前时辰
 */
export function calcXiaoLiuRen(month: number, day: number, hour?: number): XiaoLiuRenResult {
  const shichen = hour ?? Math.floor((new Date().getHours() + 1) / 2) % 12

  // Step 1: 从大安(0)起正月，顺数至当月
  let pos = (month - 1) % 6

  // Step 2: 从当月位起初一，顺数至当日
  pos = (pos + (day - 1)) % 6

  // Step 3: 从当日位起子时，顺数至当时
  pos = (pos + shichen) % 6

  const result = PALM_POSITIONS[pos]
  return { position: pos, ...result }
}

/**
 * Get the current shichen (时辰) name
 */
export function getCurrentShichen(): string {
  const SHICHEN_NAMES = ['子时', '丑时', '寅时', '卯时', '辰时', '巳时', '午时', '未时', '申时', '酉时', '戌时', '亥时']
  const index = Math.floor((new Date().getHours() + 1) / 2) % 12
  return SHICHEN_NAMES[index]
}
