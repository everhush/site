import { discordUrl } from "@/config"

export default function ProgramGuidance() {
  const rules = "https://discord.com/channels/1576086775686893618/1576086775686893620"
  return (
    <section aria-labelledby="program-guidance" className="space-y-3 rounded-xl border border-base-content/15 p-5 sm:p-6">
      <h2 id="program-guidance" className="text-xl font-semibold">Application and contribution guidance</h2>
      <p><strong>Important:</strong> Join our <a className="link" href={discordUrl}>Discord server</a> and read every message in <a className="link font-medium" href={rules}>#rules</a> before contacting mentors, starting a prototype or preparing a proposal.</p>
      <ul className="list-disc space-y-2 pl-5">
        <li><strong>Application:</strong> Follow <a className="link" href="https://discord.com/channels/1576086775686893618/1577000795696799784">our submission instructions</a> and the <a className="link" href="https://summerofcode.withgoogle.com/">official GSoC guidelines</a>.</li>
        <li><strong>AI assistance:</strong> We encourage responsible AI use in development, pull requests and reviews. Read our <a className="link" href="/ai-policy">AI usage policy</a> before contributing.</li>
        <li><strong>Pre-evaluation:</strong> Refer to the pinned evaluation post in your chosen project&apos;s forum on Discord.</li>
      </ul>
    </section>
  )
}
