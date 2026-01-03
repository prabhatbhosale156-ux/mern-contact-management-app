import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [contacts, setContacts] = useState([]);

  const valid =
    form.name &&
    form.phone &&
    (!form.email || /\S+@\S+\.\S+/.test(form.email));

  const submitHandler = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/contacts", form);
    setForm({ name: "", email: "", phone: "", message: "" });
    loadContacts();
    alert("Contact saved successfully");
  };

  const loadContacts = async () => {
    const res = await axios.get("http://localhost:5000/api/contacts");
    setContacts(res.data);
  };

  useEffect(() => {
    loadContacts();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Contact Management App</h2>

      <form onSubmit={submitHandler}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <br /><br />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <br /><br />

        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <br /><br />

        <textarea
          placeholder="Message"
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <br /><br />

        <button disabled={!valid}>Submit</button>
      </form>

      <hr />

      <h3>Saved Contacts</h3>
      {contacts.map((c) => (
        <p key={c._id}>
          {c.name} — {c.phone}
        </p>
      ))}
    </div>
  );
}

export default App;
