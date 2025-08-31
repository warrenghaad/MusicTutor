import * as Tone from 'tone';

export class ChordPlayer {
  private synth: Tone.PolySynth;
  private isInitialized = false;

  constructor() {
    this.synth = new Tone.PolySynth().toDestination();
  }

  async initialize() {
    if (!this.isInitialized) {
      await Tone.start();
      this.isInitialized = true;
    }
  }

  // Convert chord symbols to actual notes
  private getChordNotes(chordSymbol: string): string[] {
    const chordMap: { [key: string]: string[] } = {
      'C': ['C4', 'E4', 'G4'],
      'Cmaj7': ['C4', 'E4', 'G4', 'B4'],
      'CΔ7#11': ['C4', 'E4', 'G4', 'B4', 'F#5'],
      'Dm7': ['D4', 'F4', 'A4', 'C5'],
      'G7': ['G4', 'B4', 'D5', 'F5'],
      'F': ['F4', 'A4', 'C5'],
      'Am': ['A4', 'C5', 'E5'],
      'Db': ['Db4', 'F4', 'Ab4'],
      'Dbmaj7': ['Db4', 'F4', 'Ab4', 'C5'],
      'Ab': ['Ab4', 'C5', 'Eb5'],
      'Bb': ['Bb4', 'D5', 'F5'],
      'Eb': ['Eb4', 'G4', 'Bb4'],
      'F#7alt': ['F#4', 'A#4', 'C#5', 'E5'],
      'Em': ['E4', 'G4', 'B4'],
      'Gb': ['Gb4', 'Bb4', 'Db5']
    };

    return chordMap[chordSymbol] || ['C4', 'E4', 'G4']; // Default to C major
  }

  async playChord(chordSymbol: string, duration: string = '1n') {
    await this.initialize();
    const notes = this.getChordNotes(chordSymbol);
    this.synth.triggerAttackRelease(notes, duration);
  }

  async playProgression(chords: string[], tempo: number = 120, chordDuration: string = '1n') {
    await this.initialize();
    
    Tone.Transport.bpm.value = tempo;
    
    let time = 0;
    chords.forEach((chord, index) => {
      Tone.Transport.schedule((time) => {
        const notes = this.getChordNotes(chord);
        this.synth.triggerAttackRelease(notes, chordDuration, time);
      }, `${index}:0:0`);
    });

    Tone.Transport.start();
    
    // Stop transport after progression completes
    setTimeout(() => {
      Tone.Transport.stop();
      Tone.Transport.cancel();
    }, (chords.length * (60000 / tempo)) + 1000);
  }

  stop() {
    Tone.Transport.stop();
    Tone.Transport.cancel();
  }

  dispose() {
    this.synth.dispose();
    Tone.Transport.stop();
  }
}

export const audioEngine = new ChordPlayer();