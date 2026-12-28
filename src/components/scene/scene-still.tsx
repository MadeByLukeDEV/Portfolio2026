// Placed and sized like the live orb in the hero: centred on phones, to the right on wide screens.
const orb =
  "absolute left-1/2 top-[20%] size-[78vh] max-w-none -translate-x-1/2 -translate-y-1/2 [@media(min-aspect-ratio:11/10)]:left-[83%] [@media(min-aspect-ratio:11/10)]:top-[52%] [@media(min-aspect-ratio:11/10)]:size-[100vh]";

/** Still picture of the 3D scene. It scrolls away with the hero, so it never sits behind other text. */
export function SceneStill() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-dvh overflow-hidden">
      {/* Lazy, so the picture for the hidden theme is not downloaded. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/scene/orb-light.webp" alt="" width={1000} height={1000} loading="lazy" className={`${orb} dark:hidden`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/scene/orb-dark.webp" alt="" width={1000} height={1000} loading="lazy" className={`${orb} hidden dark:block`} />
    </div>
  );
}
