import { NavLink } from "react-router-dom";
import Icon from "./Icon.jsx";
import { NAV_ITEMS } from "../lib/navigation.js";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.logo}>
          <Icon name="briefcase" size={17} />
        </div>
        <div className={styles.brandName}>
          Job Application
          <br />
          Tracker Pro
        </div>
      </div>

      <nav aria-label="Main">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              isActive ? `${styles.item} ${styles.active}` : styles.item
            }
          >
            <Icon name={item.icon} />
            <span className={styles.label}>{item.label}</span>
            {item.badge != null && (
              <span className={styles.badge}>{item.badge}</span>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
