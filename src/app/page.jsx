
import Banner from "@/src/components/Home/Banner";
import Products from "@/src/components/Home/Products";

export default function Home() {
  return (
    <div className="space-y-20">
      <section>
        <Banner />
      </section>
      <section>
        <Products />
      </section>
    </div>
  );
}
