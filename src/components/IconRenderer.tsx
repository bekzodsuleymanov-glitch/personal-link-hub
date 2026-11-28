import React from 'react';
import * as Icons from 'lucide-react';

interface IconRendererProps {
  name?: string;
  className?: string;
}

export default function IconRenderer({ name = 'Globe', className = 'w-5 h-5' }: IconRendererProps) {
  // To'g'ri moslash
  const normalized = name.charAt(0).toUpperCase() + name.slice(1);
  const IconComponent = (Icons as Record<string, any>)[normalized] || Icons.Globe;

  return <IconComponent className={className} />;
}
