import React from 'react';
import { Globe, Server, Cloud, Zap, Settings, ExternalLink } from 'lucide-react';

interface DeploymentPanelProps {
  config: {
    platform: 'vercel' | 'netlify' | 'aws' | null;
    domain: string;
  };
  onConfigUpdate: (config: any) => void;
}

const DeploymentPanel: React.FC<DeploymentPanelProps> = ({ config, onConfigUpdate }) => {
  const platforms = [
    {
      id: 'vercel',
      name: 'Vercel',
      icon: Zap,
      description: 'Deploy instantly with zero configuration',
      features: ['Automatic deployments', 'CDN included', 'Serverless functions'],
      color: 'black',
      bgColor: 'gray'
    },
    {
      id: 'netlify',
      name: 'Netlify',
      icon: Globe,
      description: 'All-in-one platform for modern web projects',
      features: ['Git-based deployments', 'Form handling', 'Edge functions'],
      color: 'teal',
      bgColor: 'teal'
    },
    {
      id: 'aws',
      name: 'AWS S3',
      icon: Cloud,
      description: 'Scalable cloud hosting solution',
      features: ['High availability', 'Global CDN', 'Cost effective'],
      color: 'orange',
      bgColor: 'orange'
    }
  ];

  const handlePlatformSelect = (platform: 'vercel' | 'netlify' | 'aws') => {
    onConfigUpdate({
      platform,
      domain: ''
    });
  };

  const handleDomainChange = (domain: string) => {
    onConfigUpdate({
      ...config,
      domain
    });
  };

  const handleDeploy = () => {
    // Deployment logic would go here
    console.log('Deploying to', config.platform);
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Deployment</h3>
        <p className="text-sm text-gray-600">Choose a hosting platform and deploy your website</p>
      </div>

      {!config.platform ? (
        <div className="space-y-4">
          <h4 className="font-medium text-gray-900">Choose Hosting Platform</h4>
          {platforms.map((platform) => (
            <button
              key={platform.id}
              onClick={() => handlePlatformSelect(platform.id as any)}
              className="w-full p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-sm transition-all text-left group"
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg bg-${platform.bgColor}-100`}>
                  <platform.icon size={24} className={`text-${platform.bgColor}-600`} />
                </div>
                <div className="flex-1">
                  <h5 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {platform.name}
                  </h5>
                  <p className="text-sm text-gray-600 mt-1">{platform.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {platform.features.map((feature) => (
                      <span
                        key={feature}
                        className={`px-2 py-1 text-xs bg-${platform.bgColor}-50 text-${platform.bgColor}-700 rounded-full`}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Selected Platform */}
          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Globe className="text-blue-600" size={20} />
              <div>
                <h4 className="font-semibold text-gray-900">
                  {platforms.find(p => p.id === config.platform)?.name}
                </h4>
                <p className="text-sm text-gray-600">Hosting platform selected</p>
              </div>
            </div>
            <button
              onClick={() => onConfigUpdate({ platform: null, domain: '' })}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Change
            </button>
          </div>

          {/* Domain Configuration */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Settings size={18} className="text-gray-600" />
              <h4 className="font-semibold text-gray-900">Domain Settings</h4>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custom Domain (Optional)
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={config.domain}
                  onChange={(e) => handleDomainChange(e.target.value)}
                  placeholder="www.yoursite.com"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                  Verify
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Leave empty to use a generated domain
              </p>
            </div>
          </div>

          {/* Deployment Settings */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Deployment Settings</h4>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Build Command</span>
                <code className="text-xs bg-gray-100 px-2 py-1 rounded">npm run build</code>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Output Directory</span>
                <code className="text-xs bg-gray-100 px-2 py-1 rounded">dist</code>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Node.js Version</span>
                <code className="text-xs bg-gray-100 px-2 py-1 rounded">18.x</code>
              </div>
            </div>
          </div>

          {/* Environment Variables */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Environment Variables</h4>
            <div className="space-y-2">
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="VARIABLE_NAME"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
                <input
                  type="text"
                  placeholder="value"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
                <button className="px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* Deploy Button */}
          <div className="pt-4 border-t">
            <button
              onClick={handleDeploy}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Globe size={18} className="inline mr-2" />
              Deploy to {platforms.find(p => p.id === config.platform)?.name}
            </button>
            
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start space-x-2">
                <Server size={16} className="text-yellow-600 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-yellow-800">Ready to Deploy</p>
                  <p className="text-yellow-700">
                    Your website will be available at a generated URL after deployment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Deployment History */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900">Recent Deployments</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">Production</p>
                  <p className="text-xs text-gray-500">2 minutes ago</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-xs text-green-600">Live</span>
                  <button className="text-blue-600 hover:text-blue-700">
                    <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeploymentPanel;