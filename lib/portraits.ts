export const portraitSize = 224;

export const defaultPortrait = { image: "universes/uni10.webp", label: "clocked 190 on Ducati" };

export const universeOptions = [
  { image: "universes/uni3.webp", label: "first 1/2 marathon" },
  { image: "universes/uni5.webp", label: "water proof" },
  { image: "universes/uni6.webp", label: "did i make the curve?" },
  { image: "universes/uni9.webp", label: "somewhere in Karnataka" },
  defaultPortrait,
  { image: "universes/uni11.webp", label: "ride POV" },
];

export function portraitUrl(image: string, density: 1 | 2) {
  const name = image.slice(image.lastIndexOf("/") + 1, image.lastIndexOf("."));
  return `/portraits/${name}-${portraitSize * density}.webp`;
}
