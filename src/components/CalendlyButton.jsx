import React, { useEffect } from 'react';

const CALENDLY_SCRIPT_ID = 'calendly-widget-script';
const CALENDLY_STYLE_ID = 'calendly-widget-style';
const DEFAULT_CALENDLY_URL = 'https://calendly.com/shevangpalgam';

const CalendlyButton = ({ label = 'Book an Appointment', className = '' }) => {
  const calendlyUrl = import.meta.env.VITE_CALENDLY_URL || DEFAULT_CALENDLY_URL;

  useEffect(() => {
    if (!document.getElementById(CALENDLY_STYLE_ID)) {
      const link = document.createElement('link');
      link.id = CALENDLY_STYLE_ID;
      link.rel = 'stylesheet';
      link.href = 'https://assets.calendly.com/assets/external/widget.css';
      document.head.appendChild(link);
    }

    if (!document.getElementById(CALENDLY_SCRIPT_ID)) {
      const script = document.createElement('script');
      script.id = CALENDLY_SCRIPT_ID;
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const handleOpenCalendly = () => {
    if (window.Calendly && typeof window.Calendly.initPopupWidget === 'function') {
      window.Calendly.initPopupWidget({ url: calendlyUrl });
      return;
    }

    window.open(calendlyUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <button type="button" onClick={handleOpenCalendly} className={className}>
      {label}
    </button>
  );
};

export default CalendlyButton;
