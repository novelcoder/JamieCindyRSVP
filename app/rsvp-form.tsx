"use client";

import { FormEvent, useEffect, useState } from "react";

type Venue = {
  venueName: string;
  address: string;
};

type Attendance = "attending" | "not_attending";

export function RsvpForm() {
  const [venue, setVenue] = useState<Venue | null>(null);
  const [venueLoaded, setVenueLoaded] = useState(false);
  const [attendance, setAttendance] = useState<Attendance>("attending");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    fetch("/api/event")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data: Venue | null) => {
        if (active) setVenue(data);
      })
      .catch(() => {
        if (active) setVenue(null);
      })
      .finally(() => {
        if (active) setVenueLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  async function submitRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = new FormData(event.currentTarget);
    const payload = {
      firstName: String(form.get("firstName") ?? "").trim(),
      lastName: String(form.get("lastName") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      attendance,
    };

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { message?: string };

      if (!response.ok) throw new Error(data.message || "Please try again.");

      setStatus("success");
      setMessage(
        attendance === "attending"
          ? `Wonderful — we’ll save you a place, ${payload.firstName}.`
          : `Thank you for letting us know, ${payload.firstName}. We’ll miss you!`,
      );
      event.currentTarget.reset();
      setAttendance("attending");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  return (
    <div className="content-grid">
      <aside className="details-card" aria-live="polite">
        <p className="section-label">The celebration</p>
        <h2>{venue?.venueName || "Venue details coming soon"}</h2>
        {venue?.address ? (
          <address>{venue.address}</address>
        ) : (
          <p className="muted">
            {venueLoaded
              ? "Please check back for the reception address."
              : "Loading reception details…"}
          </p>
        )}
        <div className="details-rule" />
        <p className="dress-note">Dinner, dancing, and very good company.</p>
      </aside>

      <section className="form-card" aria-labelledby="rsvp-title">
        {status === "success" ? (
          <div className="success-panel" role="status">
            <span className="success-mark" aria-hidden="true">✓</span>
            <p className="section-label">Response received</p>
            <h2>Thank you</h2>
            <p>{message}</p>
            <button type="button" className="text-button" onClick={() => setStatus("idle")}>
              Submit another response
            </button>
          </div>
        ) : (
          <form onSubmit={submitRsvp}>
            <p className="section-label">Kindly reply</p>
            <h2 id="rsvp-title">Will you join us?</h2>

            <div className="attendance-choice" role="radiogroup" aria-label="Attendance">
              <label className={attendance === "attending" ? "selected" : ""}>
                <input
                  type="radio"
                  name="attendance"
                  value="attending"
                  checked={attendance === "attending"}
                  onChange={() => setAttendance("attending")}
                />
                <span>Joyfully accepts</span>
              </label>
              <label className={attendance === "not_attending" ? "selected" : ""}>
                <input
                  type="radio"
                  name="attendance"
                  value="not_attending"
                  checked={attendance === "not_attending"}
                  onChange={() => setAttendance("not_attending")}
                />
                <span>Regretfully declines</span>
              </label>
            </div>

            <div className="field-row">
              <label>
                <span>First name</span>
                <input name="firstName" autoComplete="given-name" required maxLength={80} />
              </label>
              <label>
                <span>Last name</span>
                <input name="lastName" autoComplete="family-name" required maxLength={80} />
              </label>
            </div>

            <label className="full-field">
              <span>Phone number</span>
              <input
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="(555) 555-5555"
                required
                maxLength={30}
              />
            </label>

            {status === "error" && <p className="form-error" role="alert">{message}</p>}

            <button className="submit-button" type="submit" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending…" : "Send my RSVP"}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
