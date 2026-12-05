export default function ProjectLoading() {
  return (
    <main
      id="main-content"
      className="project-page flex min-h-[60vh] items-center justify-center px-5"
      aria-busy="true"
    >
      <p
        role="status"
        className="text-xs font-semibold tracking-[0.18em] text-accent-light uppercase"
      >
        Loading case study…
      </p>
    </main>
  );
}
