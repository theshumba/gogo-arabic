import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/testUtils.jsx';
import DialogueBox from '../DialogueBox.jsx';

describe('DialogueBox input sequencing', () => {
  it('reveals the complete staged line on the first key press and advances on the next', () => {
    const onAdvance = vi.fn();
    const line = {
      speaker: 'npc',
      arabic: 'مَرْحَباً يا صَديقي',
      english: 'Welcome, my friend',
      transliteration: 'marhaban yaa sadiiqii',
    };

    renderWithProviders(
      <DialogueBox
        npc={{ id: 'guide-amira', name: 'Guide Amira' }}
        line={line}
        onAdvance={onAdvance}
        portrait={null}
        teachWordCard={<div data-testid="teach-word-card">marhaba card</div>}
        isHubAndSpoke={false}
        relationshipLevel={0}
      />,
    );

    expect(screen.queryByText('Welcome, my friend')).not.toBeInTheDocument();

    fireEvent.keyDown(
      screen.getByRole('button', { name: 'Skip typing animation' }),
      { key: 'Enter' },
    );

    expect(onAdvance).not.toHaveBeenCalled();
    expect(screen.getByText('Welcome, my friend')).toBeInTheDocument();
    expect(screen.getByText('marhaban yaa sadiiqii')).toBeInTheDocument();
    expect(screen.getByTestId('teach-word-card')).toBeInTheDocument();

    fireEvent.keyDown(
      screen.getByRole('button', { name: 'Continue dialogue' }),
      { key: 'Enter' },
    );
    expect(onAdvance).toHaveBeenCalledTimes(1);
  });
});
