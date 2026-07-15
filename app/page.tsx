import { Header } from "./components/header";
import { LandingPage } from "./components/landing-page";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <LandingPage />
      </main>
    </>
  );
}
