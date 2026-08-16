const LANG_TYPE = {
  JAPANESE: 'japanese',
  ENGLISH: 'english',
} as const;

type LangType = (typeof LANG_TYPE)[keyof typeof LANG_TYPE];
const LangTypes = Object.values(LANG_TYPE);

type WordPair = {
  key: number;
  japanese: string[];
  english: string[];
};

class CsvReader {
  private csv: string;
  private index: number;

  constructor(csv: string) {
    this.csv = csv;
    this.index = 0;
  }

  public readWordPairs(): WordPair[] {
    const wordPairs: WordPair[] = [];
    while (true) {
      const wordPair = this.readWordPair();
      if (wordPair === null) break;
      wordPairs.push(wordPair);
    }
    return wordPairs;
  }

  private readWordPair(): WordPair | null {
    const japanese = this.readWord(false);
    if (japanese === null) return null;
    const english = this.readWord(true);
    if (english === null) return null;
    return { key: this.index, japanese, english };
  }

  private readWord(isEnglish: boolean): string[] | null {
    if (this.csv.length <= this.index) return null;
    if (this.csv[this.index] === '"') {
      this.index++;
      const end = this.csv.indexOf('"', this.index);
      if (end === -1) return null;
      const word = this.csv.slice(this.index, end);
      this.index = end + 2;
      return word.split('\n');
    }
    const end = this.csv.indexOf(isEnglish ? '\n' : ',', this.index);
    if (end === -1) return null;
    const word = this.csv.slice(this.index, end);
    this.index = end + 1;
    return word.split('\n');
  }
}
export type { LangType, LangTypes, WordPair };

export { CsvReader, LANG_TYPE };
