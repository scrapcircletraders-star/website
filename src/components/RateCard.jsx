export default function RateCard({ item }) {
  return (
    <div className="rate-card">
      <div className="rate-img">{item.icon}</div>
      <div className="rate-name" title={item.name}>{item.name}</div>
      <div className="rate-price">₹{Number(item.price).toLocaleString('en-IN')}<small>/{item.unit}</small></div>
    </div>
  );
}
