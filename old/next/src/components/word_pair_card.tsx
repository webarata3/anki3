import { LANG_TYPE, WordPair } from '@/components/types';
import WordCard from '@/components/word_card';
import clsx from 'clsx';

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
    <li
      className={clsx('py-2 border-b', clicked && 'bg-secondary/10')}
      onClick={() => handleClick(index)}
    >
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
