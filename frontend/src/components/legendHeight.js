// The room a popup on the map leaves free at the bottom, so the legend does not cover it.
// On a phone the legend is wide and low, on a computer it is narrow and high.
// globalThis is the window, and it also exists in our tests, which run without a browser.
export const LEGEND_HEIGHT = globalThis.innerWidth > 760 ? 290 : 190
