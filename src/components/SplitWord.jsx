import React from 'react';

export default function SplitWord({ text }) {
  // Split the string by spaces to isolate words
  const words = text.split(" ");

  return (
    <>
      {words.map((word, index) => (
        <React.Fragment key={index}>
          <span className="word" style={{ display: 'inline-block' }}>
            {word}
          </span>
          {/* Add a space after each word, except for the very last one */}
          {index < words.length - 1 && " "}
        </React.Fragment>
      ))}
    </>
  );
}