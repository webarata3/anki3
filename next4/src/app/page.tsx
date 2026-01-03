'use client';

import CsvFile from '@/components/csv_file';
import { WordPair, WordType, WordTypes } from '@/components/types';
import ViewWord from '@/components/view_word';
import { useState } from 'react';

export default function Home(): React.ReactElement {
  const [selectedWord, setSelectedWord] = useState<WordType>(WordType.JPANANESE);
  const [wordPairs, setWordPairs] = useState<WordPair[] | null>(null);
  const [viewWords, setViewWords] = useState<boolean[]>([]);

  const changeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
    const wordType = WordTypes.filter(type => type === event.target.value);
    if (wordType.length === 0) return;
    setSelectedWord(wordType[0]);
    setViewWords(new Array(wordPairs === null ? 0 : wordPairs.length).fill(false));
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

  const viewWordPairs = (newWordPairs: WordPair[]) => {
    setWordPairs(newWordPairs);
    setViewWords(new Array(newWordPairs.length).fill(false));
  };

  return (
    <section className="p-2">
      <CsvFile viewWordPairs={viewWordPairs} />
      {wordPairs === null ? (
        <p>Upload a CSV file to get started.</p>
      ) : (
        <>
          <div>
            {WordTypes.map(wordType => {
              return (
                <span key={wordType}>
                  <input
                    type="radio"
                    name="language"
                    value={wordType}
                    checked={wordType === selectedWord}
                    onChange={changeValue}
                    className="radio me-1"
                    id={wordType}
                  />
                  <label htmlFor={wordType} className="me-2">
                    <span>{wordType}</span>
                  </label>
                </span>
              );
            })}
            <button className="btn btn-sm" onClick={sortRandom}>
              ランダムに並べ替え
            </button>
          </div>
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
                <ViewWord
                  isEnglish={false}
                  words={japanese}
                  isVisibleWord={selectedWord === WordType.JPANANESE || viewWords[index]}
                />
                <ViewWord
                  isEnglish={true}
                  words={english}
                  isVisibleWord={selectedWord === WordType.ENGLISH || viewWords[index]}
                />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
