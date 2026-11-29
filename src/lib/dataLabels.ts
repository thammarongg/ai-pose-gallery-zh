import type { CostumeItem } from '@/types/gallery'

/** Language of gallery data labels (names, categories, tags). UI chrome is always English. */
export type DataLang = 'en' | 'zh'
export type LabelLibrary = 'pose' | 'costume' | 'portrait'
/** Shape of data/labels-en.json: library -> field -> Chinese value -> English label */
export type LabelsEn = Partial<Record<LabelLibrary, Record<string, Record<string, string>>>>

/** Stored category value of user-uploaded references; an identifier, so it is mapped here, not in the data */
export const UPLOAD_VALUE = '上传'
const UPLOAD_LABEL_EN = 'Uploaded'

type EnObject<T> = T extends { en?: infer E } ? NonNullable<E> : never
/** Fields of a gallery item whose `en` object carries an English string */
export type EnTextField<T> = { [K in keyof EnObject<T>]-?: NonNullable<EnObject<T>[K]> extends string ? K : never }[keyof EnObject<T>] & keyof T
/** Optional fields (for example 来源) stay optional so `itemText(...) || fallback` keeps working */
export type ItemTextResult<V> = undefined extends V ? string | undefined : string

/** A record field in the requested language: `en[field]` in English mode when present, else the Chinese value. */
export function itemText<T extends { en?: object }, K extends EnTextField<T>>(item: T, field: K, lang: DataLang): ItemTextResult<T[K]> {
  const value = item[field] as unknown as string | undefined
  if (lang === 'en') {
    const en = (item.en as Record<string, unknown> | undefined)?.[field as string]
    if (typeof en === 'string' && en) return en
    if (value === UPLOAD_VALUE) return UPLOAD_LABEL_EN
  }
  return value as ItemTextResult<T[K]>
}

/** English record text regardless of the UI language, for model prompts and the stitched reference sheet. */
export function englishText<T extends { en?: object }, K extends EnTextField<T>>(item: T, field: K): ItemTextResult<T[K]> {
  return itemText(item, field, 'en')
}

/** Costume tags in the requested language, aligned index-by-index with the Chinese `标签` (keep Chinese for keys and filters). */
export function itemTags(item: Pick<CostumeItem, '标签' | 'en'>, lang: DataLang): string[] {
  const zh = item.标签 || []
  const en = item.en?.标签
  return lang === 'en' && Array.isArray(en) && en.length === zh.length ? en : zh
}

/** Label for a bare data value (filter pill, dropdown option, badge). Falls back to the Chinese value. */
export function valueLabel(labels: LabelsEn | undefined, lib: LabelLibrary, field: string, value: string, lang: DataLang): string {
  if (lang !== 'en') return value
  if (value === UPLOAD_VALUE) return UPLOAD_LABEL_EN
  return labels?.[lib]?.[field]?.[value] || value
}

/** Case-insensitive search over the Chinese and English search strings, whatever the display language. */
export function matchesSearch(item: { 检索: string; en?: { 检索?: string } }, q: string, extra = ''): boolean {
  if (!q) return true
  return `${item.检索} ${item.en?.检索 ?? ''} ${extra}`.toLowerCase().includes(q)
}
