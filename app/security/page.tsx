import TrustPage, { trustMetadata } from "../site/TrustPage";
export const generateMetadata = () => trustMetadata("security");
export default function Page() { return <TrustPage pageKey="security" />; }
