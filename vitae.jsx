import React from "react";
import Link from "next/link";

const BackIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="h-5 w-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
    />
  </svg>
);

export default function Vitae() {
  const education = [
    {
      institution: "DePaul University",
      degree: "Bachelor of Arts (B.A.)",
      field: "Philosophy and Religious Studies",
      gpa: "3.4 (with Honors)",
    },
    {
      institution: "Governors State University",
      degree: "M.A.",
      field: "Human Relations Services and Human Learning",
    },
    {
      institution: "Northern Illinois University",
      degree: "C.A.S.",
      field: "Curriculum and Supervision, School of Education",
    },
    {
      institution: "Adler University",
      note: "Took comprehensives and completed two practicums",
    },
  ];

  const experience = [
    {
      title: "LCPC",
      organization: "Partnered with Lorraine D. D'Asta",
      period: "1985 – Present",
      responsibilities: [
        "Complete individual and family psychotherapy",
        "Career Counseling and Life Coaching",
        "Addictions support, especially for adolescents and young adults",
        "Consulting for Special Education",
      ],
    },
    {
      title: "Owner",
      organization: "Tamillow Therapy",
      period: "1996 – Present",
      responsibilities: [
        "Marketing Services, Consultation",
        "Evaluation of insurance, all billing, collections, and accounting with monthly and yearly reports",
        "Networking with educational leaders, lawyers, therapists, college professors",
      ],
    },
    {
      title: "Outpatient Therapist",
      organization: "Rivers Edge Hospital and Clinic",
      period: "04/2017 – Present",
      responsibilities: [
        "Work with outpatients who have requested services based on personal need",
        "Support for those suggested at release from Hospital inpatient, PHP, or OIP",
        "DCFS requirement support",
      ],
    },
    {
      title: "Assistant Principal",
      organization: "Thornton High School District",
      period: "07/2012 – 06/2015",
      responsibilities: [
        "Work as the team administrator for the team which includes social worker, school psychologist, guidance counselors, speech therapist",
        "Test coordination, development of student support systems",
      ],
    },
    {
      title: "Counselor/Educator/LCPC",
      organization: "Lockport High School",
      period: "08/2006 – 07/2012",
      responsibilities: [
        "General counseling, college and career counseling",
        "NHS advisor/coordinator",
        "Developed computer organization for club and tutoring system",
      ],
    },
    {
      title: "Guidance Counselor",
      organization:
        "St. Charles North H.S., Naperville Schools, Proviso East, Morton East, Immaculate Conception",
      period: "1974 – 2006",
      responsibilities: [
        "General School guidance counselor in Catholic, public, suburban schools",
        "Background in ELL counseling",
      ],
    },
  ];

  const credentials = [
    "Licensed Clinical Professional Counselor (LCPC)",
    "Registered Dual Disorder Professional (RDDP)",
    "Professional Educator License (PEL)",
  ];

  const specializations = [
    "Individual and Family Psychotherapy",
    "Career Counseling and Life Coaching",
    "Addiction Support for Adolescents and Young Adults",
    "Special Education Consulting",
    "Chronic Health Conditions and Mental Health",
    "Developmental Crises",
    "Psychodynamic Approaches to Counseling",
    "Parental Support",
    "Couples Therapy",
    "Identity Formation",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-orange-50">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:px-8 lg:px-10">
        {/* Back Button */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 rounded-full border-2 border-blue-500 bg-white px-6 py-3 text-sm font-bold text-blue-600 shadow-[0_10px_30px_rgba(59,130,246,0.3)] transition hover:bg-blue-50 hover:scale-105"
        >
          <BackIcon />
          Back to Home
        </Link>

        {/* Header */}
        <header className="mb-12 rounded-3xl border-2 border-orange-400/50 bg-gradient-to-br from-white via-orange-50/50 to-blue-50/50 p-8 sm:p-12 shadow-[0_30px_80px_rgba(249,115,22,0.3)]">
          <h1 className="mb-4 text-4xl font-bold text-slate-900 sm:text-5xl">
            Maureen Tamillow
          </h1>
          <p className="mb-2 text-xl font-bold text-blue-700">
            Counselor, LCPC, RDDP, PEL
          </p>
          <p className="mb-6 text-2xl font-bold text-orange-600">
            Over 30 Years of Professional Experience
          </p>
          <div className="flex flex-wrap gap-2">
            {credentials.map((credential) => (
              <span
                key={credential}
                className="rounded-full border-2 border-orange-500/60 bg-orange-100 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-orange-700"
              >
                {credential}
              </span>
            ))}
          </div>
        </header>

        {/* Professional Summary */}
        <section className="mb-12 rounded-3xl border-2 border-blue-400/50 bg-gradient-to-br from-blue-50 to-indigo-50 p-8 sm:p-12 shadow-[0_20px_60px_rgba(59,130,246,0.3)]">
          <h2 className="mb-6 text-3xl font-bold text-blue-900">
            Professional Summary
          </h2>
          <p className="text-lg text-slate-700 leading-relaxed mb-4">
            With over 30 years of solid experience, I have developed a proven
            approach to help clients recapture their best self. My practice is
            dedicated to growth and healing for a wide range of emotional and
            behavioral issues, including developmental crises, psychodynamic
            approaches to counseling, parental support, couples therapy, and
            identity formation.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            I have specialized experience working with chronic health conditions
            that create mental health issues, having completed practicum work at
            two Rehab Institute of Chicago satellites. This makes the health,
            wellness, and mind-body growth factor a very real and positive
            approach for my practice.
          </p>
        </section>

        {/* Specializations */}
        <section className="mb-12 rounded-3xl border-2 border-orange-400/50 bg-gradient-to-br from-orange-50 via-pink-50 to-yellow-50 p-8 sm:p-12 shadow-[0_20px_60px_rgba(249,115,22,0.3)]">
          <h2 className="mb-6 text-3xl font-bold text-orange-700">
            Areas of Specialization
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {specializations.map((specialization) => (
              <div
                key={specialization}
                className="flex items-start gap-3 rounded-2xl border-2 border-orange-300/50 bg-white p-5 shadow-[0_5px_20px_rgba(249,115,22,0.15)] transition hover:scale-105 hover:shadow-[0_10px_30px_rgba(249,115,22,0.25)]"
              >
                <span className="mt-1 text-xl text-orange-500">•</span>
                <span className="text-base font-semibold text-slate-800">
                  {specialization}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Professional Experience */}
        <section className="mb-12 rounded-3xl border-2 border-green-400/50 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-8 sm:p-12 shadow-[0_20px_60px_rgba(34,197,94,0.3)]">
          <h2 className="mb-6 text-3xl font-bold text-green-900">
            Professional Experience
          </h2>
          <div className="space-y-6">
            {experience.map((job, index) => (
              <div
                key={index}
                className="rounded-3xl border-2 border-green-300/50 bg-white p-6 sm:p-8 shadow-[0_10px_35px_rgba(34,197,94,0.2)] transition hover:scale-[1.01] hover:shadow-[0_15px_45px_rgba(34,197,94,0.3)]"
              >
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-slate-900">
                    {job.title}
                  </h3>
                  <p className="text-lg font-semibold text-orange-600 mt-1">
                    {job.organization}
                  </p>
                  <p className="text-sm font-semibold text-blue-600 mt-1">
                    {job.period}
                  </p>
                </div>
                <ul className="space-y-3">
                  {job.responsibilities.map((resp, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-base text-slate-700"
                    >
                      <span className="mt-1 text-lg text-green-500">▹</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-12 rounded-3xl border-2 border-purple-400/50 bg-gradient-to-br from-purple-50 via-fuchsia-50 to-pink-50 p-8 sm:p-12 shadow-[0_20px_60px_rgba(168,85,247,0.3)]">
          <h2 className="mb-6 text-3xl font-bold text-purple-900">Education</h2>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="rounded-3xl border-2 border-purple-300/50 bg-white p-6 shadow-[0_10px_35px_rgba(168,85,247,0.2)] transition hover:scale-[1.01] hover:shadow-[0_15px_45px_rgba(168,85,247,0.3)]"
              >
                <h3 className="text-xl font-bold text-slate-900">
                  {edu.institution}
                </h3>
                {edu.degree && (
                  <p className="mt-2 text-lg font-semibold text-purple-600">
                    {edu.degree}
                    {edu.field && ` - ${edu.field}`}
                  </p>
                )}
                {edu.gpa && (
                  <p className="mt-1 text-sm font-semibold text-blue-600">
                    GPA: {edu.gpa}
                  </p>
                )}
                {edu.note && (
                  <p className="mt-2 text-base text-slate-700">{edu.note}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact Information */}
        <section className="rounded-3xl border-2 border-blue-500/50 bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 p-8 sm:p-12 shadow-[0_20px_60px_rgba(59,130,246,0.4)]">
          <h2 className="mb-6 text-3xl font-bold text-white">
            Contact Information
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <a
              href="tel:7082613028"
              className="flex items-center gap-3 rounded-2xl border-2 border-blue-400/50 bg-blue-500/20 px-6 py-4 text-white transition hover:bg-blue-500/30 hover:scale-105"
            >
              <span className="text-2xl">📞</span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-blue-200">
                  Phone
                </div>
                <div className="font-semibold">(708) 261-3028</div>
              </div>
            </a>
            <a
              href="mailto:hello@mtamillowtherapy.com"
              className="flex items-center gap-3 rounded-2xl border-2 border-orange-400/50 bg-orange-500/20 px-6 py-4 text-white transition hover:bg-orange-500/30 hover:scale-105"
            >
              <span className="text-2xl">✉️</span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-orange-200">
                  Email
                </div>
                <div className="font-semibold text-sm">
                  hello@mtamillowtherapy.com
                </div>
              </div>
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=15+Salt+Creek+Suite+401+Hinsdale+IL+60521"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl border-2 border-green-400/50 bg-green-500/20 px-6 py-4 text-white transition hover:bg-green-500/30 hover:scale-105"
            >
              <span className="text-2xl">📍</span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-green-200">
                  Hinsdale Office
                </div>
                <div className="font-semibold text-sm">
                  15 Salt Creek, Suite 401, Hinsdale, IL 60521
                </div>
              </div>
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Oak+Park+IL+60302"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl border-2 border-teal-400/50 bg-teal-500/20 px-6 py-4 text-white transition hover:bg-teal-500/30 hover:scale-105"
            >
              <span className="text-2xl">📍</span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-teal-200">
                  Oak Park Office
                </div>
                <div className="font-semibold text-sm">Oak Park, IL 60302</div>
              </div>
            </a>
            <a
              href="https://www.linkedin.com/in/maureen-tamillow-0ba45738"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl border-2 border-cyan-400/50 bg-cyan-500/20 px-6 py-4 text-white transition hover:bg-cyan-500/30 hover:scale-105"
            >
              <span className="text-2xl">💼</span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-200">
                  LinkedIn
                </div>
                <div className="font-semibold text-sm">
                  View Professional Profile
                </div>
              </div>
            </a>
          </div>
        </section>

        {/* Back Button and LinkedIn at Bottom */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-orange-500 to-pink-500 px-8 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-[0_18px_38px_rgba(59,130,246,0.45)] transition-transform hover:scale-105"
          >
            <BackIcon />
            Back to Home
          </Link>
          <a
            href="https://www.linkedin.com/in/maureen-tamillow-0ba45738"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-[0_18px_38px_rgba(6,182,212,0.45)] transition-transform hover:scale-105"
          >
            <span>💼</span>
            LinkedIn Profile
          </a>
        </div>
      </div>
    </div>
  );
}
