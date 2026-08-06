async function GetData() {
    const data = await fetch("https://snowtooth-api-rest.fly.dev");
    return data.json();
}

export default async function Page() {
    const data = await GetData();
  return (
    <main className="flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Welcome to Mountain!</h1>  
      <table>
        <thead>
            <tr>
                <th>Lift Name</th>
                <th>Lift Status</th>
            </tr>
        </thead>
        <tbody>
            {data.map(lift => (
                <tr key={lift.name}>
                    <td>{lift.name}</td>
                    <td>{lift.status}</td>
                </tr>
            ))}
        </tbody>
      </table>
    </main>
  );
}