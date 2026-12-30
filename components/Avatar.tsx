import Image from "next/image";
import styles from "./Avatar.module.css";

type Props = {
  name: string;
  /** Address of the photo. Without one, the first letter of the name shows. */
  photo: string | null;
  size?: "small" | "large";
  /** For long lists: load the photo only when it comes into view. */
  lazy?: boolean;
};

/** A round photo. The name is always written beside it, so screen readers skip this. */
export function Avatar({ name, photo, size = "small", lazy = false }: Props) {
  return (
    <span aria-hidden="true" className={`${styles.avatar} ${styles[size]}`}>
      {[...name.trim()][0]?.toUpperCase()}
      {photo && (
        <Image
          src={photo}
          alt=""
          fill
          unoptimized
          loading={lazy ? "lazy" : "eager"}
          className={styles.photo}
        />
      )}
    </span>
  );
}
