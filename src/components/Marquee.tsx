import { Spark } from './Logo';
import { marqueeItems } from '../data/content';

export function Marquee() {
  return (
    <section className="marquee" aria-label="Works with the tools you already use">
      <p className="sr-only">
        Works with {marqueeItems.join(', ')} and other business tools.
      </p>
      <div className="container marquee__label">
        <span className="marquee__rule" aria-hidden="true" />
        <span>Plugs into the tools you already run on</span>
        <span className="marquee__rule" aria-hidden="true" />
      </div>
      <div className="marquee__viewport" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((copy) => (
            <div className="marquee__group" key={copy}>
              {marqueeItems.map((item, index) => (
                <span className="marquee__item" key={`${copy}-${item}`}>
                  {item}
                  <Spark
                    size={15}
                    className={`marquee__spark marquee__spark--${(index % 3) + 1}`}
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
