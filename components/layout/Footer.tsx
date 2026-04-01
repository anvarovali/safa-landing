import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] pt-10 pb-24">
      <Container className="flex flex-col items-center gap-2">
        <span className="text-[var(--accent)] font-display font-bold text-2xl">
          SAFA
        </span>
        <a
          href="#"
          className="text-[var(--text-muted)] text-sm hover:text-[var(--text-secondary)] transition-colors"
        >
          Telegram
        </a>
        <p className="text-[var(--text-muted)] text-xs mt-2">
          Barcha huquqlar himoyalangan. SAFA {new Date().getFullYear()}
        </p>
      </Container>
    </footer>
  );
}
