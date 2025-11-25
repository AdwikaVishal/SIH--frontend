'use client';

import { Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { useLanguage, type Language } from '@/contexts/language-context';

const languageOptions: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'ur', label: 'اردو' },
  { code: 'ta', label: 'தமிழ்' },
];

type LanguageToggleProps = {
  variant?: 'ghost' | 'outline';
  showLabel?: boolean;
};

export function LanguageToggle({
  variant = 'ghost',
  showLabel = false,
}: LanguageToggleProps) {
  const { setLanguage, language } = useLanguage();
  const { toast } = useToast();

  const handleChange = (code: Language) => {
    setLanguage(code);
    const selected = languageOptions.find((option) => option.code === code);
    toast({
      title: 'Language updated',
      description: `Interface switched to ${selected?.label}.`,
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={variant} size="sm" className="gap-2">
          <Languages className="h-4 w-4" />
          {showLabel && <span>{languageOptions.find((l) => l.code === language)?.label}</span>}
          <span className="sr-only">Change language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Select language</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {languageOptions.map((option) => (
          <DropdownMenuItem
            key={option.code}
            className={option.code === language ? 'font-semibold text-primary' : ''}
            onSelect={() => handleChange(option.code)}
          >
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

