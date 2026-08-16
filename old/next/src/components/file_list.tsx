import { useState } from 'react';

type Props = {
  fileNames: string[];
  handleOk: (selectedIndex: number) => void;
};

export default function FileList({ fileNames, handleOk }: Props): React.ReactElement {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const changeSelect = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    const index = Number(e.target.value) - 1;
    if (isNaN(index) || index < 0 || index >= fileNames.length) {
      setSelectedIndex(null);
      return;
    }
    setSelectedIndex(index);
  };

  return (
    <div className="flex gap-x-2">
      <div className="relative flex-1">
        <select className="select text-black" onChange={changeSelect}>
          <option value="0">ファイルを選択してください</option>
          {fileNames.map((name, index) => (
            <option key={name} value={index + 1}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <button
        className="btn btn-primary"
        disabled={selectedIndex === null}
        onClick={() => {
          if (selectedIndex === null) return;
          handleOk(selectedIndex);
        }}
      >
        開く
      </button>
    </div>
  );
}
