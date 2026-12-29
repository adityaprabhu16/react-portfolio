/*
  EXPERIENCE AND AWARDS
  Shown on the home page. Order here = order on the site.

  Experience: title, org, dates, points; links are optional.
  Keep Ryan to what is already on the resume: no client names, screenshots or internal numbers.
*/
export const experience = [
  {
    title: "Artificial Intelligence Designer",
    org: "Ryan Companies US",
    dates: "May 2025 – Present",
    points: [
      "I build AI agents and internal tools for a commercial real estate company.",
      "My CRM agent lets business developers log an activity in 5 seconds instead of 10 minutes.",
      "I also built a lease abstraction prototype with retrieval, specialist agents and a judge.",
    ],
  },
  {
    title: "Co-founder and CEO",
    org: "Alure Inc.",
    dates: "2023 – Present",
    points: [
      "We're developing hands-free pest control together with growers, starting with a Japanese beetle trap.",
      "We won a Launch Minnesota grant and have raised $65K in non-dilutive funding.",
    ],
    links: [
      { label: "alurellc.com", url: "https://alurellc.com" },
      { label: "CBS Minnesota", url: "https://www.cbsnews.com/minnesota/news/university-of-minnesota-japanese-beetle-invention/" },
      {
        label: "Star Tribune",
        url: "https://www.startribune.com/university-of-minnesota-students-say-theyve-found-an-eco-friendly-way-to-trap-and-kill-japanese-beetles/600368398",
      },
      { label: "KSTP", url: "https://kstp.com/kstp-news/top-news/local-entrepreneurs-tout-hands-free-eco-friendly-japanese-beetle-prevention-product/" },
    ],
  },
];

export const awards = [
  { year: "2024", title: "Winner, Student Division, Minnesota Cup", detail: "Alure" },
  { year: "2024", title: "Student Entrepreneur of the Year", detail: "Carlson School of Management" },
  { year: "2022, 2023", title: "Semifinalist, Minnesota Cup", detail: "Canopy Systems, first entered as FarmGrid" },
];
