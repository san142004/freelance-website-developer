import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <a href="#site-top" data-scroll-top className="project-action">
      <ArrowUp size={16} aria-hidden="true" /> Back to top
    </a>
  );
}
