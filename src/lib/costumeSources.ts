import type { CostumeItem } from '@/types/gallery'

const SHISEI_REPOSITORY = 'https://github.com/wquguru/shisei'
const SHISEI_REVISION = '8f61ceab10e45f8d3afd254900903733a0ba76ee'
export const SHISEI_SOURCE_URLS = {
  repository: SHISEI_REPOSITORY,
  catalog: `${SHISEI_REPOSITORY}/blob/${SHISEI_REVISION}/data/costumes.json`,
  license: `${SHISEI_REPOSITORY}/blob/${SHISEI_REVISION}/LICENSE-images`,
}

export const COSTUME_SOURCES = [
  { id: 'gia', label: 'ギア · Realistic', url: 'https://ai-costume-gallery.pages.dev/', notice: 'AI costume references by ギア (@giaaibusi).' },
  { id: 'gia-anime', label: 'ギア · Anime', url: 'https://ai-costume-anime-gallery.pages.dev/', notice: 'Metadata only; images are served by ギア\'s original site. Follow the original site\'s terms when using them.' },
  { id: 'charadb', label: 'たき AI · CharaDB', url: 'https://github.com/taki-ttt/charadb/blob/main/LICENSE', notice: 'For reference only; follow the original author\'s restrictions. Read the source terms.' },
  { id: 'shisei', label: 'Shisei · Chinese dynasties', url: 'https://github.com/wquguru/shisei', notice: 'AI-generated costume references by wquguru, CC0; credit the source. Not a professional historical costume reconstruction.' },
] as const

export function costumeSourceId(item: CostumeItem): string {
  return item.source || 'gia'
}

export function selectCostumeView(item: CostumeItem, id = item.selectedView || 'front'): CostumeItem {
  const view = item.views?.find((view) => view.id === id) || item.views?.find((view) => view.id === 'front') || item.views?.[0]
  return view ? { ...item, selectedView: view.id, 缩略图: view.缩略图, 预览图: view.预览图, 原图: view.原图 } : item
}
