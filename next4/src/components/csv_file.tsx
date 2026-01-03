import { useEffect, useState } from 'react';
import FileUpload from './file_upload';
import SavedFile from './saved_file';
import { CsvReader, WordPair } from './types';

type Props = {
  viewWordPairs: (wordPairs: WordPair[]) => void;
};

export default function CsvFile({ viewWordPairs }: Props): React.ReactElement {
  const [csvNames, setCsvNames] = useState<string[] | null>(null);

  const setCsv = (rawCsv: string, newCsvName: string | null) => {
    const csvReader = new CsvReader(rawCsv);
    const pairs = csvReader.readWordPairs();
    viewWordPairs(pairs);
  };

  const appendCsvName = (newCsvName: string, rawCsv: string) => {
    const currentCsvNames = localStorage.getItem('csvNames');

    const newCsvNames = currentCsvNames ? `${currentCsvNames},${newCsvName}` : newCsvName;
    localStorage.setItem('csvNames', newCsvNames);
    localStorage.setItem(newCsvName, rawCsv ?? '');
    setCsvNames(newCsvNames.split(','));
  };

  useEffect(() => {
    const rawCsvNames = localStorage.getItem('csvNames');
    setCsvNames(rawCsvNames === null ? null : rawCsvNames.split(','));
  }, []);

  return (
    <>
      <FileUpload setCsv={setCsv} appendCsvName={appendCsvName} />
      <SavedFile setCsv={setCsv} csvNames={csvNames} />
    </>
  );
}
