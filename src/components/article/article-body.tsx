export function ArticleBody({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="mx-auto max-w-3xl space-y-6 text-lg leading-8">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
