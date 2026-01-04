import { LANG_TYPE, WordPair } from '@/components/types';
import WordCard from '@/components/word_card';

export default function WordPairCard({
  index,
  clicked,
  handleClick,
  wordPair,
  selectedLang,
}: {
  index: number;
  clicked: boolean;
  handleClick: (index: number) => void;
  wordPair: WordPair;
  selectedLang: 'japanese' | 'english';
}): React.ReactElement {
  return (
    <li className="mb-2 pb-2 border-b" onClick={() => handleClick(index)}>
      <WordCard
        words={wordPair.japanese}
        isView={selectedLang === LANG_TYPE.JAPANESE || clicked}
        isEnglish={false}
      />
      <WordCard
        words={wordPair.english}
        isView={selectedLang === LANG_TYPE.ENGLISH || clicked}
        isEnglish={true}
      />
    </li>
  );
}
