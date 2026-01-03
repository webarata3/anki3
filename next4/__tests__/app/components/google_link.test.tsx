import GoogleLink from '@/components/google_link';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

describe('GoogleLink', () => {
  it('「Google翻訳」というテキストリンクが表示される', () => {
    render(<GoogleLink word="hello" isVisibleWord={true} />);
    const link = screen.getByRole('link', { name: 'Google翻訳' });
    expect(link).toBeInTheDocument();
  });

  it('word を含んだ Google 翻訳の URL になっている', () => {
    render(<GoogleLink word="hello" isVisibleWord={true} />);
    const link = screen.getByRole('link', { name: 'Google翻訳' });
    expect(link).toHaveAttribute(
      'href',
      'https://translate.google.co.jp/?hl=ja&sl=en&tl=ja&text=hello&op=translate',
    );
  });

  it('isVisibleWord=true のとき invisible クラスが付かない', () => {
    render(<GoogleLink word="hello" isVisibleWord={true} />);
    const link = screen.getByRole('link', { name: 'Google翻訳' });
    expect(link).not.toHaveClass('invisible');
  });

  it('isVisibleWord=false のとき invisible クラスが付く', () => {
    render(<GoogleLink word="hello" isVisibleWord={false} />);
    const link = screen.getByRole('link', { name: 'Google翻訳' });
    expect(link).toHaveClass('invisible');
  });

  it('クリック時に event.stopPropagation が呼ばれる', () => {
    const { getByRole } = render(<GoogleLink word="hello" isVisibleWord={true} />);
    const link = getByRole('link', { name: 'Google翻訳' });

    const clickEvent = new MouseEvent('click', { bubbles: true });
    const stopPropagation = jest.spyOn(clickEvent, 'stopPropagation');

    link.dispatchEvent(clickEvent);
    expect(stopPropagation).toHaveBeenCalled();
  });
});
