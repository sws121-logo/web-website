export interface Template {
  id: string;
  name: string;
  category: 'ecommerce' | 'commercial' | 'portfolio' | 'blog' | 'startup';
  preview: string;
  description: string;
  header: ComponentConfig;
  body: ComponentConfig[];
  footer: ComponentConfig;
}

export interface ComponentConfig {
  id: string;
  type: string;
  props: Record<string, any>;
  content?: string;
  children?: ComponentConfig[];
}

export interface WebsiteConfig {
  template: Template;
  customizations: {
    colors: {
      primary: string;
      secondary: string;
      accent: string;
    };
    fonts: {
      heading: string;
      body: string;
    };
    layout: {
      containerWidth: string;
      spacing: string;
    };
  };
  database: {
    type: 'mongodb' | 'mysql' | 'postgresql' | null;
    config: Record<string, any>;
  };
  deployment: {
    platform: 'vercel' | 'netlify' | 'aws' | null;
    domain: string;
  };
}

export interface PreviewMode {
  device: 'desktop' | 'tablet' | 'mobile';
  width: number;
  height: number;
}