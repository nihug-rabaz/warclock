import React from "react";

export default function EventPicker({ events = [], onSelect, onClose, title = "בחר אירוע לעריכה", subtitle = "לחיצה על אירוע תפתח אותו במצב עריכה" }) {
  const handleSelect = (event) => {
    if (!onSelect) return;
    onSelect(event);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[65] flex items-start justify-center pt-24 px-4" dir="rtl">
      <div className="absolute inset-0 bg-[#122033]/25 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-3xl border border-white/80 bg-white/95 shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#8C7D6B]/15 bg-[#FAF9F7]/90">
          <h2 className="text-sm font-semibold text-[#122033]">{title}</h2>
          <p className="mt-1 text-[11px] text-[#8C7D6B]">{subtitle}</p>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-[#F0E8DD]">
          {events.length === 0 && (
            <div className="px-5 py-4 text-xs text-[#8C7D6B]">אין אירועים לעריכה לתאריך זה.</div>
          )}
          {events.map((event) => (
            <button
              key={event.id}
              type="button"
              onClick={() => handleSelect(event)}
              className="w-full text-right px-5 py-3 text-sm text-[#122033] hover:bg-[#F7F3ED] transition-colors"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex-1 truncate">{event.title || "ללא כותרת"}</span>
                <span className="text-xs text-[#8C7D6B] whitespace-nowrap">
                  {event.time || ""} {event.location ? `• ${event.location}` : ""}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="px-5 py-3 border-t border-[#8C7D6B]/10 bg-white/90 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs text-gray-600 hover:bg-[#F6F3EE] rounded-2xl transition-colors"
          >
            ביטול
          </button>
        </div>
      </div>
    </div>
  );
}

