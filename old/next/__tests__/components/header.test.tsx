import Header from '@/components/header';
import { render, screen } from '@testing-library/react';

describe('Headerのテスト', () => {
  it('ヘッダーが表示される', () => {
    render(<Header />);

    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();
  });

  it('タイトル「暗記さん」が表示される', () => {
    render(<Header />);

    expect(screen.getByText('暗記さん')).toBeInTheDocument();
  });

  it('headerに必要なクラスが付与されている', () => {
    render(<Header />);

    const header = screen.getByRole('banner');

    expect(header).toHaveClass('p-2', 'sticky', 'top-0', 'bg-white', 'shadow', 'z-50', 'mb-2');
  });
});
