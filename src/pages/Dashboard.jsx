import Summary from '../features/dashboard/Summary';
import CourseCard from '../ui/CourseCard';
import Header from '../ui/Header';

function Dashboard() {
  return (
    <div className="bg-spectorly-bg-main min-h-screen">
      <Header />
      <Summary />
      <CourseCard />
    </div>
  );
}

export default Dashboard;
