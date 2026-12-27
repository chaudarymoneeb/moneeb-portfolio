import { Head } from "@/lib/ui";
import { Pipeline, SmartRoom } from "@/lib/client";
import { WEBSITE_LINK } from "@/lib/data";

const flows = [
  { title: "Android app to Google Play", note: "New personal accounts must first run a closed test with at least 12 testers for 14 days in a row. The account has a one-time 25 USD fee.", steps: [["Code", "Flutter with Firebase or Supabase"], ["Test", "Analyze and run tests"], ["Build", "Signed Android App Bundle (.aab)"], ["Closed test", "Testers try it in Play Console"], ["Review", "Apply for production access"], ["Release", "Publish and watch crashes"]] },
  { title: "iOS app to the App Store", note: "Needs the Apple Developer Program (99 USD per year) and macOS with Xcode, locally or on a cloud build service.", steps: [["Code", "Same Flutter codebase"], ["Sign", "Certificates and provisioning"], ["Build", "Archive the .ipa file"], ["TestFlight", "Beta testing"], ["App Review", "Apple checks the app"], ["Release", "Live on the App Store"]] },
  { title: "Website CI/CD with Vercel", note: "A push to the connected GitHub repository starts a new deployment.", steps: [["Commit", "Save changes with Git"], ["Push", "Send to GitHub"], ["Build", "Vercel builds Next.js"], ["Preview", "Branches get a test link"], ["Production", "Main branch goes live"]] },
  { title: "Web security testing workflow", note: "Only for systems whose owner has given written permission.", steps: [["Scope", "Agree what may be tested"], ["Recon", "Map pages and services"], ["Test", "Check for weaknesses"], ["Report", "Explain risk and evidence"], ["Fix", "Owner repairs the issue"], ["Retest", "Confirm it is closed"]] },
];

export default function Demo() {
  return (
    <>
      <Head title="Demos and pipelines" text="How apps reach the stores, how websites deploy and how security testing works. These are simulations, not live systems." />
      <div className="mt-8 flex flex-col gap-6">{flows.map((f) => <Pipeline key={f.title} {...f} />)}<SmartRoom /></div>
      {WEBSITE_LINK && <a className="btn" href={WEBSITE_LINK}>Open CyberPak</a>}
    </>
  );
}
