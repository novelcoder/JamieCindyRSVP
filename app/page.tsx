import Image from "next/image";
import { RsvpForm } from "./rsvp-form";

export default function Home() {
  return (
    <main className="site-shell">
      <div className="paper-texture" aria-hidden="true" />
      <section className="invitation" aria-labelledby="page-title">
        <header className="hero">
          <p className="eyebrow">Together with their favorite people</p>
          <h1 id="page-title">
            <span>Jamie</span>
            <span className="ampersand">&amp;</span>
            <span>Cindy</span>
          </h1>
          <p className="occasion">Wedding Reception</p>
          <div className="event-date" aria-label="October 23 at 6 PM">
            <span>October</span>
            <strong>23</strong>
            <span>6:00 PM</span>
          </div>
          <a className="hero-rsvp-link" href="#rsvp-form">
            Send RSVP
          </a>
        </header>

        <section className="couple-gallery" aria-label="Jamie and Cindy photos">
          <figure>
            <Image
              src="/images/jamie-cindy-adventure.png"
              alt="Jamie and Cindy smiling together at The Beach Bar"
              width={1445}
              height={1088}
              sizes="(max-width: 720px) 100vw, 50vw"
              priority
            />
            <figcaption>Jamie and Cindy on Adventure</figcaption>
          </figure>
          <figure>
            <Image
              src="/images/jamie-cindy-capitol.jpg"
              alt="Jamie kissing Cindy’s forehead inside the Wisconsin State Capitol"
              width={3600}
              height={2400}
              sizes="(max-width: 720px) 100vw, 50vw"
              priority
            />
            <figcaption>Jamie and Cindy</figcaption>
          </figure>
        </section>

        <div className="flourish" aria-hidden="true">
          <span />
          <i>✦</i>
          <span />
        </div>

        <RsvpForm />
      </section>
      <footer>We can’t wait to celebrate with you.</footer>
    </main>
  );
}
