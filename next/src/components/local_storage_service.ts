export const localStorageService = {
  loadCsvNames(): string[] {
    const csvNames = localStorage.getItem('csvNames');
    if (csvNames === null) {
      return [];
    }
    return csvNames.split(',');
  },
  loadLastOpendFile(): string | null {
    return localStorage.getItem('lastOpenedFile');
  },
  saveLastOpenedFile(fileName: string): void {
    localStorage.setItem('lastOpenedFile', fileName);
  },
  loadClickedIndexes(): boolean[] | null {
    const tempClickedIndexes = localStorage.getItem('clickedIndexes');
    if (tempClickedIndexes === null) return null;
    return tempClickedIndexes.split('').map(v => v === '1');
  },
  saveClickedIndexes(clickedIndexes: boolean[]): void {
    localStorage.setItem('clickedIndexes', clickedIndexes.map(v => (v ? '1' : '0')).join(''));
  },
  loadCsv(fileName: string): string {
    return localStorage.getItem(fileName) ?? '';
  },
  reset() {
    localStorage.clear();
  },
};
