// Dropdown with all streets, A to Z.
function StreetSelect({ label, streets, value, onChange }) {
  const sorted = [...streets].sort((a, b) => a.name.localeCompare(b.name))

  return (
    <label className="street-select">
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Pick a street</option>
        {sorted.map(({ id, name }) => (
          <option key={id} value={id}>{name}</option>
        ))}
      </select>
    </label>
  )
}

export default StreetSelect
