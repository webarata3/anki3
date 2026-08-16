'use client';

import CsvFile from '@/components/csv_file';
import SavedFile from '@/components/saved_file';
import { WordPair } from '@/components/types';
import { PT_Serif } from 'next/font/google';
import { useState } from 'react';

const ptSerif = PT_Serif({
  variable: '--font-pt-serif',
  subsets: ['latin'],
  weight: '400',
});

const WordType = {
  JPANANESE: 'japanese',
  ENGLISH: 'english',
} as const;

type WordType = (typeof WordType)[keyof typeof WordType];
const WordTypes = Object.values(WordType);

type RadioProp = {
  label: string;
  value: WordType;
};

const Home = (): React.ReactElement => {
  const [selectedWord, setSelectedWord] = useState<WordType>(WordType.JPANANESE);
  const [csvName, setCsvName] = useState<string | null>(null);
  const [wordPairs, setWordPairs] = useState<WordPair[] | null>(null);
  const [viewWords, setViewWords] = useState<boolean[]>([]);

  const radioProps: RadioProp[] = [
    { label: 'Japanese', value: WordType.JPANANESE },
    { label: 'English', value: WordType.ENGLISH },
  ];

  const changeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
    const wordType = WordTypes.filter(type => type === event.target.value);
    if (wordType.length === 0) return;
    setSelectedWord(wordType[0]);
    setViewWords(new Array(wordPairs === null ? 0 : wordPairs.length).fill(false));
  };

  const viewWord = (isEnglish: boolean, words: string[], isTarget: boolean, index: number) => {
    const isView = isTarget ? true : viewWords[index];
    return (
      <div className={`px-2 py-1${isEnglish ? ' flex justify-between' : ''}`}>
        <div className={`${isView ? '' : ' invisible'} ${isEnglish ? ptSerif.className : ''}`}>
          {words.map((word, index) => (
            <p key={index}>{word}</p>
          ))}
        </div>
        {isEnglish ? (
          <a
            href={`https://translate.google.co.jp/?hl=ja&sl=en&tl=ja&text=${words[0]}&op=translate`}
            target="_blank"
            onClick={event => event.stopPropagation()}
            className={`text-blue${isView ? '' : ' invisible'}`}
          >
            Google翻訳
          </a>
        ) : (
          <></>
        )}
      </div>
    );
  };

  const sortRandom = () => {
    if (wordPairs === null) return;
    const newPairs = [...wordPairs];
    for (let i = newPairs.length - 1; i > 0; i--) {
      const r = Math.floor(Math.random() * (i + 1));
      [newPairs[i], newPairs[r]] = [newPairs[r], newPairs[i]];
    }
    setWordPairs(newPairs);
  };

  const viewWordPairs = (newWordPairs: WordPair[], newCsvName: string | null) => {
    setWordPairs(newWordPairs);
    setViewWords(new Array(newWordPairs.length).fill(false));
    setCsvName(newCsvName);
  };

  return (
    <section>
      <CsvFile viewWordPairs={viewWordPairs} />
      <SavedFile viewWordPairs={viewWordPairs} wordPairs={wordPairs} csvName={csvName} />
      {wordPairs === null ? (
        <p>Upload a CSV file to get started.</p>
      ) : (
        <>
          {radioProps.map(radio => {
            return (
              <span key={radio.value}>
                <input
                  type="radio"
                  name="language"
                  value={radio.value}
                  checked={radio.value === selectedWord}
                  onChange={changeValue}
                  id={radio.value}
                />
                <label htmlFor={radio.value}>
                  <span>{radio.label}</span>
                </label>
              </span>
            );
          })}
          <button className="button-positive ml-2" onClick={sortRandom}>
            ランダムに並べ替え
          </button>
          <ul>
            {wordPairs.map(({ key, japanese, english }, index) => (
              <li
                key={key}
                className="mb-2 pb-2 border-b"
                onClick={() =>
                  setViewWords(prev =>
                    prev.map((viewWord, i) => (i === index ? !viewWord : viewWord)),
                  )
                }
              >
                {viewWord(false, japanese, selectedWord === WordType.JPANANESE, index)}
                {viewWord(true, english, selectedWord === WordType.ENGLISH, index)}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
};

export default Home;
