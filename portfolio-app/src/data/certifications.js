/*
  CERTIFICATIONS
  One object = one row on the home and certifications pages. Order here = order on the site.

  Required: title, issuer, date
  Optional: url, description, topics, image
    - url: link to the credential
    - topics: short tags, e.g. ["Linear regression", "Gradient descent"]
    - image: a thumbnail; put it in src/assets/projects/ and import it below

  To add one: copy an entry and edit it.
*/
import course1 from "../assets/projects/course1.jpg";
import course2 from "../assets/projects/course2.jpg";
import course3 from "../assets/projects/course3.jpg";

const certifications = [
  {
    title: "Machine Learning Specialization",
    issuer: "DeepLearning.AI and Stanford Online",
    date: "January 2024",
    topics: ["Supervised learning", "Neural networks", "Unsupervised learning", "Recommenders", "Reinforcement learning"],
  },
  {
    title: "Vector Databases for RAG: An Introduction",
    issuer: "IBM",
    date: "December 2026",
    topics: ["Vector databases", "RAG"],
  },
  {
    title: "Build RAG Applications: Get Started",
    issuer: "IBM",
    date: "October 2026",
    topics: ["RAG"],
  },
  {
    title: "Develop Generative AI Applications: Get Started",
    issuer: "IBM",
    date: "August 2026",
    topics: ["Generative AI"],
  },
  {
    title: "Introduction to Large Language Models",
    issuer: "Google Cloud",
    date: "July 2026",
    topics: ["Large language models"],
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "Coursera",
    date: "January 2024",
    description:
      "Ask me about feature selection, linear regression, gradient descent, logistic regression, classification, training, validation, and more! I took this course because I see myself using these topics in my own projects, so I will often refresh myself on these.",
    topics: ["Feature selection", "Linear regression", "Gradient descent", "Logistic regression", "Classification"],
    image: course1,
    url: "https://coursera.org/share/e6d7427552962c45714a9512c714c6ab",
  },
  {
    title: "Advanced Learning Algorithms",
    issuer: "Coursera",
    date: "January 2024",
    description:
      "Ask me about neural networks, decision trees and random forests, and how to tell whether a model is really improving.",
    topics: ["Neural networks", "TensorFlow", "Transfer learning", "Decision trees", "Random forests"],
    image: course2,
    url: "https://coursera.org/share/bf1e840b1fcb3559537b57573d1a98ae",
  },
  {
    title: "Unsupervised Learning, Recommenders, Reinforcement Learning",
    issuer: "Coursera",
    date: "January 2024",
    description:
      "Ask me about clustering, anomaly detection, recommender systems and reinforcement learning.",
    topics: ["Clustering", "Anomaly detection", "PCA", "Recommenders", "Reinforcement learning"],
    image: course3,
    url: "https://coursera.org/share/61fb74347e6458a46ed49f8f0fccd24e",
  },
];

export default certifications;
