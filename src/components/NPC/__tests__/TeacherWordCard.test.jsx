import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/testUtils.jsx';
import TeacherWordCard from '../TeacherWordCard.jsx';

vi.mock('../../Roots/RootFamilyCard.jsx', () => ({
  default: () => null,
}));

describe('TeacherWordCard', () => {
  it('renders the authored marhaba teaching card', () => {
    renderWithProviders(<TeacherWordCard wordId="marhaba" />);

    expect(screen.getByText('New Word!')).toBeInTheDocument();
    expect(screen.getByText('Hello')).toBeInTheDocument();
    expect(screen.getByText('marhaban')).toBeInTheDocument();
    expect(screen.getByText('مَرْحَبًا')).toBeInTheDocument();
  });
});
