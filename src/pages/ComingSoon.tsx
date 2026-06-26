interface ComingSoonProps {
  title: string;
  desc: string;
}

export default function ComingSoon({ title, desc }: ComingSoonProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
        <span className="text-3xl font-arabic text-primary">س</span>
      </div>
      <h2 className="text-xl font-bold text-foreground">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground max-w-sm">{desc}</p>
      <p className="mt-4 px-4 py-2 rounded-full bg-muted text-xs text-muted-foreground font-medium">
        Segera hadir — Modul ini sedang dalam pengembangan
      </p>
    </div>
  );
}
