import React, { useState } from 'react';
import { Template, PreviewMode, WebsiteConfig } from '../types';
import { Edit2, Save, X } from 'lucide-react';

interface WebsitePreviewProps {
  template: Template;
  previewMode: PreviewMode;
  config: WebsiteConfig;
  isPreviewMode: boolean;
}

const WebsitePreview: React.FC<WebsitePreviewProps> = ({ 
  template, 
  previewMode, 
  config,
  isPreviewMode 
}) => {
  const [editingElement, setEditingElement] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');

  const getPreviewWidth = () => {
    switch (previewMode.device) {
      case 'mobile': return '375px';
      case 'tablet': return '768px';
      default: return '100%';
    }
  };

  const getPreviewHeight = () => {
    switch (previewMode.device) {
      case 'mobile': return '667px';
      case 'tablet': return '1024px';
      default: return '100%';
    }
  };

  const handleElementClick = (elementId: string, currentContent: string) => {
    if (isPreviewMode) return;
    setEditingElement(elementId);
    setEditContent(currentContent);
  };

  const handleSaveEdit = () => {
    // Here you would update the actual content
    setEditingElement(null);
    setEditContent('');
  };

  const handleCancelEdit = () => {
    setEditingElement(null);
    setEditContent('');
  };

  return (
    <div className="flex justify-center p-6">
      <div 
        className="bg-white shadow-2xl rounded-lg overflow-hidden transition-all duration-300"
        style={{ 
          width: getPreviewWidth(),
          height: getPreviewHeight(),
          maxHeight: '90vh'
        }}
      >
        {/* Simulated Browser Bar */}
        <div className="bg-gray-100 px-4 py-2 flex items-center space-x-2 border-b">
          <div className="flex space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <div className="flex-1 bg-white rounded px-3 py-1 text-xs text-gray-500">
            https://yourwebsite.com
          </div>
        </div>

        {/* Website Content */}
        <div className="h-full overflow-y-auto">
          {/* Header */}
          <header 
            className="relative group cursor-pointer"
            onClick={() => handleElementClick('header', 'Header Content')}
          >
            <div 
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4"
              style={{ backgroundColor: config.customizations.colors.primary }}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <h1 className="text-2xl font-bold">
                    {editingElement === 'header' ? (
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          className="bg-white bg-opacity-20 rounded px-2 py-1"
                          placeholder="Site Title"
                        />
                        <button
                          onClick={(e) => { e.stopPropagation(); handleSaveEdit(); }}
                          className="p-1 hover:bg-white hover:bg-opacity-20 rounded"
                        >
                          <Save size={16} />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleCancelEdit(); }}
                          className="p-1 hover:bg-white hover:bg-opacity-20 rounded"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <>
                        {template.name}
                        {!isPreviewMode && (
                          <Edit2 size={16} className="inline ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </>
                    )}
                  </h1>
                </div>
                <nav className="flex space-x-6">
                  <a href="#" className="hover:text-gray-200 transition-colors">Home</a>
                  <a href="#" className="hover:text-gray-200 transition-colors">About</a>
                  <a href="#" className="hover:text-gray-200 transition-colors">Services</a>
                  <a href="#" className="hover:text-gray-200 transition-colors">Contact</a>
                </nav>
              </div>
            </div>
          </header>

          {/* Hero Section */}
          <section 
            className="relative group cursor-pointer bg-gradient-to-br from-gray-50 to-white py-20"
            onClick={() => handleElementClick('hero', 'Hero Content')}
          >
            <div className="container mx-auto px-6 text-center">
              <h2 className="text-5xl font-bold text-gray-900 mb-6">
                {editingElement === 'hero' ? (
                  <div className="flex items-center justify-center space-x-2">
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="border rounded px-4 py-2 text-lg"
                      placeholder="Hero title"
                    />
                    <div className="flex flex-col space-y-1">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleSaveEdit(); }}
                        className="p-1 bg-green-600 text-white rounded hover:bg-green-700"
                      >
                        <Save size={16} />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleCancelEdit(); }}
                        className="p-1 bg-red-600 text-white rounded hover:bg-red-700"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    Build Amazing Websites
                    {!isPreviewMode && (
                      <Edit2 size={20} className="inline ml-3 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400" />
                    )}
                  </>
                )}
              </h2>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Create professional websites with our drag-and-drop builder. 
                No coding required - just choose, customize, and publish.
              </p>
              <div className="space-x-4">
                <button 
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  style={{ backgroundColor: config.customizations.colors.primary }}
                >
                  Get Started
                </button>
                <button className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-6">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Powerful Features</h3>
                <p className="text-lg text-gray-600">Everything you need to create stunning websites</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { title: 'Drag & Drop', description: 'Easy visual editor', color: 'bg-blue-100' },
                  { title: 'Responsive', description: 'Mobile-friendly designs', color: 'bg-green-100' },
                  { title: 'Fast Loading', description: 'Optimized performance', color: 'bg-purple-100' }
                ].map((feature, index) => (
                  <div 
                    key={index}
                    className="text-center group cursor-pointer p-6 rounded-lg hover:shadow-lg transition-shadow"
                    onClick={() => handleElementClick(`feature-${index}`, feature.description)}
                  >
                    <div className={`w-16 h-16 ${feature.color} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                      <div className="w-8 h-8 bg-gray-400 rounded"></div>
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">
                      {feature.title}
                      {!isPreviewMode && (
                        <Edit2 size={14} className="inline ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400" />
                      )}
                    </h4>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer 
            className="bg-gray-800 text-white py-12 group cursor-pointer relative"
            onClick={() => handleElementClick('footer', 'Footer Content')}
          >
            <div className="container mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                  <h5 className="text-lg font-semibold mb-4">
                    {template.name}
                    {!isPreviewMode && (
                      <Edit2 size={14} className="inline ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400" />
                    )}
                  </h5>
                  <p className="text-gray-400">
                    Building the future of web design, one website at a time.
                  </p>
                </div>
                <div>
                  <h6 className="font-semibold mb-4">Products</h6>
                  <ul className="space-y-2 text-gray-400">
                    <li><a href="#" className="hover:text-white transition-colors">Templates</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Builder</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Hosting</a></li>
                  </ul>
                </div>
                <div>
                  <h6 className="font-semibold mb-4">Support</h6>
                  <ul className="space-y-2 text-gray-400">
                    <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                  </ul>
                </div>
                <div>
                  <h6 className="font-semibold mb-4">Connect</h6>
                  <ul className="space-y-2 text-gray-400">
                    <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                <p>&copy; 2024 {template.name}. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default WebsitePreview;