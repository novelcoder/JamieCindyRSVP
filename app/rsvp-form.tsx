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
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const phoneIsValid = phone.replace(/\D/g, "").length === 10;
  const formCanSubmit = firstName.trim().length > 0 && lastName.trim().length > 0 && phoneIsValid;
  const responseButtonsDisabled = !formCanSubmit || status === "submitting";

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

    if (responseButtonsDisabled) return;

    const formElement = event.currentTarget;

    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const attendance = submitter?.value as Attendance | undefined;

    if (attendance !== "attending" && attendance !== "not_attending") return;

    setStatus("submitting");
    setMessage("");

    const form = new FormData(formElement);
    const payload = {
      firstName: String(form.get("firstName") ?? "").trim(),
      lastName: String(form.get("lastName") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      attendance,
      numberAttending:
        attendance === "attending" ? Number(form.get("numberAttending")) : 0,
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
      formElement.reset();
      setFirstName("");
      setLastName("");
      setPhone("");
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
        <p className="celebration-note">
          Live music by AM/FM begins at 6:00 PM. Enjoy light appetizers, desserts, drinks, and
          dancing all night long.
        </p>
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

            <div className="field-row">
              <label>
                <span>First name</span>
                <input
                  name="firstName"
                  autoComplete="given-name"
                  required
                  maxLength={80}
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                />
              </label>
              <label>
                <span>Last name</span>
                <input
                  name="lastName"
                  autoComplete="family-name"
                  required
                  maxLength={80}
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                />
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
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </label>

            <label className="full-field">
              <span>Number attending</span>
              <input
                name="numberAttending"
                type="number"
                inputMode="numeric"
                min={1}
                max={5}
                defaultValue={1}
                required
              />
            </label>

            {status === "error" && <p className="form-error" role="alert">{message}</p>}

            <p className="required-note">name and phone number required.</p>

            <div className="response-buttons" aria-label="Submit RSVP response">
              <button
                type="submit"
                name="attendance"
                value="attending"
                disabled={responseButtonsDisabled}
                tabIndex={responseButtonsDisabled ? -1 : 0}
              >
                Joyfully accepts
              </button>
              <button
                type="submit"
                name="attendance"
                value="not_attending"
                disabled={responseButtonsDisabled}
                tabIndex={responseButtonsDisabled ? -1 : 0}
              >
                Regretfully declines
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
