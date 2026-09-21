'use client';

function Button({ children, type = 'button', className = '', disabled = false, onClick }) {
  return (
    <button type={type} className={className} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

module.exports = { Button };
