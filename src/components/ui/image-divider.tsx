interface ImageDividerProps {
  src: string
  alt?: string
  flip?: boolean
}

/**
 * Full-width divider displayed at natural 1920×1080 (16:9) ratio.
 * Each divider image carries its own colour split (pink/white) so sections
 * above and below must match their respective edge colours for the seamless
 * carousel-horse transition to work correctly.
 */
export function ImageDivider({ src, alt = '', flip = false }: ImageDividerProps) {
  return (
    <div
      className="w-full overflow-hidden leading-[0]"
      aria-hidden="true"
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        className={`w-full h-auto block select-none drag-none
                    ${flip ? 'scale-x-[-1]' : ''}`}
        style={{ display: 'block' }}
      />
    </div>
  )
}
