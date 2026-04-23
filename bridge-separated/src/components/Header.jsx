export default function Header({ companyName }) {
  return (
    <header className="bg-blue-900 text-white p-6 text-center">
      <h1>{companyName}</h1>
    </header>
  );
}
