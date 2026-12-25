import styles from './footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrap}>
        <div className={styles.col}>
          <h4 className={styles.title}>О нас</h4>
          <p className={styles.text}>
            Мы создаём цифровые продукты, которые помогают бизнесу расти.
          </p>
        </div>
        <div className={styles.col}>
          <h4 className={styles.title}>Контакты</h4>
          <ul className={styles.list}>
            <li className={styles.item}>
              <a href="mailto:hello@example.com" className={styles.link}>
                hello@example.com
              </a>
            </li>
            <li className={styles.item}>
              <a href="tel:+79990000000" className={styles.link}>
                +7 999 000-00-00
              </a>
            </li>
          </ul>
        </div>
        <div className={styles.col}>
          <h4 className={styles.title}>Соцсети</h4>
          <div className={styles.social}>
            <a href="#" className={styles.icon}>TG</a>
            <a href="#" className={styles.icon}>VK</a>
            <a href="#" className={styles.icon}>YT</a>
          </div>
        </div>
      </div>
      <div className={styles.copy}>
        © 2025 Все права защищены
      </div>
    </footer>
  );
}