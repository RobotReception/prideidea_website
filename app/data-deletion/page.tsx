import TrustPage, { trustMetadata } from "../site/TrustPage";
export const generateMetadata = () => trustMetadata("data-deletion");
export default function Page() { return <TrustPage pageKey="data-deletion" />; }
