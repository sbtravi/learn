import preview from '../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Button } from './button';

const meta = preview.meta({
  component: Button,
  args: {
    onClick: fn(),
  },
});

export const Primary = meta.story({
  args: {
    children: 'Explore opportunities',
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Explore opportunities' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

export const Outline = meta.story({
  args: {
    variant: 'outline',
    children: 'How it works',
  },
});

export const Secondary = meta.story({
  args: {
    variant: 'secondary',
    children: 'Save for later',
  },
});

export const Destructive = meta.story({
  args: {
    variant: 'destructive',
    children: 'Remove',
  },
});

export const Ghost = meta.story({
  args: {
    variant: 'ghost',
    children: 'Learn more',
  },
});

export const Disabled = meta.story({
  args: {
    disabled: true,
    children: 'Unavailable',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Unavailable' })).toBeDisabled();
  },
});
