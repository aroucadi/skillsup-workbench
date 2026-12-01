import { describe, it, expect } from 'vitest';
import type { Milestone, KanbanTask } from '../types';

function recalculateMilestones(milestones: Milestone[], tasks: KanbanTask[]): Milestone[] {
  return milestones.map((milestone) => {
    const trackTasks = tasks.filter((t) => t.track === milestone.track);
    const totalEstimated = trackTasks.reduce((sum, t) => sum + t.estimatedHours, 0);
    const completedHours = trackTasks
      .filter((t) => t.status === 'done')
      .reduce((sum, t) => sum + t.completedHours, 0);

    const readinessScore =
      totalEstimated > 0
        ? Math.min(100, Math.round((completedHours / totalEstimated) * 100))
        : milestone.readinessScore;

    const cappedCompleted = Math.min(milestone.totalHours, completedHours);
    const status = readinessScore >= 100 ? 'completed' : milestone.status;

    return {
      ...milestone,
      completedHours: cappedCompleted,
      readinessScore,
      status,
    };
  });
}

describe('Milestones Recalculation Engine', () => {
  const initialMilestones: Milestone[] = [
    {
      id: 'm-aigp',
      name: 'IAPP AI Governance Professional',
      code: 'AIGP',
      targetDate: '2027-02-28',
      track: 'AIGP',
      totalHours: 60,
      completedHours: 14,
      status: 'active',
      readinessScore: 35,
      badgeColor: '#f59e0b',
    },
    {
      id: 'm-claude',
      name: 'Anthropic Claude Certified Architect',
      code: 'CCAR-P',
      targetDate: '2027-03-31',
      track: 'CLAUDE',
      totalHours: 40,
      completedHours: 8,
      status: 'active',
      readinessScore: 40,
      badgeColor: '#38bdf8',
    },
  ];

  it('accurately updates readiness and completed hours when task is marked done', () => {
    const tasks: KanbanTask[] = [
      {
        id: 't-1',
        title: 'Task 1',
        track: 'AIGP',
        status: 'done',
        priority: 'HIGH',
        estimatedHours: 20,
        completedHours: 20,
        keyTakeaway: 'Takeaway',
        tags: [],
      },
      {
        id: 't-2',
        title: 'Task 2',
        track: 'AIGP',
        status: 'in_progress',
        priority: 'HIGH',
        estimatedHours: 20,
        completedHours: 0,
        keyTakeaway: 'Takeaway',
        tags: [],
      },
    ];

    const updated = recalculateMilestones(initialMilestones, tasks);
    const aigp = updated.find((m) => m.track === 'AIGP');

    expect(aigp?.readinessScore).toBe(50);
    expect(aigp?.completedHours).toBe(20);
    expect(aigp?.status).toBe('active');
  });

  it('caps completed hours at milestone totalHours even if tasks exceed estimate', () => {
    const tasks: KanbanTask[] = [
      {
        id: 't-1',
        title: 'Task 1',
        track: 'CLAUDE',
        status: 'done',
        priority: 'CRITICAL',
        estimatedHours: 50,
        completedHours: 50,
        keyTakeaway: 'Takeaway',
        tags: [],
      },
    ];

    const updated = recalculateMilestones(initialMilestones, tasks);
    const claude = updated.find((m) => m.track === 'CLAUDE');

    expect(claude?.readinessScore).toBe(100);
    expect(claude?.completedHours).toBe(40); // capped at totalHours 40
    expect(claude?.status).toBe('completed');
  });
});
