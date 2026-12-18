/*
  CERTIFICATIONS
  One object = one row on the home and certifications pages. Order here = order on the site.

  Required: title, issuer, date, url
  Optional: description, topics, image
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
    title: "Machine Learning Fundamentals for Supervised Learning",
    issuer: "Coursera",
    date: "January 2024",
    description:
      "Ask me about feature selection, linear regression, gradient descent, logistic regression, classification, training, validation, and more! I took this course because I see myself using these topics in my own projects, so I will often refresh myself on these.",
    topics: ["Feature selection", "Linear regression", "Gradient descent", "Logistic regression", "Classification"],
    image: course1,
    url: "https://coursera.org/share/e6d7427552962c45714a9512c714c6ab",
  },
  {
    title: "Unsupervised Learning and Neural Networks",
    issuer: "Coursera",
    date: "January 2024",
    description:
      "The strategies I learned in this course is currently an active project (2025). I intend to use data generation (creating synthetic data) to create a large plant dataset, along with TensorFlow and transfer learning to build a simple plant disease detection project. Look for a demo on this project shortly.",
    topics: ["Unsupervised learning", "Neural networks", "Synthetic data", "TensorFlow", "Transfer learning"],
    image: course2,
    url: "https://coursera.org/share/bf1e840b1fcb3559537b57573d1a98ae",
  },
  {
    title: "Advanced Algorithms: Reinforcement Learning, Anomaly Detection, Random Forests, and more",
    issuer: "Coursera",
    date: "January 2024",
    description:
      "Ask me about decision trees, random forests, reinforcement learning, anomaly detection, principal component analysis, and more! I'll likely not be using these topics as much at least in any projects this year, but decision trees may be useful for the home automation development I have in the works. Landing page will be shared in the projects section soon.",
    topics: ["Decision trees", "Random forests", "Reinforcement learning", "Anomaly detection", "PCA"],
    image: course3,
    url: "https://coursera.org/share/61fb74347e6458a46ed49f8f0fccd24e",
  },
];

export default certifications;
