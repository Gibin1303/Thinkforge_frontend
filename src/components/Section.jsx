function Section({ title, children }) {
  return (
    <div>
      <h3 className="text-gray-400 mb-3">{title}</h3>
      {children}
    </div>
  );
}

export default Section