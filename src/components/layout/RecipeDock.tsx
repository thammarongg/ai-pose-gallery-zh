import { useQueryClient } from '@tanstack/react-query'
import { Link, useLocation } from '@tanstack/react-router'
import { CopyIcon, DicesIcon, LoaderCircleIcon, PersonStandingIcon, ShirtIcon, SparklesIcon, Trash2Icon, UserRoundIcon, XIcon } from 'lucide-react'
import { toast } from '@/lib/notifications'
import { costumesQuery, portraitsQuery, posesQuery } from '@/api/gallery'
import { poseThumbPath, referenceImageUrl } from '@/lib/recipeImages'
import { workflowIdentity } from '@/lib/comfyWorkflowParameters'
import { Button } from '@/components/ui/button'
import { buildRecipePrompt } from '@/services/aiGenerator'
import { useStudio } from '@/store/studioStore'
import { useDataLabels } from '@/lib/dataLang'

export function RecipeDock() {
  const { pathname } = useLocation()
  const { recipe, apiConfig, isGenerating, setPortrait, setCostume, setPose, toggleRecipePoseDepth, clearRecipe, randomizeRecipe } = useStudio()
  const qc = useQueryClient()
  const { text } = useDataLabels()
  const extraCount = (recipe.extraImages || []).length
  const workflowImages = apiConfig.activeProvider === 'comfyui' && recipe.workflowImagesIdentity === workflowIdentity(apiConfig.comfyuiParams.workflowJson) ? Object.values(recipe.workflowImages || {}) : []
  const count = [recipe.portrait, recipe.costume, recipe.pose].filter(Boolean).length + extraCount + workflowImages.length

  // Hide the floating bottom bar on the studio, settings, and guide pages to avoid duplicating on-page controls
  if (pathname.startsWith('/studio') || pathname.startsWith('/settings') || pathname.startsWith('/guide')) {
    return null
  }

  const handleRandom = async () => {
    const [posesRes, costumes, portraits] = await Promise.all([
      qc.ensureQueryData(posesQuery),
      qc.ensureQueryData(costumesQuery),
      qc.ensureQueryData(portraitsQuery),
    ])
    randomizeRecipe({
      poses: posesRes.items,
      costumes,
      portraits,
    })
  }

  const handleCopyPrompt = async () => {
    const text = buildRecipePrompt(recipe, apiConfig.stylePreset, workflowImages)
    await navigator.clipboard.writeText(text)
    toast.success('Prompt copied')
  }

  return (
    <div className="sticky bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 mx-auto mt-4 w-full max-w-5xl [@media(max-height:30rem)]:static">
      <div className="flex flex-col gap-2 rounded-2xl border border-border/80 bg-card/95 p-2 shadow-lg backdrop-blur-md @3xl/main:flex-row @3xl/main:items-center @3xl/main:justify-between sm:px-3.5 sm:py-2.5">
        <div className="grid min-w-0 max-w-full flex-1 grid-cols-3 gap-1.5 sm:gap-2">
          {/* Slot 1: Portrait */}
          <div className="relative flex min-w-0 flex-col items-start gap-1.5 rounded-xl bg-muted/80 p-1.5 @md/main:flex-row @md/main:items-center sm:gap-2 sm:p-2">
            {recipe.portrait ? (
              <>
                <img
                  src={referenceImageUrl(recipe.portrait.缩略图)}
                  alt={text(recipe.portrait, '标题')}
                  className="h-8 w-7 shrink-0 rounded-md object-cover sm:h-10 sm:w-8"
                />
                <div className="min-w-0 max-w-full flex-1">
                  <div className="truncate text-[11px] font-medium sm:text-xs">{text(recipe.portrait, '发型名称')}</div>
                </div>
                <button
                  type="button"
                  aria-label="Clear portrait reference"
                  onClick={() => setPortrait(null)}
                  className="absolute top-1 right-1 shrink-0 rounded-full p-0.5 text-muted-foreground hover:text-foreground @md/main:static"
                >
                  <XIcon className="size-3" />
                </button>
              </>
            ) : (
              <Link to="/portraits" className="flex min-w-0 max-w-full flex-1 items-center gap-1.5 text-muted-foreground hover:text-foreground">
                <div className="flex h-8 w-7 shrink-0 items-center justify-center rounded-md bg-background/80 sm:h-10 sm:w-8">
                  <UserRoundIcon className="size-3.5" />
                </div>
                <span className="truncate text-[11px] sm:text-xs">Portrait</span>
              </Link>
            )}
          </div>

          {/* Slot 2: Costume */}
          <div className="relative flex min-w-0 flex-col items-start gap-1.5 rounded-xl bg-muted/80 p-1.5 @md/main:flex-row @md/main:items-center sm:gap-2 sm:p-2">
            {recipe.costume ? (
              <>
                <img
                  src={referenceImageUrl(recipe.costume.缩略图)}
                  alt={text(recipe.costume, '服装名称')}
                  className="h-8 w-7 shrink-0 rounded-md object-cover sm:h-10 sm:w-8"
                />
                <div className="min-w-0 max-w-full flex-1">
                  <div className="truncate text-[11px] font-medium sm:text-xs">{text(recipe.costume, '服装名称')}</div>
                </div>
                <button
                  type="button"
                  aria-label="Clear costume reference"
                  onClick={() => setCostume(null)}
                  className="absolute top-1 right-1 shrink-0 rounded-full p-0.5 text-muted-foreground hover:text-foreground @md/main:static"
                >
                  <XIcon className="size-3" />
                </button>
              </>
            ) : (
              <Link to="/costumes" className="flex min-w-0 max-w-full flex-1 items-center gap-1.5 text-muted-foreground hover:text-foreground">
                <div className="flex h-8 w-7 shrink-0 items-center justify-center rounded-md bg-background/80 sm:h-10 sm:w-8">
                  <ShirtIcon className="size-3.5" />
                </div>
                <span className="truncate text-[11px] sm:text-xs">Costume</span>
              </Link>
            )}
          </div>

          {/* Slot 3: Pose */}
          <div className="relative flex min-w-0 flex-col items-start gap-1.5 rounded-xl bg-muted/80 p-1.5 @md/main:flex-row @md/main:items-center sm:gap-2 sm:p-2">
            {recipe.pose ? (
              <>
                <img
                  src={referenceImageUrl(poseThumbPath(recipe.pose))}
                  alt={text(recipe.pose, '姿势名称')}
                  className="h-8 w-7 shrink-0 rounded-md object-cover sm:h-10 sm:w-8"
                />
                <div className="min-w-0 max-w-full flex-1">
                  <div className="truncate text-[11px] font-medium sm:text-xs" title={text(recipe.pose, '姿势名称')}>{text(recipe.pose, '姿势名称')}</div>
                  {recipe.pose.source !== 'upload' && (
                    <button
                      type="button"
                      onClick={toggleRecipePoseDepth}
                      className="mt-0.5 inline-flex items-center gap-1 rounded bg-background/80 px-1 py-0.5 text-[10px] leading-none text-muted-foreground hover:text-foreground"
                    >
                      <span className={!recipe.pose.useDepth ? 'font-semibold text-foreground' : ''}>Mannequin</span>
                      <span>/</span>
                      <span className={recipe.pose.useDepth ? 'font-semibold text-primary' : ''}>Depth</span>
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  aria-label="Clear pose reference"
                  onClick={() => setPose(null)}
                  className="absolute top-1 right-1 shrink-0 rounded-full p-0.5 text-muted-foreground hover:text-foreground @md/main:static"
                >
                  <XIcon className="size-3" />
                </button>
              </>
            ) : (
              <Link to="/poses" className="flex min-w-0 max-w-full flex-1 items-center gap-1.5 text-muted-foreground hover:text-foreground">
                <div className="flex h-8 w-7 shrink-0 items-center justify-center rounded-md bg-background/80 sm:h-10 sm:w-8">
                  <PersonStandingIcon className="size-3.5" />
                </div>
                <span className="truncate text-[11px] sm:text-xs">Pose</span>
              </Link>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-1.5">
          <Button variant="outline" size="sm" className="h-8 px-2.5 text-xs" onClick={handleRandom}>
            <DicesIcon className="size-3.5" />
            Random
          </Button>
          {count > 0 && (
            <>
              <Button variant="outline" size="sm" className="h-8 px-2.5 text-xs" aria-label="Copy prompt" onClick={handleCopyPrompt}>
                <CopyIcon className="size-3.5" />
                <span className="hidden md:inline">Copy</span>
              </Button>
              <Button variant="ghost" size="icon" className="size-8" aria-label="Clear all references" onClick={clearRecipe}>
                <Trash2Icon className="size-3.5" />
              </Button>
            </>
          )}
          <Button size="sm" className="h-8 px-3 text-xs" asChild>
            <Link to="/studio">
              {isGenerating ? (
                <>
                  <LoaderCircleIcon className="size-3.5 animate-spin" />
                  Generating…
                </>
              ) : (
                <>
                  <SparklesIcon className="size-3.5" />
                  Generate ({count})
                </>
              )}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
