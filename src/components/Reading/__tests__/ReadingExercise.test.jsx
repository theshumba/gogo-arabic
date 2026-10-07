import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import ReadingExercise from '../ReadingExercise.jsx';
import { READING_PASSAGES } from '../../../data/readingPassages.js';

function renderExercise() {
  const store = configureStore({ reducer: {
    settings: (state = { showDiacritics: true }) => state,
    vocabulary: (state = { fsrsCards: {} }) => state,
    player: (state = { learningPath: 'traveler' }) => state,
  } });
  render(<Provider store={store}><ReadingExercise onBack={() => {}} /></Provider>);
}

describe('legacy reading route using the current passage bank', () => {
  it('opens a numbered level, shows its actual Arabic and scores the current answer fields', () => {
    renderExercise();
    fireEvent.click(screen.getByRole('button', { name: 'Level 1 (15 passages)' }));
    const passage = READING_PASSAGES[0];
    expect(screen.getByText(passage.textArabic)).toBeTruthy();
    for (const question of passage.questions) {
      const answer = question.options[question.correctIndex];
      const option = screen.getAllByRole('button').find((button) => button.textContent.trim().endsWith(answer));
      fireEvent.click(option);
      fireEvent.click(screen.getByRole('button', { name: 'Submit Answer (Enter)' }));
    }
    expect(screen.getByText('100%')).toBeTruthy();
    expect(screen.getByText('3 out of 3 correct')).toBeTruthy();
  });

  it('opens all sixty passages through All Levels', () => {
    renderExercise();
    fireEvent.click(screen.getByRole('button', { name: 'All Levels (60 passages)' }));
    expect(screen.getByText(/Passage 1 of 60/)).toBeTruthy();
    expect(screen.getByText(READING_PASSAGES[0].textArabic)).toBeTruthy();
  });
});
