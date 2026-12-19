"use client";

import { FormEvent, useEffect, useState } from "react";

export default function AppointmentForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    setMinDate(`${year}-${month}-${day}`);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          vehicle: formData.get("vehicle"),
          service: formData.get("service"),
          date: formData.get("date"),
          message: formData.get("message"),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Appointment submission failed."
        );
      }

      setSuccess(true);
      setMessage("Appointment request submitted successfully!");
      form.reset();
    } catch (error) {
      setSuccess(false);
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          name="name"
          type="text"
          placeholder="Full Name"
          autoComplete="name"
          required
        />

        <input
          name="phone"
          type="tel"
          placeholder="Phone Number"
          autoComplete="tel"
          required
        />
      </div>

      <div className="form-row">
        <input
          name="vehicle"
          type="text"
          placeholder="Vehicle Model"
          required
        />

        <select name="service" defaultValue="" required>
          <option value="" disabled>
            Select Service
          </option>
          <option value="EFI Diagnostics">EFI Diagnostics</option>
          <option value="Hybrid Car Repair">Hybrid Car Repair</option>
          <option value="Sensor & Actuator Repair">
            Sensor &amp; Actuator Repair
          </option>
          <option value="Mechanical Work">Engin Oil Change</option>
          <option value="Engine Diagnostics">Compatible Engine Oil</option>
        </select>
      </div>

      <input
        name="date"
        type="date"
        min={minDate || undefined}
        required
      />

      <textarea
        name="message"
        placeholder="Tell us about your vehicle problem..."
        rows={4}
      />

      <button type="submit" disabled={loading}>
        {loading ? "PLEASE WAIT..." : "REQUEST APPOINTMENT"}
      </button>

      {message && (
        <p
          className={success ? "form-success" : "form-error"}
          role="status"
        >
          {message}
        </p>
      )}
    </form>
  );
}
