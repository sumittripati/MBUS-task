import React, { useEffect, useState } from "react";
import API from "../utils/api";
import { useAuth } from "../context/AuthContext";

function TicketListPage() {
  const { user } = useAuth();

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Tickets
  const fetchTickets = async () => {
    try {
      setLoading(true);
      setError("");

      const endpoint =
        user.role === "admin" ? "/tickets" : "/tickets/my";

      const { data } = await API.get(endpoint);
      setTickets(data);

    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to fetch tickets"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // Admin Status Update
  const handleStatusChange = async (ticketId, newStatus) => {
    try {
      await API.put(`/tickets/${ticketId}`, {
        status: newStatus,
      });

      // Update UI instantly
      setTickets((prev) =>
        prev.map((ticket) =>
          ticket._id === ticketId
            ? { ...ticket, status: newStatus }
            : ticket
        )
      );

    } catch (err) {
      alert("Failed to update status");
    }
  };

  if (loading) return <p style={{ padding: "20px" }}>Loading tickets...</p>;
  if (error) return <p style={{ padding: "20px", color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>
        {user.role === "admin" ? "All Tickets (Admin)" : "My Tickets"}
      </h2>

      {tickets.length === 0 ? (
        <p>No tickets found.</p>
      ) : (
        <div style={{ marginTop: "20px" }}>
          {tickets.map((ticket) => (
            <div
              key={ticket._id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "6px",
              }}>
              <h3>{ticket.subject}</h3>
              <p>{ticket.description}</p>

              <p>
                <strong>Priority:</strong> {ticket.priority}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {user.role === "admin" ? (
                  <select
                    value={ticket.status}
                    onChange={(e) =>
                      handleStatusChange(ticket._id, e.target.value)
                    }>
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Closed">Closed</option>
                  </select>
                ) : (
                  ticket.status
                )}
              </p>

              {user.role === "admin" && ticket.createdBy && (
                <p style={{ fontSize: "0.85rem", color: "#555" }}>
                  Created By: {ticket.createdBy.name} (
                  {ticket.createdBy.email})
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TicketListPage;