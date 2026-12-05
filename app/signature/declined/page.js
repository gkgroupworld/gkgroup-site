import { SignaturePage } from "../SignaturePage";

export const metadata = {
  title: "Electronic Signature | GK GLOBAL GROUP",
  robots: {
    index: false,
    follow: false
  }
};

export default function Page() {
  return <SignaturePage status="declined" />;
}