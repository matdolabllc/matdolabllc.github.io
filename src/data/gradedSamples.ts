/**
 * The graded homework samples on /grade ("See it grade").
 *
 * Every mark, score and comment below is copied from a real Matdo Grade result
 * (the app's GradeHistory/<id>/meta.json). Boxes are [x, y, width, height] as
 * fractions of the page image, origin top left; `src/lib/gradeMarks.ts` turns
 * them into the same positions the app draws. 
 *
 * To add a sample: put web-sized page images in public/demo/grade/, add an
 * entry here, and make sure no student name is visible in the image file itself.
 */

import type { Box } from "../lib/gradeMarks";

export type Mark = {
  n: string;
  result: "correct" | "incorrect";
  box: Box;
};

export type EssayNote =
  | { kind: "paragraph"; box: Box; index: number; isStrong: boolean; comment: string }
  | { kind: "spelling"; box: Box; issue: string; from: string; to: string };

export type Page = {
  src: string;
  width: number;
  height: number;
  /** Multi-page mode: read to grade the other pages against, not marked. */
  context?: boolean;
  /** The app's own banner when a graded question has no position on the page. */
  unmarked?: string;
  marks?: Mark[];
  essayNotes?: EssayNote[];
};

/** One row of the app's "Grading Details" sheet, in the app's own words. */
export type Row = {
  n: string;
  /** Which page (index into `pages`) the mark is on. */
  page: number;
  result: "correct" | "incorrect";
  student: string;
  correct: string;
  /** Shown after the answer, as the app does: "30 dimes". */
  unit?: string;
  explanation?: string;
  steps?: { text: string; math?: string }[];
  /** "At step N" in the app's Possible mistake panel; step 0 reads "Overall". */
  mistakes?: { step: number; detail: string }[];
  /** Graded, but the app could not place a mark for it on the page. */
  unmarked?: boolean;
};

export type Sample = {
  id: string;
  /** Under the thumbnail: the kind of homework. */
  label: string;
  title: string;
  /** The output level the app was set to, as the app names it. */
  mode: "Brief" | "Detailed" | "Essay Mode";
  seconds: number;
  alt: string;
  pages: Page[];
  /** Worksheets: the detail sheet's rows. */
  rows?: Row[];
  /** Essays: the detail sheet's prose and rubric. */
  essay?: {
    summary: string;
    rubric: { title: string; detail?: string; result: "Met" | "Partly met" | "Not met" }[];
    comment: string;
  };
};

export const samples: Sample[] = [
  {
    id: "math",
    label: "Calculation",
    title: "Adding positive and negative decimals",
    mode: "Detailed",
    seconds: 12,
    alt: "A handwritten page of decimal sums, questions 10 to 16, on lined paper.",
    pages: [
      {
        src: "/demo/grade/math-decimals.jpg", width: 840, height: 1000,
        marks: [
          { n: "10", result: "correct", box: [0.194, 0.091, 0.541, 0.087] },
          { n: "11", result: "correct", box: [0.256, 0.296, 0.118, 0.038] },
          { n: "12", result: "incorrect", box: [0.25, 0.43, 0.139, 0.036] },
          { n: "13", result: "correct", box: [0.244, 0.528, 0.064, 0.033] },
          { n: "14", result: "correct", box: [0.238, 0.622, 0.137, 0.036] },
          { n: "15", result: "correct", box: [0.256, 0.716, 0.119, 0.034] },
          { n: "16", result: "incorrect", box: [0.228, 0.851, 0.179, 0.032] },
        ],
      },
    ],
    rows: [
      { n: "10", page: 0, result: "correct", student: "−333, −23, −3.2, 0.32, 3.02", correct: "−333, −23, −3.2, 0.32, 3.02",
        explanation: "The values are correctly ordered from smallest to largest.",
        steps: [{ text: "Order the numbers from least to greatest.", math: "−333 < −23 < −3.2 < 0.32 < 3.02" }] },
      { n: "11", page: 0, result: "correct", student: "28.4", correct: "28.4",
        explanation: "The sum of −8.4 and 36.8 is correctly calculated as 28.4.",
        steps: [{ text: "Add the positive and negative decimals.", math: "−8.4 + 36.8 = 36.8 − 8.4 = 28.4" }] },
      { n: "12", page: 0, result: "incorrect", student: "−6.15", correct: "−6.42",
        explanation: "The student misaligned the decimal places when adding 0.3 and 0.12, arriving at −6.15 instead of −6.42.",
        steps: [{ text: "Add the two negative decimals.", math: "−6.3 + (−0.12) = −(6.30 + 0.12) = −6.42" }],
        mistakes: [{ step: 1, detail: "The student added 3 and 12 improperly to get 15 instead of aligning decimal places (0.30 + 0.12 = 0.42)." }] },
      { n: "13", page: 0, result: "correct", student: "0", correct: "0",
        explanation: "The sum of opposites is zero.",
        steps: [{ text: "Add opposite numbers.", math: "13.2 + (−13.2) = 0" }] },
      { n: "14", page: 0, result: "correct", student: "37.7", correct: "37.7",
        explanation: "The two decimals are correctly added together to get 37.7.",
        steps: [{ text: "Add the two positive decimals.", math: "14.6 + 23.1 = 37.7" }] },
      { n: "15", page: 0, result: "correct", student: "−11.5", correct: "−11.5",
        explanation: "Adding zero leaves the value unchanged at −11.5.",
        steps: [{ text: "Add negative 11.5 to zero.", math: "0 + (−11.5) = −11.5" }] },
      { n: "16", page: 0, result: "incorrect", student: "−15.06", correct: "−16.15",
        explanation: "The student incorrectly calculated −16.1 − 0.94 as −16.95 rather than −17.04.",
        steps: [
          { text: "Combine the negative terms first.", math: "−16.1 − 0.94 = −17.04" },
          { text: "Subtract from 0.89.", math: "0.89 − 17.04 = −16.15" },
        ],
        mistakes: [
          { step: 1, detail: "The student added 16.1 and 0.94 incorrectly as 16.95 instead of 17.04." },
          { step: 2, detail: "The student made an arithmetic error when evaluating 0.89 − 16.95." },
        ] },
    ],
  },
  {
    id: "essay",
    label: "Essay",
    title: "Narrative essay: My first sleepover",
    mode: "Essay Mode",
    seconds: 8,
    alt: "A handwritten grade 5 narrative about a first sleepover at a friend’s house.",
    pages: [
      {
        src: "/demo/grade/essay-first-sleepover.jpg", width: 744, height: 1100,
        essayNotes: [
          {
            kind: "paragraph", index: 1, isStrong: true, box: [0.048, 0.164, 0.929, 0.233],
            comment:
              "The student establishes the topic right away and describes what he packed to set the scene effectively. Combining the last couple of clauses into two shorter sentences would help the rhythm flow even better.",
          },
          {
            kind: "paragraph", index: 2, isStrong: true, box: [0.049, 0.395, 0.915, 0.437],
            comment:
              "The student builds strong momentum by listing fun sleepover activities and including lively details like Gabe being scared of the movie. Replacing repetitive sentence starters such as ‘and then’ would make the narrative flow more smoothly.",
          },
          {
            kind: "paragraph", index: 3, isStrong: true, box: [0.048, 0.829, 0.916, 0.127],
            comment:
              "The student wraps up the experience neatly by mentioning the morning breakfast and sharing how much he enjoyed the night. Adding a detail about what kind of pancakes or conversation they had at breakfast would give the ending even more flavor.",
          },
          { kind: "spelling", issue: "Misspelling and missing possessive apostrophe", from: "Freind Gabes", to: "friend Gabe’s", box: [0.046, 0.167, 0.932, 0.04] },
          { kind: "spelling", issue: "Misspellings", from: "exited becuase", to: "excited because", box: [0.062, 0.199, 0.902, 0.044] },
          { kind: "spelling", issue: "Missing possessive apostrophe", from: "elses", to: "else’s", box: [0.056, 0.237, 0.859, 0.042] },
          { kind: "spelling", issue: "Misspelling and unnecessary capitalization", from: "Flashlite", to: "flashlight", box: [0.058, 0.356, 0.175, 0.04] },
          { kind: "spelling", issue: "Missing capital letter to start a sentence", from: "popcorn. we", to: "popcorn. We", box: [0.055, 0.476, 0.782, 0.042] },
          { kind: "spelling", issue: "Run-on sentence", from: "movie it", to: "movie; it", box: [0.058, 0.516, 0.845, 0.043] },
          { kind: "spelling", issue: "Missing capital letter and subject-verb agreement error", from: "then we was supposed", to: "Then we were supposed", box: [0.056, 0.632, 0.875, 0.045] },
          { kind: "spelling", issue: "Missing possessive apostrophe", from: "Gabes dad", to: "Gabe’s dad", box: [0.053, 0.673, 0.861, 0.044] },
          { kind: "spelling", issue: "Spelling error", from: "alot", to: "a lot", box: [0.053, 0.754, 0.891, 0.045] },
        ],
      },
    ],
    essay: {
      summary:
        "The student writes about going to his friend Gabe’s house for his very first sleepover. He describes playing video games, eating hot dogs and popcorn, watching a scary movie about a doll, and laughing until late at night. The story concludes the next morning with pancakes and the student expressing that he wants to do it again.",
      rubric: [
        { title: "Clerical", detail: "The student provides his name and indents his paragraphs, but leaves the date blank and does not include a title.", result: "Partly met" },
        { title: "Grammatical", detail: "The student struggles with possessive apostrophes, capitalization at sentence starts, run-on sentences, and subject-verb agreement.", result: "Partly met" },
        { title: "Composition", detail: "The student tells a clear, chronological narrative with a defined beginning, middle, and end that fulfills the prompt well.", result: "Met" },
      ],
      comment:
        "The student wrote an engaging, complete personal narrative that captures the excitement of his first sleepover with plenty of relatable details. His sequencing is clear and easy to follow from the initial arrival to the morning pancakes. Working on sentence punctuation and possessive apostrophes will help polish his storytelling even further.",
    },
  },
  {
    id: "college",
    label: "Derivation",
    title: "Lagrange multipliers",
    mode: "Detailed",
    seconds: 9,
    alt: "A typed optimization exercise with a handwritten Lagrange-multiplier solution.",
    pages: [
      {
        src: "/demo/grade/college-lagrange.jpg", width: 811, height: 985,
        marks: [{ n: "7", result: "correct", box: [0.093, 0.577, 0.384, 0.113] }],
      },
    ],
    rows: [
      { n: "7", page: 0, result: "correct",
        student: "x = x₀ + (w₀ − wᵀx₀) / ‖w‖² · w",
        correct: "x₀ + (w₀ − wᵀx₀) / ‖w‖₂² · w",
        explanation: "The student correctly set up the Lagrangian, found the stationary point, solved for the Lagrange multiplier, and substituted back to get the optimal solution.",
        steps: [
          { text: "Formulate the Lagrangian using the objective function and equality constraint.", math: "L(x, λ) = ½‖x − x₀‖₂² − λ(wᵀx − w₀)" },
          { text: "Set the gradient with respect to x to zero to find the stationary point.", math: "∇ₓL(x, λ) = (x − x₀) − λw = 0  ⟹  x = x₀ + λw" },
          { text: "Apply the constraint wᵀx = w₀ by multiplying by wᵀ.", math: "wᵀx = wᵀx₀ + λ‖w‖₂² = w₀  ⟹  λ = (w₀ − wᵀx₀) / ‖w‖₂²" },
          { text: "Substitute λ back into the expression for x.", math: "x = x₀ + (w₀ − wᵀx₀) / ‖w‖₂² · w" },
        ] },
    ],
  },
];
