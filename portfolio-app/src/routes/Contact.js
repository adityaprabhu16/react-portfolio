import React from "react";
import PageHeader from "../components/PageHeader";
import ContactRows from "../components/ContactRows";

const Contact = () => (
  <div className="inner">
    <PageHeader label="contact" title="Let's have a chat." sub="Reach out through any of the channels below." />
    <ContactRows />
  </div>
);

export default Contact;
