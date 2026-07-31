import React from 'react';
import WheelPicker from '@/components/ui/WheelPicker';

const hourOptions = Array.from({ length: 24 }, (_, i) => {
  const val = String(i).padStart(2, '0');
  return { value: val, label: val };
});

// Preserve the 10-minute increments used by the overtime calculations
const minuteOptions = ['00', '10', '20', '30', '40', '50'].map((m) => ({
  value: m,
  label: m,
}));

export default function TimePicker({ value, onChange }) {
  const [hour, minute] = value ? value.split(':') : ['', ''];

  const handleHour = (h) => {
    onChange(`${h}:${minute || '00'}`);
  };

  const handleMinute = (m) => {
    onChange(`${hour || '00'}:${m}`);
  };

  return (
    <div className="flex items-stretch gap-2">
      <div className="flex-1">
        <WheelPicker items={hourOptions} value={hour || '00'} onChange={handleHour} />
      </div>
      <div className="flex items-center">
        <span className="text-2xl font-bold text-muted-foreground">:</span>
      </div>
      <div className="flex-1">
        <WheelPicker items={minuteOptions} value={minute || '00'} onChange={handleMinute} />
      </div>
    </div>
  );
}