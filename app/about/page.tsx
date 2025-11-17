export default function AboutPage() {
  return (
    <div>
      <section className="container">
        <h1>About This Demo</h1>
        <p className="muted">This is a small event management example using Next.js App Router.</p>
        <p>
          It demonstrates static rendering from a local JSON file, dynamic routes pre-rendered via
          <code>generateStaticParams</code>, a simple client-side contact form, and an API route.
        </p>
      </section>
    </div>
  )
}
