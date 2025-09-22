// The full DanishMealPlanner component is available in the artifact
// This is a placeholder file - please copy the full component from the Claude artifact

import React from 'react';
import { ChefHat } from 'lucide-react';

const DanishMealPlanner = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3">
            <ChefHat className="w-10 h-10 text-green-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Interaktiv Madplan & Prissammenligner
              </h1>
              <p className="text-gray-600">
                Dansk familiemadplan med prisoptimering
              </p>
              <p className="mt-4 text-red-600 font-semibold">
                ⚠️ Please replace this file with the full component from the Claude artifact
              </p>
              <p className="text-gray-600">
                The complete component includes all features: family setup, meal planning, 
                shopping lists, price comparison, and macro calculations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DanishMealPlanner;