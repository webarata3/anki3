export default function FileName({ fileName }: { fileName: string | null }): React.ReactElement {
  return (
    <>
      {fileName === null ? (
        <div>ファイルが選択されていません</div>
      ) : (
        <div>{`現在のファイル [ ${fileName} ]`}</div>
      )}
    </>
  );
}
