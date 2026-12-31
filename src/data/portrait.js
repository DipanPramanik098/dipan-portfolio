// Inner image width = the Hero's 16/20/24rem frame minus 22px of padding.
export const portraitSizes = "(min-width: 64rem) 362px, (min-width: 40rem) 298px, 234px";

export function portraitSources(path) {
  if (path !== "/images/profile.webp") return undefined;
  return [256, 384, 512, 640]
    .map(width => `/images/profile-${width}.webp ${width}w`)
    .concat(`${path} 800w`)
    .join(", ");
}
