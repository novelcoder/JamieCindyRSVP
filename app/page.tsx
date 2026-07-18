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
        </header>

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
