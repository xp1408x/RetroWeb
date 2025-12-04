import React from 'react';
import ScheduleViewer from '../components/ScheduleViewer';

const SchedulePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-text py-12">
      <ScheduleViewer />
    </div>
  );
};

export default SchedulePage;