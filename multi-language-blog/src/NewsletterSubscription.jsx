import React, { useState } from "react";

const NewsletterSubscription = () => {
  const [email, setEmail] = useState("");

  const subscribe = () => {
    alert(`Subscribed: ${email}`);
    setEmail("");
  };

  return (
    <div>
      <h3>Subscribe Newsletter</h3>
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={subscribe}>Subscribe</button>
    </div>
  );
};

export default NewsletterSubscription;