export default function Progress({ current, total }) {
  return (
    <div className="progress">
      <span>
        {current + 1} de {total}
      </span>
      <div className="bar">
        <div className="bar-fill" style={{ width: `${(current / total) * 100}%` }} />
      </div>
    </div>
  );
}
