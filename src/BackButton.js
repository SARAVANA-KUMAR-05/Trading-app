import React from 'react';
import { useNavigate } from 'react-router-dom';

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      style={{
        background: 'none',
        border: 'none',
        color: '#000080',
        fontSize: '1.5rem',
        cursor: 'pointer',
        padding: '5px 10px',
      }}
      aria-label="Go back"
      title="Go back"
    >
      &#8592;
    </button>
  );
}

export default BackButton;
