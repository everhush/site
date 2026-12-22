export default function ProgramGuidance() {
  const rules = "https://discord.com/channels/1576086775686893618/1576086775686893620"
  return (
    <section aria-labelledby="program-guidance" className="space-y-4 rounded-xl border border-base-content/15 p-5 sm:p-6">
      <h2 id="program-guidance" className="text-2xl font-semibold">Application and contribution guidance</h2>
      <p><strong><a className="link" href="/ai-policy">AI usage policy</a></strong> — We encourage responsible AI assistance for development, pull requests and code review. Read our policy before contributing.</p>
      <p><strong><a className="link" href={rules}>Important: Read every message in the official rules channel before beginning an assessment or contacting mentors.</a></strong> <a className="link" href="https://discord.gg/5HkAwUjNR">Join the Discord server</a> to participate.</p>
      <p>Use the <a className="link" href="https://discord.com/channels/1576086775686893618/1577000795696799784">instructions channel</a> for application and submission procedures, and the <a className="link" href="https://discord.com/channels/1576086775686893618/1577000797361803398">guidelines channel</a> for outreach and practices that strengthen your contribution. Read the pinned evaluation in your chosen project’s forum for its assessment and qualifications. Assessment demonstrations are implementation targets; see the rules for independent work and early completion.</p>
      <p>These are organization-specific requirements. Follow the <a className="link" href="https://summerofcode.withgoogle.com/">official program guidance</a> as well.</p>
    </section>
  )
}
