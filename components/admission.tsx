
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Phone,
  ShieldCheck,
  UserRound,
  CalendarDays,
} from "lucide-react";

const initialForm = {
  parentName: "",
  phone: "",
  email: "",
  childName: "",
  childDob: "",
  programme: "",
};

function calculateAge(dateOfBirth: string) {
  if (!dateOfBirth) return "";

  const [year, month, day] = dateOfBirth.split("-").map(Number);

  if (!year || !month || !day) return "";

  const today = new Date();
  const birthDate = new Date(year, month - 1, day);

  if (
    birthDate > today ||
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month - 1 ||
    birthDate.getDate() !== day
  ) {
    return "";
  }

  let years = today.getFullYear() - year;
  let months = today.getMonth() - (month - 1);

  if (today.getDate() < day) {
    months--;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  if (years === 0 && months === 0) {
    return "Less than 1 month";
  }

  const yearText =
    years > 0
      ? `${years} year${years !== 1 ? "s" : ""}`
      : "";

  const monthText =
    months > 0
      ? `${months} month${months !== 1 ? "s" : ""}`
      : "";

  return [yearText, monthText].filter(Boolean).join(", ");
}

export default function Admissions() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const [childAge, setChildAge] = useState("");
  const [maxDate, setMaxDate] = useState("");

  // Set today's date after the component mounts.
  useEffect(() => {
    const today = new Date();

    const formattedDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    setMaxDate(formattedDate);
  }, []);

  // Calculate age whenever the child's date of birth changes.
  useEffect(() => {
    setChildAge(calculateAge(form.childDob));
  }, [form.childDob]);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;

    if (name === "phone") {
      setForm((previous) => ({
        ...previous,
        phone: value.replace(/\D/g, "").slice(0, 10),
      }));
    } else {
      setForm((previous) => ({
        ...previous,
        [name]: value,
      }));
    }

    setError("");
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");

    if (form.phone.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const calculatedAge = calculateAge(form.childDob);

    if (!form.childDob || !calculatedAge) {
      setError("Please enter a valid date of birth.");
      return;
    }

    if (!form.programme) {
      setError("Please select a programme.");
      return;
    }

    try {
      const response = await fetch("/api/admissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          childAge: calculatedAge,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to submit your enquiry."
        );
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    }
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#DDE3EF] bg-[#F9FAFD] px-4 py-4 text-[15px] text-[#172443] outline-none transition-all placeholder:text-[#9AA6BB] focus:border-[#2455B5] focus:bg-white focus:ring-4 focus:ring-[#2455B5]/10";

  return (
    <section
      id="admissions"
      className="section-padding overflow-hidden bg-[#F7F9FD]"
    >
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-32 lg:h-fit"
          >
            <span className="section-label">
              Admissions & Enquiries
            </span>

            <h2 className="heading-display mt-5 text-[43px] leading-[1.12] text-[#142D79] sm:text-[55px] lg:text-[62px]">
              A Beautiful
              <br />
              <span className="text-[#2455B5]">
                Journey Begins.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-[16px] leading-[1.9] text-[#65718A] sm:text-[18px]">
              Choosing a learning environment is an important decision.
              Share a few details with us and get in touch with Koustubha
              Kids Zone to enquire about programmes and admissions.
            </p>

            <div className="mt-10 space-y-7 border-t border-[#DDE3EF] pt-8">

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8EEFB] text-[#2455B5]">
                  <UserRound size={21} />
                </div>

                <div>
                  <h3 className="text-[16px] font-extrabold text-[#172443]">
                    Tell us about your child
                  </h3>
                  <p className="mt-1 text-[14px] leading-7 text-[#65718A]">
                    Let us know which programme you are interested in.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0A8] text-[#142D79]">
                  <Phone size={21} />
                </div>

                <div>
                  <h3 className="text-[16px] font-extrabold text-[#172443]">
                    Let's connect
                  </h3>
                  <p className="mt-1 text-[14px] leading-7 text-[#65718A]">
                    The school can follow up to discuss your enquiry.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8EEFB] text-[#2455B5]">
                  <ClipboardList size={21} />
                </div>

                <div>
                  <h3 className="text-[16px] font-extrabold text-[#172443]">
                    Get programme details
                  </h3>
                  <p className="mt-1 text-[14px] leading-7 text-[#65718A]">
                    Ask about current availability, timings and admission steps.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-10 rounded-2xl bg-[#142D79] p-7 text-white sm:p-8">
              <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#FFD447]">
                Koustubha Kids Zone
              </span>

              <p className="heading-display mt-3 text-[27px] leading-snug sm:text-[31px]">
                Every child's journey deserves a thoughtful beginning.
              </p>
            </div>
          </motion.div>

          {/* ENQUIRY FORM */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border border-[#E6EAF2] bg-white p-6 shadow-[0_20px_70px_rgba(20,45,121,0.06)] sm:p-9 lg:p-11"
          >
            {submitted ? (
              <div className="flex min-h-[560px] flex-col items-center justify-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E8F5EC] text-[#23834C]">
                  <CheckCircle2 size={42} />
                </div>

                <h3 className="heading-display mt-7 text-[34px] text-[#142D79]">
                  Thank You!
                </h3>

                <p className="mt-4 max-w-sm text-[15px] leading-8 text-[#65718A]">
                  Your enquiry has been submitted successfully.
                  Thank you for contacting Koustubha Kids Zone.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setForm(initialForm);
                    setSubmitted(false);
                    setError("");
                    setChildAge("");
                  }}
                  className="mt-8 inline-flex min-h-[52px] items-center justify-center rounded-lg bg-[#142D79] px-7 py-3 text-[14px] font-bold text-white transition hover:bg-[#2455B5]"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <>
                <div className="mb-9">
                  <span className="text-[11px] font-extrabold uppercase tracking-[2.5px] text-[#2455B5]">
                    Enquiry Form
                  </span>

                  <h3 className="heading-display mt-3 text-[32px] leading-tight text-[#142D79] sm:text-[39px]">
                    Let's get to know you.
                  </h3>

                  <p className="mt-3 text-[14px] leading-7 text-[#65718A]">
                    Fill in the details below to make an enquiry.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                  <div>
                    <label
                      htmlFor="parentName"
                      className="text-[13px] font-bold text-[#172443]"
                    >
                      Parent / Guardian Name *
                    </label>

                    <input
                      id="parentName"
                      name="parentName"
                      type="text"
                      required
                      value={form.parentName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="text-[13px] font-bold text-[#172443]"
                      >
                        Mobile Number *
                      </label>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        pattern="[0-9]{10}"
                        minLength={10}
                        maxLength={10}
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className={inputClass}
                      />

                      <p className="mt-2 text-[11px] text-[#8B96A9]">
                        Enter exactly 10 digits.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="text-[13px] font-bold text-[#172443]"
                      >
                        Email Address
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="border-t border-[#E6EAF2] pt-6">
                    <p className="mb-5 text-[11px] font-extrabold uppercase tracking-[2px] text-[#2455B5]">
                      Child's Details
                    </p>

                    <div className="grid gap-5 sm:grid-cols-2">

                      <div>
                        <label
                          htmlFor="childName"
                          className="text-[13px] font-bold text-[#172443]"
                        >
                          Child's Name *
                        </label>

                        <input
                          id="childName"
                          name="childName"
                          type="text"
                          required
                          value={form.childName}
                          onChange={handleChange}
                          placeholder="Enter child's name"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="childDob"
                          className="text-[13px] font-bold text-[#172443]"
                        >
                          Date of Birth *
                        </label>

                        <div className="relative">
                          <input
                            id="childDob"
                            name="childDob"
                            type="date"
                            required
                            max={maxDate || undefined}
                            value={form.childDob}
                            onChange={handleChange}
                            className={`${inputClass} pr-11`}
                          />

                          <CalendarDays
                            size={19}
                            className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-[#2455B5]"
                          />
                        </div>

                        <div className="mt-3 rounded-xl bg-[#E8EEFB] px-4 py-3">
                          <p className="text-[13px] font-bold text-[#2455B5]">
                            Age: {childAge || "Will be calculated automatically"}
                          </p>
                        </div>
                      </div>

                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="programme"
                      className="text-[13px] font-bold text-[#172443]"
                    >
                      Programme of Interest *
                    </label>

                    <select
                      id="programme"
                      name="programme"
                      required
                      value={form.programme}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select a programme</option>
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

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[58px] w-full items-center justify-center gap-3 rounded-xl bg-[#142D79] px-7 py-4 text-[15px] font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#2455B5] hover:shadow-lg"
                  >
                    Submit Enquiry
                    <ArrowUpRight size={19} />
                  </button>

                  <div className="flex items-start justify-center gap-2 text-center">
                    <ShieldCheck
                      size={15}
                      className="mt-1 shrink-0 text-[#2455B5]"
                    />

                    <p className="text-[11px] leading-6 text-[#8B96A9]">
                      Your enquiry will be processed securely through the
                      website's enquiry service.
                    </p>
                  </div>

                </form>
              </>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
