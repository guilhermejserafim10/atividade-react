import { useState } from 'react'

function App() {
  const [clickCount, setClickCount] = useState(0)

  return (
    <div style={{
      fontFamily: "Arial",
      textAlign: "center",
      marginTop: "0",
      backgroundColor: "#0f172a",
      color: "#ffffff",
      minHeight: "100vh",
      width: "100%",
      padding: "20px",
      boxSizing: "border-box"
    }}>
      
      <h1 style={{ color: "#38bdf8" }}>
        Projeto React
      </h1>

      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Este projeto foi desenvolvido utilizando React como parte da atividade de frameworks front-end.
      </p>

      <button
        type="button"
        onClick={() => setClickCount((count) => count + 1)}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#38bdf8",
          color: "#0f172a",
          cursor: "pointer"
        }}
      >
        Clique aqui
      </button>

      <p style={{ marginTop: "20px", fontSize: "16px" }}>
        {clickCount === 0
          ? 'Clique no botão para ver a contagem.'
          : `Você clicou ${clickCount} ${clickCount === 1 ? 'vez' : 'vezes'}.`}
      </p>

      <p style={{ marginTop: "40px", fontSize: "14px", opacity: "0.7" }}>
        Desenvolvido por Guilherme Serafim
      </p>

    </div>
  )
}

export default App