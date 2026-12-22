export default function ProgramGuidance() {
  const rules = "https://discord.com/channels/1576086775686893618/1576086775686893620"
  return (
    <section aria-labelledby="program-guidance" className="space-y-3 rounded-xl border border-base-content/15 p-5 sm:p-6">
      <h2 id="program-guidance" className="text-xl font-semibold">Application and contribution guidance</h2>
      <p><a className="link" href="https://discord.gg/5HkAwUjNR">Join Discord</a> and read every message in <a className="link font-medium" href={rules}>#rules</a> before starting an assessment or contacting mentors.</p>
      <ul className="list-disc space-y-2 pl-5">
        <li><strong>Application:</strong> Follow <a className="link" href="https://discord.com/channels/1576086775686893618/1577000795696799784">our submission instructions</a> and the <a className="link" href="https://summerofcode.withgoogle.com/">official program guidance</a>.</li>
        <li><strong>Assessment:</strong> Read your project's pinned evaluation for requirements and qualifications. Assessment demonstrations are implementation targets. See <a className="link" href={rules}>#rules</a> for independent work and early completion.</li>
        <li><strong>Outreach:</strong> See <a className="link" href="https://discord.com/channels/1576086775686893618/1577000797361803398">#guidelines</a> for outreach and contribution practices.</li>
        <li><strong>AI assistance:</strong> We encourage responsible AI use in development, pull requests and reviews. Read our <a className="link" href="/ai-policy">AI usage policy</a> before contributing.</li>
      </ul>
    </section>
  )
}
