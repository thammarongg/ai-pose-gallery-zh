import { ZoomViewport } from '@/components/common/ZoomViewport'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  DownloadIcon,
  ExternalLinkIcon,
  PlusIcon,
  RotateCcwIcon,
  SearchIcon,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { toast } from '@/lib/notifications'
import { ANGLES, isNsfwPose, isNsfwPoseSystem, posesQuery } from '@/api/gallery'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { poseImagePath, poseThumbPath } from '@/lib/recipeImages'
import { matchesSearch } from '@/lib/dataLabels'
import { useDataLabels } from '@/lib/dataLang'
import { cn } from '@/lib/utils'
import { useStudio } from '@/store/studioStore'
import type { PoseGroup, PoseItem } from '@/types/gallery'

export const Route = createFileRoute('/poses')({
  staticData: { title: 'Pose Library' },
  loader: ({ context }) => context.queryClient.ensureQueryData(posesQuery),
  pendingComponent: () => <Skeleton className="h-[540px] rounded-[22px]" />,
  component: PosesPage,
})

function PosesPage() {
  const { data } = useSuspenseQuery(posesQuery)
  const { recipe, togglePose, safeMode, requestUnlockNsfw, poseDepthMode, setPoseDepthMode } = useStudio()
  const { lang, text, label } = useDataLabels()

  const [line, setLine] = useState('')
  const [category, setCategory] = useState('all')
  const [angle, setAngle] = useState('')
  const [viewMode, setViewMode] = useState<'group' | 'single'>('group')
  const [query, setQuery] = useState('')
  const [shown, setShown] = useState(60)
  const [hoverAngles, setHoverAngles] = useState<Record<string, string>>({})
  const [viewer, setViewer] = useState<{ groupIndex: number; item: PoseItem } | null>(null)

  const activeLine = safeMode && line && isNsfwPoseSystem(line) ? '' : line

  const baseItems = useMemo(
    () => (safeMode ? data.items.filter((x) => !isNsfwPose(x)) : data.items),
    [data.items, safeMode]
  )
  const baseGroups = useMemo(
    () => (safeMode ? data.groups.filter((g) => !isNsfwPose(g)) : data.groups),
    [data.groups, safeMode]
  )
  const visibleLines = useMemo(
    () => (safeMode ? data.lines.filter((l) => !isNsfwPoseSystem(l)) : data.lines),
    [data.lines, safeMode]
  )
  const hiddenNsfwCount = data.items.length - baseItems.length

  const categories = useMemo(() => {
    const filtered = baseItems.filter((x) => !activeLine || x.体系 === activeLine)
    const values = [...new Set(filtered.map((x) => x.分类).filter(Boolean))]
    return lang === 'en'
      ? values.sort((a, b) => label('pose', '分类', a).localeCompare(label('pose', '分类', b), 'en'))
      : values.sort((a, b) => a.localeCompare(b, 'zh-CN'))
  }, [baseItems, activeLine, lang, label])

  const q = query.trim().toLowerCase()

  const filteredGroups = useMemo(() => {
    return baseGroups.filter((g) => {
      if (activeLine && g.system !== activeLine) return false
      if (category !== 'all' && g.category !== category) return false
      return g.items.some((it) => {
        if (angle && it.角度 !== angle) return false
        if (!matchesSearch(it, q, `${it.姿势名称} ${it.id} ${it.分类} ${it.姿势编号} ${it.体系}`)) return false
        return true
      })
    })
  }, [baseGroups, activeLine, category, angle, q])

  const filteredSingles = useMemo(() => {
    return baseItems.filter((it) => {
      if (activeLine && it.体系 !== activeLine) return false
      if (category !== 'all' && it.分类 !== category) return false
      if (angle && it.角度 !== angle) return false
      if (!matchesSearch(it, q, `${it.姿势名称} ${it.id} ${it.分类} ${it.姿势编号} ${it.体系}`)) return false
      return true
    })
  }, [baseItems, activeLine, category, angle, q])

  const resetFilters = () => {
    setLine('')
    setCategory('all')
    setAngle('')
    setQuery('')
    setShown(60)
  }

  // Keyboard navigation in dialog
  useEffect(() => {
    if (!viewer) return
    const onKey = (e: KeyboardEvent) => {
      const grp = filteredGroups[viewer.groupIndex]
      if (!grp) return
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const dir = e.key === 'ArrowRight' ? 1 : -1
        const idx = grp.order.findIndex((x) => x.id === viewer.item.id)
        const nextItem = grp.order[(idx + dir + grp.order.length) % grp.order.length]
        if (nextItem) setViewer({ groupIndex: viewer.groupIndex, item: nextItem })
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        const dir = e.key === 'ArrowDown' ? 1 : -1
        const nextIdx = viewer.groupIndex + dir
        if (nextIdx >= 0 && nextIdx < filteredGroups.length) {
          const nextGrp = filteredGroups[nextIdx]
          const nextItem = nextGrp.angles[viewer.item.角度] || nextGrp.order[0]
          setViewer({ groupIndex: nextIdx, item: nextItem })
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [viewer, filteredGroups])

  const getActiveGroupItem = (group: PoseGroup): PoseItem => {
    const overrideAngle = hoverAngles[group.key]
    if (overrideAngle && group.angles[overrideAngle]) return group.angles[overrideAngle]
    if (angle && group.angles[angle]) return group.angles[angle]
    return group.order[0]
  }

  const totalCount = viewMode === 'group' ? filteredGroups.length : filteredSingles.length

  return (
    <>
      <PageHeader
        title="Pose Library"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {/* Mannequin / depth map toggle */}
            <div className="inline-flex items-center rounded-lg border border-border/70 bg-muted p-0.5">
              <button
                type="button"
                onClick={() => setPoseDepthMode(false)}
                className={cn(
                  'rounded-md px-2.5 py-1 text-xs font-medium transition',
                  !poseDepthMode
                    ? 'bg-background text-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Mannequin
              </button>
              <button
                type="button"
                onClick={() => setPoseDepthMode(true)}
                className={cn(
                  'rounded-md px-2.5 py-1 text-xs font-medium transition',
                  poseDepthMode
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Depth Map
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <Button
                variant={viewMode === 'group' ? 'default' : 'outline'}
                size="sm"
                onClick={() => {
                  setViewMode('group')
                  setShown(60)
                }}
              >
                Grouped
              </Button>
              <Button
                variant={viewMode === 'single' ? 'default' : 'outline'}
                size="sm"
                onClick={() => {
                  setViewMode('single')
                  setShown(96)
                }}
              >
                Single
              </Button>
            </div>
          </div>
        }
      />

      {/* Pose line filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
        <button
          type="button"
          onClick={() => {
            setLine('')
            setCategory('all')
            setShown(60)
          }}
          className={cn(
            'shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
            activeLine === '' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'
          )}
        >
          All ({baseItems.length})
        </button>
        {visibleLines.map((l) => {
          const cnt = data.items.filter((x) => x.体系 === l).length
          const isNsfw = isNsfwPoseSystem(l)
          return (
            <button
              key={l}
              type="button"
              onClick={() => {
                setLine(l)
                setCategory('all')
                setShown(60)
              }}
              className={cn(
                'shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                activeLine === l ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'
              )}
            >
              {label('pose', '体系', l)} ({cnt}){isNsfw ? ' · 18+' : ''}
            </button>
          )
        })}
        {safeMode && hiddenNsfwCount > 0 && (
          <button
            type="button"
            onClick={() =>
              requestUnlockNsfw(() => {
                setLine('全身单人・性感系')
                setCategory('all')
                setShown(60)
              })
            }
            className="shrink-0 rounded-full border border-dashed border-rose-500/40 bg-rose-500/5 px-3.5 py-1.5 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-500/10 dark:text-rose-400"
          >
            🔒 Unlock 18+ sexy/couple poses ({hiddenNsfwCount})
          </button>
        )}
      </div>

      {/* Search and filter panel */}
      <div className="grid gap-3 rounded-[22px] bg-muted p-4 @xl/main:grid-cols-2 @4xl/main:grid-cols-[minmax(0,1fr)_200px_minmax(0,auto)_auto]">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setShown(60)
            }}
            placeholder="Search by pose name, number, category, or ID (e.g. P001, sitting, kneeling, lying)…"
            className="bg-background pl-9"
          />
        </div>

        <Select
          value={category}
          onValueChange={(v) => {
            setCategory(v)
            setShown(60)
          }}
        >
          <SelectTrigger className="w-full bg-background">
            <SelectValue placeholder="Pose category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All pose categories</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c}>
                {label('pose', '分类', c)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-background p-1">
          {['', ...ANGLES].map((a) => (
            <button
              key={a || 'all'}
              type="button"
              onClick={() => {
                setAngle(a)
                setShown(60)
              }}
              className={cn(
                'shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition',
                angle === a ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {a ? label('pose', '角度', a) : 'All angles'}
            </button>
          ))}
        </div>

        <Button variant="ghost" size="sm" onClick={resetFilters} className="h-9">
          <RotateCcwIcon className="size-3.5" />
          Reset
        </Button>
      </div>

      {/* Results list */}
      {totalCount === 0 ? (
        <EmptyState title="No matching poses" description="Try a different search or reset the filters" />
      ) : viewMode === 'group' ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredGroups.slice(0, shown).map((group, gIdx) => {
            const item = getActiveGroupItem(group)
            const picked = recipe.pose?.id === item.id
            return (
              <div
                key={group.key}
                className="group flex flex-col overflow-hidden rounded-[20px] bg-muted p-2 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  onClick={() => setViewer({ groupIndex: gIdx, item })}
                  className="relative aspect-3/4 cursor-zoom-in overflow-hidden rounded-2xl bg-background"
                >
                  <img
                    src={`/${poseThumbPath(item, poseDepthMode)}`}
                    alt={`${text(item, '姿势名称')} · ${text(item, '角度')}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-2 top-2 flex items-center justify-between gap-1">
                    <span className="rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {group.number}
                    </span>
                    <span className="rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-900 shadow-xs">
                      {text(item, '角度')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      togglePose(item)
                    }}
                    className={cn(
                      'absolute bottom-2 left-2 flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white shadow transition',
                      picked ? 'bg-emerald-600' : 'bg-black/75 hover:bg-primary'
                    )}
                  >
                    {picked ? <CheckIcon className="size-3" /> : <PlusIcon className="size-3" />}
                    {picked ? 'Added' : 'Add to recipe'}
                  </button>
                </div>

                <div className="px-1.5 pt-2.5 pb-1.5">
                  <div className="line-clamp-2 min-h-[36px] text-xs leading-snug font-semibold">{text(item, '姿势名称')}</div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="truncate">{text(item, '体系')}</span>
                    <span className="shrink-0 font-medium text-foreground/80">{text(item, '分类')}</span>
                  </div>
                </div>

                {/* Thumbnail strip for the 5 angles */}
                <div className="mt-auto grid grid-cols-5 gap-1 pt-1">
                  {ANGLES.map((ang) => {
                    const angItem = group.angles[ang]
                    if (!angItem) return <div key={ang} />
                    const isCurrent = angItem.id === item.id
                    return (
                      <button
                        key={ang}
                        type="button"
                        onMouseEnter={() => setHoverAngles((prev) => ({ ...prev, [group.key]: ang }))}
                        onClick={() => setHoverAngles((prev) => ({ ...prev, [group.key]: ang }))}
                        className={cn(
                          'overflow-hidden rounded-lg border p-0.5 transition',
                          isCurrent ? 'border-primary bg-background' : 'border-transparent opacity-75 hover:opacity-100'
                        )}
                      >
                        <img
                          src={`/${poseThumbPath(angItem, poseDepthMode)}`}
                          alt={text(angItem, '角度')}
                          loading="lazy"
                          className="aspect-square w-full rounded-md object-cover"
                        />
                        <span className="mt-0.5 block text-center text-[9px] text-muted-foreground">{text(angItem, '角度')}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {filteredSingles.slice(0, shown).map((item) => {
            const picked = recipe.pose?.id === item.id
            const gIdx = filteredGroups.findIndex((g) => g.items.some((x) => x.id === item.id))
            return (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-[20px] bg-muted p-2 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  onClick={() => setViewer({ groupIndex: Math.max(0, gIdx), item })}
                  className="relative aspect-3/4 cursor-zoom-in overflow-hidden rounded-2xl bg-background"
                >
                  <img
                    src={`/${poseThumbPath(item, poseDepthMode)}`}
                    alt={text(item, '姿势名称')}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-2 top-2 flex items-center justify-between gap-1">
                    <span className="rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {item.姿势编号}
                    </span>
                    <span className="rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-900">
                      {text(item, '角度')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      togglePose(item)
                    }}
                    className={cn(
                      'absolute bottom-2 left-2 flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white shadow transition',
                      picked ? 'bg-emerald-600' : 'bg-black/75 hover:bg-primary'
                    )}
                  >
                    {picked ? <CheckIcon className="size-3" /> : <PlusIcon className="size-3" />}
                    {picked ? 'Added' : 'Add to recipe'}
                  </button>
                </div>
                <div className="px-1.5 pt-2 pb-1">
                  <div className="line-clamp-2 text-xs font-semibold">{text(item, '姿势名称')}</div>
                  <div className="mt-1 truncate font-mono text-[10px] text-muted-foreground">{item.id}</div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {shown < totalCount && (
        <div className="flex justify-center pt-2">
          <Button variant="outline" onClick={() => setShown((s) => s + 60)}>
            Load more ({totalCount - shown} {viewMode === 'group' ? 'groups' : 'images'} left)
          </Button>
        </div>
      )}

      {/* Full-size preview dialog */}
      <Dialog open={Boolean(viewer)} onOpenChange={(o) => !o && setViewer(null)}>
        <DialogContent className="max-h-[90dvh] w-[95vw] max-w-4xl overflow-y-auto p-0 sm:max-w-4xl">
          {viewer && (() => {
            const grp = filteredGroups[viewer.groupIndex]
            const it = viewer.item
            const picked = recipe.pose?.id === it.id && Boolean(recipe.pose?.useDepth) === poseDepthMode
            const activeImgPath = poseImagePath(it, poseDepthMode)
            return (
              <div className="grid md:grid-cols-[1fr_300px]">
                <div className="relative flex max-h-[78dvh] min-h-[min(360px,65dvh)] items-center justify-center bg-muted/60 p-4">
                  <ZoomViewport imageUrl={`/${activeImgPath}`} alt={text(it, '姿势名称')} className="min-h-0 h-[58dvh]" />
                  {grp && grp.order.length > 1 && (
                    <>
                      <Button
                        variant="secondary"
                        size="icon"
                        aria-label="Previous image" className="absolute top-1/2 left-3 min-h-11 min-w-11 -translate-y-1/2 rounded-full shadow"
                        onClick={() => {
                          const idx = grp.order.findIndex((x) => x.id === it.id)
                          const next = grp.order[(idx - 1 + grp.order.length) % grp.order.length]
                          setViewer({ groupIndex: viewer.groupIndex, item: next })
                        }}
                      >
                        <ChevronLeftIcon className="size-4" />
                      </Button>
                      <Button
                        variant="secondary"
                        size="icon"
                        aria-label="Next image" className="absolute top-1/2 right-3 min-h-11 min-w-11 -translate-y-1/2 rounded-full shadow"
                        onClick={() => {
                          const idx = grp.order.findIndex((x) => x.id === it.id)
                          const next = grp.order[(idx + 1) % grp.order.length]
                          setViewer({ groupIndex: viewer.groupIndex, item: next })
                        }}
                      >
                        <ChevronRightIcon className="size-4" />
                      </Button>
                    </>
                  )}
                </div>

                <div className="flex flex-col justify-between gap-4 border-t p-5 md:border-t-0 md:border-l">
                  <div className="space-y-4">
                    <DialogHeader>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge>{it.姿势编号}</Badge>
                        <Badge variant="outline">{text(it, '角度')}</Badge>
                        <div className="ml-auto inline-flex items-center rounded-md border bg-muted p-0.5">
                          <button
                            type="button"
                            onClick={() => setPoseDepthMode(false)}
                            className={cn(
                              'rounded px-2 py-0.5 text-[11px] font-medium transition',
                              !poseDepthMode ? 'bg-background text-foreground shadow-2xs' : 'text-muted-foreground'
                            )}
                          >
                            Mannequin
                          </button>
                          <button
                            type="button"
                            onClick={() => setPoseDepthMode(true)}
                            className={cn(
                              'rounded px-2 py-0.5 text-[11px] font-medium transition',
                              poseDepthMode ? 'bg-primary text-primary-foreground shadow-2xs' : 'text-muted-foreground'
                            )}
                          >
                            Depth map
                          </button>
                        </div>
                      </div>
                      <DialogTitle className="mt-2 text-lg leading-snug">{text(it, '姿势名称')}</DialogTitle>
                    </DialogHeader>

                    <div className="flex items-center justify-between rounded-lg bg-muted px-2.5 py-1.5 font-mono text-xs">
                      <span className="truncate">{it.id}</span>
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard.writeText(it.id)
                          toast.success('Pose ID copied')
                        }}
                        className="ml-2 shrink-0 text-primary hover:underline"
                      >
                        <CopyIcon className="size-3.5" />
                      </button>
                    </div>

                    {grp && (
                      <div>
                        <div className="mb-1.5 text-xs font-medium text-muted-foreground">Switch angle (← / →)</div>
                        <div className="grid grid-cols-5 gap-1.5">
                          {ANGLES.map((ang) => {
                            const angItem = grp.angles[ang]
                            if (!angItem) return null
                            return (
                              <button
                                key={ang}
                                type="button"
                                onClick={() => setViewer({ groupIndex: viewer.groupIndex, item: angItem })}
                                className={cn(
                                  'overflow-hidden rounded-lg border p-0.5',
                                  angItem.id === it.id ? 'border-primary bg-muted' : 'border-transparent opacity-70'
                                )}
                              >
                                <img src={`/${poseThumbPath(angItem, poseDepthMode)}`} alt={text(angItem, '角度')} className="aspect-square w-full rounded object-cover" />
                                <span className="mt-0.5 block text-center text-[10px]">{text(angItem, '角度')}</span>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    <dl className="grid grid-cols-[68px_1fr] gap-y-1.5 text-xs">
                      <dt className="text-muted-foreground">Pose line</dt>
                      <dd className="font-medium">{text(it, '体系')}</dd>
                      <dt className="text-muted-foreground">Category</dt>
                      <dd className="font-medium">{text(it, '分类')}</dd>
                      <dt className="text-muted-foreground">Current mode</dt>
                      <dd className="font-medium">{poseDepthMode ? 'Depth map' : '3D mannequin'}</dd>
                      <dt className="text-muted-foreground">Original size</dt>
                      <dd className="font-medium">900 × 1200 {poseDepthMode ? 'WebP' : 'PNG'}</dd>
                    </dl>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Button onClick={() => togglePose(it)} variant={picked ? 'secondary' : 'default'}>
                      {picked ? <CheckIcon className="size-4" /> : <PlusIcon className="size-4" />}
                      {picked ? 'In your character recipe (click to remove)' : `Add to character recipe (${poseDepthMode ? 'depth map' : 'mannequin'})`}
                    </Button>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <a href={`/${activeImgPath}`} download={`${it.id}${poseDepthMode ? '_depth.webp' : '.png'}`}>
                          <DownloadIcon className="size-3.5" />
                          Download{poseDepthMode ? ' depth map' : ' PNG'}
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <a href={`/${activeImgPath}`} target="_blank" rel="noopener noreferrer">
                          <ExternalLinkIcon className="size-3.5" />
                          Open original
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })()}
        </DialogContent>
      </Dialog>
    </>
  )
}
