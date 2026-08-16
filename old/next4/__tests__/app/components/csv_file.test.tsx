import CsvFile from '@/components/file_upload';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

describe('CsvFile', () => {
  it('ファイルをアップロードしたとき setCsv が呼ばれる', async () => {
    const setCsv = jest.fn();

    // FileReader をモック化
    const mockReadAsText = jest.fn(function (this: FileReader, file: Blob) {
      if (this.onload) {
        this.onload({ target: { result: 'id,name\n1,Alice' } } as any);
      }
    });

    (window as any).FileReader = jest.fn(() => ({
      readAsText: mockReadAsText,
      onload: null,
    }));

    render(<CsvFile setCsv={setCsv} />);

    const input = screen.getByTestId('file-input');

    const file = new File(['dummy'], 'test.csv', { type: 'text/csv' });

    fireEvent.change(input, {
      target: { files: [file] },
    });

    await waitFor(() => {
      expect(setCsv).toHaveBeenCalledWith('id,name\n1,Alice', null);
    });
  });

  it('ファイルが選択されなかった場合 setCsv は呼ばれない', () => {
    const setCsv = jest.fn();
    render(<CsvFile setCsv={setCsv} />);
    const input = screen.getByTestId('file-input');

    // files: null を渡す
    fireEvent.change(input, { target: { files: null } });

    expect(setCsv).not.toHaveBeenCalled();
  });
});
