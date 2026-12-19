'use client';

import CsvFile from '@/components/csv_file';
import FileName from '@/components/file_name';
import Footer from '@/components/footer';
import Header from '@/components/header';
import LangSelect from '@/components/lang_select';
import { localStorageService } from '@/components/local_storage_service';
import { saveFile } from '@/components/localstorage_util';
import SavedFile from '@/components/saved_file';
import { CsvReader, LANG_TYPE, LangType, WordPair } from '@/components/types';
import WordPairCard from '@/components/word_pair_card';
import React, { useEffect, useState } from 'react';

export default function Home(): React.ReactElement {
  const [selectedLang, setSelectedLang] = useState<LangType>(LANG_TYPE.JAPANESE);
  const [fileName, setFileName] = useState<string | null>(null);
  const [wordPairs, setWordPairs] = useState<WordPair[] | null>(null);
  const [fileNames, setFileNames] = useState<string[]>([]);
  const [clickedIndexes, setClickedIndexes] = useState<boolean[]>([]);

  const setText = (text: string, fileName: string, isInit = false): void => {
    const csvReader = new CsvReader(text);
    const tempWordPairs = csvReader.readWordPairs();
    setWordPairs(tempWordPairs);
    const initialClickedIndexes: boolean[] = Array(tempWordPairs.length).fill(false);
    if (isInit) {
      const tempClickedIndexes = localStorageService.loadClickedIndexes();
      setClickedIndexes(tempClickedIndexes ?? initialClickedIndexes);
    } else {
      localStorageService.saveLastOpenedFile(fileName);
      localStorageService.saveClickedIndexes(initialClickedIndexes);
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
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      const csvNames = localStorageService.loadCsvNames();
      setFileNames(csvNames);
      if (csvNames.length === 0) return;
      const lastOpenedFile = localStorageService.loadLastOpendFile();
      if (lastOpenedFile !== null) {
        setText(localStorageService.loadCsv(lastOpenedFile), lastOpenedFile, true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleClick = (index: number): void => {
    const newClickedIndexes = [...clickedIndexes];
    newClickedIndexes[index] = !newClickedIndexes[index];
    setClickedIndexes(newClickedIndexes);
    localStorageService.saveClickedIndexes(newClickedIndexes);
  };

  return (
    <section>
      <Header />
      <div className="mb-12">
        <SavedFile setText={setText} fileNames={fileNames} />
        <CsvFile setNewFile={setNewFile} />
        <FileName fileName={fileName} />
        <LangSelect selectedWord={selectedLang} changeLang={changeLang} />
        <div>
          <button
            className="btn"
            onClick={() => setClickedIndexes(Array(clickedIndexes.length).fill(false))}
          >
            チェックをすべて外す
          </button>
        </div>
        {wordPairs !== null && (
          <ul className="border-t-1">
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
