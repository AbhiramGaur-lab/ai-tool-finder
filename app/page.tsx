'use client';

import { useState, useEffect } from 'react';
import { mockTools, categories } from '@/lib/data';
import { RankedTool } from '@/shared/types/Tool';
import Link from 'next/link';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filteredTools, setFilteredTools] = useState<RankedTool[]>(mockTools);
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Filter and rank tools
  useEffect(() => {
    let results = [...mockTools];

    // Filter by category
    if (selectedCategory) {
      results = results.filter(tool =>
        tool.categories.some(cat => cat.name === selectedCategory)
      );
    }

    // Filter by search query
    if (debouncedQuery) {
      const query = debouncedQuery.toLowerCase();
      results = results.filter(tool =>
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.tags.some(tag => tag.name.toLowerCase().includes(query))
      );

      // Calculate relevance score
      results = results.map(tool => {
        let relevance = 0;
        if (tool.name.toLowerCase().includes(query)) relevance += 0.5;
        if (tool.description.toLowerCase().includes(query)) relevance += 0.3;
        if (tool.tags.some(tag => tag.name.toLowerCase().includes(query))) relevance += 0.2;

        const rankingScore = (relevance * 0.5) + (tool.rating / 5 * 0.25) + 
                           (tool.popularity / 10000 * 0.15) + 
                           (Date.now() - tool.createdAt.getTime()) / (1000 * 60 * 60 * 24 * 365) * 0.1;

        return { ...tool, rankingScore };
      });

      results.sort((a, b) => b.rankingScore - a.rankingScore);
    } else {
      // Sort by popularity when no search query
      results.sort((a, b) => b.popularity - a.popularity);
    }

    setFilteredTools(results);
  }, [debouncedQuery, selectedCategory]);

  return (
    <main className="min-h-screen p-8 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-5xl font-bold mb-4 text-center">AI Tool Finder</h1>
        <p className="text-xl text-gray-600 text-center mb-8">
          Discover the best AI tools for your needs
        </p>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-6">
          <input
            type="text"
            placeholder="Search for AI tools..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full transition ${
              selectedCategory === null
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.name)}
              className={`px-4 py-2 rounded-full transition capitalize ${
                selectedCategory === category.name
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filteredTools.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-gray-500">No tools found matching your criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <Link
              key={tool.id}
              href={`/tools/${tool.id}`}
              className="block p-6 bg-white border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition"
            >
              <h3 className="text-2xl font-bold mb-2">{tool.name}</h3>
              <p className="text-gray-600 mb-4">{tool.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {tool.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag.id}
                    className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold capitalize">{tool.pricing}</span>
                <span className="flex items-center">
                  ⭐ {tool.rating.toFixed(1)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
