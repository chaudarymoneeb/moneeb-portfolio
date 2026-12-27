export function Head({ title, text }: { title: string; text: string }) {
  return (<><h1>{title}</h1><p className="muted max-w-2xl text-lg">{text}</p></>);
}
export function Files({ list }: { list: { title: string; src: string; pdf: boolean }[] }) {
  return (
    <div className="grid">
      {list.map((f) => (
        <a key={f.src} href={f.src} target="_blank" className="card capitalize">
          {f.pdf ? <><iframe src={`${f.src}#toolbar=0&view=FitH`} title={f.title} className="pointer-events-none h-44 w-full bg-white" /><p>{f.title}</p></> : <img src={f.src} alt={f.title} loading="lazy" className="w-full rounded-lg" />}
        </a>
      ))}
    </div>
  );
}
