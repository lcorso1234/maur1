import Head from "next/head";
import App from "../src/App";

export default function Home() {
  return (
    <>
      <Head>
        <title>
          Maureen Tamillow Therapy — Oak Park & Hinsdale | Family & Individual
          Therapy
        </title>
        <meta
          name="description"
          content="Maureen Tamillow, LCSW, provides psychotherapy in Oak Park & Hinsdale and via telehealth. She heals families and generations — therapy for individuals, adolescents, couples, and families."
        />
        <meta
          name="keywords"
          content="therapist Oak Park, therapist Hinsdale, family therapist, adolescent therapist, Maureen Tamillow"
        />
        <meta name="robots" content="index,follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://mtamillowtherapy.com/" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Maureen Tamillow Therapy — Oak Park & Hinsdale"
        />
        <meta
          property="og:description"
          content="Psychotherapy for individuals, teens, couples, and families. In-person in Oak Park & Hinsdale and telehealth available."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mtamillowtherapy.com/" />
        <meta
          property="og:image"
          content="https://mtamillowtherapy.com/wp-content/uploads/2024/02/maureen-scaled.webp"
        />
        <meta
          property="og:image:alt"
          content="Maureen Tamillow, therapist in Oak Park & Hinsdale"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:image"
          content="https://mtamillowtherapy.com/wp-content/uploads/2024/02/maureen-scaled.webp"
        />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              name: "Maureen Tamillow Therapy",
              url: "https://mtamillowtherapy.com/",
              description:
                "Psychotherapy for individuals, adolescents, couples, and families. Specializing in family and multigenerational healing.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "15 Salt Creek, Suite 401",
                addressLocality: "Hinsdale",
                addressRegion: "IL",
                postalCode: "60521",
                addressCountry: "US",
              },
              telephone: "(708) 261-3028",
              email: "hello@mtamillowtherapy.com",
              areaServed: ["Oak Park", "Hinsdale", "Chicago Metropolitan Area"],
            }),
          }}
        />
      </Head>

      <App />
    </>
  );
}
