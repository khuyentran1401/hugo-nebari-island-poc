import { createRoot } from 'react-dom/client';
import { Button } from '@/ui/button';
import { Badge } from '@/ui/badge';
import { Spinner } from '@/ui/spinner';

const registry: Record<string, any> = { button: Button, badge: Badge, spinner: Spinner };

document.querySelectorAll<HTMLElement>('[data-nebari]').forEach((el) => {
  const name = el.dataset.nebari!;
  const Comp = registry[name];
  if (!Comp) return;
  const props = JSON.parse(el.dataset.props || '{}');
  const label = el.dataset.label ?? '';
  createRoot(el).render(<Comp {...props}>{label}</Comp>);
});
