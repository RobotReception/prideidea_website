import TrustPage, { trustMetadata } from "../site/TrustPage";
export const generateMetadata = () => trustMetadata("privacy");
export default function Page() { return <TrustPage pageKey="privacy" />; }
