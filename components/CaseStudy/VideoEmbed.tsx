// ─── TYPES ────────────────────────────────────────────────────────────────────

export interface CaseStudyVideo {
  /**
   * Path to the video file. Place the file in /public and reference it as
   * '/case-studies/your-project/filename.mp4'. MP4 (H.264) has the broadest
   * browser support. WebM can be added as a <source> fallback if needed.
   */
  src: string
  /** Renders below the video, same as ImageGrid captions. */
  caption?: string
}

interface VideoEmbedProps extends CaseStudyVideo {}

// ─── COMPONENT ────────────────────────────────────────────────────────────────

/**
 * Full-width autoplaying video embed for case study sections.
 *
 * ── Autoplay behaviour ────────────────────────────────────────────────────────
 * All modern browsers (Chrome, Safari, Firefox) block autoplay unless the
 * video is muted. The `muted` attribute is required — remove it and the video
 * will silently refuse to play on every browser without exception.
 *
 * `playsInline` prevents iOS Safari from forcing the video into fullscreen.
 * `loop` keeps the video running continuously, which works well for product
 * demos and UI walkthroughs in a portfolio context.
 *
 * ── Usage ────────────────────────────────────────────────────────────────────
 * Import and drop inside any <CaseStudySection> alongside ImageGrid or text:
 *
 *   import VideoEmbed from '@/components/case-study/VideoEmbed'
 *
 *   <VideoEmbed
 *     src="/case-studies/nutrition-international/demo.mp4"
 *     caption="Optional caption describing what the video shows."
 *   />
 *
 * The 24px gap between this and adjacent siblings is handled automatically
 * by the space-y-6 on CaseStudySection's content wrapper.
 *
 * ── Side-by-side videos ───────────────────────────────────────────────────────
 * To place two videos side by side (matching the two-image layout in ImageGrid),
 * wrap them in a flex row in the page file:
 *
 *   <div className="flex flex-col md:flex-row gap-4">
 *     <div className="flex-1 min-w-0">
 *       <VideoEmbed src="/path/to/video-1.mp4" caption="First view" />
 *     </div>
 *     <div className="flex-1 min-w-0">
 *       <VideoEmbed src="/path/to/video-2.mp4" caption="Second view" />
 *     </div>
 *   </div>
 */
export default function VideoEmbed({ src, caption }: VideoEmbedProps) {
  return (
    <figure className="flex flex-col gap-2">
      {/*
        Media container — background, padding, and corner rounding live here.
        ↓ Edit bg-[#F9F9F9] to change the container background colour.
        ↓ Edit rounded-[8px] to change corner rounding.
        ↓ Edit p-2 (= 8px) to change the margin around the video.
      */}
      <div className="bg-[#F9F9F9] rounded-[8px] p-2">
        <video
          src={src}
          autoPlay
          muted
          loop
          playsInline
          // w-full fills the container's content box (total width − 16px of padding).
          // h-auto scales height proportionally — container height = video height + 16px.
          className="w-full h-auto rounded block"
        />
      </div>

      {caption && (
        <figcaption className="font-inter-14 text-[#555555] leading-[1.5]">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}