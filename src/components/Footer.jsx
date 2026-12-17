import styles from "./Footer.module.css"

const Footer =()=>{
    const year = new Date().getFullYear();
    return(
        <footer className={styles.footer}>
            © {year} StoreHub. All rights reserved
        </footer>
    )
}

export default Footer;