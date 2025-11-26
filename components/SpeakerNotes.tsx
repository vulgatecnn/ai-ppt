import React, { useState } from 'react';

interface SpeakerNotesProps {
  notes: string;
}

const SpeakerNotes: React.FC<SpeakerNotesProps> = ({ notes }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-0 right-8 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-80 bg-yellow-50 text-gray-800 p-4 rounded-lg shadow-2xl border border-yellow-200 animate-slide-up text-sm font-serif leading-relaxed">
          <h4 className="font-bold text-yellow-800 mb-2 uppercase tracking-wide text-xs">演讲备注</h4>
          {notes}
        </div>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`px-4 py-2 rounded-t-lg font-semibold text-sm shadow-lg transition-colors ${
            isOpen ? 'bg-yellow-100 text-yellow-900' : 'bg-gray-800 text-gray-400 hover:text-gray-200'
        }`}
      >
        {isOpen ? '关闭备注' : '演讲备注'}
      </button>
    </div>
  );
};

export default SpeakerNotes;