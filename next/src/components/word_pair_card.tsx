import { LANG_TYPE, WordPair } from '@/components/types';
import WordCard from '@/components/word_card';
import { useState } from 'react';

export default function WordPairCard({
  wordPair,
  selectedLang,
}: {
  wordPair: WordPair;
  selectedLang: 'japanese' | 'english';
}): React.ReactElement {
  const [clicked, setClicked] = useState<boolean>(false);

  const handleClick = () => {
    setClicked(!clicked);
  };

  return (
    <li className="mb-2 pb-2 border-b" onClick={handleClick}>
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
