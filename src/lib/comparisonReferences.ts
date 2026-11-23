import type { GenerationHistoryItem } from '@/types/gallery'
import { parseParameterWorkflow, workflowIdentity } from './comfyWorkflowParameters'
import { itemText, type DataLang } from './dataLabels'
import { poseImagePath, referenceImageUrl } from './recipeImages'

export interface ComparisonReference { id: string; label: string; url: string }

/** Only the submitted record supplies references; never consult the current editor. */
export function comparisonReferences(result: GenerationHistoryItem, lang: DataLang = 'en'): ComparisonReference[] {
  const snapshot = result.snapshot
  if (!snapshot?.recipe) return []
  const { recipe } = snapshot
  const refs: ComparisonReference[] = []
  const add = (id: string, label: string, url?: string) => { if (url) refs.push({ id, label, url: referenceImageUrl(url) }) }
  if (recipe.portrait) add('portrait', `Portrait · ${itemText(recipe.portrait, '标题', lang)}`, recipe.portrait.原图 || recipe.portrait.缩略图)
  if (recipe.costume) add('costume', `Costume · ${itemText(recipe.costume, '服装名称', lang)}`, recipe.costume.原图 || recipe.costume.预览图 || recipe.costume.缩略图)
  if (recipe.pose) add('pose', `Pose · ${itemText(recipe.pose, '姿势名称', lang)}${recipe.pose.useDepth ? ' (depth map)' : ''}`, poseImagePath(recipe.pose))
  recipe.extraImages?.forEach((image, i) => add(`extra:${i}`, `Extra reference · ${image.name}`, image.url))
  const cp = snapshot.settings?.comfyuiParams
  const submitted = snapshot.submittedWorkflowJson && parseParameterWorkflow(snapshot.submittedWorkflowJson)
  const original = cp && parseParameterWorkflow(cp.workflowJson)
  const identity = recipe.workflowImagesIdentity
  if (result.provider === 'comfyui' && cp && submitted && original && identity &&
    (identity === workflowIdentity(cp.workflowJson) || identity === workflowIdentity(snapshot.submittedWorkflowJson!))) {
    const mapped = [cp.portraitNodeId, cp.costumeNodeId, cp.poseNodeId, cp.stitchedNodeId]
    for (const [nodeId, image] of Object.entries(recipe.workflowImages || {})) {
      const node = submitted[nodeId]
      if (mapped.includes(nodeId) || !node || node.class_type !== original[nodeId]?.class_type || typeof node.inputs.image !== 'string' || !node.inputs.image.trim() || node.inputs.image === '无') continue
      add(`workflow:${nodeId}`, `Workflow reference · ${image.name}`, image.url)
    }
  }
  return refs
}
