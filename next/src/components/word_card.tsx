'use client';

import clsx from 'clsx';
import { PT_Serif } from 'next/font/google';
import { useEffect, useRef, useState } from 'react';
import { IoCheckmark, IoCopyOutline } from 'react-icons/io5';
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
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async (event: React.MouseEvent<HTMLButtonElement>): Promise<void> => {
    event.stopPropagation();
    if (!isView) return;
    try {
      await navigator.clipboard.writeText(words.join('\n'));
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch {
      // クリップボードへの書き込みに失敗した場合は状態を更新しない
    }
  };

  return (
    <div className={clsx('px-2 py-1', isEnglish && 'flex justify-between')}>
      <div className={clsx(!isView && 'invisible', isEnglish && ptSerif.className)}>
        {words.map((word, index) => (
          <p key={index}>
            {word}
            {isEnglish && index === words.length - 1 && (
              <button
                type="button"
                onClick={handleCopy}
                disabled={!isView}
                aria-label="英文をコピー"
                title="英文をコピー"
                className="ml-1.5 inline-flex items-center align-middle text-base-content/60 hover:text-primary cursor-pointer"
              >
                {copied ? <IoCheckmark className="text-success" /> : <IoCopyOutline />}
              </button>
            )}
          </p>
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
