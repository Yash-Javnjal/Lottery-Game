export default function TicketNum({ num }) {
  let styles = {
    display: "inline-flex",
    justifyContent: "center",
    alignItems: "center",
    width: "48px",
    height: "48px",
    fontFamily: "Montserrat, sans-serif",
    fontSize: "1.25rem",
    fontWeight: "700",
    background: "linear-gradient(145deg, #F8E8C6, #D4AF37)",
    color: "#0D0D0D",
    borderRadius: "10px",
    border: "1px solid #8B6F3C",
  };

  return <span style={styles}>{num}</span>;
}
