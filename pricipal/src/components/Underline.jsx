import React from 'react';

export default function Underline({ children, className = '' }) {
  return <span className={`mark-underline font-bold ${className}`}>{children}</span>;
}
