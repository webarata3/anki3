import clsx from 'clsx';
import { PT_Serif } from 'next/font/google';
import { TfiNewWindow } from 'react-icons/tfi';

const ptSerif = PT_Serif({
  variable: '--font-pt-serif',
  subsets: ['latin'],
  weight: '400',
});

export default function WordCard({
  words,
  isView,
  isEnglish,
}: {
  words: string[];
  isView: boolean;
  isEnglish: boolean;
}): React.ReactElement {
  return (
    <div className={clsx('px-2 py-1', isEnglish && 'flex justify-between')}>
      <div className={clsx(!isView && 'invisible', isEnglish && ptSerif.className)}>
        {words.map((word, index) => (
          <p key={index}>{word}</p>
        ))}
      </div>
      {isEnglish ? (
        <a
          href={`https://translate.google.co.jp/?hl=ja&sl=en&tl=ja&text=${words[0]}&op=translate`}
          target="_blank"
          onClick={event => event.stopPropagation()}
          className={clsx('text-primary flex text-nowrap', !isView && 'invisible')}
        >
          <span className="mr-1">Google翻訳</span>
          <TfiNewWindow />
        </a>
      ) : (
        <></>
      )}
    </div>
  );
}
