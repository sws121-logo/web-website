import { Template } from '../types';

export const sampleTemplates: Template[] = [
  {
    id: 'ecom-modern',
    name: 'Modern E-commerce',
    category: 'ecommerce',
    preview: '/templates/ecom-modern.jpg',
    description: 'A sleek and modern e-commerce template with product catalogs, shopping cart functionality, and payment integration. Perfect for fashion, electronics, and lifestyle brands.',
    header: {
      id: 'header-1',
      type: 'navigation',
      props: {
        logo: 'ShopMart',
        navigation: ['Home', 'Products', 'Categories', 'About', 'Contact'],
        hasCart: true,
        hasSearch: true
      }
    },
    body: [
      {
        id: 'hero-1',
        type: 'hero-ecommerce',
        props: {
          title: 'Discover Amazing Products',
          subtitle: 'Shop the latest trends with free shipping worldwide',
          backgroundImage: 'https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg',
          ctaText: 'Shop Now'
        }
      },
      {
        id: 'products-1',
        type: 'product-grid',
        props: {
          title: 'Featured Products',
          columns: 4,
          showFilters: true
        }
      },
      {
        id: 'features-1',
        type: 'features',
        props: {
          title: 'Why Choose Us',
          features: [
            { title: 'Free Shipping', icon: 'truck', description: 'Free delivery on orders over $50' },
            { title: 'Easy Returns', icon: 'refresh', description: '30-day return policy' },
            { title: '24/7 Support', icon: 'phone', description: 'Customer support anytime' }
          ]
        }
      }
    ],
    footer: {
      id: 'footer-1',
      type: 'footer-ecommerce',
      props: {
        companyName: 'ShopMart',
        links: {
          'Customer Service': ['Contact Us', 'FAQ', 'Shipping Info', 'Returns'],
          'Company': ['About Us', 'Careers', 'Press', 'Blog'],
          'Connect': ['Newsletter', 'Social Media', 'Reviews']
        }
      }
    }
  },
  {
    id: 'business-professional',
    name: 'Professional Business',
    category: 'commercial',
    preview: '/templates/business-professional.jpg',
    description: 'A clean and professional business template designed for consulting firms, agencies, and corporate websites. Features service showcases and team profiles.',
    header: {
      id: 'header-2',
      type: 'navigation',
      props: {
        logo: 'ProBusiness',
        navigation: ['Home', 'Services', 'About', 'Team', 'Contact'],
        hasCart: false,
        hasSearch: false
      }
    },
    body: [
      {
        id: 'hero-2',
        type: 'hero-business',
        props: {
          title: 'Growing Your Business Forward',
          subtitle: 'Professional consulting services that deliver results',
          backgroundImage: 'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg',
          ctaText: 'Get Started'
        }
      },
      {
        id: 'services-1',
        type: 'services-grid',
        props: {
          title: 'Our Services',
          columns: 3
        }
      },
      {
        id: 'testimonials-1',
        type: 'testimonials',
        props: {
          title: 'What Our Clients Say'
        }
      }
    ],
    footer: {
      id: 'footer-2',
      type: 'footer-business',
      props: {
        companyName: 'ProBusiness',
        links: {
          'Services': ['Consulting', 'Strategy', 'Analytics', 'Support'],
          'Company': ['About', 'Team', 'Careers', 'News'],
          'Resources': ['Blog', 'Case Studies', 'Whitepapers']
        }
      }
    }
  },
  {
    id: 'portfolio-creative',
    name: 'Creative Portfolio',
    category: 'portfolio',
    preview: '/templates/portfolio-creative.jpg',
    description: 'A stunning portfolio template for designers, artists, and creative professionals. Showcases work with beautiful galleries and smooth animations.',
    header: {
      id: 'header-3',
      type: 'navigation',
      props: {
        logo: 'Creative Studio',
        navigation: ['Work', 'About', 'Services', 'Contact'],
        hasCart: false,
        hasSearch: false
      }
    },
    body: [
      {
        id: 'hero-3',
        type: 'hero-portfolio',
        props: {
          title: 'Creative Design Solutions',
          subtitle: 'Bringing ideas to life through innovative design',
          backgroundImage: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg',
          ctaText: 'View My Work'
        }
      },
      {
        id: 'portfolio-1',
        type: 'portfolio-grid',
        props: {
          title: 'Featured Work',
          layout: 'masonry'
        }
      },
      {
        id: 'about-1',
        type: 'about-section',
        props: {
          title: 'About Me'
        }
      }
    ],
    footer: {
      id: 'footer-3',
      type: 'footer-simple',
      props: {
        companyName: 'Creative Studio',
        socialLinks: ['Instagram', 'Dribbble', 'Behance', 'LinkedIn']
      }
    }
  },
  {
    id: 'blog-magazine',
    name: 'Magazine Blog',
    category: 'blog',
    preview: '/templates/blog-magazine.jpg',
    description: 'A modern blog template perfect for magazines, news sites, and content creators. Features article layouts, categories, and subscription forms.',
    header: {
      id: 'header-4',
      type: 'navigation',
      props: {
        logo: 'Daily Insights',
        navigation: ['Home', 'Technology', 'Lifestyle', 'Travel', 'About'],
        hasCart: false,
        hasSearch: true
      }
    },
    body: [
      {
        id: 'hero-4',
        type: 'hero-blog',
        props: {
          featuredPost: true,
          title: 'Latest Stories and Insights',
          subtitle: 'Stay updated with the latest trends and news'
        }
      },
      {
        id: 'posts-1',
        type: 'blog-grid',
        props: {
          layout: 'grid',
          columns: 3,
          showSidebar: true
        }
      },
      {
        id: 'newsletter-1',
        type: 'newsletter-signup',
        props: {
          title: 'Stay in the Loop',
          subtitle: 'Get the latest posts delivered to your inbox'
        }
      }
    ],
    footer: {
      id: 'footer-4',
      type: 'footer-blog',
      props: {
        companyName: 'Daily Insights',
        links: {
          'Categories': ['Technology', 'Lifestyle', 'Travel', 'Business'],
          'About': ['Our Story', 'Writers', 'Contact', 'Privacy'],
          'Follow': ['Twitter', 'Facebook', 'Instagram', 'LinkedIn']
        }
      }
    }
  },
  {
    id: 'startup-modern',
    name: 'Modern Startup',
    category: 'startup',
    preview: '/templates/startup-modern.jpg',
    description: 'A dynamic startup template with bold design elements, feature showcases, and investor-friendly layouts. Perfect for SaaS and tech companies.',
    header: {
      id: 'header-5',
      type: 'navigation',
      props: {
        logo: 'InnovateApp',
        navigation: ['Product', 'Pricing', 'About', 'Blog', 'Contact'],
        hasCart: false,
        hasSearch: false,
        ctaButton: 'Sign Up'
      }
    },
    body: [
      {
        id: 'hero-5',
        type: 'hero-startup',
        props: {
          title: 'The Future of Innovation',
          subtitle: 'Revolutionary app that transforms how you work and collaborate',
          backgroundImage: 'https://images.pexels.com/photos/3184396/pexels-photo-3184396.jpeg',
          ctaText: 'Start Free Trial',
          secondaryCta: 'Watch Demo'
        }
      },
      {
        id: 'features-2',
        type: 'feature-showcase',
        props: {
          title: 'Powerful Features',
          layout: 'alternating'
        }
      },
      {
        id: 'pricing-1',
        type: 'pricing-table',
        props: {
          title: 'Simple Pricing',
          plans: 3
        }
      }
    ],
    footer: {
      id: 'footer-5',
      type: 'footer-startup',
      props: {
        companyName: 'InnovateApp',
        links: {
          'Product': ['Features', 'Pricing', 'API', 'Integrations'],
          'Company': ['About', 'Blog', 'Careers', 'Press Kit'],
          'Support': ['Help Center', 'Contact', 'Status Page']
        }
      }
    }
  },
  {
    id: 'restaurant-elegant',
    name: 'Elegant Restaurant',
    category: 'commercial',
    preview: '/templates/restaurant-elegant.jpg',
    description: 'An elegant restaurant template with menu displays, reservation forms, and photo galleries. Perfect for fine dining establishments.',
    header: {
      id: 'header-6',
      type: 'navigation',
      props: {
        logo: 'Bella Vista',
        navigation: ['Menu', 'Reservations', 'About', 'Events', 'Contact'],
        hasCart: false,
        hasSearch: false
      }
    },
    body: [
      {
        id: 'hero-6',
        type: 'hero-restaurant',
        props: {
          title: 'Authentic Italian Cuisine',
          subtitle: 'Experience fine dining in an elegant atmosphere',
          backgroundImage: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg',
          ctaText: 'Make Reservation'
        }
      },
      {
        id: 'menu-1',
        type: 'menu-showcase',
        props: {
          title: 'Our Menu'
        }
      },
      {
        id: 'gallery-1',
        type: 'image-gallery',
        props: {
          title: 'Atmosphere'
        }
      }
    ],
    footer: {
      id: 'footer-6',
      type: 'footer-restaurant',
      props: {
        companyName: 'Bella Vista',
        address: '123 Fine Dining Street, Gourmet City',
        phone: '(555) 123-4567'
      }
    }
  }
];