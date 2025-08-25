import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Monitor, Smartphone, Tablet } from 'lucide-react';
import { Template } from '../types';
import { sampleTemplates } from '../data/templates';

interface TemplateSelectionProps {
  onTemplateSelect: (template: Template) => void;
}

const TemplateSelection: React.FC<TemplateSelectionProps> = ({ onTemplateSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const categories = [
    { id: 'all', name: 'All Templates', count: sampleTemplates.length },
    { id: 'ecommerce', name: 'E-commerce', count: sampleTemplates.filter(t => t.category === 'ecommerce').length },
    { id: 'commercial', name: 'Business', count: sampleTemplates.filter(t => t.category === 'commercial').length },
    { id: 'portfolio', name: 'Portfolio', count: sampleTemplates.filter(t => t.category === 'portfolio').length },
    { id: 'blog', name: 'Blog', count: sampleTemplates.filter(t => t.category === 'blog').length },
    { id: 'startup', name: 'Startup', count: sampleTemplates.filter(t => t.category === 'startup').length },
  ];

  const filteredTemplates = selectedCategory === 'all' 
    ? sampleTemplates 
    : sampleTemplates.filter(t => t.category === selectedCategory);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % filteredTemplates.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + filteredTemplates.length) % filteredTemplates.length);
  };

  const getDeviceClasses = () => {
    switch (previewDevice) {
      case 'mobile': return 'w-80 h-96';
      case 'tablet': return 'w-96 h-72';
      default: return 'w-full h-96';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-3xl font-bold text-gray-900">WebCraft Builder</h1>
              <span className="text-sm text-gray-500">Choose your perfect template</span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setPreviewDevice('desktop')}
                className={`p-2 rounded-lg transition-colors ${previewDevice === 'desktop' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <Monitor size={20} />
              </button>
              <button
                onClick={() => setPreviewDevice('tablet')}
                className={`p-2 rounded-lg transition-colors ${previewDevice === 'tablet' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <Tablet size={20} />
              </button>
              <button
                onClick={() => setPreviewDevice('mobile')}
                className={`p-2 rounded-lg transition-colors ${previewDevice === 'mobile' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <Smartphone size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                setCurrentSlide(0);
              }}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* Template Carousel */}
        <div className="relative">
          <div className="flex items-center justify-center space-x-6">
            <button
              onClick={prevSlide}
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-gray-600 hover:text-blue-600"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="flex-1 max-w-5xl">
              <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl">
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {filteredTemplates.map((template, index) => (
                    <div key={template.id} className="w-full flex-shrink-0">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
                        {/* Template Preview */}
                        <div className="space-y-4">
                          <div className={`mx-auto bg-gray-100 rounded-lg overflow-hidden shadow-inner ${getDeviceClasses()}`}>
                            <div className="w-full h-full bg-gradient-to-br from-white to-gray-50 p-4">
                              <div className="space-y-3">
                                {/* Mock Header */}
                                <div className="h-12 bg-blue-600 rounded flex items-center justify-between px-4">
                                  <div className="w-20 h-6 bg-white bg-opacity-20 rounded"></div>
                                  <div className="flex space-x-2">
                                    <div className="w-16 h-6 bg-white bg-opacity-20 rounded"></div>
                                    <div className="w-16 h-6 bg-white bg-opacity-20 rounded"></div>
                                  </div>
                                </div>
                                {/* Mock Content */}
                                <div className="space-y-2">
                                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                                  <div className="h-4 bg-gray-100 rounded w-full"></div>
                                  <div className="h-4 bg-gray-100 rounded w-2/3"></div>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="h-20 bg-gradient-to-r from-blue-200 to-purple-200 rounded"></div>
                                  <div className="h-20 bg-gradient-to-r from-green-200 to-blue-200 rounded"></div>
                                </div>
                                {/* Mock Footer */}
                                <div className="h-8 bg-gray-800 rounded mt-auto"></div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Template Info */}
                        <div className="flex flex-col justify-center space-y-6">
                          <div>
                            <div className="flex items-center space-x-3 mb-3">
                              <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                template.category === 'ecommerce' ? 'bg-green-100 text-green-800' :
                                template.category === 'commercial' ? 'bg-blue-100 text-blue-800' :
                                template.category === 'portfolio' ? 'bg-purple-100 text-purple-800' :
                                template.category === 'blog' ? 'bg-orange-100 text-orange-800' :
                                'bg-pink-100 text-pink-800'
                              }`}>
                                {template.category.charAt(0).toUpperCase() + template.category.slice(1)}
                              </span>
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-3">{template.name}</h2>
                            <p className="text-lg text-gray-600 leading-relaxed">{template.description}</p>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-2">
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                <span className="text-sm text-gray-600">Responsive Design</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                <span className="text-sm text-gray-600">SEO Optimized</span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-2">
                                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                                <span className="text-sm text-gray-600">Fast Loading</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                                <span className="text-sm text-gray-600">Customizable</span>
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => onTemplateSelect(template)}
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-8 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                          >
                            Start Building with This Template
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slide Indicators */}
              <div className="flex justify-center mt-6 space-x-2">
                {filteredTemplates.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide ? 'bg-blue-600 w-8' : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={nextSlide}
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-gray-600 hover:text-blue-600"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateSelection;