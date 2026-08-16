import SaveFileDialog from '@/app/save_file_dialog';
import { useState } from 'react';

type Props = {
  setCsv: (rawCsv: string, newCsvName: string | null) => void;
  appendCsvName: (newCsvName: string, rawCsv: string) => void;
};

export default function FileUpload({ setCsv, appendCsvName }: Props): React.ReactElement {
  const [uploadCsv, setUploadCsv] = useState<string | null>(null);
  const [isOpenSave, setIsOpenSave] = useState<boolean>(false);
  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files ?? null;
    const file = files === null ? null : files[0];
    if (file === null) return;
    const reader = new FileReader();
    reader.onload = event => {
      const result = event.target?.result;
      if (result === null || typeof result !== 'string') return;
      setUploadCsv(result);
      setCsv(result, null);
    };
    reader.readAsText(file);
  };

  const saveFileAndCloseDialog = (fileName: string) => {
    appendCsvName(fileName, uploadCsv ?? '');
    setUploadCsv(null);
    closeDialog();
  };

  const closeDialog = () => setIsOpenSave(false);
  return (
    <div>
      <input
        type="file"
        data-testid="file-input"
        onChange={handleUpload}
        className="file-input btn-sm"
      />
      <div>
        {uploadCsv !== null && (
          <button className="btn btn-primary btn-sm" onClick={() => setIsOpenSave(true)}>
            保存
          </button>
        )}
      </div>
      <SaveFileDialog
        isOpenSave={isOpenSave}
        closeDialog={closeDialog}
        saveFileAndCloseDialog={saveFileAndCloseDialog}
      />
    </div>
  );
}
