import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { englishText, itemTags, itemText, matchesSearch, valueLabel, type LabelsEn } from '../src/lib/dataLabels'
import { uploadedReferences } from '../src/lib/recipeImages'
import { buildRecipePrompt, STYLE_PRESETS } from '../src/services/aiGenerator'
import type { CostumeItem, PortraitItem, PoseItem } from '../src/types/gallery'

const CJK = /[　-ヿ㐀-鿿豈-﫿＀-￯]/
const load = <T>(name: string): T[] => JSON.parse(readFileSync(new URL(`../data/${name}`, import.meta.url), 'utf8')) as T[]

const pose: PoseItem = { id: 'p1', 体系: '全身单人・标准系', 姿势编号: 'P001', 分类: '站姿', 姿势名称: '站立', 角度: '正面', 缩略图: 't', 原图: 'o', 检索: 'p1 站立', en: { 姿势名称: 'Standing', 角度: 'Front', 检索: 'p1 Standing Front' } }
const costume: CostumeItem = { id: 'c1', 分类: '春季穿搭', 服装名称: '针织衫', 标签: ['针织', '白色'], 关键词: 'knit', 缩略图: 't', 预览图: 'v', 原图: 'o', 检索: 'c1 针织衫', en: { 服装名称: 'Knit top', 标签: ['knit', 'white'] } }
const labels: LabelsEn = { pose: { 角度: { 正面: 'Front' } }, costume: { 分类: { 春季穿搭: 'Spring outfits' } } }

test('itemText uses en in English mode and falls back to the Chinese field', () => {
  assert.equal(itemText(pose, '姿势名称', 'en'), 'Standing')
  assert.equal(itemText(pose, '姿势名称', 'zh'), '站立')
  assert.equal(itemText(pose, '体系', 'en'), '全身单人・标准系', 'missing en field falls back to Chinese')
  assert.equal(itemText({ ...pose, en: undefined }, '角度', 'en'), '正面', 'missing en object falls back to Chinese')
  assert.equal(itemText(costume, '来源', 'en'), undefined, 'absent optional field stays undefined')
  assert.equal(englishText(costume, '服装名称'), 'Knit top')
})

test('uploaded references show "Uploaded" for the stored 上传 value in English only', () => {
  const { costume: uploaded } = uploadedReferences('my.png', 'data:x', 1, 1, 1)
  assert.equal(itemText(uploaded, '分类', 'en'), 'Uploaded')
  assert.equal(itemText(uploaded, '分类', 'zh'), '上传')
  assert.equal(itemText(uploaded, '服装名称', 'en'), 'my.png')
  assert.equal(valueLabel(labels, 'costume', '分类', '上传', 'en'), 'Uploaded')
  assert.equal(valueLabel(labels, 'costume', '分类', '上传', 'zh'), '上传')
})

test('valueLabel looks up English and falls back to the Chinese value', () => {
  assert.equal(valueLabel(labels, 'pose', '角度', '正面', 'en'), 'Front')
  assert.equal(valueLabel(labels, 'pose', '角度', '正面', 'zh'), '正面')
  assert.equal(valueLabel(labels, 'pose', '角度', '俯视', 'en'), '俯视', 'unknown value')
  assert.equal(valueLabel(labels, 'portrait', '分区', '正脸参考', 'en'), '正脸参考', 'unknown library/field')
  assert.equal(valueLabel(undefined, 'costume', '分类', '春季穿搭', 'en'), '春季穿搭', 'labels file failed to load')
})

test('itemTags stays aligned with the Chinese tags and falls back when misaligned', () => {
  assert.deepEqual(itemTags(costume, 'en'), ['knit', 'white'])
  assert.deepEqual(itemTags(costume, 'zh'), ['针织', '白色'])
  assert.deepEqual(itemTags({ ...costume, en: { 标签: ['knit'] } }, 'en'), ['针织', '白色'])
})

test('search matches the Chinese and the English search strings', () => {
  assert.ok(matchesSearch(pose, 'standing'))
  assert.ok(matchesSearch(pose, '站立'))
  assert.ok(matchesSearch(pose, ''))
  assert.ok(!matchesSearch(pose, 'kneeling'))
  assert.ok(matchesSearch(pose, 'p001', `${pose.姿势编号}`))
})

test('recipe prompts built from real records contain no CJK characters', () => {
  const poses = load<PoseItem>('pose-zh.json')
  const portraits = load<PortraitItem>('portrait-zh.json')
  const costumes = ['costume-zh.json', 'costume-anime-zh.json', 'costume-gia-anime-zh.json', 'costume-shisei-zh.json'].flatMap((name) => load<CostumeItem>(name))
  assert.ok(portraits.some((p) => p.发型名称 === '标准基础款') && portraits.some((p) => p.发型名称 !== '标准基础款'), 'both hairstyle branches are covered')
  const rounds = Math.max(poses.length, portraits.length, costumes.length)
  const styles = Object.keys(STYLE_PRESETS)
  for (let i = 0; i < rounds; i++) {
    const recipe = { portrait: portraits[i % portraits.length], costume: costumes[i % costumes.length], pose: poses[i % poses.length] }
    const prompt = buildRecipePrompt(recipe, styles[i % styles.length])
    assert.ok(!CJK.test(prompt), `CJK in prompt for ${recipe.portrait.id} / ${recipe.costume.id} / ${recipe.pose.id}:\n${prompt}`)
  }
  const sample = buildRecipePrompt({ portrait: portraits[0], costume: costumes[0], pose: poses[0] })
  assert.ok(sample.includes(costumes[0].en!.服装名称!), 'uses the English costume name')
  assert.ok(sample.includes(poses[0].en!.姿势名称!), 'uses the English pose name')
})
