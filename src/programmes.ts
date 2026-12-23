// Editable universities and programmes list for the Study Abroad section.
// One row per programme. No prices or tuition here, by design.
// Source: university base (Australia), checked 2026-12-09. Entry text is the neutral line for now; per-university Egyptian requirements stay in the base until verified, then go in row by row. One or two programmes per university.
// Add a country by adding rows with a new `country`; the country filter builds itself from this list.
type L<T> = { ar: T; en: T };

export type Programme = {
    country: L<string>;
    university: L<string>;
    field: L<string>;
    entry: L<string>;
    placeholder?: boolean;
};

const AU: L<string> = { ar: 'أستراليا', en: 'Australia' };

import studyData from '../content/study.json';

// Content lives in content/study.json so it can be edited from the control panel.
export const PROGRAMMES: Programme[] = studyData.programmes as Programme[];

export const STUDY_LABELS = studyData.labels as {
    ar: Record<string, any>;
    en: Record<string, any>;
};
