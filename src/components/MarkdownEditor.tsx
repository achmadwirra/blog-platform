'use client';

import { useState } from 'react';
import { MarkdownRenderer } from './MarkdownRenderer';
import { HiOutlineEye, HiOutlinePencil } from 'react-icons/hi2';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function MarkdownEditor({ value, onChange, placeholder }: MarkdownEditorProps) {
  const [tab, setTab] = useState<'write' | 'preview'>('write');

  return (
    <div className="border border-dark-200 dark:border-dark-700 rounded-xl overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-dark-200 dark:border-dark-700 bg-dark-50 dark:bg-dark-800/50">
        <button
          onClick={() => setTab('write')}
          className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-colors ${
            tab === 'write'
              ? 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 dark:border-primary-400 bg-white dark:bg-dark-900'
              : 'text-dark-500 hover:text-dark-700 dark:hover:text-dark-300'
          }`}
        >
          <HiOutlinePencil className="w-4 h-4" />
          Write
        </button>
        <button
          onClick={() => setTab('preview')}
          className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-colors ${
            tab === 'preview'
              ? 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 dark:border-primary-400 bg-white dark:bg-dark-900'
              : 'text-dark-500 hover:text-dark-700 dark:hover:text-dark-300'
          }`}
        >
          <HiOutlineEye className="w-4 h-4" />
          Preview
        </button>
      </div>

      {/* Content */}
      {tab === 'write' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || 'Write your post in Markdown...'}
          className="w-full min-h-[400px] p-4 bg-white dark:bg-dark-900 text-dark-900 dark:text-dark-100 font-mono text-sm resize-y outline-none placeholder:text-dark-400"
        />
      ) : (
        <div className="min-h-[400px] p-6 bg-white dark:bg-dark-900">
          {value ? (
            <MarkdownRenderer content={value} />
          ) : (
            <p className="text-dark-400 italic">Nothing to preview yet...</p>
          )}
        </div>
      )}
    </div>
  );
}
