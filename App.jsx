import React, { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", target: "hero" },
  { label: "About", target: "about" },
  { label: "Services", target: "services" },
  { label: "Videos", target: "video" },
  { label: "Contact", target: "contact" },
];

const services = [
  {
    title: "Counseling",
    description:
      "Individual and couples therapy for personal growth and healing",
    icon: "💭",
  },
  {
    title: "Wellness & Growth",
    description: "Personal development and mental wellness strategies",
    icon: "🌱",
  },
  {
    title: "Coaching",
    description: "Life coaching for achieving your goals and potential",
    icon: "🎯",
  },
];

const specializations = [
  "Anxiety & Depression",
  "Couples Therapy",
  "Identity Formation",
  "Developmental Crises",
  "Parental Support",
  "IEP & 504 Consultation",
  "Psychodynamic Counseling",
  "Family Systems",
];

const ageGroups = [
  {
    title: "Individuals and Couples",
    subtitle: "Ages 11 – Senior Adults",
    description:
      "Comprehensive therapy for adolescents, adults, and couples seeking personal growth and healing",
  },
  {
    title: "Parent Consultations",
    subtitle: "Children Ages 3-10",
    description:
      "Expert guidance for parents concerning anxiety, depression, IEPs, and 504 plans",
  },
];

const certifications = [
  { name: "Psychology Today", abbr: "PT" },
  { name: "American Counseling Association", abbr: "ACA" },
  { name: "American School Counselor Association", abbr: "ASCA" },
  { name: "International Coach Academy", abbr: "ICA" },
  { name: "Illinois Mental Health Counselors Association", abbr: "IMHCA" },
  { name: "Maureen Tamillow Institute", abbr: "MTI" },
];

const videoLibrary = [
  {
    title: "Theory of Mental Health",
    duration: "Video",
    category: "Featured",
    url: "https://www.youtube.com/embed/G223lwlL7zE",
    isEmbed: true,
  },
  {
    title: "Understanding Attachment Theory",
    duration: "8:45",
    category: "Foundational",
  },
  {
    title: "Cognitive Behavioral Approaches",
    duration: "10:20",
    category: "Therapeutic Models",
  },
  {
    title: "Psychodynamic Perspectives",
    duration: "9:15",
    category: "Therapeutic Models",
  },
  {
    title: "Family Systems Theory",
    duration: "7:30",
    category: "Foundational",
  },
  {
    title: "Trauma-Informed Care Principles",
    duration: "11:05",
    category: "Clinical Practice",
  },
];

const videosPerPage = 3;

const testimonials = [
  {
    quote:
      "As a clinical psychologist, I am honored to have Ms. Tamillow as a colleague and professional resource. Her highly ethical, extremely knowledgeable, and compassionate approach to their care is rivaled by few.",
    author: "PKP, Ph.D Clinical Psychologist",
  },
  {
    quote:
      "My family has had the privilege of having the benefit of Maureen's invaluable experience, compassion and commitment for more than 13 years. Her memory of over 13 years of information involving us is astounding.",
    author: "PZ, Long term Client",
  },
  {
    quote:
      "I have worked with Maureen for over 30 years. She helped me choose a college and college major. I would not be where I am without her – happy in my chosen field working at a job I love.",
    author: "KU, Client",
  },
];

const contactInfo = {
  phone: "(708) 261-3028",
  email: "hello@mtamillowtherapy.com",
  hinsdale: "15 Salt Creek, Suite 401, Hinsdale, IL 60521",
  oakPark: "Oak Park, IL 60302",
  linkedin: "https://www.linkedin.com/in/maureen-tamillow-0ba45738",
};

const ShareIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    className="h-5 w-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z"
    />
  </svg>
);

export default function App() {
  const [showShare, setShowShare] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [videoPage, setVideoPage] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const sectionIds = ["hero", "about", "services", "video", "contact"];
    const handleScroll = () => {
      const midpoint = window.scrollY + window.innerHeight / 3;
      let currentId = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (midpoint >= top && midpoint < top + height) {
          currentId = id;
          break;
        }
      }
      setActiveSection(currentId);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (target) => {
    setShowShare(false);
    setShowMenu(false);
    const element = document.getElementById(target);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: "Maureen Tamillow Therapy",
      text: "The therapy you need for your growth",
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("Error sharing:", err);
      }
    }
  };

  const totalVideoPages = Math.ceil(videoLibrary.length / videosPerPage);
  const currentVideos = videoLibrary.slice(
    videoPage * videosPerPage,
    videoPage * videosPerPage + videosPerPage
  );

  const handleVideoNav = (direction) => {
    setVideoPage((prev) => {
      if (direction === "next") {
        return (prev + 1) % totalVideoPages;
      }
      return (prev - 1 + totalVideoPages) % totalVideoPages;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-orange-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-20 px-6 pb-32 pt-16 sm:px-8 lg:px-10">
        {/* Hero Section with Image */}
        <header
          id="hero"
          className="rounded-3xl border-2 border-orange-400/50 bg-gradient-to-br from-white via-orange-50/50 to-blue-50/50 p-8 sm:p-12 shadow-[0_30px_80px_rgba(249,115,22,0.3)]"
        >
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
            <div className="flex-1 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-orange-500/60 bg-orange-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-orange-700">
                Growth. Healing. Momentum.
              </span>
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                The Therapy You Need For Your Growth
              </h1>
              <p className="text-2xl font-bold text-orange-600">
                Over 30 Years of Experience
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                It is hard enough to go through life worrying you or your loved
                one are all alone in this. I will be here for you every step of
                the way. In working together you will grow to feel comfortable
                and free with yourself.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("contact");
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-4 text-base font-bold text-white shadow-[0_10px_30px_rgba(249,115,22,0.4)] transition hover:scale-105"
                >
                  <span>📞</span> Free Phone Consultation
                </a>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("about");
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-blue-500 bg-white px-8 py-4 text-base font-bold text-blue-600 shadow-[0_10px_30px_rgba(59,130,246,0.2)] transition hover:bg-blue-50 hover:scale-105"
                >
                  Learn More
                </a>
              </div>
            </div>
            <div className="lg:w-[400px] lg:flex-shrink-0">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-orange-400/30 via-pink-400/30 to-blue-400/30 blur-2xl"></div>
                <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
                  <img
                    src="/images/maureen.webp"
                    alt="Maureen Tamillow, LCPC, RDDP, PEL"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Age Groups Served */}
        <section className="grid gap-6 md:grid-cols-2">
          {ageGroups.map((group) => (
            <div
              key={group.title}
              className="group rounded-3xl border-2 border-blue-400/50 bg-gradient-to-br from-blue-50 to-indigo-50 p-8 shadow-[0_15px_50px_rgba(59,130,246,0.25)] transition hover:scale-[1.02]"
            >
              <h3 className="text-2xl font-bold text-blue-900 mb-2">
                {group.title}
              </h3>
              <p className="text-lg font-semibold text-orange-600 mb-4">
                {group.subtitle}
              </p>
              <p className="text-slate-700 leading-relaxed mb-6">
                {group.description}
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact");
                }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-orange-500 bg-white px-6 py-3 text-sm font-bold text-orange-600 transition hover:bg-orange-50 hover:scale-105"
              >
                Get Started →
              </a>
            </div>
          ))}
        </section>

        {/* About Section */}
        <section
          id="about"
          className="rounded-3xl border-2 border-orange-400/50 bg-gradient-to-br from-orange-50 via-white to-blue-50 p-8 sm:p-12 shadow-[0_20px_60px_rgba(249,115,22,0.3)]"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-orange-600 sm:text-4xl mb-2">
              Committed to You, Committed to Your Future
            </h2>
            <p className="text-xl font-bold text-blue-700 sm:text-2xl mb-2">
              Counselor, LCPC, RDDP, PEL
            </p>
            <p className="text-lg font-semibold text-green-700">
              30+ Years of Dedicated Service
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">
              I HAVE DEVELOPED A PROVEN APPROACH TO RECAPTURE YOUR BEST SELF
            </h3>
            <p className="text-lg text-slate-700 leading-relaxed mb-8 text-center">
              Maureen Tamillow is dedicated to growth and healing for a wide
              range of emotional and behavioral issues. With over 30 years of
              solid experience, she has developed a unique and exacting approach
              to get results for developmental crises, psychodynamic approaches
              to counseling, parental support, couples, and identity formation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/vitae"
                className="inline-flex items-center gap-2 rounded-full border-2 border-blue-500 bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-4 text-base font-bold text-white shadow-[0_10px_30px_rgba(59,130,246,0.4)] transition hover:scale-105"
              >
                <span>📄</span> View Full Vitae
              </a>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-cyan-500 bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-base font-bold text-white shadow-[0_10px_30px_rgba(6,182,212,0.4)] transition hover:scale-105"
              >
                <span>💼</span> LinkedIn Profile
              </a>
            </div>
          </div>
        </section>

        {/* Specializations */}
        <section className="rounded-3xl border-2 border-blue-400/50 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8 sm:p-12 shadow-[0_20px_60px_rgba(59,130,246,0.3)]">
          <h2 className="text-3xl font-bold text-blue-900 sm:text-4xl text-center mb-8">
            Areas of Specialization
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            {specializations.map((spec) => (
              <div
                key={spec}
                className="group rounded-2xl border-2 border-blue-300/50 bg-white p-6 text-center shadow-[0_8px_25px_rgba(59,130,246,0.15)] transition hover:scale-105 hover:border-orange-400"
              >
                <p className="text-base font-bold text-slate-800 group-hover:text-orange-600">
                  {spec}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="rounded-3xl border-2 border-pink-400/50 bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50 p-8 sm:p-12 shadow-[0_20px_60px_rgba(236,72,153,0.3)]"
        >
          <h2 className="mb-8 text-3xl font-bold text-pink-900 sm:text-4xl text-center">
            Services for Your Growth
          </h2>
          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-3xl border-2 border-orange-300/50 bg-white p-8 transition hover:scale-105 hover:border-orange-500"
              >
                <div className="mb-6 text-5xl">{service.icon}</div>
                <h3 className="mb-4 text-2xl font-bold text-slate-900 group-hover:text-orange-600">
                  {service.title}
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Professional Certifications */}
        <section className="rounded-3xl border-2 border-indigo-400/50 bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 p-8 sm:p-12 shadow-[0_20px_60px_rgba(99,102,241,0.3)]">
          <h2 className="text-2xl font-bold text-indigo-900 sm:text-3xl text-center mb-8">
            Professional Affiliations & Certifications
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 max-w-5xl mx-auto">
            {certifications.map((cert) => (
              <div
                key={cert.abbr}
                className="group rounded-2xl border-2 border-blue-300/50 bg-white p-6 text-center shadow-[0_8px_25px_rgba(59,130,246,0.15)] transition hover:scale-105 hover:border-indigo-500"
              >
                <div className="text-2xl font-bold text-blue-600 group-hover:text-indigo-600 mb-2">
                  {cert.abbr}
                </div>
                <p className="text-xs text-slate-600 leading-tight">
                  {cert.name}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="rounded-3xl border-2 border-green-400/50 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-8 sm:p-12 shadow-[0_18px_60px_rgba(34,197,94,0.25)]">
          <h2 className="mb-8 text-3xl font-bold text-green-900 sm:text-4xl text-center">
            Testimonials
          </h2>
          <div className="relative min-h-[250px]">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  index === currentTestimonial
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
              >
                <div className="rounded-3xl border-2 border-blue-300/50 bg-white p-8 shadow-[0_15px_45px_rgba(59,130,246,0.2)] max-w-4xl mx-auto">
                  <p className="mb-6 text-lg italic text-slate-700 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <p className="font-bold text-orange-600 text-right">
                    — {testimonial.author}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`h-3 rounded-full transition ${
                  index === currentTestimonial
                    ? "bg-orange-500 w-10"
                    : "bg-slate-400 w-3"
                }`}
                aria-label={`View testimonial ${index + 1}`}
              />
            ))}
          </div>
        </section>

        {/* Videos Section */}
        <section
          id="video"
          className="rounded-3xl border-2 border-purple-400/50 bg-gradient-to-br from-purple-50 via-fuchsia-50 to-pink-50 p-8 sm:p-12 shadow-[0_20px_60px_rgba(168,85,247,0.3)]"
        >
          <h2 className="mb-4 text-3xl font-bold text-purple-900 sm:text-4xl text-center">
            Theory of Mental Health
          </h2>
          <p className="max-w-3xl mx-auto text-center text-slate-700 mb-8 text-lg">
            Explore foundational theories and evidence-based approaches that
            inform therapeutic practice.
          </p>
          <div className="mb-8 flex justify-center gap-3">
            <button
              onClick={() => handleVideoNav("prev")}
              className="rounded-full border-2 border-purple-500 bg-white px-4 py-2 text-sm font-bold text-purple-600 transition hover:bg-purple-50 hover:scale-105"
            >
              ← Prev
            </button>
            <span className="flex items-center text-sm font-bold text-purple-700">
              Page {videoPage + 1} of {totalVideoPages}
            </span>
            <button
              onClick={() => handleVideoNav("next")}
              className="rounded-full border-2 border-purple-500 bg-white px-4 py-2 text-sm font-bold text-purple-600 transition hover:bg-purple-50 hover:scale-105"
            >
              Next →
            </button>
          </div>
          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {currentVideos.map((video) => (
              <div
                key={video.title}
                className="group rounded-3xl border-2 border-purple-300/50 bg-white p-6 transition hover:scale-105 hover:border-fuchsia-500"
              >
                <div className="mb-4 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-purple-600">
                  <span>{video.category}</span>
                  <span className="text-orange-600">{video.duration}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-4 group-hover:text-fuchsia-700">
                  {video.title}
                </h3>
                {video.isEmbed ? (
                  <div className="rounded-xl overflow-hidden border-2 border-purple-200 shadow-lg">
                    <iframe
                      width="100%"
                      height="200"
                      src={video.url}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full"
                    ></iframe>
                  </div>
                ) : (
                  <div className="flex h-36 items-center justify-center rounded-xl border-2 border-purple-200 bg-gradient-to-br from-purple-100 to-fuchsia-100">
                    <div className="text-4xl text-purple-600 group-hover:text-fuchsia-600">
                      ▶
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Before & After Transformation */}
        <section className="rounded-3xl border-2 border-teal-400/50 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 p-8 sm:p-12 shadow-[0_20px_60px_rgba(20,184,166,0.3)]">
          <h2 className="text-3xl font-bold text-teal-900 sm:text-4xl text-center mb-4">
            Your Transformation Journey
          </h2>
          <p className="text-center text-lg text-slate-700 mb-12 max-w-2xl mx-auto">
            See the positive changes clients experience through our work
            together
          </p>

          <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
            {/* Before */}
            <div className="rounded-3xl border-2 border-red-300/50 bg-gradient-to-br from-red-50 to-orange-50 p-8 shadow-[0_15px_45px_rgba(239,68,68,0.2)]">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-6xl">😞</div>
                <h3 className="text-2xl font-bold text-red-700">Before</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl mt-1">✗</span>
                  <span className="text-slate-700 text-base">
                    Feeling alone and overwhelmed by emotional challenges
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl mt-1">✗</span>
                  <span className="text-slate-700 text-base">
                    Struggling with anxiety, depression, or identity issues
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl mt-1">✗</span>
                  <span className="text-slate-700 text-base">
                    Experiencing relationship difficulties or developmental
                    crises
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl mt-1">✗</span>
                  <span className="text-slate-700 text-base">
                    Uncertain about personal direction and life goals
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl mt-1">✗</span>
                  <span className="text-slate-700 text-base">
                    Feeling stuck in negative patterns and behaviors
                  </span>
                </li>
              </ul>
            </div>

            {/* After */}
            <div className="rounded-3xl border-2 border-green-400/50 bg-gradient-to-br from-green-50 to-emerald-50 p-8 shadow-[0_15px_45px_rgba(34,197,94,0.3)]">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-6xl">😊</div>
                <h3 className="text-2xl font-bold text-green-700">After</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl mt-1">✓</span>
                  <span className="text-slate-700 text-base">
                    Feeling comfortable and free with yourself
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl mt-1">✓</span>
                  <span className="text-slate-700 text-base">
                    Experiencing personal growth and emotional healing
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl mt-1">✓</span>
                  <span className="text-slate-700 text-base">
                    Building stronger, healthier relationships
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl mt-1">✓</span>
                  <span className="text-slate-700 text-base">
                    Clear sense of identity and purposeful direction
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl mt-1">✓</span>
                  <span className="text-slate-700 text-base">
                    Confident in managing life's challenges
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-xl font-bold text-teal-800 mb-4">
              Ready to begin your transformation?
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-green-600 px-8 py-4 text-base font-bold text-white shadow-[0_10px_30px_rgba(20,184,166,0.4)] transition hover:scale-105"
            >
              <span>🌟</span>
              Start Your Journey Today
            </a>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="rounded-3xl border-2 border-blue-500/50 bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 p-8 sm:p-12 shadow-[0_20px_60px_rgba(59,130,246,0.4)]"
        >
          <h2 className="text-3xl font-bold text-white sm:text-4xl mb-4">
            Let's Make Things Better
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Ready to start your growth journey? Reach out to Maureen today.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
            <a
              href={`tel:${contactInfo.phone.replace(/[^0-9]/g, "")}`}
              className="flex items-center gap-3 rounded-2xl border-2 border-blue-400/50 bg-blue-500/20 px-6 py-4 text-white transition hover:bg-blue-500/30 hover:scale-105"
            >
              <span className="text-2xl">📞</span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-blue-200">
                  Phone
                </div>
                <div className="font-semibold">{contactInfo.phone}</div>
              </div>
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="flex items-center gap-3 rounded-2xl border-2 border-orange-400/50 bg-orange-500/20 px-6 py-4 text-white transition hover:bg-orange-500/30 hover:scale-105"
            >
              <span className="text-2xl">✉️</span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-orange-200">
                  Email
                </div>
                <div className="font-semibold text-sm">{contactInfo.email}</div>
              </div>
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                contactInfo.hinsdale
              )}`}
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
                  {contactInfo.hinsdale}
                </div>
              </div>
            </a>
          </div>
        </section>
      </div>

      {/* Navigation */}
      <nav className="pointer-events-none fixed bottom-3 left-1/2 z-50 flex w-full max-w-md -translate-x-1/2 justify-center px-3 md:max-w-5xl md:bottom-[18px] md:px-4">
        <div className="pointer-events-auto w-full md:w-auto">
          <div className="rounded-[18px] border border-blue-400/40 bg-gradient-to-br from-blue-900/[0.46] via-blue-800/[0.46] to-indigo-900/[0.46] p-4 shadow-[0_20px_60px_rgba(37,99,235,0.45)] backdrop-blur-xl md:rounded-[18px]">
            <div className="flex items-center justify-between gap-3 md:hidden">
              <button
                onClick={handleShare}
                className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-[0_10px_30px_rgba(59,130,246,0.5)] transition-transform hover:scale-105"
              >
                <ShareIcon />
              </button>
              <button
                onClick={() => {
                  setShowMenu((prev) => !prev);
                  setShowShare(false);
                }}
                className="rounded-[20px] border-2 border-white/20 bg-white/5 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-white/40 hover:bg-white/10"
              >
                {showMenu ? "Close" : "Menu"}
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowShare(!showShare)}
                  className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-gradient-to-br from-orange-500 to-pink-600 text-white shadow-[0_10px_30px_rgba(236,72,153,0.5)] transition-transform hover:scale-105"
                >
                  <span className="text-xl">📞</span>
                </button>
                {showShare && (
                  <div className="absolute bottom-full right-0 mb-3 w-48">
                    <div className="rounded-lg border-2 border-orange-500/50 bg-black/95 backdrop-blur-xl p-4 shadow-[0_0_30px_rgba(249,115,22,0.4)]">
                      <p className="text-xs uppercase tracking-wider text-orange-400 mb-3 font-bold">
                        Contact
                      </p>
                      <div className="space-y-2">
                        <a
                          href={`tel:${contactInfo.phone.replace(
                            /[^0-9]/g,
                            ""
                          )}`}
                          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:scale-105"
                        >
                          <span className="text-lg">📞</span>
                          <span>Call</span>
                        </a>
                        <a
                          href={`mailto:${contactInfo.email}`}
                          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3 text-sm font-bold text-white transition hover:scale-105"
                        >
                          <span className="text-lg">✉️</span>
                          <span>Email</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {showMenu && (
              <div className="mt-4 space-y-2 md:hidden">
                {navLinks.map(({ label, target }) => (
                  <button
                    key={label}
                    onClick={() => scrollToSection(target)}
                    className="w-full rounded-2xl border-2 border-white/30 bg-white/10 px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:border-white/50 hover:bg-white/20 text-center"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}

            <div className="hidden items-center justify-between gap-4 md:flex">
              <div className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black/70 text-base font-bold tracking-[0.2em] text-white shadow-[0_4px_12px_rgba(59,130,246,0.35)]">
                  MT
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white">
                  Tamillow
                </span>
              </div>
              <div className="flex items-center gap-2">
                {navLinks.map(({ label, target }) => {
                  const isActive = activeSection === target;
                  return (
                    <button
                      key={label}
                      onClick={() => scrollToSection(target)}
                      className={`rounded-2xl border-2 px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-200 ${
                        isActive
                          ? "border-white/80 bg-white/20 text-white shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                          : "border-white/30 bg-white/5 text-white/80 hover:border-white/50 hover:bg-white/10"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 text-white shadow-[0_10px_30px_rgba(249,115,22,0.5)] transition-transform hover:scale-105"
                >
                  <ShareIcon />
                </button>
                <a
                  href={`tel:${contactInfo.phone.replace(/[^0-9]/g, "")}`}
                  className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-400 to-rose-500 text-white shadow-[0_10px_30px_rgba(236,72,153,0.5)] transition-transform hover:scale-105"
                >
                  <span className="text-xl">📞</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
