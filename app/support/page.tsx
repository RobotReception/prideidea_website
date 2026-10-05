import TrustPage, { trustMetadata } from "../site/TrustPage";
export const generateMetadata = () => trustMetadata("support");
export default function Page() { return <TrustPage pageKey="support" />; }
