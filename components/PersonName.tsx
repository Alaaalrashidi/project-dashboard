import { Avatar } from "./Avatar";
import styles from "./PersonName.module.css";

/** A person's name with their photo beside it. */
export function PersonName({ name, photo }: { name: string; photo: string | null }) {
  return (
    <span className={styles.person}>
      <Avatar name={name} photo={photo} lazy />
      <bdi className={styles.name}>{name}</bdi>
    </span>
  );
}
