import { Link, NavLink } from 'react-router-dom';

type FooterLink = {
    label: string;
    to: string;
    external?: boolean;
};

type FooterColumn = {
    title: string;
    items: FooterLink[];
};

const FOOTER_COLUMNS: FooterColumn[] = [
    {
        title: 'Каталог',
        items: [
            { label: 'iPhone', to: '/iphone' },
            { label: 'Mac', to: '/mac' },
            { label: 'iPad', to: '/ipad' },
            { label: 'Аксесуари', to: '/accessories' },
        ],
    },
    {
        title: 'Покупцям',
        items: [
            { label: 'Доставка', to: '/delivery' },
            { label: 'Оплата', to: '/payment' },
            { label: 'Повернення', to: '/returns' },
            { label: 'Гарантія', to: '/warranty' },
        ],
    },
    {
        title: 'Акаунт',
        items: [
            { label: 'Мої замовлення', to: '/orders' },
            { label: 'Кошик', to: '/cart' },
            { label: 'Увійти', to: '/login' },
        ],
    },
    {
        title: 'Контакти',
        items: [
            { label: '+380 50 000 00 00', to: 'tel:+380500000000', external: true },
            { label: 'hello@example.com', to: 'mailto:hello@example.com', external: true },
            { label: 'Telegram', to: 'https://t.me/stocklock', external: true },
        ],
    },
];

const FOOTER_META = [
    '© 2026 stocklock',
    'Доставка Новою поштою 1–2 дні',
    'Гарантія 12 місяців',
    'Повернення 14 днів',
];

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-inner">
                <div className="footer-top">
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            stocklock
                        </Link>
                        <p className="footer-description">
                            Техніка, яка справді є на складі. Тримаємо товар 15 хвилин, поки ви платите.
                        </p>
                    </div>

                    <nav className="footer-columns" aria-label="Навігація у футері">
                        {FOOTER_COLUMNS.map((column) => (
                            <div key={column.title} className="footer-column">
                                <p className="footer-column-title">{column.title}</p>
                                <ul className="footer-list">
                                    {column.items.map((item) => (
                                        <li key={item.label} className="footer-item">
                                            {item.external ? (
                                                <a
                                                    href={item.to}
                                                    className="footer-link"
                                                    target={item.to.startsWith('http') ? '_blank' : undefined}
                                                    rel={item.to.startsWith('http') ? 'noreferrer' : undefined}
                                                >
                                                    {item.label}
                                                </a>
                                            ) : (
                                                <NavLink to={item.to} className="footer-link">
                                                    {item.label}
                                                </NavLink>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </div>

                <div className="footer-divider" />

                <div className="footer-bottom">
                    {FOOTER_META.map((text) => (
                        <span key={text} className="footer-meta-item">
              {text}
            </span>
                    ))}
                </div>
            </div>

            {/* Если где-то еще используется старая разметка .footer-head */}
            <div className="footer-head" hidden>
                <div className="footer-left">
                    <nav className="nav">
                        <NavLink to="/" end>
                            stocklock
                        </NavLink>
                        <ul className="nav-list">
                            <li className="item">
                                <NavLink to="/catalog" className="nav-li">
                                    Catalog
                                </NavLink>
                            </li>
                            <li className="item">
                                <NavLink to="/iphone" className="nav-li">
                                    iPhone
                                </NavLink>
                            </li>
                            <li className="item">
                                <NavLink to="/mac" className="nav-li">
                                    Mac
                                </NavLink>
                            </li>
                            <li className="item">
                                <NavLink to="/ipad" className="nav-li">
                                    iPad
                                </NavLink>
                            </li>
                            <li className="item">
                                <NavLink to="/airpods" className="nav-li">
                                    AirPods
                                </NavLink>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </footer>
    );
}