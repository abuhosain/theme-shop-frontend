import Layout from "@/components/layout/Layout";

const About = () => (
  <Layout>
    <div className="container-shop py-16 sm:py-24 flex justify-center">
      <div className="max-w-2xl w-full">
        <h1 className="text-3xl sm:text-5xl font-bold text-foreground mb-10 tracking-tight">
          Our Story
        </h1>

        <div className="space-y-6 text-sm sm:text-base text-muted-foreground leading-relaxed">
          <p>
            <strong className="text-foreground">The Story Behind Us:</strong> We started with one simple belief: every product should be
            as thoughtful, stylish, and smart as the person who uses it. What began as a passion project quickly grew into a movement
            — because when people found products that truly fit their lives, they stayed loyal.
          </p>

          <p>
            Today, we're proud to be recognized as a <strong className="text-foreground">trusted destination for quality products</strong>, loved by{" "}
            <strong className="text-foreground">over 5,000+ happy customers</strong> across the country. From students and working professionals to families
            and creatives — our products have become a daily essential for thousands who choose function,
            elegance, and confidence in every purchase.
          </p>

          <p>Why people choose us:</p>

          <div className="space-y-3">
            <p>— Thoughtfully designed for real-life needs</p>
            <p>— Premium quality & made to last</p>
            <p>— Timeless styles that go with everything</p>
            <p>— Affordable without compromising on quality</p>
            <p>— Backed by real reviews and a 4.9★ customer rating</p>
          </div>

          <p>
            We're more than just products — we're part of your story. Whether you're heading to class, commuting to
            work, or planning a weekend escape, we're here to carry what matters to you.
          </p>

          <p>
            <strong className="text-foreground">Thank you for helping us grow</strong> — product by product, customer by customer. Here's to continuing the
            journey with you.
          </p>

          <p>— With love, <strong className="text-foreground">The Team</strong>.</p>
        </div>
      </div>
    </div>
  </Layout>
);

export default About;
