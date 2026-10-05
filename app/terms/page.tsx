import TrustPage, { trustMetadata } from "../site/TrustPage";
export const generateMetadata = () => trustMetadata("terms");
export default function Page() { return <TrustPage pageKey="terms" />; }
