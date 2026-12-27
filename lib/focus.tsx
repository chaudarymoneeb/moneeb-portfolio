const areas = [
  ["Cyber security", "My main interest: network security, intrusion detection and website vulnerabilities. I am building CyberPak so website owners can have their sites tested by bug bounty teams and fix problems before attackers find them."],
  ["Cloud security and AWS", "I am learning AWS and want to specialise in protecting cloud accounts, data and deployments."],
  ["App development", "I build mobile apps with Flutter, Firebase and Supabase: authentication, data storage, notifications, payments and API integration."],
  ["IoT", "I built ShapeOS, a smart home automation and energy system using MQTT, and worked on a smart parking project."],
];
export default function Focus() {
  return (
    <>
      <h2>My focus: cyber security first</h2>
      <div className="grid wide">
        {areas.map(([a, b], i) => <div key={a} className={i < 2 ? "card done lift" : "card lift"}><h3>{a}</h3><p className="muted">{b}</p></div>)}
      </div>
    </>
  );
}
