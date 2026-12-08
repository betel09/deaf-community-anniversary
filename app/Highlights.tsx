
"use client";

import Image from "next/image";
import { useLanguage } from "./LanguageContext";

export default function Highlights() {
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const highlights = [
    {
      number: "01",
      icon: "🎭",
      title: isAmharic ? "ድራማ" : "Drama",
      description: isAmharic
        ? "በመስማት ችግር ባለባቸው የሚቀርብ የድራማ ትርኢት"
        : "A drama performance presented by Deaf participants.",
    },
    {
      number: "02",
      image: "/mezmur-logo.webp",
      title: isAmharic ? "መዝሙር" : "Mezmur",
      description: isAmharic
        ? "መንፈሳዊ የመዝሙር ዝግጅቶች"
        : "Traditional Ethiopian Orthodox spiritual hymns.",
    },
    {
      number: "03",
      image: "/tsenatsil.webp",
      title: isAmharic ? "ውርብ" : "Wereb",
      description: isAmharic
        ? "በመስማት ችግር ባለባቸው የሚቀርብ የውርብ ዝግጅት"
        : "A traditional Wereb performance presented by Deaf participants.",
    },
    {
      number: "04",
      icon: "🎓",
      title: isAmharic ? "የተማሪዎች ምረቃ" : "Student Graduation",
      description: isAmharic
        ? "የአዲስ የምልክት ቋንቋ ተማሪዎች የምረቃ ሥነ ሥርዓት"
        : "Graduation ceremony for the new sign language students.",
    },
    {
      number: "05",
      icon: "🌟",
      title: isAmharic ? "ልዩ ልዩ ትርኢቶች" : "Special Performances",
      description: isAmharic
        ? "የተለያዩ የጥበብና የችሎታ ማሳያዎች"
        : "Different artistic and talent performances.",
    },
  ];

  return (
    <section className="highlights-section" id="highlights">
      <div className="highlights-heading">
        <span>
          {isAmharic
            ? "✦ የዝግጅቱ ዋና ዋና ክፍሎች ✦"
            : "✦ EVENT HIGHLIGHTS ✦"}
        </span>

        <h2>
          {isAmharic ? "የበዓሉ መርሐ ግብሮች" : "Event Programs"}
        </h2>

        <div className="gold-line" />

        <p>
          {isAmharic
            ? "በዚህ ልዩ ቀን የሚቀርቡ የተለያዩ መርሐ ግብሮችን ይመልከቱ።"
            : "Discover the different programs prepared for this special day."}
        </p>
      </div>

      <div className="highlights-grid">
        {highlights.map((item) => (
          <article className="highlight-card" key={item.number}>
            <div className="highlight-number">{item.number}</div>

            <div className="highlight-icon">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.title}
                  width={100}
                  height={100}
                  className="highlight-image"
                />
              ) : (
                item.icon
              )}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

            <div className="highlight-bottom-line" />
          </article>
        ))}
      </div>
    </section>
  );
}
