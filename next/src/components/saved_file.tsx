import FileList from '@/components/file_list';

type Props = {
  setText: (text: string, fileName: string) => void;
  fileNames: string[];
};

export default function SavedFile({ setText, fileNames }: Props): React.ReactElement {
  const readCsv = (fileName: string) => {
    const csvText = localStorage.getItem(fileName);
    if (csvText === null) {
      return;
    }
    setText(csvText, fileName);
  };

  const handleOk = (index: number) => {
    readCsv(fileNames![index]);
  };

  return (
    <div className="m-2">
      {fileNames === null ? (
        <div>Loading...</div>
      ) : fileNames.length === 0 ? (
        <div>保存済みデータはありません。ファイルを選択してください。</div>
      ) : (
        <div>
          <FileList fileNames={fileNames} handleOk={handleOk} />
        </div>
      )}
    </div>
  );
}
