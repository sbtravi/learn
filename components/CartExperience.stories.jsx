import preview from '../.storybook/preview';
import { expect } from 'storybook/test';

import CartExperience from './CartExperience';

const meta = preview.meta({
  component: CartExperience,
});

export const PopulatedCart = meta.story({
  name: 'Populated cart',
  play: async ({ canvas, userEvent }) => {
    const summary = canvas.getByRole('complementary', {
      name: 'Order summary',
    });
    await expect(
      canvas.getByRole('heading', { name: 'Shopping cart' }),
    ).toBeVisible();
    await expect(summary).toHaveTextContent('$98.00');

    await userEvent.click(
      canvas.getByRole('button', {
        name: 'Increase quantity of Desk Cup',
      }),
    );
    await expect(summary).toHaveTextContent('$116.00');

    await userEvent.click(
      canvas.getByRole('button', {
        name: 'Decrease quantity of Desk Cup',
      }),
    );
    await expect(summary).toHaveTextContent('$98.00');

    await userEvent.click(
      canvas.getByRole('button', { name: 'Remove Desk Cup' }),
    );
    await expect(canvas.queryByText('Desk Cup')).not.toBeInTheDocument();
    await expect(summary).toHaveTextContent('$62.00');
  },
});

export const EmptyCart = meta.story({
  name: 'Empty cart',
  args: {
    initialItems: [],
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Your cart is empty' }),
    ).toBeVisible();
    await expect(
      canvas.getByRole('link', { name: 'Return to Northstar' }),
    ).toBeVisible();
  },
});
