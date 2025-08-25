import React from 'react';
import { Plus, Layout, Type, Image, List, Search, Menu, MapPin, Phone, Mail, Square, ShoppingCart, Users, Star } from 'lucide-react';

interface ComponentLibraryProps {
  onComponentAdd: (component: any) => void;
}

const ComponentLibrary: React.FC<ComponentLibraryProps> = ({ onComponentAdd }) => {
  const componentCategories = [
    {
      name: 'Layout',
      components: [
        { id: 'header', name: 'Header', icon: Layout, description: 'Navigation header' },
        { id: 'hero', name: 'Hero Section', icon: Image, description: 'Main banner area' },
        { id: 'footer', name: 'Footer', icon: Layout, description: 'Bottom section' },
        { id: 'container', name: 'Container', icon: Layout, description: 'Content wrapper' },
      ]
    },
    {
      name: 'Navigation',
      components: [
        { id: 'navbar', name: 'Navigation Bar', icon: Menu, description: 'Top navigation' },
        { id: 'sidebar', name: 'Sidebar', icon: List, description: 'Side navigation' },
        { id: 'breadcrumbs', name: 'Breadcrumbs', icon: List, description: 'Page navigation' },
        { id: 'tabs', name: 'Tabs', icon: Menu, description: 'Tabbed content' },
      ]
    },
    {
      name: 'Content',
      components: [
        { id: 'text', name: 'Text Block', icon: Type, description: 'Paragraph text' },
        { id: 'heading', name: 'Heading', icon: Type, description: 'Title text' },
        { id: 'image', name: 'Image', icon: Image, description: 'Single image' },
        { id: 'gallery', name: 'Image Gallery', icon: Image, description: 'Multiple images' },
      ]
    },
    {
      name: 'Interactive',
      components: [
        { id: 'button', name: 'Button', icon: Square, description: 'Call-to-action' },
        { id: 'form', name: 'Contact Form', icon: Mail, description: 'Contact form' },
        { id: 'search', name: 'Search Bar', icon: Search, description: 'Search input' },
        { id: 'newsletter', name: 'Newsletter', icon: Mail, description: 'Email signup' },
      ]
    },
    {
      name: 'E-commerce',
      components: [
        { id: 'product-card', name: 'Product Card', icon: Image, description: 'Product display' },
        { id: 'product-grid', name: 'Product Grid', icon: Layout, description: 'Product listing' },
        { id: 'cart', name: 'Shopping Cart', icon: ShoppingCart, description: 'Cart widget' },
        { id: 'checkout', name: 'Checkout Form', icon: List, description: 'Purchase form' },
      ]
    },
    {
      name: 'Business',
      components: [
        { id: 'testimonial', name: 'Testimonials', icon: Star, description: 'Customer reviews' },
        { id: 'team', name: 'Team Section', icon: Users, description: 'Team members' },
        { id: 'services', name: 'Services', icon: List, description: 'Service listing' },
        { id: 'contact', name: 'Contact Info', icon: Phone, description: 'Contact details' },
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Component Library</h3>
        <p className="text-sm text-gray-600">Drag and drop components to build your website</p>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
        <input
          type="text"
          placeholder="Search components..."
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {componentCategories.map((category) => (
        <div key={category.name} className="space-y-3">
          <h4 className="text-sm font-medium text-gray-700 uppercase tracking-wide">
            {category.name}
          </h4>
          <div className="grid grid-cols-1 gap-2">
            {category.components.map((component) => (
              <button
                key={component.id}
                onClick={() => onComponentAdd(component)}
                className="flex items-center space-x-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group border border-transparent hover:border-gray-200"
              >
                <div className="p-2 bg-white rounded-md shadow-sm group-hover:shadow-md transition-shadow">
                  <component.icon size={16} className="text-gray-600" />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-sm font-medium text-gray-900">{component.name}</div>
                  <div className="text-xs text-gray-500">{component.description}</div>
                </div>
                <Plus size={16} className="text-gray-400 group-hover:text-blue-500 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ComponentLibrary;
