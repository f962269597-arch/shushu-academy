export interface BaziResult {
  year: { tianGan: string; diZhi: string }
  month: { tianGan: string; diZhi: string }
  day: { tianGan: string; diZhi: string }
  hour: { tianGan: string; diZhi: string }
  riZhu: string
  shiShen: string[]
}

const TIAN_GAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']
const DI_ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']

/**
 * Simple Bazi (八字) calculator.
 * Uses simplified formulas — sufficient for learning purposes.
 * @param year 公历年
 * @param month 公历月 (1-12)
 * @param day 公历日
 * @param hour 小时 (0-23)
 */
export function calcBazi(year: number, month: number, day: number, hour: number): BaziResult {
  // Year pillar
  const yearTG = TIAN_GAN[(year - 4) % 10]
  const yearDZ = DI_ZHI[(year - 4) % 12]

  // Month pillar (节气简化：以公历月近似)
  const monthDZIndex = (month + 1) % 12
  const monthDZ = DI_ZHI[monthDZIndex]
  const yearTGRaw = TIAN_GAN.indexOf(yearTG)
  const monthTGIndex = (yearTGRaw * 2 + month) % 10
  const monthTG = TIAN_GAN[monthTGIndex]

  // Day pillar (simplified: using a fixed reference point)
  const baseDate = new Date(2000, 0, 1)
  const targetDate = new Date(year, month - 1, day)
  const daysDiff = Math.floor((targetDate.getTime() - baseDate.getTime()) / 86400000)
  const dayTG = TIAN_GAN[((daysDiff % 10) + 10) % 10]
  const dayDZ = DI_ZHI[((daysDiff % 12) + 12) % 12]

  // Hour pillar
  const hourDZIndex = Math.floor((hour + 1) / 2) % 12
  const hourDZ = DI_ZHI[hourDZIndex]
  const dayTGRaw = TIAN_GAN.indexOf(dayTG)
  const hourTGIndex = (dayTGRaw * 2 + hourDZIndex) % 10
  const hourTG = TIAN_GAN[hourTGIndex]

  return {
    year: { tianGan: yearTG, diZhi: yearDZ },
    month: { tianGan: monthTG, diZhi: monthDZ },
    day: { tianGan: dayTG, diZhi: dayDZ },
    hour: { tianGan: hourTG, diZhi: hourDZ },
    riZhu: dayTG,
    shiShen: [], // Will be populated by the UI layer if needed
  }
}

/**
 * Get day stem (日主) from a date
 */
export function getRiZhu(year: number, month: number, day: number): string {
  const result = calcBazi(year, month, day, 12)
  return result.riZhu
}
