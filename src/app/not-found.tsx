import Link from "next/link";
import { Icon } from "@/components/icons";
export default function NotFound() {
  return (
    <div className="container not-found">
      <span className="error-code">404</span>
      <h1>A little off the path.</h1>
      <p>We couldn’t find that page. Let’s get you back to familiar ground.</p>
      <Link className="button button-blue" href="/">
        Back to home
        <Icon name="arrow" size={18} />
      </Link>
    </div>
  );
}
