import React, { useState } from 'react';
import { GeneratedFile } from '../types';

interface CodeViewerProps {
  files: GeneratedFile[];
  instructions: string;
}

const CodeViewer: React.FC<CodeViewerProps> = ({ files, instructions }) => {
  const [activeFileIndex, setActiveFileIndex] = useState(0);

  const activeFile = files[activeFileIndex];

  return (
    <div className="flex flex-col h-full bg-slate-900 rounded-lg overflow-hidden border border-slate-700 shadow-xl">
      {/* Tab Bar */}
      <div className="flex overflow-x-auto bg-slate-950 border-b border-slate-800 scrollbar-hide">
        {files.map((file, index) => (
          <button
            key={index}
            onClick={() => setActiveFileIndex(index)}
            className={`px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
              activeFileIndex === index
                ? 'border-blue-500 text-blue-400 bg-slate-900'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            {file.filename}
          </button>
        ))}
        <button
          onClick={() => setActiveFileIndex(-1)}
          className={`px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
            activeFileIndex === -1
              ? 'border-blue-500 text-blue-400 bg-slate-900'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          Instructions
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-grow overflow-auto relative group">
        {activeFileIndex === -1 ? (
            <div className="p-6 text-slate-300 prose prose-invert max-w-none">
                <h3 className="text-lg font-bold text-white mb-4">How to Build</h3>
                <p className="whitespace-pre-wrap font-sans text-sm leading-relaxed opacity-90">{instructions}</p>
                <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                    <h4 className="text-yellow-400 font-semibold text-sm mb-2">Build Requirements</h4>
                    <ul className="list-disc list-inside text-xs text-yellow-200/80 space-y-1">
                        <li>Android Studio Koala or newer</li>
                        <li>JDK 17 or newer</li>
                        <li>Android SDK Platform 34</li>
                    </ul>
                </div>
            </div>
        ) : (
            <>
                <pre className="p-4 text-sm font-mono leading-relaxed text-slate-300">
                <code>{activeFile?.content}</code>
                </pre>
                <button
                    onClick={() => navigator.clipboard.writeText(activeFile.content)}
                    className="absolute top-4 right-4 bg-slate-800/80 backdrop-blur text-xs px-3 py-1.5 rounded-md text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-600 border border-slate-600"
                >
                    Copy
                </button>
            </>
        )}
      </div>
    </div>
  );
};

export default CodeViewer;