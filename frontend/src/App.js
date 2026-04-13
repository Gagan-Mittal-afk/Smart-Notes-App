import axios from "axios";
import { useEffect, useState } from "react";

function App() {                                       //main component , stores data(cosnt)
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const [search, setSearch] = useState("");

  const fetchNotes = async () => {                          //get notes from backend
    const res = await axios.get("http://localhost:5000/api/notes");    // send get request
    setNotes(res.data);                                             //stores fetched notes
  };

  useEffect(() => {               //run side effects on component mount
    fetchNotes();             //call functions
  }, []);          

  const addNote = async () => {            //function to add
    if (!title || !content) return;

    await axios.post("http://localhost:5000/api/notes/add", {        //send post request
      title,
      content
    });

    setTitle("");
    setContent("");
    fetchNotes();
  };

  const deleteNote = async (id) => {   // function to delete 
    await axios.delete(`http://localhost:5000/api/notes/${id}`);
    fetchNotes();
  };

  const updateNote = async (id) => {   //fucntion to update
  if (!editTitle || !editContent) return;

  await axios.put(`http://localhost:5000/api/notes/${id}`, {  //put request
    title: editTitle,
    content: editContent
  });

  setEditingId(null);
  fetchNotes();
};

  return (
   <div style={{
  minHeight: "100vh",
  background: "linear-gradient(to right, #dbeafe, #f0f9ff)"
}}>
  <div style={{
    maxWidth: "600px",
    margin: "auto",
    padding: "20px",
    fontFamily: "Arial"
  }}>
      <h1 style={{
  textAlign: "center",
  color: "#333",
  marginBottom: "20px"
}}>
   Smart Notes App
</h1>

      <input
  placeholder="Title"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none"
  }}
/>

<input
  placeholder="Content"
  value={content}
  onChange={(e) => setContent(e.target.value)}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none"
  }}
/>
      <br /><br />

      <button 
  onClick={addNote}
  onMouseOver={(e) => e.target.style.opacity = 0.8}
  onMouseOut={(e) => e.target.style.opacity = 1}
  style={{
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    width: "100%",
    marginBottom: "10px"
  }}
>
  Add Note
</button>


<br /><br />

<input
  placeholder="Search notes..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  }}
/>

<hr />
      <hr />
{notes
  .filter((note) => // filters notes based on search
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  )
  .map((note) => (   //iterates through filtered notes and displays them
  <div 
  key={note._id} 
  style={{
    border: "none",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "15px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  }}
>
    {editingId === note._id ? (
      <div>
        <input
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}  // update title on change
        />
        <br /><br />

        <input
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
        />
        <br /><br />

        <button 
  onClick={() => updateNote(note._id)}
  onMouseOver={(e) => e.target.style.opacity = 0.8}
  onMouseOut={(e) => e.target.style.opacity = 1}
  style={{
    backgroundColor: "#ff9800",
    color: "white",
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginRight: "10px"
  }}
>
  Update
</button>
        <button 
  onClick={() => setEditingId(null)}
  onMouseOver={(e) => e.target.style.opacity = 0.8}
  onMouseOut={(e) => e.target.style.opacity = 1}
  style={{
    backgroundColor: "#9e9e9e",
    color: "white",
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }}
>
  Cancel
</button>
      </div>
    ) : (
      <div>
        <h3>{note.title}</h3>
        <p>{note.content}</p>

        <button 
  onClick={() => {
    setEditingId(note._id);
    setEditTitle(note.title);
    setEditContent(note.content);
  }}
  onMouseOver={(e) => e.target.style.opacity = 0.8}
  onMouseOut={(e) => e.target.style.opacity = 1}
  style={{
    backgroundColor: "#2196F3",
    color: "white",
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginRight: "10px"
  }}
>
  Edit
</button>

        <button 
  onClick={() => deleteNote(note._id)}
  onMouseOver={(e) => e.target.style.opacity = 0.8}
  onMouseOut={(e) => e.target.style.opacity = 1}
  style={{
    backgroundColor: "#f44336",
    color: "white",
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }}
>
  Delete
</button>
      </div>
    )}

  </div>
))}
    </div>
</div>
);
}


export default App; // export component so that it can be used in other files 