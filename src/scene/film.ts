import { LinearFilter, LinearMipmapLinearFilter, NoColorSpace, VideoTexture } from "three";

/** A silent film as a texture. It only loads and plays around the moment that its screen is in view. */
export class Film {
  readonly texture: VideoTexture;
  private readonly video = document.createElement("video");
  private readonly url: string;

  constructor(url: string) {
    this.url = url;
    Object.assign(this.video, { muted: true, loop: true, playsInline: true, preload: "auto" });
    this.texture = new VideoTexture(this.video);
    // The shader decodes the colours, which leaves the browser its fastest way to copy a frame.
    this.texture.colorSpace = NoColorSpace;
    // The halo around a screen reads its small, blurred versions.
    this.texture.generateMipmaps = true;
    this.texture.minFilter = LinearMipmapLinearFilter;
    this.texture.magFilter = LinearFilter;
  }

  /** `distance` is how many stops away the visitor is. Returns whether there is a picture to show. */
  update(distance: number, play: boolean) {
    const { video } = this;
    if (distance < 0.85 && play) {
      if (!video.src) video.src = this.url;
      // Rejects when the browser doesn't allow it, on a phone that saves its battery for example.
      if (video.paused) video.play().catch(() => {});
    } else if (!video.paused) {
      video.pause();
    }
    // Phones can only keep a few films open at the same time.
    if (distance > 2.2 && video.src) this.unload();
    return Boolean(video.src) && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && this.texture.version > 0;
  }

  private unload() {
    this.video.pause();
    this.video.removeAttribute("src");
    this.video.load();
  }

  dispose() {
    this.unload();
    this.texture.dispose();
  }
}
