export const NOTES = [
  "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"
];

export const CHORD_QUALITIES = [
  { value: "major", label: "Major" },
  { value: "minor", label: "Minor" },
  { value: "dominant7", label: "Dominant 7" },
  { value: "minor7", label: "Minor 7" },
  { value: "major7", label: "Major 7" },
  { value: "diminished", label: "Diminished" },
  { value: "augmented", label: "Augmented" },
  { value: "sus2", label: "Sus2" },
  { value: "sus4", label: "Sus4" },
];

export const INTERVALS = {
  unison: 0,
  minorSecond: 1,
  majorSecond: 2,
  minorThird: 3,
  majorThird: 4,
  perfectFourth: 5,
  tritone: 6,
  perfectFifth: 7,
  minorSixth: 8,
  majorSixth: 9,
  minorSeventh: 10,
  majorSeventh: 11,
  octave: 12,
};

export const SCALES = {
  major: [0, 2, 4, 5, 7, 9, 11],
  naturalMinor: [0, 2, 3, 5, 7, 8, 10],
  pentatonicMajor: [0, 2, 4, 7, 9],
  pentatonicMinor: [0, 3, 5, 7, 10],
  blues: [0, 3, 5, 6, 7, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
};

export function transposeNote(note: string, semitones: number): string {
  const noteIndex = NOTES.indexOf(note);
  if (noteIndex === -1) return note;
  
  const newIndex = (noteIndex + semitones + 12) % 12;
  return NOTES[newIndex];
}

export function buildChord(root: string, quality: string): string[] {
  const rootIndex = NOTES.indexOf(root);
  if (rootIndex === -1) return [];

  const patterns: { [key: string]: number[] } = {
    major: [0, 4, 7],
    minor: [0, 3, 7],
    dominant7: [0, 4, 7, 10],
    minor7: [0, 3, 7, 10],
    major7: [0, 4, 7, 11],
    diminished: [0, 3, 6],
    augmented: [0, 4, 8],
    sus2: [0, 2, 7],
    sus4: [0, 5, 7],
  };

  const pattern = patterns[quality];
  if (!pattern) return [];

  return pattern.map(interval => {
    const noteIndex = (rootIndex + interval) % 12;
    return NOTES[noteIndex];
  });
}

export function getIntervalName(semitones: number): string {
  const intervalNames: { [key: number]: string } = {
    0: "Unison",
    1: "Minor 2nd",
    2: "Major 2nd",
    3: "Minor 3rd",
    4: "Major 3rd",
    5: "Perfect 4th",
    6: "Tritone",
    7: "Perfect 5th",
    8: "Minor 6th",
    9: "Major 6th",
    10: "Minor 7th",
    11: "Major 7th",
    12: "Octave",
  };

  return intervalNames[semitones] || `${semitones} semitones`;
}

export function generateScale(root: string, scaleType: keyof typeof SCALES): string[] {
  const rootIndex = NOTES.indexOf(root);
  if (rootIndex === -1) return [];

  const pattern = SCALES[scaleType];
  return pattern.map(interval => {
    const noteIndex = (rootIndex + interval) % 12;
    return NOTES[noteIndex];
  });
}
