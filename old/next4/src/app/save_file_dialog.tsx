import Dialog from '@/components/dialog';
import { useState } from 'react';

interface Props {
  isOpenSave: boolean;
  saveFileAndCloseDialog: (fileName: string) => void;
  closeDialog: () => void;
}

export default function SaveFileDialog({
  isOpenSave,
  saveFileAndCloseDialog,
  closeDialog,
}: Props): React.ReactElement {
  const [dialogErrorMessage, setDialogErrorMessage] = useState<string | null>(null);
  const [inputFileName, setInputFileName] = useState<string>('');

  const clickOkButton = () => {
    if (inputFileName.trim().length === 0) {
      setDialogErrorMessage('ファイル名を入力してください');
      return;
    }
    const fileName = inputFileName.trim();
    setInputFileName('');
    setDialogErrorMessage(null);
    console.log(fileName);
    saveFileAndCloseDialog(fileName);
  };

  return (
    <Dialog isOpen={isOpenSave}>
      <label className="floating-label">
        <span>保存するファイル名</span>
        <input
          type="text"
          placeholder="保存するファイル名"
          className={`input input-md mb-1${dialogErrorMessage === null ? '' : ' input-error'}`}
          onChange={event => setInputFileName(event.target.value)}
          value={inputFileName}
        />
      </label>
      {dialogErrorMessage ?? <div className="text-red-500 text-sm mb-1">{dialogErrorMessage}</div>}
      <button className="btn btn-sm" onClick={clickOkButton}>
        OK
      </button>
      <button className="btn btn-sm ms-1" onClick={closeDialog}>
        キャンセル
      </button>
    </Dialog>
  );
}
