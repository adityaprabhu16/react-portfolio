/*
  PROJECTS
  One object = one card on the home and projects pages + one detail page at /project/<slug>.
  The order here is the order on the site (it also sets the numbers and previous/next links).

  Required: slug, title, line, description, image, imageAlt, tag, tools
  Optional: subtitle, status, featured, imagePosition, awards, highlights, press, gallery, links
    - slug: lowercase-with-dashes, must be unique (it becomes the URL)
    - line: one sentence shown on the card
    - description: full text for the detail page; separate paragraphs with a blank line (\n\n)
    - imagePosition: which part of the image the card crops to, e.g. "center top" (default "center")
    - featured: true puts it under Featured Projects with a large card, instead of under Other Projects
    - awards: shown with a star on the featured card and the detail page
    - press: news coverage, e.g. [{ outlet: "CBS Minnesota", url: "https://..." }]
    - highlights: short bullet points, e.g. ["2nd place out of 40 teams"]
    - gallery: extra images for the detail page, e.g. [{ src: someImport, caption: "Wiring" }]
    - links: buttons on the detail page, e.g. [{ label: "Watch demo", url: "https://..." }]
  Sections you leave out are hidden.

  Alure copy: say "hands-free" and "treated net". No safety, results or availability claims.

  To add a project: put the image in src/assets/projects/, import it below, copy an entry and edit it.
*/
import alureNet from "../assets/projects/alure-net.jpg";
import alureVineyard from "../assets/projects/alure-vineyard.jpg";
import alureMnCup from "../assets/projects/alure-mncup.jpg";
import hreyesPoster from "../assets/projects/hreyes-poster.jpg";
import canopyDashboard from "../assets/projects/canopy-dashboard.jpg";
import plantAgent from "../assets/projects/plant-agent.jpg";
import irrigationStream from "../assets/projects/irrigation-stream.jpg";
import solarSensor from "../assets/projects/solar-sensor.jpg";

const projects = [
  {
    slug: "alure",
    title: "Alure",
    subtitle: "A hands-free Japanese beetle trap, and the software behind the company",
    status: "Active startup",
    tag: "startup",
    featured: true,
    line: "A hands-free Japanese beetle trap for growers: a scent lure paired with a treated net. I also built the company's site and its API.",
    description:
      "Japanese beetles are a real problem for growers, so my co-founders and I built a hands-free trap for them! It pairs a scent lure with a treated net that hangs right in the vineyard row, and we've run field trials with it at Minnesota vineyards.\n\nI also develop the software side. The site at alurellc.com is a React app, and its press, blog and field posts come from a Flask and SQLite API that I run on a Raspberry Pi behind a Cloudflare tunnel. That way, my co-founders can update the site themselves without waiting on a new deployment.",
    image: alureNet,
    imageAlt: "The Alure net, a white mesh cone, hanging from a post in a vineyard",
    imagePosition: "center 32%",
    tools: ["React", "Python", "Flask", "SQLite", "Raspberry Pi", "Cloudflare Tunnel", "Auth0"],
    awards: ["Winner, Student Division, Minnesota Cup 2024", "Launch Minnesota grant"],
    highlights: [
      "Raised $65K in non-dilutive funding",
      "Signed up 1,100+ subscribers in 8 weeks",
    ],
    press: [
      { outlet: "CBS Minnesota", url: "https://www.cbsnews.com/minnesota/news/university-of-minnesota-japanese-beetle-invention/" },
      {
        outlet: "Star Tribune",
        url: "https://www.startribune.com/university-of-minnesota-students-say-theyve-found-an-eco-friendly-way-to-trap-and-kill-japanese-beetles/600368398",
      },
      { outlet: "KSTP", url: "https://kstp.com/kstp-news/top-news/local-entrepreneurs-tout-hands-free-eco-friendly-japanese-beetle-prevention-product/" },
    ],
    gallery: [
      { src: alureVineyard, caption: "Nets along a vineyard row" },
      { src: alureMnCup, caption: "The team at the Minnesota Cup" },
    ],
    links: [{ label: "Visit alurellc.com", url: "https://alurellc.com" }],
  },
  {
    slug: "canopy-systems",
    title: "Canopy Systems",
    subtitle: "A live greenhouse monitoring platform",
    status: "Active project",
    tag: "iot",
    featured: true,
    line: "A React and Flask dashboard on a Raspberry Pi that lets greenhouse growers monitor their assets from anywhere.",
    description:
      "I have developed a dynamic dashboard using React and Python Flask server running on the Raspberry Pi to help myself and other greenhouse growers monitor their assets remotely from anywhere in the world! Currently has active greenhouse users at the University of Minnesota.",
    image: canopyDashboard,
    imageAlt: "Canopy Systems dashboard showing greenhouse cards with temperature and humidity readings",
    imagePosition: "center top",
    tools: ["React", "Python", "Flask", "Raspberry Pi", "MQTT", "ESPHome", "InfluxDB", "Claude", "LangChain"],
    awards: ["Semifinalist, Minnesota Cup 2022 and 2023"],
    highlights: [
      "Installed 8 of my solar-powered sensors in 6 greenhouses, including the Landscape Arboretum",
      "Six pump controllers that keep their watering schedules even when the network fails",
      "A chat agent on Claude that answers questions from the sensor history",
    ],
    links: [
      { label: "Watch demo", url: "https://www.youtube.com/watch?v=x4zvNvivapk" },
      {
        label: "Irrigation case study notebook",
        url: "https://github.com/adityaprabhu16/canopy-systems-posts/blob/master/Irrigation%20Case%20Studies/Canopy_Irrigation_Case_Study_Trend_Analysis.ipynb",
      },
    ],
  },
  {
    slug: "hreyes",
    title: "HREyes",
    subtitle: "Novel light display communication for underwater robotics",
    status: "Co-authored paper",
    tag: "robotics",
    line: "A gaze cue communication system for an underwater robot, built with ROS and C++ for a co-authored research paper.",
    description:
      "A real co-authored paper with the Interactive Robotics Laboratory at the University of Minnesota! I developed a novel gaze cue communication system for the lab's open source robot using Robot Operating System (ROS) and C++.",
    image: hreyesPoster,
    imageAlt: "Research poster: Using LED Gaze Cues to Enhance Underwater Human-Robot Interaction",
    imagePosition: "center top",
    tools: ["ROS", "C++"],
    links: [
      {
        label: "Read the paper",
        url: "https://www.researchgate.net/publication/372124177_HREyes_Design_Development_and_Evaluation_of_a_Novel_Method_for_AUVs_to_Communicate_Information_and_Gaze_Direction",
      },
      { label: "Source on GitHub", url: "https://github.com/adityaprabhu16/interactive-robotics-research" },
    ],
  },
  {
    slug: "plant-growth-agent",
    title: "Smart Agent for Plant Growth Assistance",
    status: "Hackathon · 2nd place",
    tag: "ai",
    line: "A chat assistant that answers growers' questions from the live data in their growing setups, using a webhook API and a RAG agent.",
    description:
      "A robust chat modal frontend developed in React and a webhook API that queries the right tools to answer the user's question across live data from their growing setups! Webhook gets triggered whenever the user asks a question, prompting a RAG agent to synthesize a response by examining the user's data.",
    image: plantAgent,
    imageAlt: "Humidity and temperature charts beside the Canopy AI Assistant chat panel",
    imagePosition: "right top",
    tools: ["React", "Webhook API", "RAG agent"],
    links: [
      { label: "Watch demo", url: "https://youtu.be/Bsmnlg97Gk0" },
      {
        label: "Read the README",
        url: "https://github.com/adityaprabhu16/generative-ai-research/blob/master/IndoorFarmingAgent/README.md",
      },
    ],
  },
  {
    slug: "irrigation-streaming",
    title: "Low Latency Data Streaming for Smart Irrigation",
    tag: "data",
    line: "A real-time streaming interface with MQTT, Telegraf and InfluxDB to monitor, and even trigger, irrigation controls remotely.",
    description:
      "I created a custom real-time data streaming interface using MQTT, Telegraf, and InfluxDB so I can monitor (and even trigger!) my irrigation controls remotely!\n\nI also explored Material UI to create engaging charts, as well as React Context API to share data between components and update with the latest data in the UI!",
    image: irrigationStream,
    imageAlt: "Humidity sensor chart with high and low thresholds beside an irrigation control card",
    imagePosition: "left center",
    tools: ["MQTT", "Telegraf", "InfluxDB", "React", "Material UI", "React Context API"],
    links: [
      { label: "Watch demo", url: "https://www.youtube.com/watch?v=EhA_aZHVxLM" },
      { label: "Canopy Systems on YouTube", url: "https://www.youtube.com/@CanopySystemsTech" },
    ],
  },
  {
    slug: "solar-smart-sensor",
    title: "Solar Powered Smart Sensor",
    subtitle: "For environmental monitoring",
    tag: "hardware",
    line: "A custom solar-powered sensor on an Espressif microcontroller and a custom board, feeding data into my dashboards.",
    description:
      "I built a completely custom solar-powered smart sensor for environmental monitoring! The same ones I use to gather data to feed into my dashboards currently!\n\nUsing my computer engineering knowledge, I programmed an Espressif microcontroller in C and PlatformIO to collect data from various sensors, and send it to the internet via a Google Sheets API. I even created my own custom board using Altium Designer and had it manufactured to streamline the development process of my new sensor.",
    image: solarSensor,
    imageAlt: "The solar-powered sensor held up in four different greenhouse locations",
    imagePosition: "center 20%",
    tools: ["C", "PlatformIO", "Espressif microcontroller", "Google Sheets API", "Altium Designer"],
    links: [
      { label: "Watch demo", url: "https://youtu.be/g5zG7EngwB8" },
      { label: "LinkedIn post", url: "https://www.linkedin.com/feed/update/urn:li:activity:7142886591500271616/" },
    ],
  },
];

export default projects;
