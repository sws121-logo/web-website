import React, { useState } from 'react';
import TemplateSelection from './pages/TemplateSelection';
import WebsiteBuilder from './pages/WebsiteBuilder';
import { Template } from './types';

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [currentPage, setCurrentPage] = useState<'templates' | 'builder'>('templates');

  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template);
    setCurrentPage('builder');
  };

  const handleBackToTemplates = () => {
    setCurrentPage('templates');
    setSelectedTemplate(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage === 'templates' ? (
        <TemplateSelection onTemplateSelect={handleTemplateSelect} />
      ) : (
        <WebsiteBuilder 
          template={selectedTemplate!} 
          onBack={handleBackToTemplates}
        />
      )}
    </div>
  );
}

export default App;