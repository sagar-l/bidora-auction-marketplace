export function AuctionWatcherRobot() {
  return (
    <div className="auction-watcher" role="status" aria-label="Bidi is watching the live auction with you">
      <div className="auction-watcher-art" aria-hidden="true">
        <svg className="auction-watcher-robot" viewBox="0 0 150 138" fill="none">
          <ellipse className="auction-robot-shadow" cx="76" cy="128" rx="43" ry="6" />
          <path className="auction-robot-antenna" d="M75 23V14" />
          <circle className="auction-robot-antenna-light" cx="75" cy="10" r="5" />
          <path className="auction-robot-ear" d="M31 58H23a8 8 0 0 0-8 8v13a8 8 0 0 0 8 8h8M119 58h8a8 8 0 0 1 8 8v13a8 8 0 0 1-8 8h-8" />
          <rect className="auction-robot-head" x="30" y="24" width="90" height="72" rx="27" />
          <rect className="auction-robot-screen" x="41" y="36" width="68" height="46" rx="18" />
          <ellipse className="auction-robot-eye" cx="61" cy="55" rx="5" ry="7" />
          <ellipse className="auction-robot-eye" cx="89" cy="55" rx="5" ry="7" />
          <circle className="auction-robot-pupil" cx="62" cy="58" r="2" />
          <circle className="auction-robot-pupil" cx="90" cy="58" r="2" />
          <path className="auction-robot-smile" d="M65 68c5 7 15 7 20 0" />
          <circle className="auction-robot-cheek" cx="49" cy="67" r="3" />
          <circle className="auction-robot-cheek" cx="101" cy="67" r="3" />
          <path className="auction-robot-neck" d="M68 96v7m14-7v7" />
          <rect className="auction-robot-body" x="43" y="101" width="64" height="24" rx="12" />
          <path className="auction-robot-chest" d="M67 113h13m-6-6v12" />
          <path className="auction-robot-arm" d="M44 108l-8 5m70-5 8 5" />
          <path className="auction-robot-hand" d="M34 113c-5 0-8 3-7 7m94-7c5 0 8 3 7 7" />
        </svg>
        <span className="auction-robot-spark auction-robot-spark-one">✦</span>
        <span className="auction-robot-spark auction-robot-spark-two">✧</span>
      </div>
      <div className="auction-watcher-copy">
        <span className="auction-watcher-label"><i className="live-dot" /> BIDI'S AUCTION WATCH</span>
        <strong>I'm watching the bids with you!</strong>
        <small>Hang tight. Every second counts.</small>
      </div>
      <span className="auction-watcher-down" aria-hidden="true">↓</span>
    </div>
  );
}
