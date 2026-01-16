function Details() {
  return (
    <div className="flex items-center justify-between bg-spectorly-bg-card border border-spectorly-border rounded-2xl p-6">
      <div className="">
        <h3 className=" text-[16px] md:text-[20px] font-bold text-spectorly-dark-gray">
          Détails de la progression
        </h3>
        <p className="text-spectorly-secondary-gray text-[14px] md:text-[16px]">
          Votre progression détaillée, étape après étape.
        </p>
      </div>
      <div className="bg-spectorly-bg-main p-2 rounded-full">
        <img src="down.svg" alt="" />
      </div>
    </div>
  );
}

export default Details;
