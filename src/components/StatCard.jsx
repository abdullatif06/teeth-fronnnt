export const StatCard = ({ title, value, icon: Icon }) => {
  return (
    <div className="stat-card">
       <div className="d-flex justify-between align-center mb-2">
           <h3 className="stat-title">{title}</h3>
           {Icon && <Icon size={20} className="stat-icon" />}
       </div>
       <div className="stat-value">{value}</div>
    </div>
  );
}
