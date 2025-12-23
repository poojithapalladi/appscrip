const Filters = () => {
  return (
    <aside className="filters">
      <label>
        <input type="checkbox" /> CUSTOMIZABLE
      </label>

      {[
        'IDEAL FOR',
        'OCCASION',
        'WORK',
        'FABRIC',
        'SEGMENT',
        'SUITABLE FOR',
        'RAW MATERIALS',
        'PATTERN'
      ].map(item => (
        <div className="filter-group" key={item}>
          <h4>{item}</h4>
          <span>All</span>
        </div>
      ))}
    </aside>
  );
};

export default Filters;
