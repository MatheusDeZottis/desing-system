import type { Meta, StoryObj } from '@storybook/angular';
import { fn } from 'storybook/test';

import { ButtonComponent } from './button.component';

type Story = StoryObj<ButtonComponent>;

const meta: Meta<ButtonComponent> = {
  title: 'Example/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    primary: { control: 'boolean' },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    label: { control: 'text' },
    backgroundColor: { control: 'color' },
  },
  args: {
    onClick: fn(), // aparece no painel "Actions" quando clicar
    primary: false,
    size: 'medium',
    label: 'Button',
    backgroundColor: undefined,
  } as any,
  // Garantimos que o componente (standalone) está disponível no template
  render: (args) => ({
    props: args,
    imports: [ButtonComponent],
    template: `
      <storybook-button
        [primary]="primary"
        [size]="size"
        [label]="label"
        [style.backgroundColor]="backgroundColor"
        (onClick)="onClick($event)">
      </storybook-button>
    `,
  }),
};

export default meta;

/** Exemplos */

export const Primary: Story = {
  name: 'Primary',
  args: { primary: true, label: 'Primary' },
};

export const Secondary: Story = {
  name: 'Secondary',
  args: { primary: false, label: 'Secondary' },
};

export const Large: Story = {
  name: 'Large',
  args: { size: 'large', label: 'Large' },
};

export const Small: Story = {
  name: 'Small',
  args: { size: 'small', label: 'Small' },
};

export const CustomColor: Story = {
  name: 'Custom color',
  args: { backgroundColor: '#10b981', label: 'Success' }, // verde
};

export const DangerLike: Story = {
  name: 'Danger-like',
  args: { backgroundColor: '#ef4444', label: 'Excluir' }, // vermelho
};

export const WithEmoji: Story = {
  name: 'With emoji',
  args: { label: '😀 😎 👍 💯' },
};

export const LongLabel: Story = {
  name: 'Long label',
  args: { label: 'Um rótulo bem longo para testar quebra de linha e responsividade do botão' },
};

export const Playground: Story = {
  name: 'Playground',
  args: {}, // use os controles no painel
};

export const ClickAction: Story = {
  name: 'Click action',
  args: { label: 'Clique e veja no Actions' },
};
