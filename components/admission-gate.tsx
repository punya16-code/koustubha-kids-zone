
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, ArrowUpRight, X } from "lucide-react";

export default function AdmissionGate({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [form, setForm] = useState({
    parentName: "",
    phone: "",
    email: "",
    childName: "",
    childDob: "",
    programme: "",
  });

  const [error, setError] = useState("");
  const [age, setAge] = useState("");
  const [maxDate, setMaxDate] = useState("");

  // Calculate today's date after the component mounts.
  useEffect(() => {
    const today = new Date();

    const formattedDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    setMaxDate(formattedDate);
  }, []);

  // Calculate the child's age whenever the date of birth changes.
  useEffect(() => {
    if (!form.childDob) {
      setAge("");
      return;
    }

    const [year, month, day] = form.childDob.split("-").map(Number);
    const today = new Date();
    const birth = new Date(year, month - 1, day);

    if (
      !year ||
      !month ||
      !day ||
      birth > today ||
      birth.getFullYear() !== year ||
      birth.getMonth() !== month - 1 ||
      birth.getDate() !== day
    ) {
      setAge("");
      return;
    }

    let years = today.getFullYear() - year;
    let months = today.getMonth() - (month - 1);

    if (today.getDate() < day) months--;

    if (months < 0) {
      years--;
      months += 12;
    }

    if (years === 0 && months === 0) {
      setAge("Less than 1 month");
      return;
    }

    const calculatedAge = [
      years ? `${years} year${years !== 1 ? "s" : ""}` : "",
      months ? `${months} month${months !== 1 ? "s" : ""}` : "",
    ]
      .filter(Boolean)
      .join(", ");

    setAge(calculatedAge);
  }, [form.childDob]);

  function updateField(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        name === "phone"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));

    setError("");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (form.phone.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!age) {
      setError("Please enter a valid date of birth.");
      return;
    }

    onComplete();
  }

  const inputClass =
    "w-full rounded-xl border border-[#DDE3EF] bg-[#F9FAFD] px-4 py-3.5 text-sm text-[#172443] outline-none transition focus:border-[#2455B5] focus:ring-4 focus:ring-[#2455B5]/10";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#091638]/75 p-3 backdrop-blur-md sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="relative my-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onComplete}
          aria-label="Close enquiry popup"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
        >
          <X size={22} />
        </button>

        {/* Header */}
        <div className="relative overflow-hidden bg-[#142D79] px-6 py-7 text-white sm:px-9 sm:py-9">
          <div className="absolute -right-12 -top-20 h-52 w-52 rounded-full bg-[#FFD447]/15" />

          <p className="relative text-xs font-bold uppercase tracking-[3px] text-[#FFD447]">
            Koustubha Kids Zone
          </p>

          <h2 className="heading-display relative mt-3 pr-6 text-3xl leading-tight sm:text-4xl">
            Every beautiful journey begins with a little introduction.
          </h2>

          <p className="relative mt-3 text-sm leading-6 text-blue-100">
            Please complete this quick enquiry to explore our website.
          </p>
        </div>

        {/* Enquiry Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-9">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[2px] text-[#2455B5]">
              Parent / Guardian Details
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <input
                name="parentName"
                required
                value={form.parentName}
                onChange={updateField}
                placeholder="Parent / Guardian Name *"
                className={inputClass}
              />

              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                minLength={10}
                maxLength={10}
                required
                value={form.phone}
                onChange={updateField}
                placeholder="10-digit Mobile Number *"
                className={inputClass}
              />

              <input
                name="email"
                type="email"
                value={form.email}
                onChange={updateField}
                placeholder="Email Address (Optional)"
                className={`${inputClass} sm:col-span-2`}
              />
            </div>
          </div>

          <div className="border-t border-[#E6EAF2] pt-5">
            <p className="text-xs font-extrabold uppercase tracking-[2px] text-[#2455B5]">
              Child's Details
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <input
                name="childName"
                required
                value={form.childName}
                onChange={updateField}
                placeholder="Child's Name *"
                className={inputClass}
              />

              <div>
                <div className="relative">
                  <input
                    name="childDob"
                    type="date"
                    required
                    max={maxDate || undefined}
                    value={form.childDob}
                    onChange={updateField}
                    className={inputClass}
                    aria-label="Child's date of birth"
                  />

                  <CalendarDays
                    size={17}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#2455B5]"
                  />
                </div>

                <p className="mt-2 text-xs font-bold text-[#2455B5]">
                  Age: {age || "Calculated automatically"}
                </p>
              </div>

              <select
                name="programme"
                required
                value={form.programme}
                onChange={updateField}
                className={`${inputClass} sm:col-span-2`}
              >
                <option value="">Select Programme of Interest *</option>
                <option value="Play Group">Play Group</option>
                <option value="Nursery">Nursery</option>
                <option value="Kindergarten I">Kindergarten I</option>
                <option value="Kindergarten II">Kindergarten II</option>
                <option value="Day Care">Day Care</option>
                <option value="After School Activities">
                  After School Activities
                </option>
                <option value="Other">Other / Not Sure</option>
              </select>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex min-h-[55px] w-full items-center justify-center gap-3 rounded-xl bg-[#142D79] px-6 py-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#2455B5]"
          >
            Continue to Website
            <ArrowUpRight size={19} />
          </button>

          <p className="text-center text-xs leading-5 text-[#8B96A9]">
            Your enquiry email delivery will be activated after the school's
            domain and email service are configured.
          </p>
        </form>
      </motion.div>
    </div>
  );
}
