export interface MeiHuaResult {
  upperGua: { name: string; symbol: string; element: string; nature: string }
  lowerGua: { name: string; symbol: string; element: string; nature: string }
  changingYao: number
  mutualGua: { name: string; symbol: string }
  changedGua: { name: string; symbol: string }
  tiYong: { ti: string; yong: string; relation: string }
  interpretation: string
}

const BA_GUA: { name: string; symbol: string; element: string; nature: string }[] = [
  { name: '乾', symbol: '☰', element: '金', nature: '天' },
  { name: '兑', symbol: '☱', element: '金', nature: '泽' },
  { name: '离', symbol: '☲', element: '火', nature: '火' },
  { name: '震', symbol: '☳', element: '木', nature: '雷' },
  { name: '巽', symbol: '☴', element: '木', nature: '风' },
  { name: '坎', symbol: '☵', element: '水', nature: '水' },
  { name: '艮', symbol: '☶', element: '土', nature: '山' },
  { name: '坤', symbol: '☷', element: '土', nature: '地' },
]

const ELEMENT_RELATIONS: Record<string, Record<string, string>> = {
  '木': { '木': '比和', '火': '生我', '土': '我克', '金': '克我', '水': '我生' },
  '火': { '火': '比和', '土': '生我', '金': '我克', '水': '克我', '木': '我生' },
  '土': { '土': '比和', '金': '生我', '水': '我克', '木': '克我', '火': '我生' },
  '金': { '金': '比和', '水': '生我', '木': '我克', '火': '克我', '土': '我生' },
  '水': { '水': '比和', '木': '生我', '火': '我克', '土': '克我', '金': '我生' },
}

/**
 * 梅花易数 — 数字起卦
 * @param num1 第一个数（上卦）
 * @param num2 第二个数（下卦）
 * @param num3 第三个（动爻）
 */
export function calcMeiHua(num1: number, num2: number, num3: number): MeiHuaResult {
  const upperIndex = ((num1 - 1) % 8 + 8) % 8
  const lowerIndex = ((num2 - 1) % 8 + 8) % 8
  const changingYao = ((num3 - 1) % 6) + 1

  const upper = BA_GUA[upperIndex]
  const lower = BA_GUA[lowerIndex]

  // Mutual gua (互卦): lines 2,3,4 as lower; lines 3,4,5 as upper
  const mutualLowerIndex = ((lowerIndex & 0b110) >> 1) | ((upperIndex & 0b001) << 2)
  const mutualUpperIndex = ((lowerIndex & 0b001) << 2) | ((upperIndex & 0b110) >> 1)
  const mutual = {
    name: BA_GUA[mutualUpperIndex].name + BA_GUA[mutualLowerIndex].name,
    symbol: BA_GUA[mutualUpperIndex].symbol + BA_GUA[mutualLowerIndex].symbol,
  }

  // Changed gua: flip the changing yao
  const changedUpperIndex = changingYao <= 3
    ? (upperIndex ^ (1 << (2 - (changingYao - 1)))) & 0b111
    : upperIndex
  const changedLowerIndex = changingYao > 3
    ? (lowerIndex ^ (1 << (2 - (changingYao - 4)))) & 0b111
    : lowerIndex
  const changed = {
    name: BA_GUA[changedUpperIndex].name + BA_GUA[changedLowerIndex].name,
    symbol: BA_GUA[changedUpperIndex].symbol + BA_GUA[changedLowerIndex].symbol,
  }

  // Ti-Yong (体用) analysis
  const tiElement = changingYao <= 3 ? lower.element : upper.element
  const yongElement = changingYao <= 3 ? upper.element : lower.element
  const relation = ELEMENT_RELATIONS[tiElement]?.[yongElement] ?? '未知'

  let interpretation = ''
  switch (relation) {
    case '比和': interpretation = '体用比和，上下同心，谋事可成，主吉。'; break
    case '生我': interpretation = '用生体，外力生助，凡事顺遂，大吉之象。'; break
    case '我生': interpretation = '体生用，泄气耗力，需付出较多，宜耐心。'; break
    case '我克': interpretation = '体克用，可成但费力，事虽能成但需努力争取。'; break
    case '克我': interpretation = '用克体，外力阻碍，谋事艰难，需谨慎行事。'; break
  }

  return {
    upperGua: upper,
    lowerGua: lower,
    changingYao,
    mutualGua: mutual,
    changedGua: changed,
    tiYong: {
      ti: changingYao <= 3 ? lower.name : upper.name,
      yong: changingYao <= 3 ? upper.name : lower.name,
      relation,
    },
    interpretation,
  }
}

/**
 * 时间起卦: 使用当前的年月日时
 */
export function timeBasedMeiHua(): MeiHuaResult {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1
  const day = now.getDate()
  const hour = now.getHours()

  return calcMeiHua(year, month + day, hour)
}
