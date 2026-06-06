import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { prism } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function CodeBlock({ code, language = 'php' }) {
  if (!code) return null;
  
  return (
    <div className="my-4 sm:my-6 rounded-lg overflow-hidden border border-slate-200 shadow-sm text-left w-full max-w-full overflow-x-auto">
      <SyntaxHighlighter
        language={language}
        style={prism}
        customStyle={{
          margin: 0,
          padding: 'var(--code-padding)',
          fontSize: 'var(--code-font-size)',
          backgroundColor: '#f8fafc',
          minWidth: 'min-content'
        }}
        showLineNumbers={false}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

