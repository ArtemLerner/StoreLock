import {Link, NavLink} from 'react-router-dom';
import AuthPage from "../../pages/AuthPage/AuthPage.tsx";


export default function Header() {
    return (
        <header className={'header'}>
            <div className={'header-head'}>
                <div className={'header-left'}>
                    <nav className={'nav'}>
                        <NavLink to={"/"} end className={'logo'}>StockLock</NavLink>

                        <ul className="nav-list">
                            <li className="item">
                                <NavLink to={"/catalog"} className="nav-li">Catalog</NavLink>
                            </li>
                            <li className="item">
                                <NavLink to={"/iphone"} className="nav-li">iPhone</NavLink>
                            </li>
                            <li className="item">
                                <NavLink to={"/mac"} className="nav-li">Mac</NavLink>
                            </li>
                            <li className="item">
                                <NavLink to={"/ipad"} className="nav-li">iPad</NavLink>
                            </li>
                            <li className="item">
                                <NavLink to={"/airpods"} className="nav-li">AirPods</NavLink>
                            </li>
                        </ul>
                    </nav>
                </div>
                <div className={'header-right'}>
                    <input type="text" className={'search-input'}/>
                    <NavLink to={"/auth"}>auth</NavLink>
                    <NavLink to={"/cart"}>Кошик</NavLink>
                </div>
            </div>
        </header>
    )
}