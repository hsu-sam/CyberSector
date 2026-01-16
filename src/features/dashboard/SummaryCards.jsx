import ProgressCard from '../../ui/ProgressCard';
import ScoreCard from '../../ui/ScoreCard';

function SummaryCards() {
  return (
    <div className="grid md:grid-cols-2 flex-1 gap-2 ">
      <ProgressCard />
      <ScoreCard />
    </div>
  );
}

export default SummaryCards;
