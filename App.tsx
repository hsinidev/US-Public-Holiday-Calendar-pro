
import React from 'react';
import Layout from './components/Layout';
import HolidayCalendarTool from './components/HolidayCalendarTool';
import SeoArticle from './components/SeoArticle';

const App: React.FC = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-4xl mx-auto">
          <HolidayCalendarTool />
          <div className="mt-16 md:mt-24">
            <SeoArticle />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default App;