import Icon from "./Icon.jsx";
import styles from "./Topbar.module.css";

export default function Topbar() {
  return (
    <header className={styles.topbar}>
      <label className={styles.search}>
        <Icon name="search" size={14} />
        <input
          type="search"
          placeholder="Search applications, companies, interviews"
          aria-label="Search applications, companies, interviews"
        />
      </label>

      <div className={styles.actions}>
        <button className={styles.iconButton} aria-label="Notifications">
          <Icon name="bell" size={18} />
          <span className={styles.dot} />
        </button>
        <button className={styles.iconButton} aria-label="Toggle theme">
          <Icon name="sun" size={18} />
        </button>
        <div className={styles.user}>
          <div className={styles.avatar}>TM</div>
          <span className={styles.userName}>Tonney Massaquoi</span>
        </div>
      </div>
    </header>
  );
}
