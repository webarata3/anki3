'use client';

import CsvFile from '@/components/csv_file';
import FileName from '@/components/file_name';
import Footer from '@/components/footer';
import Header from '@/components/header';
import LangSelect from '@/components/lang_select';
import { saveFile } from '@/components/localstorage_util';
import SavedFile from '@/components/saved_file';
import { CsvReader, LANG_TYPE, LangType, WordPair } from '@/components/types';
import WordPairCard from '@/components/word_pair_card';
import React, { useEffect } from 'react';

export default function Home(): React.ReactElement {
  const [selectedLang, setSelectedLang] = React.useState<LangType>(LANG_TYPE.JAPANESE);
  const [fileName, setFileName] = React.useState<string | null>(null);
  const [wordPairs, setWordPairs] = React.useState<WordPair[] | null>(null);
  const [fileNames, setFileNames] = React.useState<string[]>([]);
  const [clickedIndexes, setClickedIndexes] = React.useState<boolean[]>([]);

  const setText = (text: string, fileName: string, isInit = false): void => {
    const csvReader = new CsvReader(text);
    const tempWordPairs = csvReader.readWordPairs();
    setWordPairs(tempWordPairs);
    const initialClickedIndexes: boolean[] = Array(tempWordPairs.length).fill(false);
    if (isInit) {
      const tempClickedIndexes = localStorage.getItem('clickedIndexes');
      if (tempClickedIndexes === null) {
        setClickedIndexes(initialClickedIndexes);
      } else {
        const clickedArray = tempClickedIndexes.split('').map(v => v === '1');
        setClickedIndexes(clickedArray);
      }
    } else {
      localStorage.setItem('lastOpenedFile', fileName);
      setClickedIndexes(initialClickedIndexes);
    }
    setFileName(fileName);
  };

  const setNewFile = (text: string, fileName: string): void => {
    const newCsvNames = saveFile(fileName, text);
    setText(text, fileName);
    setFileNames(newCsvNames);
  };

  const changeLang = (langType: LangType): void => {
    setSelectedLang(langType);
  };

  useEffect(() => {
    const csvNames = localStorage.getItem('csvNames');
    if (csvNames === null) {
      setFileNames([]);
      return;
    }
    setFileNames(csvNames.split(','));
    const lastOpenedFile = localStorage.getItem('lastOpenedFile');
    if (lastOpenedFile !== null) {
      setText(localStorage.getItem(lastOpenedFile) || '', lastOpenedFile, true);
    }
  }, []);

  const handleClick = (index: number): void => {
    const newClickedIndexes = [...clickedIndexes];
    newClickedIndexes[index] = !newClickedIndexes[index];
    setClickedIndexes(newClickedIndexes);
    localStorage.setItem('clickedIndexes', newClickedIndexes.map(v => (v ? '1' : '0')).join(''));
  };

  return (
    <section>
      <Header />
      <div className="mb-12">
        <SavedFile setText={setText} fileNames={fileNames} />
        <CsvFile setNewFile={setNewFile} />
        <FileName fileName={fileName} />
        <LangSelect selectedWord={selectedLang} changeLang={changeLang} />
        {wordPairs !== null && (
          <ul>
            {wordPairs.map((pair, index) => (
              <WordPairCard
                key={index}
                index={index}
                clicked={clickedIndexes[index]}
                handleClick={handleClick}
                wordPair={pair}
                selectedLang={selectedLang}
              />
            ))}
          </ul>
        )}
      </div>
      <Footer />
    </section>
  );
}
