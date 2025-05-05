import { hexToHsva } from "@uiw/color-convert";

export const DEFAULT_THEME_HUE = 153;

export const setThemeHue = (color: string) => {
  if (!/^#([\da-f]{6,8}|[\da-f]{3,4})$/i.test(color)) return;

  const hsva = hexToHsva(color);

  (document.querySelector(":root") as HTMLElement).style.setProperty(
    "--color-hue",
    String(hsva.h)
  );

  return hsva;
};
