import React, { useState } from 'react';
import DomainManager from './components/DomainManager';
import LogoUploader from './components/LogoUploader';
import CodeViewer from './components/CodeViewer';
import { generateAndroidSource } from './services/geminiService';
import { AppConfig, Step, BuildResponse } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>(Step.CONFIG);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [config, setConfig] = useState<AppConfig>({
    appName: 'My Web App',
    packageName: 'com.example.webapp',
    domains: [''],
    logo: null,
  });

  const [buildResult, setBuildResult] = useState<BuildResponse | null>(null);

  const handleGenerate = async () => {
    // Validation
    const validDomains = config.domains.filter(d => d.trim() !== '');
    if (validDomains.length === 0) {
      setError("Please add at least one valid domain.");
      return;
    }
    if (!config.appName.trim() || !config.packageName.trim()) {
       setError("App Name and Package Name are required.");
       return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await generateAndroidSource({
        ...config,
        domains: validDomains
      });
      setBuildResult(result);
      setStep(Step.PREVIEW);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col">
      {/* Header */}
      <header className="bg-slate-950 border-b border-slate-800 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20">
              W
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Web2APK <span className="text-xs font-mono font-normal text-slate-500 border border-slate-800 px-2 py-0.5 rounded-full ml-2">v1.0.0</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
             {step === Step.PREVIEW && (
                <button 
                  onClick={() => setStep(Step.CONFIG)}
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  &larr; Back to Config
                </button>
             )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {step === Step.CONFIG && (
          <div className="max-w-2xl mx-auto">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-2">Configure Your App</h2>
              <p className="text-slate-400">Generate a failover-ready Android WebView project wrapper in seconds.</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
              
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-300">App Name</label>
                  <input
                    type="text"
                    value={config.appName}
                    onChange={(e) => setConfig({ ...config, appName: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 placeholder-slate-500"
                    placeholder="My Awesome App"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-300">Package ID</label>
                  <input
                    type="text"
                    value={config.packageName}
                    onChange={(e) => setConfig({ ...config, packageName: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 placeholder-slate-500"
                    placeholder="com.company.app"
                  />
                </div>
              </div>

              {/* Domains */}
              <div className="pt-2 border-t border-slate-800">
                <DomainManager 
                  domains={config.domains} 
                  onChange={(domains) => setConfig({ ...config, domains })} 
                />
              </div>

              {/* Logo */}
              <div className="pt-2 border-t border-slate-800">
                 <LogoUploader 
                    file={config.logo} 
                    onFileSelect={(file) => setConfig({ ...config, logo: file })} 
                 />
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  {error}
                </div>
              )}

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={loading}
                className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all shadow-lg ${
                  loading 
                    ? 'bg-slate-700 cursor-not-allowed text-slate-400' 
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/25 active:scale-[0.99]'
                }`}
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating Android Logic...
                  </div>
                ) : (
                  "Generate Project Source"
                )}
              </button>
              
              <p className="text-center text-xs text-slate-500 mt-2">
                This will generate the Kotlin code required for domain failover. 
                <br/>Browser environments cannot compile APKs directly.
              </p>
            </div>
          </div>
        )}

        {step === Step.PREVIEW && buildResult && (
          <div className="h-[calc(100vh-140px)] grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar Summary */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 className="text-lg font-semibold text-white mb-4">Project Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-700">
                    <span className="text-slate-400">App Name</span>
                    <span className="text-white font-medium">{config.appName}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-700">
                    <span className="text-slate-400">Package</span>
                    <span className="text-white font-medium text-sm">{config.packageName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-2">Domain Strategy</span>
                    <div className="space-y-2">
                      {config.domains.filter(d => d).map((d, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-green-500 text-green-950' : 'bg-slate-600 text-slate-300'}`}>
                            {i + 1}
                          </span>
                          <span className="text-slate-200 truncate">{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {config.logo && (
                    <div className="pt-3 border-t border-slate-700">
                      <span className="text-slate-400 block mb-2">Assets</span>
                      <div className="flex items-center gap-2 text-sm text-blue-400">
                         <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                         {config.logo.name} included
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rounded-xl p-6 border border-indigo-500/30">
                 <h4 className="text-indigo-200 font-semibold mb-2 flex items-center gap-2">
                   <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
                   AI Powered Logic
                 </h4>
                 <p className="text-sm text-indigo-100/80 leading-relaxed">
                   Gemini has generated a custom <code>WebViewClient</code> that intercepts connection errors (like 404 or connection reset) and automatically redirects the user to the next domain in your list.
                 </p>
              </div>
            </div>

            {/* Code Editor */}
            <div className="lg:col-span-2 h-full min-h-[500px]">
              <CodeViewer 
                files={buildResult.files} 
                instructions={buildResult.instructions} 
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;