export default function ProgramGuidance() {
  const rules = "https://discord.com/channels/1576086775686893618/1576086775686893620"
  return (
    <section aria-labelledby="program-guidance" className="space-y-4 rounded-xl border border-base-content/15 p-5 sm:p-6">
      <h2 id="program-guidance" className="text-2xl font-semibold">Application and contribution guidance</h2>
      <p><strong>Important:</strong> Read every message in the <a className="link" href={rules}>official rules channel</a> before beginning an assessment or contacting mentors. <a className="link" href="https://discord.gg/5HkAwUjNR">Join the Discord server</a> to participate.</p>
      <p>For proposal preparation, pre-evaluation, submission and accepted-contributor requirements, refer to the <a className="link" href={rules}>official rules channel</a>. Use the designated repository’s <code>mvp-gsoc-2027</code> branch for MVP submissions, as specified in the rules. Read the pinned evaluation post in your chosen project's forum for its specific assessment and qualifications.</p>
      <p>These are organization-specific requirements. Follow the <a className="link" href="https://summerofcode.withgoogle.com/">official program guidance</a> as well.</p>
    </section>
  )
}
