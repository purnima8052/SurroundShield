function RiskBadge({ risk }) {

  return (
    <span
      className={`risk-badge ${risk.toLowerCase()}`}
    >
      <span className="risk-dot"></span>

      {risk}
    </span>
  );
}

export default RiskBadge;