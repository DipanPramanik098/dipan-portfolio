const highlightStyles = {
  primary: "text-primary font-semibold",
  secondary: "text-secondary font-semibold",
};

function HighlightedText({ content }) {
  return (
    <>
      {content.map((item, index) => (
        <span
          key={`${index}-${item.text}`}
          className={highlightStyles[item.highlight] ?? ""}
        >
          {item.text}
        </span>
      ))}
    </>
  );
}

export default HighlightedText;
