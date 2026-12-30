import { useEffect, useState } from "react"
  type Ticket = {
   
  id: number;
  customer: string;
  category: string;
  urgency: string;
  status: string;
};
 type ApiTodo = {
  id: number;
  title: string;
  completed: boolean;
};

const tickets: Ticket[] = [
  { id: 1, customer: "Rahul", category: "Login", urgency: "High", status: "Open" },
  { id: 2, customer: "Priya", category: "Payment", urgency: "Medium", status: "Pending" },
  { id: 3, customer: "Amit", category: "Technical", urgency: "Low", status: "Closed" },
  { id: 4, customer: "Sneha", category: "Account", urgency: "High", status: "Open" },
  { id: 5, customer: "Rohan", category: "Payment", urgency: "High", status: "Open" },
  { id: 6, customer: "Neha", category: "Login", urgency: "Low", status: "Closed" },
  { id: 7, customer: "Akash", category: "Technical", urgency: "Medium", status: "Pending" },
  { id: 8, customer: "Pooja", category: "Account", urgency: "High", status: "Open" },
  { id: 9, customer: "Sahil", category: "Payment", urgency: "Low", status: "Closed" },
  { id: 10, customer: "Snehal", category: "Login", urgency: "Medium", status: "Pending" },
];
const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";
function getTotalTickets(tickets: Ticket[]): number {
  return tickets.length;
}
function getHighUrgencyTickets(tickets: Ticket[]): number {
  return tickets.filter((ticket) => ticket.urgency === "High").length;
}
function App() {
  const [apiData, setApiData] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("")

useEffect(() => {
  fetch(API_URL)
    .then((response) => response.json())
    .then((data: ApiTodo[]) => {
  const formattedTickets: Ticket[] = data.map((item) => ({
    id: item.id,
    customer:'Customer ${item.id}',
    category: "General",
   urgency: item.id <= 4 ? "High" : item.completed ? "Low" : "Medium",
    status: item.completed ? "Closed" : "Open",
  }));

  setApiData(formattedTickets);
  setLoading(false);
})
.catch((error) => {
  console.log("Error:", error);
  setError("Failed to load tickets");
  setLoading(false);
});
}, []);
const displayTickets = apiData.length > 0 ? apiData : tickets;
  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      {loading && <h3>Loading tickets...</h3>}
      {error && <h3 style={{ color: "red" }}>{error}</h3>}
      <h1>Support Ticket Dashboard</h1>
    <h3>Total Tickets: {getTotalTickets(displayTickets)}</h3>
    <h3>High Urgency: {getHighUrgencyTickets(displayTickets)}</h3>

      <table border={1} cellPadding={12} style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Ticket ID</th>
            <th>Customer</th>
            <th>Category</th>
            <th>Urgency</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {displayTickets.map((ticket) => (
            <tr key={ticket.id}>
              <td>T{String(ticket.id).padStart(3, "0")}</td>
              <td>{ticket.customer}</td>
              <td>{ticket.category}</td>
              <td>{ticket.urgency}</td>
              <td>{ticket.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
