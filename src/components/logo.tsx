import { HandHeart } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <HandHeart className="h-8 w-8 text-primary" />
      <h1 className="text-2xl font-bold text-foreground">SakhiSuppourt</h1>
    </div>
  );
}
