/* eslint-disable react/prop-types */
function ScoreItem({ value, label, icon }) {
  return (
    <div className="bg-spectorly-bg-card border border-spectorly-border rounded-2xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-[20px] font-bold">{value}</h1>

        <div className="bg-spectorly-primary-light p-2 rounded-full">
          <img src={icon} alt="" width={20} height={20} />
        </div>
      </div>

      <p className="text-spectorly-secondary-gray text-[16px]">{label}</p>
    </div>
  );
}

export default ScoreItem;
