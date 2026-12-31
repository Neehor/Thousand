import styles from "./BackImage.module.css";

type BackImageProps = {
    children: React.ReactNode;
};

export function BackImage({ children }: BackImageProps) {
    return (
        <div className={styles.backImage}>
            <div className={styles.contentIn}>
                {children}
            </div>
        </div>
    );
}