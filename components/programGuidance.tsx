export default function ProgramGuidance() {
  const rules = "https://discord.com/channels/1576086775686893618/1576086775686893620"
  return (
    <section aria-labelledby="program-guidance" className="space-y-4 rounded-xl border border-base-content/15 p-5 sm:p-6">
      <h2 id="program-guidance" className="text-2xl font-semibold">Application and contribution guidance</h2>
      <p><strong><a className="link" href="/ai-policy">AI usage policy</a></strong> — We encourage responsible AI assistance for development, pull requests and code review. Read our policy before contributing.</p>
      <p><strong><a className="link" href={rules}>Important: Read every message in the official rules channel before beginning an assessment or contacting mentors.</a></strong> <a className="link" href="https://discord.gg/5HkAwUjNR">Join the Discord server</a> to participate.</p>
      <p>Use the <a className="link" href="https://discord.com/channels/1576086775686893618/1577000795696799784">instructions channel</a> for application and submission procedures, and the <a className="link" href="https://discord.com/channels/1576086775686893618/1577000797361803398">guidelines channel</a> for outreach and practices that strengthen your contribution. Read the pinned evaluation in your chosen project’s forum for its assessment and qualifications. Assessment demonstrations are implementation targets; see the rules for independent work and early completion.</p>
      <p><strong>Extensive outreach and pre-program implementation are preferred, but neither is mandatory.</strong> Applicants are not required to complete the proposed project before GSoC begins. Follow the project’s required evaluation and submission instructions.</p>
      <p>For MVP demonstrations that need hosting, create your own eligible free-tier accounts (including OCI/OKE where applicable) and use a free subdomain or provider-issued URL. Do not rely on organization or mentor accounts. Check eligibility, quotas and charges; agree an accessible alternative with mentors if free resources are unavailable. No paid resources are required.</p>
      <p>Follow the applicable organization-specific requirements and the <a className="link" href="https://summerofcode.withgoogle.com/">official program guidance</a> as well.</p>
    </section>
  )
}
