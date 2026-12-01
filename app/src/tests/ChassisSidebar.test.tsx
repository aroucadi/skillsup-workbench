import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ChassisSidebar } from '../components/ChassisSidebar';

describe('ChassisSidebar Component', () => {
  const taskCounts = {
    backlog: 3,
    in_progress: 2,
    practice: 1,
    done: 4,
  };

  it('renders all chassis navigation bay options', () => {
    render(
      <ChassisSidebar
        activeBay="journey"
        onSelectBay={vi.fn()}
        taskCounts={taskCounts}
        isOpen={false}
        onClose={vi.fn()}
      />
    );

    expect(screen.getByText(/Journey Conduit/i)).toBeInTheDocument();
    expect(screen.getByText(/Code Evals DAG/i)).toBeInTheDocument();
    expect(screen.getByText(/Broker Radar/i)).toBeInTheDocument();
    expect(screen.getByText(/Notion Syllabus/i)).toBeInTheDocument();
  });

  it('triggers onClose when close button is clicked in mobile drawer mode', () => {
    const handleClose = vi.fn();
    render(
      <ChassisSidebar
        activeBay="journey"
        onSelectBay={vi.fn()}
        taskCounts={taskCounts}
        isOpen={true}
        onClose={handleClose}
      />
    );

    const closeBtn = screen.getByRole('button', { name: /close navigation drawer/i });
    expect(closeBtn).toBeInTheDocument();
    fireEvent.click(closeBtn);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
