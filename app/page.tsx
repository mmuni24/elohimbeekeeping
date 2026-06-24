const highlights = [
  "Hive stewardship",
  "Seasonal honey",
  "Pollinator care",
];

export default function Home() {
  return (
    <main className="site-shell">
      <section className="hero" aria-labelledby="home-heading">
        <p className="eyebrow">Elohim Beekeeping</p>
        <h1 id="home-heading">Careful hive work for healthier colonies.</h1>
        <p className="intro">
          A focused home for beekeeping services, honey updates, and local
          pollinator care.
        </p>
        <div className="highlight-list" aria-label="Areas of focus">
          {highlights.map((highlight) => (
            <span key={highlight}>{highlight}</span>
          ))}
        </div>
      </section>
    </main>
  );
}
