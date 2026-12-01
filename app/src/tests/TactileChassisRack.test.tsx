import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TactileChassisRack } from '../components/TactileChassisRack';
import type { Flashcard } from '../types';

describe('TactileChassisRack Component', () => {
  const mockFlashcards: Flashcard[] = [
    {
      id: 'fc-1',
      track: 'AIGP',
      question: 'What is EU AI Act Annex III?',
      answer: 'High-risk AI systems classification criteria.',
      executiveContext: 'Used for compliance audits.',
    },
  ];

  it('renders DIN-rail rack header and flashcard deck question', () => {
    render(
      <TactileChassisRack
        flashcards={mockFlashcards}
        onLogStudySession={vi.fn()}
        onTriggerChaos={vi.fn()}
      />
    );

    expect(screen.getByText(/DIN EN 60715/i)).toBeInTheDocument();
    expect(screen.getByText(/What is EU AI Act Annex III\?/i)).toBeInTheDocument();
  });

  it('defensively handles empty flashcard deck without crashing', () => {
    render(
      <TactileChassisRack
        flashcards={[]}
        onLogStudySession={vi.fn()}
        onTriggerChaos={vi.fn()}
      />
    );

    expect(screen.getByText(/No flashcards loaded in current deck/i)).toBeInTheDocument();
  });
});
