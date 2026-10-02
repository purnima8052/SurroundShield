function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  danger = false
}) {

  return (
    <div className={`stat-card ${danger ? "danger" : ""}`}>

      <div className="stat-icon">
        <Icon size={21} />
      </div>

      <div className="stat-info">

        <span>{title}</span>

        <strong>{value}</strong>

        <small>{subtitle}</small>

      </div>

    </div>
  );
}

export default StatCard;