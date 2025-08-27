import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { Home } from '../../pages/home/home';
const meta: Meta<Home> = {
  title: 'Pages/AtomicPresentation',
  component: Home,
  decorators: [
    moduleMetadata({
      imports: [Home],
    }),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
### 📄 Atomic Presentation Page

Tela de documentação da **Arquitetura Atomic** para front-ends de produção.  

**Inclui seções:** Topbar, Hero, O que é, Pilares, Vantagens, Desvantagens, Matriz de Decisão, Anti-patterns e FAQ.  
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<Home>;

export const Default: Story = {};
