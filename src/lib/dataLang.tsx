import { useQuery } from '@tanstack/react-query'
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { labelsEnQuery } from '@/api/gallery'
import type { CostumeItem } from '@/types/gallery'
import { itemTags, itemText, valueLabel, type DataLang, type EnTextField, type ItemTextResult, type LabelLibrary } from './dataLabels'

const STORAGE_KEY = 'pose-atlas:data-lang'

interface DataLangState {
  lang: DataLang
  setLang: (lang: DataLang) => void
}

const DataLangContext = createContext<DataLangState | null>(null)

function readLang(): DataLang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'zh' ? 'zh' : 'en'
  } catch {
    return 'en'
  }
}

export function DataLangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<DataLang>(readLang)
  const setLang = (next: DataLang) => {
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage can be blocked (private mode); the choice then lasts for this session only.
    }
    setLangState(next)
  }
  return <DataLangContext value={{ lang, setLang }}>{children}</DataLangContext>
}

// oxlint-disable-next-line react/only-export-components
export function useDataLang() {
  const ctx = useContext(DataLangContext)
  if (!ctx) throw new Error('useDataLang must be used within a DataLangProvider')
  return ctx
}

/** Display helpers bound to the current data language and the English labels file (if it loaded). */
// oxlint-disable-next-line react/only-export-components
export function useDataLabels() {
  const { lang } = useDataLang()
  const { data: labels } = useQuery({ ...labelsEnQuery, enabled: lang === 'en' })
  return useMemo(() => {
    function text<T extends { en?: object }, K extends EnTextField<T>>(item: T, field: K): ItemTextResult<T[K]> {
      return itemText(item, field, lang)
    }
    return {
      lang,
      text,
      tags: (item: Pick<CostumeItem, '标签' | 'en'>) => itemTags(item, lang),
      label: (lib: LabelLibrary, field: string, value: string) => valueLabel(labels, lib, field, value, lang),
    }
  }, [lang, labels])
}
