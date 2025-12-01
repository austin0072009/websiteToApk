import React, { useRef, useState } from 'react';

interface LogoUploaderProps {
  file: File | null;
  onFileSelect: (file: File | null) => void;
}

const LogoUploader: React.FC<LogoUploaderProps> = ({ file, onFileSelect }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      onFileSelect(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const clearFile = () => {
    onFileSelect(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-300">
        App Logo (Optional)
      </label>
      
      {!file ? (
        <div 
          onClick={() => inputRef.current?.click()}
          className="w-full h-32 border-2 border-dashed border-slate-600 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-slate-800 transition-all group"
        >
          <svg className="w-8 h-8 text-slate-500 group-hover:text-blue-400 mb-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-sm text-slate-400 group-hover:text-slate-300">Click to upload icon (PNG/JPG)</span>
        </div>
      ) : (
        <div className="flex items-center gap-4 bg-slate-800 p-3 rounded-lg border border-slate-700">
          <div className="w-16 h-16 bg-slate-700 rounded-md overflow-hidden flex-shrink-0">
             {preview && <img src={preview} alt="Logo Preview" className="w-full h-full object-cover" />}
          </div>
          <div className="flex-grow min-w-0">
            <p className="text-sm font-medium text-white truncate">{file.name}</p>
            <p className="text-xs text-slate-400">{(file.size / 1024).toFixed(1)} KB</p>
          </div>
          <button 
            onClick={clearFile}
            className="text-slate-400 hover:text-red-400 p-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
      )}
      
      <input 
        type="file" 
        accept="image/png, image/jpeg" 
        className="hidden" 
        ref={inputRef} 
        onChange={handleFileChange} 
      />
    </div>
  );
};

export default LogoUploader;