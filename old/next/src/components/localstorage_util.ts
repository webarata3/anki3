const getSavedFileNames = (): string[] => {
  const csvNames = localStorage.getItem('csvNames');
  if (csvNames === null) {
    return [];
  }
  return csvNames.split(',');
};

const saveFile = (fileName: string, fileText: string): string[] => {
  const csvNames = getSavedFileNames();
  let newFileName = fileName;

  for (let i = 1; ; i++) {
    if (!csvNames.includes(newFileName)) {
      break;
    }
    newFileName = `${fileName}(${i})`;
  }
  csvNames.push(newFileName);
  csvNames.sort();
  localStorage.setItem('csvNames', csvNames.join(','));
  localStorage.setItem(newFileName, fileText);
  return csvNames;
};

export { getSavedFileNames, saveFile };
