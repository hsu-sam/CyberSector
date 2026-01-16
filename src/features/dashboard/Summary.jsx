import Details from '../../ui/Details';
import SummaryCards from './SummaryCards';

function Summary() {
  return (
    <div className="flex flex-col gap-8 py-8 px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        {/* Text */}
        <div className="flex flex-col gap-1.5">
          <h1 className="text-[22px] md:text-[26px] font-bold">
            Résumé de la certification
          </h1>

          <p className="text-spectorly-secondary-gray text-[14px] md:text-[16px]">
            Retrouvez les détails de votre progression et les informations
            essentielles.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
          <button className="flex items-center justify-center gap-1.5 rounded-lg px-4 py-3 text-[14px] cursor-pointer bg-spectorly-bg-card border border-spectorly-border w-full sm:w-auto  hover:bg-spectorly-bg-main ">
            <img src="/Frame.svg" alt="" width="20" height="20" />
            Voir le certificat
          </button>

          <button className="flex items-center justify-center gap-1.5 rounded-lg px-4 py-3 text-[14px] cursor-pointer bg-spectorly-success text-white w-full sm:w-auto hover:opacity-90">
            <img src="/Frame-2.svg" alt="" width="20" height="20" />
            Télécharger
          </button>
        </div>
      </div>

      <SummaryCards />
      <Details />
    </div>
  );
}

export default Summary;
