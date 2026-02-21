import React from "react";

function Button({ content, className, onClick }) {
  return (
    <div>
      <button type="button" onClick={onClick} className={className}>
        {content}
      </button>
    </div>
  );
}

export default Button;
