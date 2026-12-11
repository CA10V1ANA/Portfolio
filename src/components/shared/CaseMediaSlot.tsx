import { useState } from 'react';
import type { Project } from '@/types';

interface CaseMediaSlotProps {
  project: Project;
  slot: string;
}

/**
 * Renders a framed real screenshot directly beside the feature or technical decision
 * it illustrates once added to `project.screenshots` with a matching `slot`
 * (for example: `built-0`, `built-1`, `decision-0`, `decision-1`).
 */
export function CaseMediaSlot({ project, slot }: CaseMediaSlotProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const capture = project.screenshots?.find((item) => item.slot === slot);

  if (!capture || capture.src === failedSrc) {
    return null;
  }

  return (
    <figure className="case-inline-figure" data-media-slot={slot}>
      <div className="case-inline-frame">
        <img
          src={capture.src}
          alt={capture.alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(capture.src)}
        />
      </div>
      {capture.caption && (
        <figcaption className="case-inline-caption">{capture.caption}</figcaption>
      )}
    </figure>
  );
}
