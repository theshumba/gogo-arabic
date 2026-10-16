import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DialoguePortrait from '../DialoguePortrait.jsx';

describe('DialoguePortrait', () => {
  it('resolves prefixed portrait metadata to the authored portrait file', () => {
    render(<DialoguePortrait npc={{
      id: 'guide-amira',
      name: 'Guide Amira',
      nameArabic: 'المُرشِدَة أَميرَة',
      portrait: 'portrait-guide-amira',
    }} />);

    expect(screen.getByRole('img', { name: 'Guide Amira' }))
      .toHaveAttribute('src', '/assets/portraits/guide-amira.png');
  });

  it('preserves portrait names that already include a file extension', () => {
    render(<DialoguePortrait npc={{
      id: 'merchant-fatima',
      name: 'Merchant Fatima',
      nameArabic: 'التّاجِرَة فاطِمَة',
      portrait: 'merchant-fatima.png',
    }} />);

    expect(screen.getByRole('img', { name: 'Merchant Fatima' }))
      .toHaveAttribute('src', '/assets/portraits/merchant-fatima.png');
  });
});
