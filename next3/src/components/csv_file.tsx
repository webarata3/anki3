import { CsvReader, WordPair } from './types';

type Props = {
  viewWordPairs: (newWordPairs: WordPair[], newCsvName: string | null) => void;
};

const CsvFile = ({ viewWordPairs }: Props): React.ReactElement => {
  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files ?? null;
    const file = files === null ? null : files[0];
    if (file === null) return;
    const reader = new FileReader();
    reader.onload = event => {
      const result = event.target?.result;
      if (result === null || typeof result !== 'string') return;
      readCsv(result);
    };
    reader.readAsText(file);
  };

  const readCsv = (csv: string) => {
    const csvReader = new CsvReader(csv);
    const pairs = csvReader.readWordPairs();

    viewWordPairs(pairs, null);
  };

  return (
    <div>
      <input type="file" onChange={handleUpload} />
    </div>
  );
};

export default CsvFile;
