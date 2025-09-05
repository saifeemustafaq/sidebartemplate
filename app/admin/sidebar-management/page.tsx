'use client';

import { useState } from 'react';

export default function SidebarManagement() {
  const [mainSidebarItems, setMainSidebarItems] = useState([
    { id: 1, name: 'Dashboard', href: '/dashboard', enabled: true },
    { id: 2, name: 'Analytics', href: '/analytics', enabled: true },
  ]);

  const [adminSidebarItems, setAdminSidebarItems] = useState([
    { id: 1, name: 'Sidebar Management', href: '/admin/sidebar-management', enabled: true },
  ]);

  const toggleMainSidebarItem = (id: number) => {
    setMainSidebarItems(items =>
      items.map(item =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  const toggleAdminSidebarItem = (id: number) => {
    setAdminSidebarItems(items =>
      items.map(item =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Sidebar Management</h1>
          <p className="mt-2 text-gray-600">
            Configure and manage the navigation sidebars for both main portal and admin panel.
          </p>
        </div>

        {/* Main Portal Sidebar */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Main Portal Sidebar</h2>
            <p className="text-sm text-gray-600">Manage navigation items for the main application</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {mainSidebarItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${item.enabled ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-500">{item.href}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      item.enabled 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {item.enabled ? 'Enabled' : 'Disabled'}
                    </span>
                    <button
                      onClick={() => toggleMainSidebarItem(item.id)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        item.enabled ? 'bg-indigo-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          item.enabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors">
                Add New Item
              </button>
            </div>
          </div>
        </div>

        {/* Admin Panel Sidebar */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Admin Panel Sidebar</h2>
            <p className="text-sm text-gray-600">Manage navigation items for the admin panel</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {adminSidebarItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${item.enabled ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-500">{item.href}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      item.enabled 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {item.enabled ? 'Enabled' : 'Disabled'}
                    </span>
                    <button
                      onClick={() => toggleAdminSidebarItem(item.id)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        item.enabled ? 'bg-red-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          item.enabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <button className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors">
                Add New Item
              </button>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Sidebar Settings</h2>
            <p className="text-sm text-gray-600">Global sidebar configuration options</p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Main Sidebar Position
                </label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sidebar Width
                </label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                  <option value="narrow">Narrow (200px)</option>
                  <option value="normal">Normal (256px)</option>
                  <option value="wide">Wide (320px)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Auto-collapse on mobile
                </label>
                <div className="flex items-center">
                  <input type="checkbox" className="h-4 w-4 text-indigo-600 rounded" defaultChecked />
                  <span className="ml-2 text-sm text-gray-700">Enable auto-collapse</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Show icons
                </label>
                <div className="flex items-center">
                  <input type="checkbox" className="h-4 w-4 text-indigo-600 rounded" defaultChecked />
                  <span className="ml-2 text-sm text-gray-700">Display navigation icons</span>
                </div>
              </div>
            </div>
            <div className="mt-6 flex space-x-4">
              <button className="bg-green-600 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition-colors">
                Save Changes
              </button>
              <button className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md text-sm font-medium hover:bg-gray-400 transition-colors">
                Reset to Default
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
