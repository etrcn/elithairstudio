import React from 'react';
import { HAIRDRESSERS } from '../constants';
import { Hairdresser } from '../types';

interface HairdresserSelectionProps {
    selectedHairdresser: Hairdresser | null;
    onHairdresserChange: (hairdresser: Hairdresser) => void;
}

const HairdresserSelection: React.FC<HairdresserSelectionProps> = ({ selectedHairdresser, onHairdresserChange }) => {
    return (
        <div className="mt-8">
            <h3 className="font-serif text-xl font-bold mb-6 text-blue-950">Wähle deinen Stylisten</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {HAIRDRESSERS.map(hairdresser => (
                    <button
                        key={hairdresser.id}
                        onClick={() => onHairdresserChange(hairdresser)}
                        className={`
              py-3 px-4 rounded-xl text-sm font-semibold transition-all border
              ${selectedHairdresser?.id === hairdresser.id
                                ? 'bg-blue-950 text-white border-blue-950 shadow-md transform scale-105'
                                : 'bg-white text-stone-700 border-stone-200 hover:border-blue-950'}
            `}
                    >
                        {hairdresser.name}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default HairdresserSelection;
