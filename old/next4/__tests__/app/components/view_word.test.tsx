import ViewWord from '@/components/view_word';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

describe('ViewWord コンポーネント', () => {
  it('isEnglish=false のとき GoogleLink を表示せず、words をそのまま表示する', () => {
    render(<ViewWord isEnglish={false} words={['りんご', 'みかん']} isVisibleWord={true} />);

    expect(screen.getByText('りんご')).toBeInTheDocument();
    expect(screen.getByText('みかん')).toBeInTheDocument();
    expect(screen.queryByText('Google翻訳')).toBeNull();
  });

  it('isEnglish=true のとき GoogleLink を表示し、正しいリンク先を持つ', () => {
    render(<ViewWord isEnglish={true} words={['apple']} isVisibleWord={true} />);

    const link = screen.getByText('Google翻訳');
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', expect.stringContaining('apple'));
  });

  it('isVisibleWord=false のとき words に invisible クラスが付与される', () => {
    const { container } = render(
      <ViewWord isEnglish={false} words={['りんご']} isVisibleWord={false} />,
    );

    expect(container.querySelector('div > div > div')).toHaveClass('invisible');
  });

  it('isEnglish=true かつ isVisibleWord=false のとき GoogleLink に invisible クラスが付与される', () => {
    render(<ViewWord isEnglish={true} words={['apple']} isVisibleWord={false} />);

    const link = screen.getByText('Google翻訳');
    expect(link).toHaveClass('invisible');
  });

  it('複数の words がある場合、すべて表示される', () => {
    render(<ViewWord isEnglish={false} words={['dog', 'cat']} isVisibleWord={true} />);

    expect(screen.getByText('dog')).toBeInTheDocument();
    expect(screen.getByText('cat')).toBeInTheDocument();
  });
});
