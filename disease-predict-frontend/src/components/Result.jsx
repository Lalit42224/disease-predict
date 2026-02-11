function Result({ result }) {
  if (!result) return null;

  return (
    <div
      style={{
        marginTop: "25px",
        padding: "16px",
        borderRadius: "10px",
        background: "linear-gradient(135deg, #eaf2ff, #f0f7ff)",
        borderLeft: "6px solid #0b5ed7",
        fontWeight: "700",
        color: "#0b5ed7",
        fontSize: "15px"
      }}
    >
      {result}
    </div>
  );
}

export default Result;
