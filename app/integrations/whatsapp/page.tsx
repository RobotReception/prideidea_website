import TrustPage, { trustMetadata } from "../../site/TrustPage";
export const generateMetadata = () => trustMetadata("whatsapp");
export default function Page() { return <TrustPage pageKey="whatsapp" />; }
