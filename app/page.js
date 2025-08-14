import FAQs from "./components/FAQ`s";
import Features from "./components/Features";
import Hero_Section from "./components/Hero_Section";
import HowItWork_Section from "./components/HowItWork_Section";
import SecurityCompliance_Section from "./components/Security&Compliance_Section";
export default function Home() {
  return (
    <div className="bg-[#FFFFFF] p-[10px] ">
      {/* Hero Section */}
      <Hero_Section />
      {/* How It Works  & Features */}
      <section className=" pt-[100px] pb-[100px] py-[120px]">
        <div className="containers mx-auto flex flex-col justify-center gap-[99.91px] ">
          {/* How It Works  */}
          <section id="how-it-works"><HowItWork_Section /></section>
          {/* Features  */}
          <section id="features"><Features /></section>
        </div>
      </section>
      {/* Security & Compliance */}
      <SecurityCompliance_Section />
      {/* FAQ`s */}
      <FAQs/>
    </div>
  );
}
