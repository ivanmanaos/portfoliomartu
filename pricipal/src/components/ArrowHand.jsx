import React from 'react';

export default function ArrowHand({ className = '' }) {
  return (
    <svg className={`arrow-hand ${className}`} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 100 C50 60, 70 40, 110 20" stroke="#141118" strokeWidth="4" strokeLinecap="round" fill="none"/>
      <path d="M90 25 L110 20 L100 40" stroke="#141118" strokeWidth="4" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}
