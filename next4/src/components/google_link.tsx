import clsx from 'clsx';
import React from 'react';

export default function GoogleLink({
  word,
  isVisibleWord,
}: {
  word: string;
  isVisibleWord: boolean;
}): React.ReactElement {
  return (
    <a
      href={`https://translate.google.co.jp/?hl=ja&sl=en&tl=ja&text=${word}&op=translate`}
      target="_blank"
      onClick={event => event.stopPropagation()}
      className={clsx('text-blue', { invisible: !isVisibleWord })}
    >
      Google翻訳
    </a>
  );
}
