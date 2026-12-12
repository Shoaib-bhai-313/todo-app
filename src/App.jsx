import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setList([...list, { text: task, done: false }]);
    setTask("");
  };
  const deleteTask = (i) => setList(list.filter((_, x) => x !== i));
  const toggle = (i) => {
    const n = [...list]; n[i].done = !n[i].done; setList(n);
  };

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(circle at 20% 20%, #2a0a3a, #000 60%), radial-gradient(circle at 80% 80%, #003a3a, #000 60%)", display: "flex", justifyContent: "center", alignItems: "center", fontFamily: "sans-serif", padding: "20px" }}>
      
      {/* GLASS CARD - Calculator jaisa */}
      <div style={{ width: "400px", background: "rgba(255,255,255,0.08)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "28px", padding: "25px", boxShadow: "0 0 50px rgba(255,0,255,0.25), 0 0 50px rgba(0,220,255,0.2)" }}>
        
        {/* DISPLAY - Calculator display jaisa */}
        <div style={{ background: "rgba(0,0,0,0.4)", borderRadius: "18px", padding: "18px", textAlign: "right", marginBottom: "20px", border: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ color: "#ff7ee8", fontSize: "13px" }}>{list.filter(t=>t.done).length} / {list.length} DONE</div>
          <div style={{ color: "white", fontSize: "28px", fontWeight: "bold",textAlign:"center" }}>My Todo-App ✨</div>
        </div>

        {/* INPUT ROW */}
        <div style={{ display: "flex", gap: "10px" }}>
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add a new task..."
            style={{ flex: 1, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", padding: "14px", borderRadius: "15px", outline: "none", fontSize: "15px" }}
          />
          <button onClick={addTask} style={{ background: "linear-gradient(180deg, #00d2ff, #0090ff)", color: "white", border: "none", width: "55px", borderRadius: "15px", fontSize: "26px", cursor: "pointer", boxShadow: "0 0 20px rgba(0,210,255,0.5)" }}>+</button>
        </div>

        {/* LIST - Calculator buttons jaisi */}
        <div style={{ marginTop: "20px" }}>
          {list.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", padding: "13px", borderRadius: "15px", marginBottom: "10px" }}>
              <button onClick={() => toggle(i)} style={{ width: "28px", height: "28px", borderRadius: "50%", border: "2px solid #00e5ff", background: item.done ? "#00e5ff" : "transparent", color: "white", cursor: "pointer" }}>{item.done ? "✓" : ""}</button>
              <span style={{ flex: 1, color: item.done ? "#888" : "white", textDecoration: item.done ? "line-through" : "none", fontSize: "16px" }}>{item.text}</span>
              <button onClick={() => deleteTask(i)} style={{ background: "rgba(255,0,150,0.2)", color: "#ff7ee8", border: "1px solid rgba(255,0,150,0.4)", padding: "6px 10px", borderRadius: "10px", cursor: "pointer", fontWeight: "bold" }}>DEL</button>
            </div>
          ))}
        </div>

        {list.length === 0 && <p style={{ textAlign: "center", color: "#aaa", marginTop: "10px" }}>Add Task 👆</p>}
        
        {list.length > 0 && <button onClick={() => setList([])} style={{ width: "100%", marginTop: "10px", background: "rgba(255,0,150,0.25)", color: "#ff7ee8", border: "1px solid #ff7ee8", padding: "12px", borderRadius: "15px", cursor: "pointer", fontWeight: "bold" }}>Clear All</button>}
      </div>
    </div>
  );
}

export default App;