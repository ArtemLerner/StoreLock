import {Link, NavLink} from 'react-router-dom';


export default function Footer() {
    return (
        <footer className={'footer'}>
            <div className={'header-head'}>
                <div className={'header-left'}>
                    <nav>
                        <NavLink to={"/"} end> <img src={'../'} alt={'stocklock'}/>Stocklock</NavLink>

                        <ul className="nav-list">
                            <li className="item">
                                <NavLink to={"/catalog"} className="nav-li">Каталог</NavLink>
                            </li>
                        </ul>
                    </nav>
                </div>
                <div className={'header-left'}>
                    <input type="text"/>
                    <p>Олена</p>
                    <p>Кошик (3)</p>
                </div>
            </div>
        </footer>
    )
}