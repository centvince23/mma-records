export default function Home() {
  const fighters = [
    { name: "Conor McGregor", record: "22-6" },
    { name: "Khabib Nurmagomedov", record: "29-0" },
    { name: "Jon Jones", record: "27-1" },
    { name: "Anderson Silva", record: "34-11" },
  ];

  return (
    <main style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>MMA Fighter Records</h1>
      <ul>
        {fighters.map((fighter, index) => (
          <li key={index}>
            {fighter.name} — {fighter.record}
          </li>
        ))}
      </ul>
    </main>
  );
}

