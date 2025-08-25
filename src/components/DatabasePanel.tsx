import React from 'react';
import { Database, Server, Cloud, Settings } from 'lucide-react';

interface DatabasePanelProps {
  config: {
    type: 'mongodb' | 'mysql' | 'postgresql' | null;
    config: Record<string, any>;
  };
  onConfigUpdate: (config: any) => void;
}

const DatabasePanel: React.FC<DatabasePanelProps> = ({ config, onConfigUpdate }) => {
  const databases = [
    {
      id: 'mongodb',
      name: 'MongoDB',
      icon: Database,
      description: 'NoSQL database perfect for dynamic content',
      features: ['Document-based', 'Flexible schema', 'Horizontally scalable'],
      color: 'green'
    },
    {
      id: 'mysql',
      name: 'MySQL',
      icon: Server,
      description: 'Reliable relational database',
      features: ['ACID compliant', 'High performance', 'Widely supported'],
      color: 'blue'
    },
    {
      id: 'postgresql',
      name: 'PostgreSQL',
      icon: Cloud,
      description: 'Advanced open-source relational database',
      features: ['JSON support', 'Advanced features', 'ACID compliant'],
      color: 'purple'
    }
  ];

  const handleDatabaseSelect = (dbType: 'mongodb' | 'mysql' | 'postgresql') => {
    onConfigUpdate({
      type: dbType,
      config: {
        host: '',
        port: dbType === 'mongodb' ? 27017 : dbType === 'mysql' ? 3306 : 5432,
        database: '',
        username: '',
        password: ''
      }
    });
  };

  const handleConfigChange = (key: string, value: string | number) => {
    onConfigUpdate({
      ...config,
      config: {
        ...config.config,
        [key]: value
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Database Configuration</h3>
        <p className="text-sm text-gray-600">Choose and configure your website's database</p>
      </div>

      {!config.type ? (
        <div className="space-y-4">
          <h4 className="font-medium text-gray-900">Choose Database Type</h4>
          {databases.map((db) => (
            <button
              key={db.id}
              onClick={() => handleDatabaseSelect(db.id as any)}
              className="w-full p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-sm transition-all text-left group"
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg bg-${db.color}-100`}>
                  <db.icon size={24} className={`text-${db.color}-600`} />
                </div>
                <div className="flex-1">
                  <h5 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {db.name}
                  </h5>
                  <p className="text-sm text-gray-600 mt-1">{db.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {db.features.map((feature) => (
                      <span
                        key={feature}
                        className={`px-2 py-1 text-xs bg-${db.color}-50 text-${db.color}-700 rounded-full`}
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
          {/* Selected Database */}
          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Database className="text-blue-600" size={20} />
              <div>
                <h4 className="font-semibold text-gray-900">
                  {databases.find(db => db.id === config.type)?.name}
                </h4>
                <p className="text-sm text-gray-600">Database selected</p>
              </div>
            </div>
            <button
              onClick={() => onConfigUpdate({ type: null, config: {} })}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Change
            </button>
          </div>

          {/* Configuration Form */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Settings size={18} className="text-gray-600" />
              <h4 className="font-semibold text-gray-900">Connection Settings</h4>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Host</label>
                <input
                  type="text"
                  value={config.config.host || ''}
                  onChange={(e) => handleConfigChange('host', e.target.value)}
                  placeholder="localhost"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Port</label>
                <input
                  type="number"
                  value={config.config.port || ''}
                  onChange={(e) => handleConfigChange('port', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Database Name</label>
              <input
                type="text"
                value={config.config.database || ''}
                onChange={(e) => handleConfigChange('database', e.target.value)}
                placeholder="my_website"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                <input
                  type="text"
                  value={config.config.username || ''}
                  onChange={(e) => handleConfigChange('username', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  value={config.config.password || ''}
                  onChange={(e) => handleConfigChange('password', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h5 className="font-medium text-gray-900 mb-2">Connection String Preview</h5>
              <code className="text-sm text-gray-600 block break-all">
                {config.type === 'mongodb' 
                  ? `mongodb://${config.config.username || 'user'}:${config.config.password || 'password'}@${config.config.host || 'localhost'}:${config.config.port || 27017}/${config.config.database || 'mydb'}`
                  : config.type === 'mysql'
                  ? `mysql://${config.config.username || 'user'}:${config.config.password || 'password'}@${config.config.host || 'localhost'}:${config.config.port || 3306}/${config.config.database || 'mydb'}`
                  : `postgresql://${config.config.username || 'user'}:${config.config.password || 'password'}@${config.config.host || 'localhost'}:${config.config.port || 5432}/${config.config.database || 'mydb'}`
                }
              </code>
            </div>

            <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Test Connection
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DatabasePanel;