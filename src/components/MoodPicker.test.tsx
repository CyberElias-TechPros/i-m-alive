import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MoodPicker } from './MoodPicker';
import { MOOD_LABELS } from '../lib/stats';

describe('MoodPicker', () => {
  it('renders five mood options', () => {
    render(<MoodPicker value={null} onChange={() => {}} />);
    expect(screen.getByText(MOOD_LABELS[1])).toBeInTheDocument();
    expect(screen.getByText(MOOD_LABELS[5])).toBeInTheDocument();
  });

  it('calls onChange when an option is selected', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<MoodPicker value={null} onChange={onChange} />);
    await user.click(screen.getByText(MOOD_LABELS[4]));
    expect(onChange).toHaveBeenCalledWith(4);
  });
});
