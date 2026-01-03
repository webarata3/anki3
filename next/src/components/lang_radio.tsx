import { LangType } from '@/components/types';

export default function LangRadio({
  label,
  value,
  selectedWord,
  changeLang,
}: {
  label: string;
  value: LangType;
  selectedWord: LangType;
  changeLang: (langType: LangType) => void;
}): React.ReactElement {
  return (
    <span key={value}>
      <input
        type="radio"
        name="language"
        className="radio"
        value={value}
        checked={value === selectedWord}
        onChange={() => changeLang(value)}
        id={value}
      />
      <label htmlFor={value}>
        <span>{label}</span>
      </label>
    </span>
  );
}
