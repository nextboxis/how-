export function InfiniteTextScroller({
  text,
  dark = false,
  wrapClass = 'mb-80',
}: {
  text: string;
  dark?: boolean;
  wrapClass?: string;
}) {
  return (
    <div className={`dl-scroller-wrap ${wrapClass}`}>
      <div
        className="dl-scroller is-hover-pause"
        data-speed="slow"
        data-direction="left"
        data-animated="true"
      >
        <ul className={`dl-scroller__inner outline${dark ? ' dark' : ''}`}>
          <li>{text}</li>
          <li aria-hidden="true">{text}</li>
        </ul>
      </div>
    </div>
  );
}
