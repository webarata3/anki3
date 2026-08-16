import LangRadio from '@/components/lang_radio';
import { LANG_TYPE, LangType } from '@/components/types';

type RadioProp = {
  label: string;
  value: LangType;
};

const radioProps: RadioProp[] = [
  { label: 'Japanese', value: LANG_TYPE.JAPANESE },
  { label: 'English', value: LANG_TYPE.ENGLISH },
];

export default function LangSelect({
  selectedWord,
  changeLang,
}: {
  selectedWord: LangType;
  changeLang: (langType: LangType) => void;
}): React.ReactElement {
  return (
    <div className="flex gap-x-4 m-2">
      {radioProps.map(radio => {
        return (
          <LangRadio
            key={radio.value}
            label={radio.label}
            value={radio.value}
            selectedWord={selectedWord}
            changeLang={changeLang}
          />
        );
      })}
    </div>
  );
}
