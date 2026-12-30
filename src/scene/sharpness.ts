/** Slower than about 40 frames per second counts as slow. */
const SLOW = 24;
const MAX_DENSITY = 2;
/** A full 4K screen. */
const MAX_PIXELS = 3840 * 2160;
const MIN_DENSITY = 0.75;

/**
 * Decides how many pixels the scene is drawn with: as sharp as the screen, unless this device can't keep up.
 * A step down that doesn't make it faster is taken back. The pixels weren't the problem then, but for example
 * a browser that saves the battery by drawing 30 frames per second.
 */
export class Sharpness {
  private scale = 1;
  private current = MAX_DENSITY;
  private pace = 0;
  private slowFrames = 0;
  private smoothFrames = 0;
  /** The pace before the last step down, until it is clear whether that step helped. */
  private before = 0;
  private fixed = false;
  private raised = false;

  /** Real pixels per CSS pixel for a window of this size. */
  density(width: number, height: number) {
    const full = Math.min(window.devicePixelRatio, MAX_DENSITY, Math.sqrt(MAX_PIXELS / (width * height)));
    this.current = Math.max(Math.min(full, MIN_DENSITY), full * this.scale);
    return this.current;
  }

  /** Takes the time since the last frame, in milliseconds. Returns what has to happen, if anything. */
  next(elapsed: number): "resize" | "give up" | null {
    // The window was hidden.
    if (elapsed > 1000) return null;
    this.pace += (elapsed - this.pace) * 0.1;
    if (elapsed > SLOW) {
      this.slowFrames++;
      this.smoothFrames = 0;
    } else {
      this.slowFrames = Math.max(0, this.slowFrames - 2);
      this.smoothFrames++;
    }

    if (this.slowFrames > 40) {
      this.slowFrames = 0;
      return this.lower();
    }
    if (this.smoothFrames > 120) this.before = 0;
    // It was slow for a moment only, for example while the page was loading: try once more.
    if (this.smoothFrames > 600 && this.scale < 1 && !this.raised) {
      this.raised = true;
      this.scale = 1;
      return "resize";
    }
    return null;
  }

  private lower() {
    if (this.before && this.pace > this.before * 0.85) {
      this.before = 0;
      this.fixed = true;
      this.scale = 1;
      return "resize";
    }
    if (this.fixed || this.current <= MIN_DENSITY) return this.pace > 60 ? "give up" : null;
    this.before = this.pace;
    this.scale *= 0.75;
    return "resize";
  }
}
