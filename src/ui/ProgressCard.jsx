/* eslint-disable react/prop-types */
function ProgressCard({
  percentage = 80,
  current = 3,
  total = 12,
  title = 'Progression',
}) {
  return (
    <div className="bg-spectorly-bg-card border border-spectorly-border rounded-2xl p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[20px] font-bold text-spectorly-dark-gray">
          {title}
        </h3>

        <div className="  bg-spectorly-primary-light p-2 rounded-full">
          <img src="/Frame-4.png" alt="" width="20" height="20" />
        </div>
      </div>

      {/* Progress Info */}
      <div className="flex justify-between items-center mb-2">
        <span className="text-[14px] font-bold text-spectorly-dark-gray">
          {percentage}%
        </span>
        <span className="text-[14px] text-spectorly-secondary-gray">
          {current}/{total} modules
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-spectorly-border rounded-full h-2 overflow-hidden">
        <div
          className="bg-spectorly-success h-full rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressCard;
