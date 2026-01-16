import ScoreItem from './ScoreItem';

function ScoreCard() {
  const scores = [
    {
      value: '100%',
      label: 'Cyberscore de certification',
      icon: '/Frame-3.svg',
    },
    {
      value: '95%',
      label: 'Score moyen des quiz',
      icon: '/Frame-3.svg',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-2">
      {scores.map((score, index) => (
        <ScoreItem
          key={index}
          value={score.value}
          label={score.label}
          icon={score.icon}
        />
      ))}
    </div>
  );
}

export default ScoreCard;
