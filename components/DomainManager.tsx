import React from 'react';

interface DomainManagerProps {
  domains: string[];
  onChange: (domains: string[]) => void;
}

const DomainManager: React.FC<DomainManagerProps> = ({ domains, onChange }) => {
  const addDomain = () => {
    if (domains.length < 5) {
      onChange([...domains, '']);
    }
  };

  const removeDomain = (index: number) => {
    const newDomains = domains.filter((_, i) => i !== index);
    onChange(newDomains);
  };

  const updateDomain = (index: number, value: string) => {
    const newDomains = [...domains];
    newDomains[index] = value;
    onChange(newDomains);
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-medium text-slate-300">
          Target Domains (Max 5)
        </label>
        <span className="text-xs text-slate-500">
          Failover Order: 1 &rarr; 2 &rarr; 3...
        </span>
      </div>
      
      {domains.map((domain, index) => (
        <div key={index} className="flex gap-2">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <span className="text-slate-400 font-mono text-sm">{index + 1}.</span>
            </div>
            <input
              type="url"
              value={domain}
              onChange={(e) => updateDomain(index, e.target.value)}
              placeholder="https://example.com"
              className="w-full bg-slate-800 border border-slate-700 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block pl-8 p-2.5 placeholder-slate-500"
            />
          </div>
          {domains.length > 1 && (
            <button
              type="button"
              onClick={() => removeDomain(index)}
              className="text-slate-400 hover:text-red-400 p-2 transition-colors"
              title="Remove Domain"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
          )}
        </div>
      ))}

      {domains.length < 5 && (
        <button
          type="button"
          onClick={addDomain}
          className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 font-medium px-1 py-1 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
          Add Backup Domain
        </button>
      )}
    </div>
  );
};

export default DomainManager;