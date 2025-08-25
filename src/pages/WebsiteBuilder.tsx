import React, { useState, useCallback } from 'react';
import { ArrowLeft, Monitor, Tablet, Smartphone, Save, Eye, Settings, Database, Globe } from 'lucide-react';
import { Template, PreviewMode, WebsiteConfig } from '../types';
import ComponentLibrary from '../components/ComponentLibrary';
import WebsitePreview from '../components/WebsitePreview';
import DesignPanel from '../components/DesignPanel';
import DatabasePanel from '../components/DatabasePanel';
import DeploymentPanel from '../components/DeploymentPanel';

interface WebsiteBuilderProps {
  template: Template;
  onBack: () => void;
}

const WebsiteBuilder: React.FC<WebsiteBuilderProps> = ({ template, onBack }) => {
  const [previewMode, setPreviewMode] = useState<PreviewMode>({
    device: 'desktop',
    width: 1200,
    height: 800
  });
  
  const [websiteConfig, setWebsiteConfig] = useState<WebsiteConfig>({
    template,
    customizations: {
      colors: {
        primary: '#3B82F6',
        secondary: '#10B981',
        accent: '#8B5CF6'
      },
      fonts: {
        heading: 'Inter',
        body: 'Inter'
      },
      layout: {
        containerWidth: '1200px',
        spacing: '24px'
      }
    },
    database: {
      type: null,
      config: {}
    },
    deployment: {
      platform: null,
      domain: ''
    }
  });

  const [activePanel, setActivePanel] = useState<'components' | 'design' | 'database' | 'deployment'>('components');
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const handlePreviewModeChange = useCallback((device: 'desktop' | 'tablet' | 'mobile') => {
    const modes = {
      desktop: { device, width: 1200, height: 800 },
      tablet: { device, width: 768, height: 1024 },
      mobile: { device, width: 375, height: 667 }
    };
    setPreviewMode(modes[device] as PreviewMode);
  }, []);

  const handleConfigUpdate = useCallback((updates: Partial<WebsiteConfig>) => {
    setWebsiteConfig(prev => ({
      ...prev,
      ...updates
    }));
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">{template.name}</h1>
              <p className="text-sm text-gray-500">Website Builder</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Preview Mode Toggles */}
            <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => handlePreviewModeChange('desktop')}
                className={`p-2 rounded-md transition-colors ${
                  previewMode.device === 'desktop' 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Monitor size={18} />
              </button>
              <button
                onClick={() => handlePreviewModeChange('tablet')}
                className={`p-2 rounded-md transition-colors ${
                  previewMode.device === 'tablet' 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Tablet size={18} />
              </button>
              <button
                onClick={() => handlePreviewModeChange('mobile')}
                className={`p-2 rounded-md transition-colors ${
                  previewMode.device === 'mobile' 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Smartphone size={18} />
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsPreviewMode(!isPreviewMode)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isPreviewMode
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Eye size={16} className="inline mr-2" />
                {isPreviewMode ? 'Edit Mode' : 'Preview'}
              </button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <Save size={16} className="inline mr-2" />
                Save
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        {!isPreviewMode && (
          <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
            <div className="p-4">
              <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-4">
                <button
                  onClick={() => setActivePanel('components')}
                  className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activePanel === 'components'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Components
                </button>
                <button
                  onClick={() => setActivePanel('design')}
                  className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activePanel === 'design'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Settings size={16} className="inline mr-1" />
                  Design
                </button>
              </div>

              <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-6">
                <button
                  onClick={() => setActivePanel('database')}
                  className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activePanel === 'database'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Database size={16} className="inline mr-1" />
                  Database
                </button>
                <button
                  onClick={() => setActivePanel('deployment')}
                  className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activePanel === 'deployment'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Globe size={16} className="inline mr-1" />
                  Deploy
                </button>
              </div>

              {activePanel === 'components' && (
                <ComponentLibrary 
                  onComponentAdd={(component) => console.log('Add component:', component)}
                />
              )}
              {activePanel === 'design' && (
                <DesignPanel 
                  config={websiteConfig}
                  onConfigUpdate={handleConfigUpdate}
                />
              )}
              {activePanel === 'database' && (
                <DatabasePanel 
                  config={websiteConfig.database}
                  onConfigUpdate={(database) => handleConfigUpdate({ database })}
                />
              )}
              {activePanel === 'deployment' && (
                <DeploymentPanel 
                  config={websiteConfig.deployment}
                  onConfigUpdate={(deployment) => handleConfigUpdate({ deployment })}
                />
              )}
            </div>
          </div>
        )}

        {/* Main Preview Area */}
        <div className="flex-1 bg-gray-50 overflow-auto">
          <WebsitePreview 
            template={template}
            previewMode={previewMode}
            config={websiteConfig}
            isPreviewMode={isPreviewMode}
          />
        </div>
      </div>
    </div>
  );
};

export default WebsiteBuilder;