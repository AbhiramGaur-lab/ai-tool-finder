'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { mockTools } from '@/lib/data';

export default function ToolDetail() {
  const params = useParams();
  const tool = mockTools.find(t => t.id === params.id);

  if (!tool) {
    return (
      <main className="min-h-screen p-8 max-w-4xl mx-auto">
        <div className="text-center py-12">
          <h1 className="text-3xl font-bold mb-4">Tool Not Found</h1>
          <Link href="/" className="text-blue-600 hover:underline">
            ← Back to search
          </Link>
        </div>
      </main>
    );
  }

  // Get alternatives from same category
  const alternatives = mockTools
    .filter(t => 
      t.id !== tool.id && 
      t.categories.some(cat => tool.categories.some(tc => tc.id === cat.id))
    )
    .slice(0, 3);

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <Link href="/" className="text-blue-600 hover:underline mb-6 inline-block">
        ← Back to search
      </Link>

      <div className="bg-white border-2 border-gray-200 rounded-lg p-8 mb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">{tool.name}</h1>
            <p className="text-xl text-gray-600">{tool.description}</p>
          </div>
          <a
            href={tool.link}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition whitespace-nowrap"
          >
            Launch Tool →
          </a>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6 text-center">
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold">⭐ {tool.rating.toFixed(1)}</div>
            <div className="text-sm text-gray-600">Rating</div>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold capitalize">{tool.pricing}</div>
            <div className="text-sm text-gray-600">Pricing</div>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold">{tool.modelType}</div>
            <div className="text-sm text-gray-600">Model Type</div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-3">About</h2>
          <p className="text-gray-700 leading-relaxed">{tool.fullDescription}</p>
        </div>

        {tool.strengths && tool.strengths.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3">Strengths</h2>
            <ul className="list-disc list-inside space-y-2">
              {tool.strengths.map((strength, idx) => (
                <li key={idx} className="text-gray-700">{strength}</li>
              ))}
            </ul>
          </div>
        )}

        {tool.weaknesses && tool.weaknesses.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3">Limitations</h2>
            <ul className="list-disc list-inside space-y-2">
              {tool.weaknesses.map((weakness, idx) => (
                <li key={idx} className="text-gray-700">{weakness}</li>
              ))}
            </ul>
          </div>
        )}

        {tool.supportedTasks && tool.supportedTasks.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3">Supported Tasks</h2>
            <div className="flex flex-wrap gap-2">
              {tool.supportedTasks.map((task, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-green-100 text-green-700 rounded-full"
                >
                  {task}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-3">Categories</h2>
          <div className="flex flex-wrap gap-2">
            {tool.categories.map((category) => (
              <span
                key={category.id}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full capitalize"
              >
                {category.name}
              </span>
            ))}
          </div>
        </div>

        {tool.documentationLinks && tool.documentationLinks.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3">Documentation</h2>
            <div className="space-y-2">
              {tool.documentationLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-blue-600 hover:underline"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {alternatives.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-4">Similar Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {alternatives.map((alt) => (
              <Link
                key={alt.id}
                href={`/tools/${alt.id}`}
                className="block p-4 bg-white border-2 border-gray-200 rounded-lg hover:border-blue-500 transition"
              >
                <h3 className="text-lg font-bold mb-2">{alt.name}</h3>
                <p className="text-sm text-gray-600">{alt.description}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
