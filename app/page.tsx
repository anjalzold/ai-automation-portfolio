import Categories from "@/components/Ecommerce/Categories";
import Features from "@/components/Ecommerce/Features";
import Footer from "@/components/Ecommerce/Footer";
import Header from "@/components/Ecommerce/Header";
import Hero from "@/components/Ecommerce/Hero";
import Newsletter from "@/components/Ecommerce/NewsLetter";
import Products from "@/components/Ecommerce/Products";
import PromoBanner from "@/components/Ecommerce/Promotion";
import Testimonials from "@/components/Ecommerce/Testimonial";

export default function Home() {

  return (
    <main >
      
         <Header/>
      <Hero />
      <Features />
      <Categories />
      <Products />
      <PromoBanner />
      <Testimonials />
      <Newsletter />
      <Footer />

     

    </main>
  );
}
