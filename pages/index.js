export default function Home() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '2rem' }}>
      <header style={{ textAlign: 'center' }}>
        <img src="/profile.jpg" alt="Profile" style={{ borderRadius: '50%', width: '150px' }} />
        <h1>Hi, I’m Harada ryo</h1>
        <p>Frontend Developer | React / Next.js Enthusiast</p>
      </header>

      <section style={{ marginTop: '2rem' }}>
        <h2>Projects</h2>
        <ul>
          <li>
            <strong>Project 1:</strong> Description of your project
          </li>
          <li>
            <strong>Project 2:</strong> Description of your project
          </li>
        </ul>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Contact</h2>
        <p>Email: your.email@example.com</p>
      </section>
    </div>
  )
}
