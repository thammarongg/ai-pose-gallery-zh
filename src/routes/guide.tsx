import { createFileRoute } from '@tanstack/react-router'
import { Section } from '@/components/common/FormSection'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/badge'

export const Route = createFileRoute('/guide')({
  staticData: { title: 'Guide & Disclaimer' },
  component: GuidePage,
})

function GuidePage() {
  return (
    <>
      <PageHeader title="Guide & Disclaimer" />

      <Section title="Character Composition Workflow" className="@lg/section:grid-cols-3">
        <div className="rounded-2xl bg-background p-4">
          <Badge>1. Portrait</Badge>
          <h3 className="mt-2 text-sm font-semibold">Portrait Library (1,499)</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Pick facial-feature and hairstyle references, or upload your own portrait in the studio to lock in the face of your character.
          </p>
        </div>

        <div className="rounded-2xl bg-background p-4">
          <Badge>2. Costume</Badge>
          <h3 className="mt-2 text-sm font-semibold">Costume Library (3,224)</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Filter by All / Real-world / Anime, plus source, category, and tag. Includes 1,407 realistic sets by ギア, 57 historical Chinese sets from Shisei (227 views), 1,320 anime sets by ギア, and 440 anime sets from CharaDB.
          </p>
        </div>

        <div className="rounded-2xl bg-background p-4">
          <Badge>3. Pose + Extras</Badge>
          <h3 className="mt-2 text-sm font-semibold">Pose Library (1,439)</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Pick a 3D mannequin render or depth map from 5 angles, then generate character art in one click with a cloud API or a local ComfyUI.
          </p>
        </div>
      </Section>

      <Section title="Disclaimer & Acceptable Use (Required Reading)" className="@lg/section:grid-cols-1">
        <div className="space-y-2.5 rounded-2xl bg-background p-4 text-xs leading-relaxed text-muted-foreground">
          <p>
            <strong className="text-foreground">1. For study and lawful artistic creation only (no illegal use):</strong>{' '}
            This project (including the web workspace, the local ComfyUI plugin, and the workflow templates) is{' '}
            <strong className="text-foreground">intended solely for personal study, anatomy research, illustration composition reference, and technical exchange</strong>
            . Do not use this tool to generate, produce, or distribute any illegal, obscene, pornographic, or violent content. Uploading photos of real people without their explicit permission for face swaps or deepfakes, or otherwise infringing on the portrait, privacy, or reputation rights of others, is strictly prohibited.
          </p>
          <p>
            <strong className="text-foreground">2. NSFW (18+) content notice:</strong>{' '}
            The gallery includes some adult-oriented 3D mannequin poses (solo full-body sexy and intimate couple poses) and lingerie and sexy outfit references, intended for drawing and motion-design practice. Safe mode (SFW) is on by default and hides these categories.{' '}
            <strong className="text-rose-600 dark:text-rose-400">Minors under 18 must not turn off safe mode or access this content</strong>.
          </p>
          <p>
            <strong className="text-foreground">3. Privacy and user responsibility:</strong>{' '}
            This workspace is a purely client-side app. Every AI image request runs directly through the cloud API key you configure or through ComfyUI on your own machine. The platform does not collect or store any images you upload or any generated results.{' '}
            <strong className="text-foreground">Users bear sole legal responsibility for any misuse or improper distribution. The project and its maintainers accept no liability.</strong>
          </p>
        </div>
      </Section>

      <Section title="Data Sources & Copyright" className="@lg/section:grid-cols-1">
        <div className="space-y-2.5 rounded-2xl bg-background p-4 text-xs leading-relaxed text-muted-foreground">
          <p>
            <strong className="text-foreground">• Original copyright:</strong>{' '}
            The original pose (<code>ai-pose-gallery.pages.dev</code>, <code>ai-pose-depth-gallery.pages.dev</code>), real-world costume (<code>ai-costume-gallery.pages.dev</code>), and portrait (<code>ai-portrait-gallery.pages.dev</code>) reference images and source metadata in this repository come from the public sites of the original author{' '}
            <strong className="text-foreground">ギア (@giaaibusi)</strong>, who holds the copyright. This repository is only a localized compilation and a front-end engineering study archive, and claims no ownership of the original images.
          </p>
          <p>
            <strong className="text-foreground">• Anime costume sources:</strong>{' '}
            The 440 anime costumes come from <a className="underline hover:text-foreground" href="https://charadb-2fi.pages.dev/" target="_blank" rel="noopener noreferrer">たき AI · CharaDB</a> (tags and names are CC0; images load from the original site and are for study and image-generation reference only. Do not use them for real people or minors, and do not redistribute the original images. See the <a className="underline hover:text-foreground" href="https://github.com/taki-ttt/charadb/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">terms from the original author</a>).
          </p>
          <p>
            <strong className="text-foreground">• Usage and distribution limits:</strong>{' '}
            The portrait library is licensed under <strong className="text-emerald-600 dark:text-emerald-400">CC0 1.0</strong>; the original pose and real-world costume libraries are free for personal study and AI image-generation reference.{' '}
            <strong className="text-foreground">Repackaging, reselling, or distributing the original gallery images for a fee is strictly prohibited</strong>.
          </p>
        </div>
      </Section>
    </>
  )
}
