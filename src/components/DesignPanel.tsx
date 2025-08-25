import React from 'react';
import { WebsiteConfig } from '../types';
import { Palette, Type, Layout, Spacing } from 'lucide-react';

interface DesignPanelProps {
  config: WebsiteConfig;
  onConfigUpdate: (updates: Partial<WebsiteConfig>) => void;
}

const DesignPanel: React.FC<DesignPanelProps> = ({ config, onConfigUpdate }) => {
  const handleColorChange = (colorType: 'primary' | 'secondary' | 'accent', value: string) => {
    onConfigUpdate({
      customizations: {
        ...config.customizations,
        colors: {
          ...config.customizations.colors,
          [colorType]: value
        }
      }
    });
  };

  const handleFontChange = (fontType: 'heading' | 'body', value: string) => {
    onConfigUpdate({
      customizations: {
        ...config.customizations,
        fonts: {
          ...config.customizations.fonts,
          [fontType]: value
        }
      }
    });
  };

  const handleLayoutChange = (layoutType: 'containerWidth' | 'spacing', value: string) => {
    onConfigUpdate({
      customizations: {
        ...config.customizations,
        layout: {
          ...config.customizations.layout,
          [layoutType]: value
        }
      }
    });
  };

  const colorPresets = [
    { name: 'Blue Ocean', primary: '#3B82F6', secondary: '#10B981', accent: '#8B5CF6' },
    { name: 'Sunset', primary: '#F59E0B', secondary: '#EF4444', accent: '#8B5CF6' },
    { name: 'Forest', primary: '#10B981', secondary: '#059669', accent: '#F59E0B' },
    { name: 'Monochrome', primary: '#374151', secondary: '#6B7280', accent: '#9CA3AF' },
    { name: 'Purple Dream', primary: '#8B5CF6', secondary: '#A855F7', accent: '#EC4899' },
  ];

  const fontOptions = [
    'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins', 'Source Sans Pro', 'Nunito'
  ];

  return (
    <div className="space-y-8">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Design Settings</h3>
        <p className="text-sm text-gray-600">Customize the look and feel of your website</p>
      </div>

      {/* Color Settings */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Palette size={18} className="text-gray-600" />
          <h4 className="font-semibold text-gray-900">Colors</h4>
        </div>

        {/* Color Presets */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Presets</label>
          <div className="grid grid-cols-2 gap-2">
            {colorPresets.map((preset) => (
              <button
                key={preset.name}
                onClick={() => {
                  handleColorChange('primary', preset.primary);
                  handleColorChange('secondary', preset.secondary);
                  handleColorChange('accent', preset.accent);
                }}
                className="p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors text-left"
              >
                <div className="flex space-x-1 mb-2">
                  <div 
                    className="w-4 h-4 rounded-full" 
                    style={{ backgroundColor: preset.primary }}
                  />
                  <div 
                    className="w-4 h-4 rounded-full" 
                    style={{ backgroundColor: preset.secondary }}
                  />
                  <div 
                    className="w-4 h-4 rounded-full" 
                    style={{ backgroundColor: preset.accent }}
                  />
                </div>
                <div className="text-xs font-medium text-gray-700">{preset.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Individual Color Controls */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Primary Color</label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={config.customizations.colors.primary}
                onChange={(e) => handleColorChange('primary', e.target.value)}
                className="w-12 h-12 border border-gray-300 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={config.customizations.colors.primary}
                onChange={(e) => handleColorChange('primary', e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Color</label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={config.customizations.colors.secondary}
                onChange={(e) => handleColorChange('secondary', e.target.value)}
                className="w-12 h-12 border border-gray-300 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={config.customizations.colors.secondary}
                onChange={(e) => handleColorChange('secondary', e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Accent Color</label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={config.customizations.colors.accent}
                onChange={(e) => handleColorChange('accent', e.target.value)}
                className="w-12 h-12 border border-gray-300 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={config.customizations.colors.accent}
                onChange={(e) => handleColorChange('accent', e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Typography */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Type size={18} className="text-gray-600" />
          <h4 className="font-semibold text-gray-900">Typography</h4>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Heading Font</label>
          <select
            value={config.customizations.fonts.heading}
            onChange={(e) => handleFontChange('heading', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {fontOptions.map((font) => (
              <option key={font} value={font}>{font}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Body Font</label>
          <select
            value={config.customizations.fonts.body}
            onChange={(e) => handleFontChange('body', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {fontOptions.map((font) => (
              <option key={font} value={font}>{font}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Layout */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Layout size={18} className="text-gray-600" />
          <h4 className="font-semibold text-gray-900">Layout</h4>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Container Width</label>
          <select
            value={config.customizations.layout.containerWidth}
            onChange={(e) => handleLayoutChange('containerWidth', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="1200px">Standard (1200px)</option>
            <option value="1400px">Wide (1400px)</option>
            <option value="100%">Full Width</option>
            <option value="960px">Narrow (960px)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Spacing</label>
          <select
            value={config.customizations.layout.spacing}
            onChange={(e) => handleLayoutChange('spacing', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="16px">Compact (16px)</option>
            <option value="24px">Standard (24px)</option>
            <option value="32px">Spacious (32px)</option>
            <option value="40px">Extra Spacious (40px)</option>
          </select>
        </div>
      </div>

      {/* Preview */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Spacing size={18} className="text-gray-600" />
          <h4 className="font-semibold text-gray-900">Preview</h4>
        </div>
        
        <div className="border border-gray-200 rounded-lg p-4">
          <div 
            className="h-12 rounded-lg mb-3"
            style={{ backgroundColor: config.customizations.colors.primary }}
          />
          <div className="space-y-2">
            <div 
              className="h-4 rounded"
              style={{ backgroundColor: config.customizations.colors.secondary, width: '75%' }}
            />
            <div 
              className="h-3 rounded"
              style={{ backgroundColor: config.customizations.colors.accent, width: '50%' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignPanel;