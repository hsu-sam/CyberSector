// CourseList.jsx
/* eslint-disable react/prop-types */
function CourseList({ posts }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => {
        const {
          id,
          image,
          moduleNumber,
          duration,
          title,
          description,
          progress,
          completed,
          total,
        } = post;
        return (
          <div
            key={id}
            className="px-2 pt-2 pb-6 bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between"
          >
            <img
              src={image}
              alt={title}
              className="w-full rounded-3xl h-48 object-cover pb-3"
            />

            <div className="flex flex-col gap-1.5 pb-6">
              <div className="flex items-center gap-2 text-sm text-spectorly-disabled ">
                <span>{moduleNumber}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-spectorly-disabled"></span>
                <span>{duration}</span>
              </div>
              <h3 className="font-semibold text-lg">{title}</h3>
              <p className="text-gray-600 text-sm">{description}</p>
            </div>

            {/* Progress section */}
            <div>
              <div className="flex items-center justify-between text-[14px] mb-2">
                <span className="font-bold">{progress}%</span>
                <span className="text-spectorly-disabled">
                  <span className="font-bold text-spectorly-dark-gray">
                    {completed}
                  </span>
                  /{total} modules
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default CourseList;
