import styles from "./TextArea.module.css";

type TextAreaProps = {
    text: string;
};

export function TextArea(prop: TextAreaProps){
    const {text} = prop;

    return (
        <div className={styles.scroll}>
            <p className={styles.text}>
                {text}
            </p>
        </div>
    )
}
