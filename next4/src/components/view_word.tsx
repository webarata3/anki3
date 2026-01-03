import clsx from 'clsx';
import React from 'react';
import GoogleLink from './google_link';

export default function ViewWord({
  isEnglish,
  words,
  isVisibleWord,
}: {
  isEnglish: boolean;
  words: string[];
  isVisibleWord: boolean;
}): React.ReactElement {
  return (
    <div
      className={clsx('px-2', 'py-1', {
        'flex justify-between': isEnglish,
      })}
    >
      <div className={clsx({ invisible: !isVisibleWord })}>
        {words.map((word, index) => (
          <p key={index}>{word}</p>
        ))}
      </div>
      {isEnglish && <GoogleLink word={words[0]} isVisibleWord={isVisibleWord} />}
    </div>
  );
}
