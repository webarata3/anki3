import { useEffect, useState } from "react";
import Dialog from "./dialog";
import { CsvReader, WordPair } from "./types";

type Props = {
  viewWordPairs: (newWordPairs: WordPair[], newCsvName: string | null) => void;
  wordPairs: WordPair[] | null;
  csvName: string | null;
};

const SavedFile = ({
  viewWordPairs,
  wordPairs,
  csvName,
}: Props): React.ReactElement => {
  const [csvNames, setCsvNames] = useState<string[] | null>(null);
  const [isOpenSave, setIsOpenSave] = useState<boolean>(false);

  const readCsv = (csv: string) => {
    const csvReader = new CsvReader(csv);
    const pairs = csvReader.readWordPairs();

    viewWordPairs(pairs, csv);
  };

  useEffect(() => {
    const csvNames = localStorage.getItem("csvNames");
    if (csvNames === null) {
      setCsvNames([]);
      return;
    }
    setCsvNames(csvNames.split(","));
  }, []);

  return (
    <>
      {csvNames === null ? (
        <div>Loading...</div>
      ) : csvNames.length === 0 ? (
        <div>保存済みデータなし</div>
      ) : (
        <div>aaa</div>
      )}
      {wordPairs !== null && csvName === null && (
        <button className="button-positive" onClick={() => setIsOpenSave(true)}>
          保存
        </button>
      )}
      <Dialog isOpen={isOpenSave}>
        <div className="relative">
          <input
            type="text"
            id="floating_outlined"
            className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
          />
          <label
            htmlFor="floating_outlined"
            className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
          >
            保存するファイル名
          </label>
        </div>
        <button
          className="button-positive"
          onClick={() => {
            setIsOpenSave(false);
          }}
        >
          OK
        </button>
        <button
          className="button-negative"
          onClick={() => {
            setIsOpenSave(false);
          }}
        >
          キャンセル
        </button>
      </Dialog>
    </>
  );
};

export default SavedFile;
