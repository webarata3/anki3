type Props = {
  setNewFile: (text: string, fileName: string) => void;
};

const cutExt = (fileName: string): string => {
  const lastDotIndex = fileName.lastIndexOf('.');
  if (lastDotIndex === -1) {
    return fileName;
  }
  return fileName.substring(0, lastDotIndex);
};

export default function CsvFile({ setNewFile }: Props): React.ReactElement {
  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files ?? null;
    const file = files === null ? null : files[0];
    if (file === null) return;
    const reader = new FileReader();
    reader.onload = event => {
      const result = event.target?.result;
      if (result === null || typeof result !== 'string') return;
      const fileName = cutExt(file.name);
      setNewFile(result, fileName);
    };
    reader.readAsText(file);
  };

  return (
    <div className="m-2">
      <input type="file" className="file-input" onChange={handleUpload} />
    </div>
  );
}
