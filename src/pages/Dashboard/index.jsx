import styles from "./Dashboard.module.css";
import Sidebar from "../../components/Dashboard/Sidebar";
import Index from "../../components/Dashboard/Production";

export default function index() {
  return (
    <div className={styles.container}>
      <Sidebar></Sidebar>
      <Index />
      {/* Kodni yozib bo'lib shu yerga qo'yasizlar */}
    </div>
  );
}
