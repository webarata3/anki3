import { useState } from 'react';
import Dialog from './dialog';
import SelectFile from './select_file';

type Props = {
  setCsv: (rawCsv: string, newCsvName: string | null) => void;
  csvNames: string[] | null;
};

export default function SavedFile({ setCsv, csvNames }: Props): React.ReactElement {
  const [isOpenRead, setIsOpenRead] = useState<boolean>(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  return (
    <>
      {csvNames === null ? (
        <div>Loading...</div>
      ) : csvNames.length === 0 ? (
        <div>保存済みデータなし</div>
      ) : (
        <>
          <div>
            <button className="btn btn-sm" onClick={() => setIsOpenRead(true)}>
              保存済みデータの読み込み
            </button>
            <Dialog isOpen={isOpenRead}>
              <div>
                <SelectFile csvNames={csvNames} setIndex={index => setSelectedIndex(index)} />
              </div>
              <button
                className="btn btn-sm"
                onClick={() => {
                  const csv = localStorage.getItem(csvNames[selectedIndex]) ?? '';

                  setCsv(csv, csvNames[selectedIndex]);
                  setIsOpenRead(false);
                }}
              >
                開く
              </button>
              <button className="btn btn-sm ms-1" onClick={() => setIsOpenRead(false)}>
                キャンセル
              </button>
            </Dialog>
          </div>
        </>
      )}
    </>
  );
}
