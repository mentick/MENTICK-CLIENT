import preview from '../../../.storybook/preview';
import { NotFoundPage } from './page';

const meta = preview.meta({
  title: 'Pages/NotFoundPage',
  component: NotFoundPage,
  tags: ['autodocs'],
});

export const Default = meta.story();