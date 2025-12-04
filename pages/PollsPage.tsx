import React from 'react';
import PollViewer from '../components/PollViewer';

const PollsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-text py-12">
      <PollViewer />
    </div>
  );
};

export default PollsPage;