function Header() {
  return (
    <div className="py-8 px-8 flex items-center justify-between">
      <h1 className="font-bold text-[24px] md:text-[32px] text-spectorly-dark-gray">
        Mon certificat
      </h1>

      <div className="flex items-center gap-2 md:gap-3">
        <img src="/Ellipse-9.png" alt="Profile" width="40" height="40" />

        <div className="hidden md:flex flex-col py-1">
          <p className=" flex gap-1.5 font-bold text-[16px] ">
            Didi Franck{' '}
            <span className="flex items-center rounded-full py-0.5 px-2  bg-spectorly-primary-light text-[10px]">
              Enterprise
            </span>
          </p>

          <p className="text-spectorly-secondary-gray text-[14px]">
            didi.franck@example.com
          </p>
        </div>
        <img src="/down.svg" alt="" width="16" height="16" />
      </div>
    </div>
  );
}

export default Header;
