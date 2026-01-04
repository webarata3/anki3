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

  const setText = (text: string, fileName: string): void => {
    const csvReader = new CsvReader(text);
    setWordPairs(csvReader.readWordPairs());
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
  }, []);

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
              <WordPairCard wordPair={pair} selectedLang={selectedLang} key={index} />
            ))}
          </ul>
        )}
      </div>
      <Footer />
    </section>
  );
}
