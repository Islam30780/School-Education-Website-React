import { Hero } from "../components/home/Hero";
import { Benefits } from "../components/home/Benefits";
import { Testimonials } from "../components/home/Testimonials";
import { FrequentlyAskedQuestions } from "../components/home/FrequentlyAskedQuestions";
import { NavigatePages } from "../components/home/NavigatePages";
export function Home() {
  return (
    <>
      <div id="home"><Hero /></div>
      <div id="benefits"><Benefits /></div>
      <div id="testimonials"><Testimonials /></div>
      <div id="faq"><FrequentlyAskedQuestions /></div>
      <div id="pages"><NavigatePages /></div>
    </>
  );
}