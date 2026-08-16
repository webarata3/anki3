export default function FileName({ fileName }: { fileName: string | null }): React.ReactElement {
  return (
    <>
      {fileName === null ? (
        <div className="m-2">ファイルが選択されていません</div>
      ) : (
        <div className="m-2">{`現在のファイル [ ${fileName} ]`}</div>
      )}
    </>
  );
}
