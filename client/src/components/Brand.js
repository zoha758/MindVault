import logo from "../assets/logo.png";

export default function Brand({ large }) {
  return (
    <span className={large ? "brand brand-large" : "brand"}>
      <img src={logo} alt="" />
      MindVault
    </span>
  );
}
