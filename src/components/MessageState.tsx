interface MessageStateProps {
  title: string;
  text: string;
}

export function MessageState({ title, text }: MessageStateProps) {
  return (
    <section className="message-state" aria-live="polite">
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  );
}
