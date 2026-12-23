// Annual tuition in AUD per programme row, same order as programmes.ts. null = not verified.
// Deliberately EMPTY in the shipped build so no figure is in the page code while tuition is off.
// To switch tuition on: set SHOW_TUITION = true in features.ts and paste the array from
// ../tuition-data.ts.txt (project root, not built) in place of the empty array below, then rebuild.
export const TUITION_AUD: (number | null)[] = [];
