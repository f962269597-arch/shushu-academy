export type YaoType = '老阳' | '少阴' | '少阳' | '老阴'
export type YaoSymbol = '—◯' | '- -' | '—' | '- -✕'

export interface LiuYaoResult {
  lines: {
    yaotype: YaoType
    symbol: YaoSymbol
    changing: boolean
  }[]
  originalHexagram: number
  changedHexagram: number | null
}

// Simulate tossing 3 coins
function tossCoins(): { heads: number; tails: number; yaotype: YaoType; symbol: YaoSymbol; changing: boolean } {
  const coins = [Math.random() > 0.5, Math.random() > 0.5, Math.random() > 0.5]
  const heads = coins.filter((c) => c).length
  const tails = 3 - heads

  let yaotype: YaoType
  let symbol: YaoSymbol
  let changing = false

  if (tails === 3) {
    yaotype = '老阳'
    symbol = '—◯'
    changing = true
  } else if (tails === 2) {
    yaotype = '少阴'
    symbol = '- -'
    changing = false
  } else if (tails === 1) {
    yaotype = '少阳'
    symbol = '—'
    changing = false
  } else {
    yaotype = '老阴'
    symbol = '- -✕'
    changing = true
  }

  return { heads, tails, yaotype, symbol, changing }
}

// Toss 6 times to form a hexagram (from bottom to top)
export function castLiuYao(): LiuYaoResult {
  const lines = Array.from({ length: 6 }, () => tossCoins())

  // Calculate hexagram number from lines (bottom line = line 1 = lowest bit)
  let originalValue = 0
  let changedValue = 0

  lines.forEach((line, i) => {
    const isYang = line.yaotype === '老阳' || line.yaotype === '少阳'
    const changedYang = line.yaotype === '老阴'
      ? true
      : line.yaotype === '老阳'
        ? false
        : isYang

    if (isYang) originalValue |= (1 << i)
    if (changedYang) changedValue |= (1 << i)
  })

  const hasChanges = lines.some((l) => l.changing)

  return {
    lines,
    originalHexagram: originalValue,
    changedHexagram: hasChanges ? changedValue : null,
  }
}

// Get hexagram name from binary value
export const HEXAGRAM_NAMES: Record<number, string> = {
  0: '坤为地', 1: '地雷复', 2: '地水师', 3: '地泽临',
  4: '地山谦', 5: '地火明夷', 6: '地风升', 7: '地天泰',
  8: '雷地豫', 9: '震为雷', 10: '雷水解', 11: '雷泽归妹',
  12: '雷山小过', 13: '雷火丰', 14: '雷风恒', 15: '雷天大壮',
  16: '水地比', 17: '水雷屯', 18: '坎为水', 19: '水泽节',
  20: '水山蹇', 21: '水火既济', 22: '水风井', 23: '水天需',
  24: '泽地萃', 25: '泽雷随', 26: '泽水困', 27: '兑为泽',
  28: '泽山咸', 29: '泽火革', 30: '泽风大过', 31: '泽天夬',
  32: '山地剥', 33: '山雷颐', 34: '山水蒙', 35: '山泽损',
  36: '艮为山', 37: '山火贲', 38: '山风蛊', 39: '山天大畜',
  40: '火地晋', 41: '火雷噬嗑', 42: '火水未济', 43: '火泽睽',
  44: '火山旅', 45: '离为火', 46: '火风鼎', 47: '火天大有',
  48: '风地观', 49: '风雷益', 50: '风水涣', 51: '风泽中孚',
  52: '风山渐', 53: '风火家人', 54: '巽为风', 55: '风天小畜',
  56: '天地否', 57: '天雷无妄', 58: '天水讼', 59: '天泽履',
  60: '天山遁', 61: '天火同人', 62: '天风姤', 63: '乾为天',
}
