import React from 'react';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-6">测试页面</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          这是一个简单的测试页面，用于验证React应用是否能正常渲染。
        </p>
        <div className="flex justify-center space-x-4">
          <div className="w-16 h-16 bg-red-500 rounded-full"></div>
          <div className="w-16 h-16 bg-green-500 rounded-full"></div>
          <div className="w-16 h-16 bg-blue-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}