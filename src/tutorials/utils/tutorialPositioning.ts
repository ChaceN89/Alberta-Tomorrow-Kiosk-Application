/**
  File: tutorialPositioning.ts | Author: Chace Nielson
  Date Created: Nov 5, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Calculate clamped positions and arrow offsets for tutorial popovers.

  Usage:
  - Call after measuring an anchor and its tutorial popup.

  Notes:
  - Vertical and side placements share viewport margins but retain distinct layouts.
 */
export {
  getSidePopoverPosition as getSideTutorialPosition,
  getVerticalPopoverPosition as getVerticalTutorialPosition,
} from '@/components/overlays/anchorPositioning'
export type { AnchoredPopoverPosition as TutorialPopoverPosition } from '@/components/overlays/anchorPositioning'
