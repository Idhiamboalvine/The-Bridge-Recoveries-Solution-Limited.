import Header from "./components/Header";
import Footer from "./components/Footer";
import QuoteForm from "./components/QuoteForm";

export default function App() {
  const companyName = "The Bridge Recoveries Solutions Limited";

  return (
    <div>
      <Header companyName={companyName}/>
      <h2 style={{textAlign:"center"}}>Reliable Service Providers in Kenya</h2>
      <QuoteForm/>
      <Footer companyName={companyName}/>
    </div>
  );
}
