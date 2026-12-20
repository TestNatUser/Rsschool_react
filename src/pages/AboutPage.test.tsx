import { render, screen } from '@testing-library/react';
import AboutPage from './AboutPage';

describe('AboutPage', () => {
  it('should render the AboutPage', () => {
    render(<AboutPage />);
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'github logo' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Rs school logo' })).toBeInTheDocument();
  });
});
