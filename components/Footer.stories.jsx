import  Footer from './Footer';

export default {
  title: 'Components/Footer',
  component: Footer,
  args: {
    brand: 'Northstar',
    links: [
      { href: '/about', label: 'About' },
      { href: '/career', label: 'Careers' },
      { href: '/chat', label: 'Community' },
    ],
    backgroundColor: '#ffffff',
    textColor: '#66736d',
    linkColor: '#66736d',
  },
  argTypes: {
    brand: { control: 'text' },
    links: { control: 'object' },
    backgroundColor: { control: 'color' },
    textColor: { control: 'color' },
    linkColor: { control: 'color' },
  },
};

export const Default = {};

